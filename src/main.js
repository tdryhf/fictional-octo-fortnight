// The show runner: renderer, post, input, section order, hand-offs. Owned by the integrator.
import * as THREE from 'three';
import './styles.css';
import { Post } from './core/post.js';
import { ShowAudio } from './core/audio.js';
import { Media } from './core/media.js';
import { tick, anim, cancelAll } from './core/anim.js';
import { content } from './content.js';
import { SECTIONS } from './sections/index.js';

const params = new URLSearchParams(location.search);
const DEV = {
  section: params.get('s'),               // jump to a section id
  step: +(params.get('step') || 0),       // ...and a step
  fast: +(params.get('t') || 0),          // simulate this many seconds before showing
  shot: params.has('shot'),               // screenshot mode: no start screen, no real-time loop
  hud: params.has('hud'),
};

class Show {
  constructor() {
    const canvas = document.getElementById('gl');
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: false, powerPreference: 'high-performance', preserveDrawingBuffer: DEV.shot });
    this.renderer.toneMapping = THREE.NoToneMapping;
    this.pixelRatio = Math.min(window.devicePixelRatio || 1, +(localStorage.getItem('pr') || 1.25));
    this.renderer.setPixelRatio(this.pixelRatio);
    this.size = { w: innerWidth, h: innerHeight, aspect: innerWidth / innerHeight };
    this.renderer.setSize(this.size.w, this.size.h, false);
    this.post = new Post(this.renderer);
    this.post.setSize(this.size.w * this.pixelRatio, this.size.h * this.pixelRatio);
    // A shader this GPU can't build draws nothing; on the hall PC that reads as a black slide. Note every
    // failure (with the driver's log) so the frame loop can hide just the broken objects and carry on.
    this.shaderFail = 0;
    this.renderer.debug.onShaderError = (gl, program, vs, fs) => {
      this.shaderFail++;
      const log = (sh) => (gl.getShaderInfoLog(sh) || '').trim();
      console.error('shader failed on this GPU', { program: (gl.getProgramInfoLog(program) || '').trim(), vertex: log(vs), fragment: log(fs) });
    };
    canvas.addEventListener('webglcontextlost', () => { this.contextLost = true; console.error('WebGL context lost: waiting for the browser to restore it'); });
    canvas.addEventListener('webglcontextrestored', () => { this.contextLost = false; console.warn('WebGL context restored'); });
    this.audio = new ShowAudio();
    this.media = new Media(this.audio);
    this.overlayRoot = document.getElementById('overlay');
    this.ctx = { renderer: this.renderer, audio: this.audio, media: this.media, content, size: this.size, show: this, anim, overlayRoot: this.overlayRoot };
    this.sections = SECTIONS.map((S) => new S(this.ctx));
    this.idx = -1; this.cur = null; this.busy = false; this.time = 0; this.black = false;
    this.capTex = null;
    window.SHOW = this;
  }

  async boot() {
    await document.fonts.ready;
    const prog = document.getElementById('progress');
    let done = 0;
    await Promise.all(this.sections.map(async (s) => {
      try { await s.load(); } catch (e) { s.failed = true; console.error('load failed', s.constructor.id, e); }
      done++; if (prog) prog.style.width = (80 * done / this.sections.length) + '%';
    }));
    // Compile every section's shaders now, behind the loading bar. Without this the first frame of a
    // heavy section (the band) compiles dozens of programs at once; on Windows (ANGLE/D3D) that can
    // freeze the screen for many seconds on the previous section's last frame.
    if (!DEV.shot) {
      let w = 0;
      for (const s of this.sections) {
        await this.warm(s);
        w++; if (prog) prog.style.width = (80 + 20 * w / this.sections.length) + '%';
      }
      this.warmRT?.dispose(); this.warmRT = null;
    }
    this.bindInput();
    addEventListener('resize', () => this.resize());
    if (DEV.section) {
      const i = this.sections.findIndex((s) => s.constructor.id === DEV.section);
      await this.start(Math.max(0, i), DEV.step);
    }
    if (DEV.shot) { window.READY = true; return; }
    if (!DEV.section) document.body.classList.add('ready');
    let last = performance.now();
    const loop = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      requestAnimationFrame(loop);                   // schedule first: one bad frame must never freeze the show
      try { this.frame(dt); } catch (e) { if (!this._errOnce) { this._errOnce = true; console.error(e); } }
    };
    requestAnimationFrame(loop);
    window.READY = true;
  }

  /** Compile a section's programs, hidden objects included (compile() skips invisible ones). */
  async warm(s) {
    const hidden = [];
    s.scene.traverse((o) => { if (!o.visible) { hidden.push(o); o.visible = true; } });
    const r = this.renderer;
    try {
      // the scene is drawn into the composer's linear HDR target, so compile against that target:
      // programs are keyed by tone mapping and colour space, and the screen's would be the wrong ones
      r.setRenderTarget(this.post.composer.readBuffer);
      if (r.compileAsync) await r.compileAsync(s.scene, s.camera); else r.compile(s.scene, s.camera);
      r.setRenderTarget(this.post.composer.readBuffer);   // compileAsync may have yielded
      // upload every texture now too, so the first frame doesn't stall on them
      const seen = new Set();
      s.scene.traverse((o) => {
        for (const m of [].concat(o.material || [])) {
          for (const v of Object.values(m)) if (v && v.isTexture && !v.isRenderTargetTexture && !seen.has(v)) { seen.add(v); r.initTexture(v); }
          if (m.uniforms) for (const u of Object.values(m.uniforms)) { const v = u && u.value; if (v && v.isTexture && !v.isRenderTargetTexture && !seen.has(v)) { seen.add(v); r.initTexture(v); } }
        }
      });
      // and draw it once off screen: some drivers only finish building a shader on its first real draw
      if (!this.warmRT) this.warmRT = new THREE.WebGLRenderTarget(256, 144, { type: THREE.HalfFloatType, samples: 4 });
      r.setRenderTarget(this.warmRT); r.render(s.scene, s.camera);
      await new Promise((res) => requestAnimationFrame(res));
    } catch (e) { console.warn('warm-up failed', s.constructor.id, e); }
    r.setRenderTarget(null);
    for (const o of hidden) o.visible = false;
    this.hideBroken(s);
  }

  /** True when this material's program failed to link on this GPU. */
  brokenMat(m) {
    const p = this.renderer.properties.get(m).currentProgram;
    return !!(p && p.diagnostics && p.diagnostics.runnable === false);
  }
  /** Take objects whose shader won't build out of the picture, so the rest of the slide still draws. */
  hideBroken(s) {
    s.scene.traverse((o) => {
      if (o.userData.brokenShader || !o.material) return;
      const bad = [].concat(o.material).find((m) => this.brokenMat(m));
      if (!bad) return;
      o.userData.brokenShader = true; o.layers.disableAll();
      console.warn('hid an object whose shader failed on this GPU', s.constructor.id, o.name || o.type, bad.name || bad.type);
    });
    this.post.checkBroken((m) => this.brokenMat(m));
  }

  async start(i, step = 0) {
    document.body.classList.remove('ready'); document.body.classList.add('live');
    if (DEV.shot || DEV.section) document.getElementById('start')?.remove();
    await this.audio.unlock().catch(() => {});
    this.enter(i, { id: null, tex: null, state: null });
    if (step) for (let k = 1; k <= step; k++) this.cur.setStep(k, k < step || DEV.shot);
    if (DEV.fast) this.advance(DEV.fast);
  }

  enter(i, from) {
    this.idx = i; this.cur = this.sections[i];
    this.cur.time = 0; this.cur.step = 0; this.cur.broken = false;
    this.cur.el.style.display = '';
    this.cur.resize(this.size.w, this.size.h);
    this.cur.enter(from);
    this.hud();
  }

  frame(dt) {
    this.time += dt;
    tick(dt);
    if (this.cur) {
      this.cur.time += dt;
      if (DEV.shot) { this.cur.update(this.cur.time, dt); this.post.render(this.cur, this.time); return; }
      // A part that throws on this device must not freeze the hall on its last frame: note it, keep
      // drawing, and let the next click move past it.
      try { this.cur.update(this.cur.time, dt); } catch (e) { this.fault(e); }
      try { this.post.render(this.cur, this.time); } catch (e) { this.fault(e); }
      if (this.shaderFail !== this._shaderSeen) { this._shaderSeen = this.shaderFail; this.hideBroken(this.cur); }
    }
  }
  fault(e) {
    if (!this.cur.broken) console.error('section failed', this.cur.constructor.id, e);
    this.cur.broken = true;
  }
  /** Next section index that loaded, from i on. */
  usable(i) { while (i < this.sections.length - 1 && this.sections[i].failed) i++; return i; }
  /** Same as usable(), walking backwards (an empty backdrop slide is never landed on going back). */
  usableBack(i) { while (i > 0 && this.sections[i].failed) i--; return i; }
  /** The slides that can actually play, in order: number keys count these, so empty slides take no key. */
  playable() { return this.sections.map((s, i) => i).filter((i) => !this.sections[i].failed); }

  /** Fixed-step simulation (for screenshots and ?t=). */
  advance(seconds, fps = 30) {
    const dt = 1 / fps; const n = Math.round(seconds * fps);
    for (let k = 0; k < n; k++) { this.time += dt; tick(dt); if (this.cur) { this.cur.time += dt; this.cur.update(this.cur.time, dt); } }
    if (this.cur) this.post.render(this.cur, this.time);
  }

  /**
   * Copy the last shown frame. Returns { tex, raw }:
   *   tex: linear-light HalfFloat texture (works as a normal material map; post re-encodes it exactly)
   *   raw: the display-referred sRGB bytes as shown (NoColorSpace; decode yourself if you use it)
   */
  capture() {
    const w = this.size.w * this.pixelRatio | 0, h = this.size.h * this.pixelRatio | 0;
    if (!this.capRaw || this.capRaw.image.width !== w || this.capRaw.image.height !== h) {
      if (this.capRaw) { this.capRaw.dispose(); this.capLin.dispose(); }
      this.capRaw = new THREE.FramebufferTexture(w, h);       // must stay NoColorSpace: copying RGBA8 into SRGB8 is illegal
      this.capLin = new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, depthBuffer: false });
      this.decodeScene = new THREE.Scene();
      this.decodeMat = new THREE.ShaderMaterial({
        uniforms: { t: { value: this.capRaw } }, depthTest: false, depthWrite: false,
        vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }',
        fragmentShader: `uniform sampler2D t; varying vec2 vUv; void main(){ vec3 c=texture2D(t,vUv).rgb;
          c = mix(c/12.92, pow((c+0.055)/1.055, vec3(2.4)), step(0.04045, c)); gl_FragColor=vec4(c,1.); }`,
      });
      const q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.decodeMat); q.frustumCulled = false;
      this.decodeScene.add(q); this.decodeCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    }
    this.post.render(this.cur, this.time);                         // re-draw the current frame to the screen
    this.renderer.copyFramebufferToTexture(this.capRaw, new THREE.Vector2(0, 0));
    this.renderer.setRenderTarget(this.capLin);
    this.renderer.render(this.decodeScene, this.decodeCam);
    this.renderer.setRenderTarget(null);
    // Both are overwritten at the next hand-off: copy them if you need them past your entry.
    return { tex: this.capLin.texture, raw: this.capRaw };
  }

  async next() {
    if (this.busy || !this.cur) return;
    if (this.cur.broken) { if (this.idx < this.sections.length - 1) this.jump(this.usable(this.idx + 1)); return; }
    try {
      if (this.cur.hurry()) return;                  // an impatient click finishes the reveal first
      if (this.cur.step < this.cur.steps - 1) { this.cur.setStep(this.cur.step + 1); this.hud(); return; }
    } catch (e) { this.fault(e); return; }
    if (this.idx < this.sections.length - 1) await this.go(this.usable(this.idx + 1));
  }
  prev() {
    if (this.busy || !this.cur) return;
    if (this.cur.step > 0) { this.cur.setStep(this.cur.step - 1, true); this.hud(); return; }
    if (this.idx > 0) { const i = this.usableBack(this.idx - 1); if (i !== this.idx) this.jump(i, true); }
  }
  /** Animated hand-off to section i. */
  async go(i) {
    this.busy = true;
    try {
      const state = await this.cur.leave();
      const { tex, raw } = this.capture();
      const prevId = this.cur.constructor.id;
      this.cur.exit(); this.cur.el.style.display = 'none';
      this.enter(i, { id: prevId, tex, raw, state });
    } catch (e) {
      console.error(e);
      if (this.idx !== i) { this.busy = false; cancelAll(); this.jump(i); return; }   // leave failed: go straight there
      this.fault(e);
    }
    this.busy = false;
  }
  /** Instant jump (back, number keys): no hand-off animation. */
  jump(i, atEnd = false) {
    if (this.busy) return;
    if (this.sections[i]?.failed) i = this.usable(i);   // never land on a slide that has nothing to show
    cancelAll();
    if (this.cur) { try { this.cur.exit(); } catch (e) { console.error(e); } this.cur.el.style.display = 'none'; }
    try {
      this.enter(i, { id: null, tex: null, state: null });
      if (atEnd) for (let k = 1; k < this.cur.steps; k++) this.cur.setStep(k, true);
    } catch (e) { this.fault(e); }
    this.hud();
  }

  resize() {
    this.size.w = innerWidth; this.size.h = innerHeight; this.size.aspect = innerWidth / innerHeight;
    this.renderer.setSize(this.size.w, this.size.h, false);
    this.post.setSize(this.size.w * this.pixelRatio, this.size.h * this.pixelRatio);
    this.sections.forEach((s) => s.resize(this.size.w, this.size.h));
  }

  toggleBlack() {
    this.black = !this.black;
    const from = this.post.fade, to = this.black ? 1 : 0;
    anim(0.6, (p) => { this.post.fade = from + (to - from) * p; });
    this.audio.fade(null, this.black || this.audio.muted ? 0 : 0.9, 0.6);
    this.overlayRoot.style.opacity = this.black ? 0 : 1;
  }

  bindInput() {
    let lastKey = 0;
    const nextKeys = ['ArrowRight', 'ArrowDown', ' ', 'Enter', 'PageDown', 'n'];
    const prevKeys = ['ArrowLeft', 'ArrowUp', 'PageUp', 'Backspace'];   // not 'p': P plays/pauses the music on Band and Dance
    addEventListener('keydown', (e) => {
      if (e.repeat) return;                          // a held clicker button never skips
      const k = e.key;
      if (document.body.classList.contains('ready')) { if (k !== 'F' && k !== 'f') { this.start(0); return; } }
      const now = performance.now();
      if (nextKeys.includes(k)) { e.preventDefault(); if (now - lastKey < 220) return; lastKey = now; this.next(); }
      else if (prevKeys.includes(k)) { e.preventDefault(); if (now - lastKey < 220) return; lastKey = now; this.prev(); }
      else if (k === 'f' || k === 'F') this.fullscreen();
      else if (k === 'm' || k === 'M') this.audio.toggleMute();
      else if (k === 'b' || k === 'B' || k === '.') this.toggleBlack();
      else if (k === 'h' || k === 'H') { DEV.hud = !DEV.hud; this.hud(); }
      // 1-9 then 0, -, = jump to the 1st..12th slide that can play; End jumps to the last
      else if ('1234567890-='.includes(k) && k.length === 1) { const list = this.playable(), n = '1234567890-='.indexOf(k); if (n < list.length) this.jump(list[n]); }
      else if (k === 'End') this.jump(this.usableBack(this.sections.length - 1));
      else if (k === 'q' || k === 'Q') { const pr = this.pixelRatio > 1 ? 1 : Math.min(2, devicePixelRatio || 1); localStorage.setItem('pr', pr); location.reload(); }
    });
    addEventListener('pointerdown', (e) => {
      if (document.body.classList.contains('ready')) { this.start(0); return; }
      if (e.button === 0) this.next(); else if (e.button === 2) this.prev();
    });
    addEventListener('contextmenu', (e) => e.preventDefault());
    addEventListener('wheel', (e) => { if (this.cur && !this.busy) this.cur.wheel(e.deltaY); }, { passive: true });
  }

  fullscreen() {
    if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen?.().catch(() => {});
  }

  hud() {
    const h = document.getElementById('hud'); if (!h) return;
    h.style.display = DEV.hud ? 'block' : 'none';
    if (this.cur) h.textContent = `${this.idx + 1}/${this.sections.length} ${this.cur.constructor.title} · step ${this.cur.step + 1}/${this.cur.steps}`;
  }
}

new Show().boot().catch((e) => { console.error(e); window.BOOT_ERROR = String(e && e.stack || e); });

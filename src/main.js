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
// The safety net (public/safety/net.js) loads before this bundle. A stand-in keeps every hook safe if it didn't.
const SAFETY = window.SAFETY || { at() {}, beat() {}, cover() {}, uncover() {}, booted_() {}, count: () => 0, hasStill: () => false, stillLuma: () => null, reloadInto() {}, stills() {}, covering: null, mode: 'live', resumeInfo: null };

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
    // Graphics context lost (driver reset, GPU hiccup): show the slide's still at once, ask the browser for the
    // context back, and if it never returns, reload straight into the same slide (the still stays up throughout).
    canvas.addEventListener('webglcontextlost', (e) => {
      e.preventDefault(); this.contextLost = true; console.error('WebGL context lost: waiting for the browser to restore it');
      if (DEV.shot) return;
      SAFETY.cover('context');
      clearTimeout(this._ctxT1); clearTimeout(this._ctxT2);
      this._ctxT1 = setTimeout(() => { if (this.contextLost) { try { this.renderer.forceContextRestore(); } catch (err) { /* only works for a deliberate loss */ } } }, 2500);
      this._ctxT2 = setTimeout(() => { if (this.contextLost) SAFETY.reloadInto('graphics context did not come back'); }, 6000);
    });
    canvas.addEventListener('webglcontextrestored', () => {
      this.contextLost = false; this._restoredAt = performance.now(); console.warn('WebGL context restored');
      clearTimeout(this._ctxT1); clearTimeout(this._ctxT2);
      try { this.resize(); } catch (err) { console.error(err); }
    });
    // L: low-power mode (lower resolution, no glow). Kept across reloads.
    this.prFull = this.pixelRatio;
    this.low = localStorage.getItem('low') === '1';
    if (this.low) this.applyLow();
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
    // A slide that failed to load on this device but has backup stills plays as its stills instead of being skipped.
    if (!DEV.shot) for (const s of this.sections) {
      const n = s.failed && SAFETY.count(s.constructor.id);
      if (n) { s.failed = false; s.stillOnly = true; s.steps = n; console.warn('slide plays as stills on this device', s.constructor.id); }
    }
    this.bindInput();
    addEventListener('resize', () => this.resize());
    const resume = !DEV.shot && !DEV.section && SAFETY.resumeInfo;
    if (DEV.section) {
      const i = this.sections.findIndex((s) => s.constructor.id === DEV.section);
      await this.start(Math.max(0, i), DEV.step);
    } else if (resume) {
      // back from a reload after a graphics failure: carry on at the same slide and step, no start screen
      const i = this.sections.findIndex((s) => s.constructor.id === resume.id);
      document.getElementById('start')?.remove();
      await this.start(this.usable(Math.max(0, i)), resume.step, true);
    }
    if (DEV.shot) { window.READY = true; return; }
    if (!DEV.section && !resume) document.body.classList.add('ready');
    let last = performance.now();
    const loop = (now) => {
      const dt = Math.min(0.05, (now - last) / 1000); last = now;
      requestAnimationFrame(loop);                   // schedule first: one bad frame must never freeze the show
      try { this.frame(dt); } catch (e) { if (!this._errOnce) { this._errOnce = true; console.error(e); } }
    };
    SAFETY.booted_();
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

  async start(i, step = 0, instant = false) {
    document.body.classList.remove('ready'); document.body.classList.add('live');
    if (DEV.shot || DEV.section) document.getElementById('start')?.remove();
    // without a click the browser may never let audio start: don't let that hold up the picture
    await Promise.race([this.audio.unlock().catch(() => {}), new Promise((r) => setTimeout(r, 400))]);
    this.enter(i, { id: null, tex: null, state: null });
    if (step && this.cur.stillOnly) { this.cur.step = Math.min(step, this.cur.steps - 1); this.hud(); }
    else if (step) for (let k = 1; k <= step; k++) { try { this.cur.setStep(k, k < step || DEV.shot || instant); } catch (e) { this.fault(e); break; } }
    this.hud();
    if (DEV.fast) this.advance(DEV.fast);
  }

  enter(i, from) {
    this.idx = i; this.cur = this.sections[i];
    this.cur.time = 0; this.cur.step = 0; this.cur.broken = false; this.enteredAt = performance.now();
    if (this.cur.stillOnly) { this.cur.broken = true; this.hud(); SAFETY.cover('fault'); return; }
    if (SAFETY.covering === 'fault' || SAFETY.covering === 'video') SAFETY.uncover('new slide');
    this.cur.el.style.display = '';
    this.cur.resize(this.size.w, this.size.h);
    try { this.cur.enter(from); } catch (e) { this.hud(); this.fault(e); return; }
    this.hud();
  }

  frame(dt) {
    if (this.paused) return;                         // the stills player has the screen
    this.time += dt;
    tick(dt);
    if (this.cur) {
      this.cur.time += dt;
      if (DEV.shot) { this.cur.update(this.cur.time, dt); this.post.render(this.cur, this.time); return; }
      if (this.cur.stillOnly) { SAFETY.beat(); return; }   // its still is on screen; nothing to draw
      // A part that throws on this device must not freeze the hall on its last frame: note it, keep
      // drawing, and let the next click move past it.
      try { this.cur.update(this.cur.time, dt); } catch (e) { this.fault(e); }
      let drew = false;
      if (!this.contextLost) { try { this.post.render(this.cur, this.time); drew = true; } catch (e) { this.fault(e); } }
      if (this.shaderFail !== this._shaderSeen) { this._shaderSeen = this.shaderFail; this.hideBroken(this.cur); }
      if (drew) { SAFETY.beat(); this.checkBlank(); }
    }
  }
  fault(e) {
    if (!this.cur.broken) console.error('section failed', this.cur.constructor.id, e);
    this.cur.broken = true;
    if (!DEV.shot) SAFETY.cover('fault');            // its backup still goes up over the broken slide
  }
  /**
   * Once a second, look at the frame just drawn (shrunk to 32x18). The show's film grain means a working
   * frame is never exactly black, so an all-zero frame for 2 s means the slide is drawing nothing: put its
   * still up, and take it down as soon as the picture comes back.
   */
  checkBlank() {
    const now = performance.now();
    if (now - (this._blankAt || 0) < 1000) return;
    this._blankAt = now;
    // a slide built on a video (title, film) whose file won't load or decode on this PC: show its still
    const v = this.cur.plate && this.cur.plate.video;
    if (v && now - (this.enteredAt || 0) > 4000) {
      if (v.error || v.readyState < 2) { this._vidBad = (this._vidBad || 0) + 1; if (this._vidBad >= 2) SAFETY.cover('video'); }
      else { this._vidBad = 0; if (SAFETY.covering === 'video') SAFETY.uncover('video is playing'); }
    } else this._vidBad = 0;
    if (this.black || this.post.fade + ((this.cur.post && this.cur.post.fade) || 0) > 0.02 || this.busy || SAFETY.mode !== 'live') { this._blankN = 0; return; }
    if (!this._blankN && this.cur.time < 2.5) return;   // let a slide's own entry play from dark
    try {
      if (!this._probe) { const c = document.createElement('canvas'); c.width = 32; c.height = 18; this._probe = c.getContext('2d', { willReadFrequently: true }); }
      this._probe.drawImage(this.renderer.domElement, 0, 0, 32, 18);
      const d = this._probe.getImageData(0, 0, 32, 18).data;
      let mx = 0; for (let k = 0; k < d.length; k += 4) mx = Math.max(mx, d[k], d[k + 1], d[k + 2]);
      if (mx > 2) { this._blankN = 0; if (SAFETY.covering === 'blank') SAFETY.uncover('picture is back'); return; }
      this._blankN = (this._blankN || 0) + 1;
      const id = this.cur.constructor.id, luma = SAFETY.stillLuma(id, this.cur.step);
      if (this._blankN >= 2 && (luma === null || luma > 6) && SAFETY.hasStill(id, this.cur.step)) SAFETY.cover('blank');
      if (this._blankN >= 5 && this._restoredAt && now - this._restoredAt < 30000) SAFETY.reloadInto('picture stayed black after the graphics came back');
    } catch (e) { /* reading the frame is only a check: never let it break the show */ }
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
    // a hand-off that never finished must not leave the clicker dead: after 10 s, move on without it
    if (this.busy && performance.now() - (this.busySince || 0) > 10000) {
      console.error('hand-off stuck, moving on'); this.busy = false; cancelAll(); this.jump(this.usable(Math.min(this.idx + 1, this.sections.length - 1))); return;
    }
    if (this.busy || !this.cur) return;
    if (this.cur.broken) {
      // a broken slide still steps through its backup stills before moving on
      const id = this.cur.constructor.id;
      if (SAFETY.hasStill(id, this.cur.step + 1)) { this.cur.step++; this.hud(); SAFETY.cover('fault'); return; }
      if (this.idx < this.sections.length - 1) this.jump(this.usable(this.idx + 1));
      return;
    }
    try {
      if (this.cur.hurry()) return;                  // an impatient click finishes the reveal first
      if (this.cur.step < this.cur.steps - 1) { this.cur.setStep(this.cur.step + 1); this.hud(); return; }
    } catch (e) { this.fault(e); return; }
    if (this.idx < this.sections.length - 1) await this.go(this.usable(this.idx + 1));
  }
  prev() {
    if (this.busy || !this.cur) return;
    if (this.cur.broken && this.cur.step > 0) { this.cur.step--; this.hud(); SAFETY.cover('fault'); return; }
    if (this.cur.step > 0) { try { this.cur.setStep(this.cur.step - 1, true); } catch (e) { this.fault(e); } this.hud(); return; }
    if (this.idx > 0) { const i = this.usableBack(this.idx - 1); if (i !== this.idx) this.jump(i, true); }
  }
  /** Animated hand-off to section i. */
  async go(i) {
    this.busy = true; this.busySince = performance.now();
    try {
      // a leave() that never resolves can't hold the show: after 3 s, hand over the frame as it stands
      const state = await Promise.race([this.cur.leave(), this.showDelay(3)]);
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
  /** Resolves after `s` seconds of show time (slow frames slow the show clock, so a long seam on a slow laptop
   *  is never cut short), or after 10 s of wall time if frames stop altogether. */
  showDelay(s) {
    const t0 = this.time;
    return new Promise((r) => {
      const wall = setTimeout(() => r(null), 10000);
      const chk = () => { if (this.time - t0 >= s) { clearTimeout(wall); r(null); } else requestAnimationFrame(chk); };
      requestAnimationFrame(chk);
    });
  }
  /** Instant jump (back, number keys): no hand-off animation. */
  jump(i, atEnd = false) {
    if (this.busy) return;
    if (this.sections[i]?.failed) i = this.usable(i);   // never land on a slide that has nothing to show
    cancelAll();
    if (this.cur) { try { this.cur.exit(); } catch (e) { console.error(e); } this.cur.el.style.display = 'none'; }
    try {
      this.enter(i, { id: null, tex: null, state: null });
      if (atEnd && this.cur.stillOnly) this.cur.step = this.cur.steps - 1;
      else if (atEnd && !this.cur.broken) for (let k = 1; k < this.cur.steps; k++) this.cur.setStep(k, true);
    } catch (e) { this.fault(e); }
    this.hud();
  }

  /** Low-power mode (L): 0.75 pixel ratio and no glow pass. Pressing L again restores the normal look. */
  applyLow() {
    this.post.lowPower = this.low;
    this.pixelRatio = this.low ? Math.min(this.prFull, 0.75) : this.prFull;
    this.renderer.setPixelRatio(this.pixelRatio);
    if (this.sections) this.resize();
    else { this.renderer.setSize(this.size.w, this.size.h, false); this.post.setSize(this.size.w * this.pixelRatio, this.size.h * this.pixelRatio); }
  }
  toggleLow() {
    this.low = !this.low; localStorage.setItem('low', this.low ? '1' : '0');
    this.applyLow(); console.warn('low-power mode', this.low ? 'on' : 'off');
  }
  /** The stills player (S) takes the screen: stop drawing and silence the show. */
  pauseForStills() {
    this.paused = true;
    try { this.audio.ac.suspend(); } catch (e) { /* ignore */ }
  }
  /** Back from the stills player at this slide and step. */
  resumeFromStills(id, step) {
    this.paused = false;
    this.audio.unlock().catch(() => {});
    let i = this.sections.findIndex((s) => s.constructor.id === id);
    if (i < 0) i = Math.max(0, this.idx);
    this.busy = false; cancelAll();
    this.jump(i);
    if (this.cur.stillOnly || this.cur.broken) this.cur.step = Math.min(step, this.cur.steps - 1);
    else for (let k = 1; k <= step && k < this.cur.steps; k++) { try { this.cur.setStep(k, true); } catch (e) { this.fault(e); break; } }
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
      if (this.audio.ac.state !== 'running') this.audio.unlock().catch(() => {});   // after a reload, the first press brings sound back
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
      else if (k === 'l' || k === 'L') this.toggleLow();
      else if (k === 'q' || k === 'Q') { const pr = this.pixelRatio > 1 ? 1 : Math.min(2, devicePixelRatio || 1); localStorage.setItem('pr', pr); location.reload(); }
    });
    addEventListener('pointerdown', (e) => {
      if (document.body.classList.contains('ready')) { this.start(0); return; }
      if (this.audio.ac.state !== 'running') this.audio.unlock().catch(() => {});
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
    if (this.cur && !DEV.shot) SAFETY.at(this.cur.constructor.id, this.cur.step, this.cur.constructor.title);
  }
}

// If the show can't even be built here (no WebGL at all), the safety net's stills player takes over.
try { new Show().boot().catch((e) => { console.error(e); window.BOOT_ERROR = String(e && e.stack || e); }); }
catch (e) { console.error(e); window.BOOT_ERROR = String(e && e.stack || e); }

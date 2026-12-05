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
      try { await s.load(); } catch (e) { console.error('load failed', s.constructor.id, e); }
      done++; if (prog) prog.style.width = (100 * done / this.sections.length) + '%';
    }));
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
      this.frame(dt);
      requestAnimationFrame(loop);
    };
    requestAnimationFrame(loop);
    window.READY = true;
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
    this.cur.time = 0; this.cur.step = 0;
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
      this.cur.update(this.cur.time, dt);
      this.post.render(this.cur, this.time);
    }
  }

  /** Fixed-step simulation (for screenshots and ?t=). */
  advance(seconds, fps = 30) {
    const dt = 1 / fps; const n = Math.round(seconds * fps);
    for (let k = 0; k < n; k++) { this.time += dt; tick(dt); if (this.cur) { this.cur.time += dt; this.cur.update(this.cur.time, dt); } }
    if (this.cur) this.post.render(this.cur, this.time);
  }

  capture() {
    const w = this.size.w * this.pixelRatio | 0, h = this.size.h * this.pixelRatio | 0;
    if (!this.capTex || this.capTex.image.width !== w || this.capTex.image.height !== h) {
      if (this.capTex) this.capTex.dispose();
      this.capTex = new THREE.FramebufferTexture(w, h);
      this.capTex.colorSpace = THREE.SRGBColorSpace;
    }
    // re-render the current frame to the default framebuffer, then copy it
    this.post.render(this.cur, this.time);
    this.renderer.copyFramebufferToTexture(this.capTex, new THREE.Vector2(0, 0));
    // hand each section its own copy-safe reference: the next capture overwrites this texture,
    // so incoming sections must not keep it past their entry. (Clone into a RT if you need longer.)
    return this.capTex;
  }

  async next() {
    if (this.busy || !this.cur) return;
    if (this.cur.step < this.cur.steps - 1) { this.cur.setStep(this.cur.step + 1); this.hud(); return; }
    if (this.idx < this.sections.length - 1) await this.go(this.idx + 1);
  }
  prev() {
    if (this.busy || !this.cur) return;
    if (this.cur.step > 0) { this.cur.setStep(this.cur.step - 1, true); this.hud(); return; }
    if (this.idx > 0) this.jump(this.idx - 1, true);
  }
  /** Animated hand-off to section i. */
  async go(i) {
    this.busy = true;
    try {
      const state = await this.cur.leave();
      const tex = this.capture();
      const prevId = this.cur.constructor.id;
      this.cur.exit(); this.cur.el.style.display = 'none';
      this.enter(i, { id: prevId, tex, state });
    } catch (e) { console.error(e); }
    this.busy = false;
  }
  /** Instant jump (back, number keys): no hand-off animation. */
  jump(i, atEnd = false) {
    if (this.busy) return;
    cancelAll();
    if (this.cur) { this.cur.exit(); this.cur.el.style.display = 'none'; }
    this.enter(i, { id: null, tex: null, state: null });
    if (atEnd) for (let k = 1; k < this.cur.steps; k++) this.cur.setStep(k, true);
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
    const prevKeys = ['ArrowLeft', 'ArrowUp', 'PageUp', 'Backspace', 'p'];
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
      else if (/^[1-9]$/.test(k)) { const i = +k - 1; if (i < this.sections.length) this.jump(i); }
      else if (k === '0') this.jump(this.sections.length - 1);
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

// THOUGHT OF THE DAY: "THE PRESS" (rebuilt Dec 2026; English only, a short paragraph).
//
// The idea: a stereotype is a copy of a copy. So every line here is PRINTED live, the way a
// four-colour press prints: cyan, magenta, yellow and black plates arrive one after another, out
// of register (coloured fringes, coarse halftone dots), then slam into register with a thud and
// the line comes up clean white. A scanner bar of light rides down the page over each line as it
// locks. Behind it all, a field of halftone dots breathes and lights up where the bar passes.
// The last line ("Don't die a copy.") arrives as a stack of photocopies that collapse into one
// original.
//
// Entry (seam from the Prayer, which ends on one warm dawn glow, centred): the glow is SCREENED
// into a halftone, the way a press turns a photograph into dots. The four ink plates (cyan,
// magenta, yellow, black), each on its own screen angle (15, 75, 0, 45 degrees, the real ones),
// slide apart from the centre to the four corners, shrinking to a point, and each becomes one
// of the printer's registration marks. Then the press prints the title. From any other slide
// the same thing happens to whatever bright thing was on screen.
// Steps: 0 the title prints (THOUGHT / OF THE DAY) · 1 the title lifts away and the paragraph
// prints line by line (no click per line) · 2 the paragraph steps back, the last line prints huge.
// Text lives in src/content.js -> thought (paragraph wraps itself).
import * as THREE from 'three';
import { Section } from '../../core/section.js';
import { clamp, lerp, smooth, smoother, ease, invLerp } from '../../core/util.js';
import { HeldFrame } from '../_shared/frame.js';
import { Cine } from '../_shared/cine.js';
import './thought.css';

const SHOT = typeof location !== 'undefined' && new URLSearchParams(location.search).has('shot');
const DZ = 10, FOV = 40;
const LINE_GAP = 0.78;
const SPLIT_AT = 0.42, SPLIT_DUR = 0.95, SPLIT = [0, 0.07, 0.14, 0.21];   // plates C, M, Y, K leave the centre
// where each plate lands, as the registration mark it becomes: C top-right, M bottom-left, Y bottom-right, K top-left
const MARK_OF = [1, 2, 3, 0];          // seconds between paragraph lines
const PASS = 0.11, PASS_DUR = 0.55;

const VS = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position, 1.0); }';
const PRINT_FS = /* glsl */`
uniform sampler2D tText; uniform vec4 uP; uniform float uLock, uOp, uAspect, uAmp, uSeed; uniform vec3 uInk;
varying vec2 vUv;
float dots(vec2 fc, float cell, float k){ vec2 g = mod(fc, cell) - cell*0.5; return smoothstep(cell*0.5*k + 0.7, cell*0.5*k - 0.7, length(g)); }
void main(){
  vec4 q = 1.0 - uP;
  vec2 sx = vec2(uAmp/uAspect, uAmp);
  vec2 oc = vec2(-1.0, 0.35)*q.x*sx, om = vec2(1.0, -0.3)*q.y*sx, oy = vec2(0.3, 1.0)*q.z*sx, ok = vec2(-0.2, -1.0)*q.w*sx;
  float c = texture2D(tText, vUv + oc).r*step(0.001, uP.x);
  float m = texture2D(tText, vUv + om).r*step(0.001, uP.y);
  float y = texture2D(tText, vUv + oy).r*step(0.001, uP.z);
  float k = texture2D(tText, vUv + ok).r*step(0.001, uP.w);
  // before it locks, each plate is a coarse halftone (a print, not a screen)
  float ht = mix(1.0, dots(gl_FragCoord.xy + uSeed*7.0, 7.0, 0.95), 1.0 - uLock);
  vec3 col = (vec3(0.1, 0.95, 1.0)*c + vec3(1.0, 0.15, 0.85)*m + vec3(1.0, 0.92, 0.1)*y)*0.62*ht + vec3(0.9)*k*0.35*ht;
  float a = max(max(c, m), max(y, k));
  float all4 = texture2D(tText, vUv).r;
  col = mix(col, uInk*all4, uLock);
  a = mix(a, all4, uLock);
  gl_FragColor = vec4(col*uOp, a*uOp);
}`;
const GHOST_FS = /* glsl */`
uniform sampler2D tText; uniform float uOp; uniform vec3 uTint; varying vec2 vUv;
void main(){ float a = texture2D(tText, vUv).r; gl_FragColor = vec4(uTint*a*uOp, a*uOp); }`;
// the seam: the held frame, screened into four rotated halftone plates that fly to the corners
const SEAM_FS = /* glsl */`
uniform sampler2D tPrev; uniform float uAspect, uScreen, uCell, uOut; uniform vec2 uView;
uniform vec2 uOff0, uOff1, uOff2, uOff3; uniform vec4 uSc;
varying vec2 vUv;
const vec3 C = vec3(0.1, 0.95, 1.0), M = vec3(1.0, 0.18, 0.86), Y = vec3(1.0, 0.92, 0.12), K = vec3(0.86, 0.8, 1.0);
float lum(vec2 s){ if (s.x < 0.0 || s.y < 0.0 || s.x > 1.0 || s.y > 1.0) return 0.0; return clamp(dot(texture2D(tPrev, s).rgb, vec3(0.2126, 0.7152, 0.0722))*1.7, 0.0, 1.0); }
float plate(vec2 off, float sc, float ang){
  vec2 d = vUv - 0.5 - off; d.x *= uAspect; d /= max(sc, 0.001); d.x /= uAspect;
  float L = lum(0.5 + d);
  vec2 fc = gl_FragCoord.xy; float a = radians(ang);
  vec2 g = mat2(cos(a), -sin(a), sin(a), cos(a))*fc;
  float cell = max(uCell*mix(1.0, 0.55, 1.0 - sc), 1.5);
  vec2 q = mod(g, cell) - cell*0.5;
  float r = cell*0.62*sqrt(L);
  return smoothstep(r + 0.75, r - 0.75, length(q))*step(0.02, L);
}
void main(){
  vec3 prev = texture2D(tPrev, vUv).rgb;
  vec3 ink = C*plate(uOff0, uSc.x, 15.0) + M*plate(uOff1, uSc.y, 75.0) + Y*plate(uOff2, uSc.z, 0.0) + K*plate(uOff3, uSc.w, 45.0)*0.7;
  ink *= 0.75*(1.0 - uOut);
  float a = 1.0 - uScreen;
  gl_FragColor = vec4(prev*a + ink*uScreen, a);
}`;
const BG_FS = /* glsl */`
uniform float uT, uScan, uScanOn, uOn; uniform vec2 uView; varying vec2 vUv;
void main(){
  vec2 uv = vUv;
  vec3 base = mix(vec3(0.012, 0.01, 0.03), vec3(0.05, 0.02, 0.07), smoothstep(0.0, 1.0, uv.y));
  base += vec3(0.0, 0.05, 0.07)*smoothstep(0.6, 0.0, uv.x)*0.4 + vec3(0.07, 0.0, 0.05)*smoothstep(0.4, 1.0, uv.x)*0.4;
  // halftone field: dots swell slowly in waves and light up under the scanner
  float cell = uView.y/58.0;
  vec2 fc = gl_FragCoord.xy; vec2 g = mod(fc, cell) - cell*0.5; vec2 id = floor(fc/cell);
  float wave = 0.5 + 0.5*sin(id.x*0.21 + id.y*0.17 - uT*0.9) * sin(id.y*0.13 - uT*0.6);
  float scanD = abs(uv.y - uScan);
  float lit = exp(-scanD*scanD*900.0)*uScanOn;
  float r = cell*(0.08 + 0.12*wave + 0.25*lit);
  float dot = smoothstep(r + 0.8, r - 0.8, length(g));
  vec3 dc = mix(vec3(0.25, 0.2, 0.45), vec3(0.4, 1.0, 1.0), lit);
  vec3 col = base + dc*dot*(0.07 + 0.6*lit);
  // the scanner bar itself: a hard white line with a soft cyan-magenta wash
  col += vec3(1.0)*exp(-scanD*uView.y*0.9)*uScanOn*1.6 + mix(vec3(0.1, 0.9, 1.0), vec3(1.0, 0.2, 0.8), uv.x)*exp(-scanD*40.0)*uScanOn*0.18;
  gl_FragColor = vec4(col*uOn, 1.0);
}`;

/** Draw one line of type on a canvas: white on black, returns texture + aspect. */
function lineTex(text, font, H, spacing = 0) {
  const c = document.createElement('canvas'); const g = c.getContext('2d');
  g.font = font; if ('letterSpacing' in g) g.letterSpacing = spacing + 'px';
  const w = Math.min(4096, Math.ceil(g.measureText(text).width + H * 0.6));
  c.width = w; c.height = H;
  g.fillStyle = '#000'; g.fillRect(0, 0, w, H);
  g.font = font; if ('letterSpacing' in g) g.letterSpacing = spacing + 'px';
  g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, w / 2 + spacing / 2, H * 0.54);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.NoColorSpace; t.anisotropy = 8;
  return { tex: t, aspect: w / H };
}
function wrap(text, font, maxPx) {
  const g = document.createElement('canvas').getContext('2d'); g.font = font;
  const words = text.split(/\s+/); const lines = []; let cur = '';
  for (const w of words) { const nx = cur ? cur + ' ' + w : w; if (g.measureText(nx).width > maxPx && cur) { lines.push(cur); cur = w; } else cur = nx; }
  if (cur) lines.push(cur);
  return lines;
}

export default class Thought extends Section {
  static id = 'thought';
  static title = 'Thought of the Day';

  constructor(ctx) {
    super(ctx);
    this.steps = 3;
    this.post = { bloom: 0.22, bloomThreshold: 0.93, bloomRadius: 0.4, toneMap: 0, exposure: 1, vignette: 0.3, grain: 0.03, saturation: 1.05 };
    this.camera = new THREE.PerspectiveCamera(FOV, ctx.size.aspect, 0.05, 200);
    this.camera.position.set(0, 0, DZ); this.scene.add(this.camera);
    this.scene.background = new THREE.Color(0);
    this.prints = [];
    // printer's registration marks in the corners (pure decoration, no text)
    const mark = '<svg viewBox="0 0 40 40"><circle cx="20" cy="20" r="11" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M20 2v36M2 20h36" stroke="currentColor" stroke-width="1.6"/></svg>';
    this.el.innerHTML = ['tl', 'tr', 'bl', 'br'].map((c) => `<i class="rm rm-${c}">${mark}</i>`).join('');
  }

  async load() {
    await Promise.all([document.fonts.load('400 100px Anton'), document.fonts.load('900 100px Inter'), document.fonts.load('500 100px Inter')]);
    const c = this.ctx.content.thought;
    const H = 2 * DZ * Math.tan(THREE.MathUtils.degToRad(FOV / 2)), W = H * 16 / 9;
    this.H = H; this.W = W;
    // background
    this.bgU = { uT: { value: 0 }, uScan: { value: -1 }, uScanOn: { value: 0 }, uOn: { value: 0 }, uView: { value: new THREE.Vector2(1920, 1080) } };
    const bg = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ uniforms: this.bgU, vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.9999, 1.0); }', fragmentShader: BG_FS, depthWrite: false }));
    bg.frustumCulled = false; bg.renderOrder = -10; this.scene.add(bg);

    const mkPrint = (text, font, worldH, y, opts = {}) => {
      const px = 160; const L = lineTex(text, font.replace(/\d+px/, px + 'px'), Math.round(px * 1.3), (opts.spacing || 0) * px);
      const u = { tText: { value: L.tex }, uP: { value: new THREE.Vector4() }, uLock: { value: 0 }, uOp: { value: 0 }, uAspect: { value: L.aspect }, uAmp: { value: opts.amp || 0.16 }, uSeed: { value: Math.random() * 100 }, uInk: { value: new THREE.Color(opts.ink || '#fff6ea').multiplyScalar(opts.inkBoost || 1) } };
      const m = new THREE.Mesh(new THREE.PlaneGeometry(worldH * L.aspect, worldH), new THREE.ShaderMaterial({ uniforms: u, vertexShader: VS, fragmentShader: PRINT_FS, transparent: true, depthWrite: false, depthTest: false }));
      // never wider than the safe area
      const maxW = W * 0.9; if (worldH * L.aspect > maxW) m.scale.setScalar(maxW / (worldH * L.aspect));
      m.position.set(0, y, 0); m.renderOrder = 5; this.scene.add(m);
      const p = { m, u, t0: Infinity, y, base: m.scale.x, tex: L.tex, aspect: L.aspect, worldH };
      this.prints.push(p); return p;
    };
    // title: THOUGHT / OF THE DAY, set as one tight block
    const t = (c.title || 'Thought of the Day').toUpperCase().split(' ');
    const first = t[0], rest = t.slice(1).join(' ');
    this.title = [mkPrint(first, '400 160px Anton', H * 0.36, H * 0.1, { amp: 0.22, spacing: 0.01 }), mkPrint(rest, '400 160px Anton', H * 0.155, -H * 0.17, { amp: 0.22, spacing: 0.32, ink: '#ffffff' })];
    // fit the second line to the width of the first
    const w0 = this.title[0].m.geometry.parameters.width * this.title[0].m.scale.x;
    const w1 = this.title[1].m.geometry.parameters.width;
    this.title[1].m.scale.setScalar(Math.min(1.6, w0 / w1)); this.title[1].base = this.title[1].m.scale.x;
    // paragraph
    const pf = '900 160px Inter';
    const lineH = H * 0.088;
    const maxPx = (W * 0.84 / lineH) * 160 * 1.3;
    const lines = wrap(c.paragraph, pf, maxPx);
    const gap = lineH * 1.22, top = (lines.length - 1) * gap / 2 + H * 0.03;
    this.para = lines.map((l, i) => mkPrint(l, pf, lineH, top - i * gap, { amp: 0.3, ink: '#f7f1ff' }));
    // the last line and its photocopies
    this.last = mkPrint(c.last.toUpperCase(), '400 160px Anton', H * 0.3, H * 0.04, { amp: 0.12, spacing: 0.01, ink: '#ffffff', inkBoost: 1.25 });
    this.ghosts = [];
    for (let i = 0; i < 7; i++) {
      const u = { tText: { value: this.last.tex }, uOp: { value: 0 }, uTint: { value: new THREE.Color().setHSL((0.5 + i * 0.12) % 1, 0.9, 0.6) } };
      const m = new THREE.Mesh(this.last.m.geometry, new THREE.ShaderMaterial({ uniforms: u, vertexShader: VS, fragmentShader: GHOST_FS, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
      m.renderOrder = 4; this.scene.add(m); this.ghosts.push({ m, u, i });
    }
    this.credit = mkPrint(c.author, '500 160px Inter', H * 0.05, -H * 0.24, { amp: 0.3, spacing: 0.18, ink: '#c9b9ff' });
    this.seamU = { uScreen: { value: 0 }, uCell: { value: 2 }, uOut: { value: 0 }, uSc: { value: new THREE.Vector4(1, 1, 1, 1) },
      uOff0: { value: new THREE.Vector2() }, uOff1: { value: new THREE.Vector2() }, uOff2: { value: new THREE.Vector2() }, uOff3: { value: new THREE.Vector2() } };
    this.seam = new HeldFrame(this.camera, SEAM_FS, this.seamU);
    this.marks = [...this.el.querySelectorAll('.rm')];     // tl, tr, bl, br
    this.cine = new Cine(this.ctx.audio, 'thought', { wet: 0.3 });
  }
  get sound() { return !SHOT && this.ctx.audio.ac.state === 'running'; }

  /** Schedule a print at time t (seconds since enter). */
  print(p, t) { p.t0 = t; if (this.sound) { const d = Math.max(0, t - this.time); for (let i = 0; i < 4; i++) this.cine.tick(d + i * PASS, [2600, 2100, 3100, 1500][i], 0.03); this.cine.impact(d + 3 * PASS + PASS_DUR * 0.8, 0.28); } }

  enter(from) {
    this.el.style.display = '';
    this.ctx.audio.bus('thought').gain.value = 1;
    this.prints.forEach((p) => { p.t0 = Infinity; });
    this.paraOut = Infinity; this.titleOut = Infinity; this.lastIn = Infinity;
    const had = this.seam.hold(this.ctx.renderer, from && from.tex);
    this.seamT = had ? 0 : -10;
    this.marksOn = had ? 0 : 4; this.marks.forEach((m) => m.classList.toggle('on', !had));
    const t0 = had ? 1.75 : 0.3;
    this.bgIn = had ? 1.15 : 0;
    this.title.forEach((p, i) => this.print(p, t0 + i * 0.35));
    if (this.sound) {
      this.padStop?.(0.3); this.padStop = this.cine.pad([130.8, 196, 246.9, 329.6], 0.03, 1300);
      if (had) {
        this.cine.shimmer(0.05, 261.6, 1.6, 0.035);                          // the light being screened
        SPLIT.forEach((d, i) => this.cine.tick(SPLIT_AT + d + SPLIT_DUR, [2600, 2100, 3100, 1500][i], 0.05));   // each plate pins its corner
        this.cine.impact(SPLIT_AT + SPLIT_DUR + 0.24, 0.22);                  // the sheet is registered
      }
    }
    this.el.classList.remove('th-out'); this.el.classList.add('th-in');
  }

  setStep(i, instant = false) {
    this.step = i;
    const t = this.time;
    if (instant) {
      this.endSeam(); this.bgIn = -5;
      this.title.forEach((p) => { p.t0 = t - 10; });
      this.titleOut = i >= 1 ? t - 10 : Infinity;
      this.para.forEach((p) => { p.t0 = i >= 1 ? t - 10 : Infinity; });
      this.paraOut = i >= 2 ? t - 10 : Infinity;
      this.lastIn = i >= 2 ? t - 10 : Infinity; this.last.t0 = this.lastIn; this.credit.t0 = i >= 2 ? t - 10 : Infinity;
      return;
    }
    if (i === 1) {
      this.titleOut = t; if (this.sound) this.cine.whoosh(0, 0.9, 0, 0, 0.3);
      this.para.forEach((p, k) => this.print(p, t + 0.55 + k * LINE_GAP));
    }
    if (i === 2) {
      this.paraOut = t; this.lastIn = t + 0.4;
      this.print(this.last, t + 1.0); this.print(this.credit, t + 2.4);
      if (this.sound) { this.cine.riser(0, 1.0); this.cine.impact(1.6, 1.1); this.cine.shimmer(1.7, 196, 4, 0.05); }
    }
  }
  hurry() {
    const t = this.time, list = this.step === 0 ? this.title : this.step === 1 ? this.para : [this.last, this.credit];
    const pending = list.some((p) => t < p.t0 + 3 * PASS + PASS_DUR);
    if (!pending) return false;
    list.forEach((p) => { p.t0 = Math.min(p.t0, t - 3); });
    if (this.step === 2) this.lastIn = Math.min(this.lastIn, t - 3);
    this.endSeam(); this.bgIn = Math.min(this.bgIn, t - 3);
    return true;
  }
  endSeam() { this.seam.release(); this.seamT = -10; this.marksOn = 4; this.marks.forEach((m) => m.classList.add('on')); }

  /** The dawn glow becomes print: screened, separated, pinned to the corners. */
  seamUpdate(t) {
    if (!this.seam.active) return;
    this.seam.fit();
    const k = t - this.seamT, U = this.seamU, A = this.camera.aspect;
    U.uScreen.value = smoother(invLerp(0.0, 0.5, k));
    U.uCell.value = lerp(1.5, this.seam.u.uView.value.y * 0.0105, smooth(invLerp(0.05, 0.6, k)));
    const mx = 0.5 - 5.1 / (100 * A), my = 0.5 - 0.051;       // mark centres: 3vh + half a 4.2vh mark from each edge
    const corners = [[-mx, my], [mx, my], [-mx, -my], [mx, -my]];   // tl, tr, bl, br (uv offsets from centre)
    const sc = [0, 0, 0, 0];
    SPLIT.forEach((d, i) => {
      const e = ease.glide(invLerp(SPLIT_AT + d, SPLIT_AT + d + SPLIT_DUR, k));
      const [cx, cy] = corners[MARK_OF[i]];
      // a slight curve: each plate swings out wide before it settles, like a sheet sliding off a stack
      const bow = Math.sin(e * Math.PI) * 0.06;
      U['uOff' + i].value.set(cx * e + cy * bow * 0.6, cy * e - cx * bow * 0.6);
      sc[i] = lerp(1, 0.11, Math.pow(e, 0.8));
      if (e >= 1 && this.marksOn <= i) { this.marksOn = i + 1; this.marks[MARK_OF[i]].classList.add('on'); }
    });
    U.uSc.value.set(sc[0], sc[1], sc[2], sc[3]);
    U.uOut.value = smooth(invLerp(SPLIT_AT + SPLIT_DUR + 0.1, SPLIT_AT + SPLIT_DUR + 0.6, k));
    if (U.uOut.value >= 1) this.seam.release();
  }

  update(t, dt) {
    this.seamUpdate(t);
    const pr = this.ctx.show.pixelRatio;
    this.bgU.uT.value = t; this.bgU.uView.value.set(this.ctx.size.w * pr, this.ctx.size.h * pr);
    this.bgU.uOn.value = smooth(invLerp(this.bgIn, this.bgIn + 1, t));
    // the scanner rides over whichever line printed last
    let scanY = -1, scanOn = 0;
    for (const p of this.prints) {
      const pt = t - p.t0;
      if (pt < -0.0001) { p.u.uOp.value = 0; p.u.uP.value.set(0, 0, 0, 0); p.u.uLock.value = 0; continue; }
      const pass = (i) => ease.land(clamp((pt - i * PASS) / PASS_DUR));
      p.u.uP.value.set(pass(0), pass(1), pass(2), pass(3));
      const lockT = 3 * PASS + PASS_DUR;
      p.u.uLock.value = smooth(invLerp(lockT - 0.08, lockT + 0.12, pt));
      p.u.uOp.value = smooth(pt * 6);
      const s = 1 + 0.08 * (1 - ease.silk(clamp(pt / (lockT + 0.2)))) - 0.02 * Math.exp(-Math.max(0, pt - lockT) * 10) * (pt > lockT ? 1 : 0);
      p.m.scale.setScalar(p.base * s);
      if (pt > 0 && pt < lockT + 0.4) {
        const v = this.camera.position; void v;
        scanY = 0.5 + p.m.position.y / this.H; scanOn = Math.sin(Math.PI * clamp(pt / (lockT + 0.4)));
      }
    }
    this.bgU.uScan.value = scanY; this.bgU.uScanOn.value = scanOn;

    // title lifts away into depth when the paragraph starts
    const to = smoother(invLerp(0, 0.9, t - this.titleOut));
    this.title.forEach((p, i) => { p.m.position.set(0, (i ? -this.H * 0.17 : this.H * 0.1) + to * this.H * 0.6, -to * 6); if (to > 0) p.u.uOp.value *= 1 - to; });
    // paragraph steps back for the last line
    const po = smoother(invLerp(0, 1.0, t - this.paraOut));
    this.para.forEach((p) => { p.m.position.z = -po * 5; p.m.position.y = p.y + po * this.H * 0.04; if (po > 0) p.u.uOp.value *= 1 - po * 0.86; });
    // photocopies of the last line collapse into it
    const gk = t - this.lastIn;
    this.ghosts.forEach((g) => {
      const k = ease.silk(clamp((gk - g.i * 0.06) / 0.9));
      const a = (g.i / 7) * Math.PI * 2;
      g.m.position.set(Math.cos(a) * (1 - k) * this.H * 0.35, this.last.y + Math.sin(a) * (1 - k) * this.H * 0.2, -(g.i + 1) * 1.2 * (1 - k));
      g.m.scale.setScalar(this.last.base * (1 + 0.12 * (1 - k)));
      g.u.uOp.value = gk < 0 ? 0 : 0.5 * (1 - smooth(invLerp(0.75, 1.1, gk))) * smooth(gk * 4);
    });

    // camera breathes
    this.camera.position.set(Math.sin(t * 0.13) * 0.18, Math.cos(t * 0.11) * 0.1, DZ + Math.sin(t * 0.07) * 0.15);
    this.camera.lookAt(0, 0, -2);
  }

  async leave() {
    // the sheet is pulled taut for the next slide to tear: a small push in and a breath of tension
    this.el.classList.add('th-out');
    await this.ctx.anim(0.6, (k) => { this.camera.position.z = DZ - k * 0.5; }, ease.silk);
    return null;
  }
  exit() { this.padStop?.(1); this.padStop = null; if (this.sound) this.ctx.audio.fade('thought', 0, 1); this.el.style.display = 'none'; }
  resize(w, h) { super.resize(w, h); this.seam?.fit(); }
}

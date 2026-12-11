// THOUGHT OF THE DAY: "LIGHT LINE" (Dec 2026). Built to carry ANY quote, short or long.
//
// The text comes from src/content.js -> thought:
//   quote   the whole quote, as plain text. Wrap a word in *stars* to set it in gold italic.
//   author  the credit line.          role  optional second credit line (e.g. "Scientist").
//   (older content with `paragraph` + `last` still works: they are joined into one quote.)
// Nothing else in this file needs to change when the quote does: the type sizes itself to fit,
// and a long quote is split into pages at sentence ends (one click per page).
//
//   seam in  the prayer's warm dawn glow is cut into eight aperture blades that swing open past
//            the camera (shared Aperture, _shared/exits.js) onto a deep space of slow-moving light
//            (warm bronze = the past).
//   step 0   THOUGHT / of the Day rises letter by letter under a sculpted bronze quotation mark.
//   step 1+  one page of the quote each. Words rise line by line out of hidden masks; the mark
//            glides to sit above the text. Page by page the light shifts from warm bronze (past) to
//            clear daylight blue (future).
//   last     after the last word, a line of light draws and the author is credited under it.
//   polish  calm layers that carry the look without competing with the words: a fan of soft light
//           rays behind the mark, a thin horizon of light under the text with a glint that travels
//           along it, hairline corner marks that frame the screen like a film title, and a slow
//           sheen of light that passes across the finished quote every few seconds.
// Text is DOM (razor-sharp on a projector, never bloomed); the depth, light and the mark are WebGL.
import * as THREE from 'three';
import { Section } from '../../core/section.js';
import { clamp, lerp, smooth, ease, invLerp, rng, damp } from '../../core/util.js';
import { Cine } from '../_shared/cine.js';
import { Aperture } from '../_shared/exits.js';
import { envMap, fitFov } from '../_shared/stage3d.js';
import './quote.css';

const SHOT = typeof location !== 'undefined' && new URLSearchParams(location.search).has('shot');
const PAGE_WORDS = 26;          // a page never holds more words than this (unless one sentence is longer)
const ONE_PAGE_MAX = 34;        // a quote this short always stays on one page
const MARK_Z = 0.6;             // depth the quotation mark floats at
const SEAM = { title: 1.0 };      // the title starts rising as the aperture blades clear the centre

const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const wc = (s) => s.split(/\s+/).filter(Boolean).length;

/** The quote as one string, whatever shape content.thought has. */
function readQuote(c) {
  const raw = c.quote || [c.paragraph, c.last].filter(Boolean).join(' ');
  return raw.replace(/\s+/g, ' ').trim().replace(/^["“”‘’']+|["“”‘’']+$/g, '').trim();
}

/** Split a quote into pages: whole sentences, at most PAGE_WORDS words a page where possible. */
function paginate(q) {
  if (wc(q) <= ONE_PAGE_MAX) return [q];
  let sents = (q.match(/[^.!?]+[.!?]+["'”’)\]]*|[^.!?]+$/g) || [q]).map((s) => s.trim()).filter(Boolean);
  // a very long sentence is split at the comma or semicolon nearest its middle
  sents = sents.flatMap((s) => {
    if (wc(s) <= PAGE_WORDS + 4) return [s];
    const mid = s.length / 2; let best = -1;
    for (const m of s.matchAll(/[,;:—–]\s/g)) if (best < 0 || Math.abs(m.index - mid) < Math.abs(best - mid)) best = m.index;
    return best > 0 ? [s.slice(0, best + 1).trim(), s.slice(best + 1).trim()] : [s];
  });
  const total = sents.reduce((a, s) => a + wc(s), 0);
  const target = total / Math.ceil(total / PAGE_WORDS);   // balance the pages
  const pages = []; let cur = [], n = 0;
  for (const s of sents) {
    const w = wc(s);
    if (cur.length && (n + w > PAGE_WORDS || n >= target * 0.9)) { pages.push(cur.join(' ')); cur = []; n = 0; }
    cur.push(s); n += w;
  }
  if (cur.length) pages.push(cur.join(' '));
  return pages;
}

/** Words as masked spans; *word* becomes gold italic. */
function wordsHtml(text) {
  let em = false;
  return text.split(/\s+/).filter(Boolean).map((w) => {
    let open = false, close = false;
    if (w.startsWith('*')) { open = true; w = w.slice(1); }
    if (/\*[.,;:!?'"”’)]*$/.test(w)) { close = true; w = w.replace(/\*([.,;:!?'"”’)]*)$/, '$1'); }
    if (open) em = true;
    const cls = em ? 'qd-w em' : 'qd-w';
    if (close) em = false;
    return `<span class="${cls}"><span class="qd-wi">${esc(w)}</span></span>`;
  }).join(' ');
}

/** Base type size (as a fraction of screen height) from how much there is to read. */
function baseSize(text) {
  const n = text.replace(/\*/g, '').length;
  if (n <= 28) return 0.1;
  if (n <= 60) return 0.084;
  if (n <= 100) return 0.072;
  if (n <= 150) return 0.062;
  return 0.054;
}

/** A sculpted opening quotation mark ("), extruded, about 1.75 units tall. */
function markGeometry() {
  const s = new THREE.Shape();
  const a0 = Math.atan2(0.36, 0.35);
  s.moveTo(Math.cos(a0) * 0.5, Math.sin(a0) * 0.5);
  s.absarc(0, 0, 0.5, a0, -Math.PI, true);                 // round the ball: right, bottom, left
  s.bezierCurveTo(-0.52, 0.6, -0.2, 1.05, 0.38, 1.2);     // outer edge of the tail up to its tip
  s.quadraticCurveTo(0.5, 1.22, 0.47, 1.12);               // round the tip
  s.bezierCurveTo(0.12, 1.02, -0.04, 0.72, Math.cos(a0) * 0.5, Math.sin(a0) * 0.5);   // inner edge, meeting the ball smoothly
  const g = new THREE.ExtrudeGeometry(s, { depth: 0.34, curveSegments: 28, bevelEnabled: true, bevelThickness: 0.08, bevelSize: 0.03, bevelSegments: 6 });
  g.translate(0, -0.36, -0.17); g.computeVertexNormals();
  return g;
}

const FIELD_FS = /* glsl */`
uniform float uT, uMix, uLift; varying vec2 vUv;
float h21(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x*p.y); }
float n2(vec2 x){ vec2 i = floor(x), f = fract(x); f = f*f*(3.0 - 2.0*f);
  return mix(mix(h21(i), h21(i + vec2(1, 0)), f.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), f.x), f.y); }
float fbm(vec2 p){ float a = 0.5, s = 0.0; for (int i = 0; i < 5; i++){ s += a*n2(p); p = p*2.03 + 17.1; a *= 0.5; } return s; }
void main(){
  vec2 p = (vUv - 0.5)*vec2(3.6, 2.0);
  vec2 w = vec2(fbm(p*1.3 + vec2(uT*0.025, 0.0)), fbm(p*1.3 + vec2(5.2, -uT*0.02)));
  float n = fbm(p*1.1 + w*1.6 + vec2(-uT*0.012, uT*0.008));
  float silk = smoothstep(0.35, 0.95, n);
  vec3 pastLo = vec3(0.030, 0.017, 0.008), pastHi = vec3(0.95, 0.52, 0.20);
  vec3 futLo  = vec3(0.006, 0.020, 0.040), futHi  = vec3(0.30, 0.66, 1.00);
  vec3 midLo = vec3(0.028, 0.012, 0.022), midHi = vec3(0.95, 0.42, 0.40);
  float a = smoothstep(0.0, 0.55, uMix), b = smoothstep(0.45, 1.0, uMix);
  vec3 lo = mix(mix(pastLo, midLo, a), futLo, b), hi = mix(mix(pastHi, midHi, a), futHi, b);
  vec3 col = lo + hi*silk*silk*0.75 + hi*smoothstep(0.55, 0.75, n)*0.06;
  // a slow diagonal shaft of light
  vec2 q = vUv - vec2(0.18 + 0.05*sin(uT*0.07), 1.05);
  float shaft = exp(-abs(dot(q, normalize(vec2(0.82, 0.57))))*9.0)*smoothstep(1.3, 0.1, length(q));
  col += hi*shaft*0.10;
  // keep the middle dark: the words live there
  float d = length((vUv - vec2(0.5, 0.5))*vec2(1.5, 1.0));
  col *= (0.22 + 0.78*smoothstep(0.12, 0.78, d))*uLift;
  gl_FragColor = vec4(col, 1.0);
}`;

const PLANE_VS = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position, 1.0); }';

// soft rays fanning up and out from behind the quotation mark (kept off the text below it)
const RAYS_FS = /* glsl */`
uniform float uT, uOn; uniform vec3 uCol; varying vec2 vUv;
void main(){
  vec2 p = (vUv - 0.5)*8.0; float r = length(p), a = atan(p.y, p.x);
  float s = sin(a*7.0 + uT*0.11)*0.5 + sin(a*13.0 - uT*0.07)*0.3 + sin(a*3.0 + uT*0.05)*0.2;
  float rays = smoothstep(0.15, 0.95, s*0.5 + 0.5);
  float fall = exp(-r*0.85)*smoothstep(0.25, 0.9, r)*smoothstep(4.0, 2.0, r);
  float up = pow(clamp(p.y/max(r, 1e-3)*0.5 + 0.5, 0.0, 1.0), 2.4);   // strongest straight up, gone below
  gl_FragColor = vec4(uCol*rays*fall*up*uOn*0.3, 1.0);
}`;

// a thin horizon of light: hairline core, soft glow, a glint that travels along it
const HORIZON_FS = /* glsl */`
uniform float uT, uOn, uGlint; uniform vec3 uCol; varying vec2 vUv;
void main(){
  float v = (vUv.y - 0.5)*6.0, u = vUv.x;
  float ends = smoothstep(0.0, 0.32, u)*smoothstep(1.0, 0.68, u);
  float core = exp(-abs(v)*90.0), glow = exp(-abs(v)*7.0)*0.16, haze = exp(-abs(v)*1.6)*0.035;
  float g = exp(-pow((u - uGlint)*7.0, 2.0));
  float line = (core*(0.55 + 1.3*g) + glow*(0.6 + 1.6*g) + haze)*ends;
  gl_FragColor = vec4(uCol*line*uOn, 1.0);
}`;

/** The palette's bright colour at a point on the past (0) to future (1) journey. */
const PAST_HI = new THREE.Color(1.0, 0.64, 0.32), MID_HI = new THREE.Color(1.0, 0.56, 0.5), FUT_HI = new THREE.Color(0.48, 0.74, 1.0);
function hiAt(m, out) { return out.copy(PAST_HI).lerp(MID_HI, smooth(m / 0.55)).lerp(FUT_HI, smooth((m - 0.45) / 0.55)); }
const SHEEN_TXT = [[248, 242, 230], [255, 214, 150]], SHEEN_EM = [[255, 213, 154], [255, 246, 228]];   // [base, lit]
const SHEEN = { every: 9, pass: 3.0, width: 0.13, after: 3 };   // a slow sheen crosses the finished quote every 9 s, never in the first 3 s of the read

export default class Thought extends Section {
  static id = 'thought';
  static title = 'Thought of the Day';

  constructor(ctx) {
    super(ctx);
    const c = ctx.content.thought || {};
    this.quote = readQuote(c);
    this.pages = paginate(this.quote);
    this.steps = 1 + this.pages.length;
    // no bloom: on some GPUs it blew the mark's highlights into a hard white square; the soft light here is all drawn by shaders
    this.post = { bloom: 0, bloomThreshold: 1.25, bloomRadius: 0.55, toneMap: 1, exposure: 1.0, vignette: 0.34, grain: 0.03, saturation: 1.0 };
    this.camera = new THREE.PerspectiveCamera(40, ctx.size.aspect, 0.1, 200);
    this.camera.position.set(0, 0, 10);
    this.scene.add(this.camera);
    this.scene.background = new THREE.Color(0x030406);

    const title = (c.title || 'Thought of the Day').trim();
    const [t1, ...rest] = title.split(/\s+/);
    const letters = (s) => [...s].map((ch) => ch === ' ' ? ' ' : `<span class="qd-l"><span class="qd-li">${esc(ch)}</span></span>`).join('');
    const kicker = ctx.content.className ? `${ctx.content.className} · ${title}` : title;
    this.el.innerHTML = `<div class="qd">
      <div class="qd-cover"><div class="qd-ck">${esc(ctx.content.className ? ctx.content.className + ' Assembly' : '')}</div>
        <div class="qd-t1">${letters(t1)}</div><div class="qd-t2">${letters(rest.join(' '))}</div></div>
      <div class="qd-head">${esc(kicker)}</div>
      <div class="qd-body"><p class="qd-quote"></p>
        <div class="qd-by"><i class="qd-rule"></i><div class="qd-name">${esc(c.author || '')}</div>${c.role ? `<div class="qd-role">${esc(c.role)}</div>` : ''}</div></div>
      <div class="qd-count"></div>
      <div class="qd-frame"><i class="tl"></i><i class="tr"></i><i class="bl"></i><i class="br"></i></div></div>`;
    const $ = (s) => this.el.querySelector(s);
    this.dom = { root: $('.qd'), cover: $('.qd-cover'), ck: $('.qd-ck'), t1: $('.qd-t1'), head: $('.qd-head'), body: $('.qd-body'), quote: $('.qd-quote'),
      by: $('.qd-by'), rule: $('.qd-rule'), name: $('.qd-name'), role: $('.qd-role'), count: $('.qd-count'), frame: $('.qd-frame') };
    this.titleL = [...this.el.querySelectorAll('.qd-li')].map((el, k) => ({ el, d: k * 0.055 }));
    this.hasAuthor = !!(c.author || c.role);
    this.time = 0;
    this.resetState();
  }

  async load() {
    try { await Promise.all(['900 100px "Playfair Display"', 'italic 400 100px "Playfair Display"', '500 100px "Playfair Display"', '400 100px "Cormorant Garamond"', 'italic 400 100px "Cormorant Garamond"'].map((f) => document.fonts.load(f))); } catch (e) { /* fonts fall back */ }
    const S = this.scene, r = this.ctx.renderer;
    S.environment = envMap(r); S.environmentIntensity = 1.1;

    // ---- the field of light behind everything
    this.fieldU = { uT: { value: 0 }, uMix: { value: 0 }, uLift: { value: 1 } };
    const field = new THREE.Mesh(new THREE.PlaneGeometry(80, 45), new THREE.ShaderMaterial({
      uniforms: this.fieldU, depthWrite: false, fog: false,
      vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position, 1.0); }',
      fragmentShader: FIELD_FS,
    }));
    field.position.z = -30; S.add(field);

    // ---- drifting motes in depth (parallax with the camera's slow drift)
    const rr = rng(7), N = 1400, P = new Float32Array(N * 3), A = new Float32Array(N);
    for (let i = 0; i < N; i++) { P[i * 3] = (rr() - 0.5) * 34; P[i * 3 + 1] = (rr() - 0.5) * 20; P[i * 3 + 2] = -24 + rr() * 30; A[i] = rr(); }
    const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(P, 3)); pg.setAttribute('aS', new THREE.BufferAttribute(A, 1));
    this.uPx = { value: 800 };
    this.motesU = { uT: this.fieldU.uT, uMix: this.fieldU.uMix, uPx: this.uPx, uOn: { value: 1 } };
    const motes = new THREE.Points(pg, new THREE.ShaderMaterial({
      uniforms: this.motesU, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false,
      vertexShader: `uniform float uT, uPx; attribute float aS; varying float vA;
        void main(){ vec3 p = position; p.y = mod(p.y + 10.0 + uT*(0.04 + aS*0.07), 20.0) - 10.0; p.x += sin(uT*0.2 + aS*30.0)*0.4;
          vec4 mv = modelViewMatrix*vec4(p, 1.0); gl_PointSize = max(1.2, (0.02 + aS*0.035)*uPx/max(0.5, -mv.z));
          vA = (0.25 + 0.75*aS)*smoothstep(36.0, 8.0, -mv.z)*smoothstep(1.5, 4.0, -mv.z)*(0.6 + 0.4*sin(uT*0.8 + aS*40.0)); gl_Position = projectionMatrix*mv; }`,
      fragmentShader: `uniform float uMix, uOn; varying float vA;
        void main(){ float d = length(gl_PointCoord - 0.5); float a = smoothstep(0.5, 0.0, d)*vA*uOn;
          vec3 c = mix(mix(vec3(1.0, 0.72, 0.42), vec3(1.0, 0.66, 0.62), smoothstep(0.0, 0.55, uMix)), vec3(0.62, 0.84, 1.0), smoothstep(0.45, 1.0, uMix));
          gl_FragColor = vec4(c*a*0.55, 1.0); }`,
    }));
    motes.frustumCulled = false; S.add(motes);

    // ---- light rays behind the mark, and a horizon of light under the text
    this.hiCol = new THREE.Color();
    this.raysU = { uT: this.fieldU.uT, uOn: { value: 0 }, uCol: { value: new THREE.Color() } };
    this.rays = new THREE.Mesh(new THREE.PlaneGeometry(8, 8), new THREE.ShaderMaterial({
      uniforms: this.raysU, vertexShader: PLANE_VS, fragmentShader: RAYS_FS,
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false,
    }));
    this.rays.frustumCulled = false; S.add(this.rays);
    this.horizonU = { uT: this.fieldU.uT, uOn: { value: 0 }, uGlint: { value: 0.5 }, uCol: { value: new THREE.Color() } };
    this.horizon = new THREE.Mesh(new THREE.PlaneGeometry(40, 6), new THREE.ShaderMaterial({
      uniforms: this.horizonU, vertexShader: PLANE_VS, fragmentShader: HORIZON_FS,
      transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false,
    }));
    this.horizon.position.z = -8; this.horizon.frustumCulled = false; S.add(this.horizon);
    this.horizonY = 0.8; this.horizonYGoal = 0.8;     // screen height (0 top .. 1 bottom) of the line

    // ---- the quotation mark: two sculpted, polished commas
    this.markMat = new THREE.MeshPhysicalMaterial({ color: 0xc8955a, metalness: 1, roughness: 0.14, clearcoat: 1, clearcoatRoughness: 0.06, emissive: 0x2a1404, emissiveIntensity: 1 });
    this.pastCol = new THREE.Color(0xd09a58); this.futCol = new THREE.Color(0xbdd3ea);
    this.pastEm = new THREE.Color(0x2a1404); this.futEm = new THREE.Color(0x0a1a2c);
    this.midCol = new THREE.Color(0xe2a493); this.midEm = new THREE.Color(0x2a0e10);
    const mg = markGeometry();
    this.mark = new THREE.Group();
    for (const x of [-0.6, 0.6]) { const m = new THREE.Mesh(mg, this.markMat); m.position.x = x; this.mark.add(m); }
    S.add(this.mark);
    this.markPos = new THREE.Vector3(0, 2, MARK_Z); this.markGoal = new THREE.Vector3(0, 2, MARK_Z); this.markScale = 0.62;
    this.anchor = { x: 0.5, y: 0.25 };            // screen point (0..1, from top-left) the mark sits on

    // light: a key from above-left, a rim that slowly sweeps glints across the mark
    S.add(new THREE.AmbientLight(0xffffff, 0.08));
    const key = new THREE.DirectionalLight(0xfff1dd, 1.6); key.position.set(-4, 6, 8); S.add(key);
    this.rim = new THREE.PointLight(0xffd59a, 14, 12, 1.6); this.rim.position.set(3, 1, 3); S.add(this.rim);

    // ---- seam in: the prayer's dawn glow is cut into aperture blades that swing open past the camera
    this.aperture = new Aperture(this.camera, { invAces: true });

    this.cine = new Cine(this.ctx.audio, 'thought', { wet: 0.38 });
    this.update(0, 0);
  }
  get sound() { return !SHOT && this.ctx.audio.ac.state === 'running'; }

  resetState() {
    const I = Infinity;
    Object.assign(this, { tEnter: -I, tTitle: I, tTitleOut: I, page: -1, tPage: I, tOut: I, pendingPage: -1, revealEnd: 0, tAuthor: I, stepT: 0, words: [], needLayout: false, mix: 0, mixGoal: 0 });
  }

  // ---------------------------------------------------------------- steps
  enter(from) {
    this.el.style.display = ''; this.dom.root.classList.remove('out');
    this.ctx.audio.bus('thought').gain.value = 1;
    this.resetState();
    const t = this.time;
    const had = !!(from && from.tex);
    if (had) this.aperture.start(this.ctx.renderer, from.tex, { delay: 0.1, flare: 0.35, open: 1.5 });
    else this.aperture.release();
    this.tEnter = t;
    this.tTitle = t + (had ? SEAM.title : 0.3);
    this.dom.quote.innerHTML = ''; this.setCount(-1);
    this.mix = 0; this.mixGoal = 0;
    this.anchorTo(this.dom.ck, 'title');
    this.page = -1; this.placeHorizon(); this.horizonY = this.horizonYGoal;
    this.markPos.copy(this.markGoal).add(new THREE.Vector3(0, -0.6, -3));
    this.camPush = 0;
    if (this.sound) {
      this.cine.whoosh(0.05, 1.3, -0.5, 0.5, 0.22);
      this.cine.shimmer(0.9, 220, 4, 0.04);
      this.padStop?.(0.3); this.padStop = this.cine.pad([110, 164.8, 220, 329.6], 0.022, 1100);
      this.titleL.forEach((L, i) => { if (i % 2 === 0) this.cine.tick(this.tTitle - t + L.d + 0.3, 1900 + i * 35, 0.02); });
    }
  }

  setStep(i, instant = false) {
    this.step = i;
    const t = this.time;
    if (instant) {
      this.aperture.release(); this.tEnter = t - 30;
      this.tTitle = t - 30; this.tTitleOut = i >= 1 ? t - 30 : Infinity;
      if (i >= 1) { this.showPage(i - 1, t - 30); } else { this.page = -1; this.dom.quote.innerHTML = ''; this.setCount(-1); this.anchorTo(this.dom.ck, 'title'); this.tAuthor = Infinity; }
      this.mix = this.mixGoal = this.mixFor(i);
      if (i === 0) this.placeHorizon();
      this.horizonY = this.horizonYGoal;
      this.markPos.copy(this.markGoal);
      this.stepT = t - 30;
      return;
    }
    this.stepT = t;
    this.mixGoal = this.mixFor(i);
    if (i === 0) { this.setStep(0, true); return; }
    if (this.tTitleOut === Infinity) { this.tTitleOut = t; if (this.tTitle > t) this.tTitle = t - 30; }
    // the old page (if any) leaves, then the new one builds
    this.tOut = this.page >= 0 ? t : Infinity;
    this.pendingPage = i - 1; this.tPending = t + (this.page >= 0 ? 0.42 : 0.35);
    if (this.sound) {
      this.cine.whoosh(0, 0.9, 0.3, -0.3, 0.16);
      this.cine.impact(0.45, 0.32); this.cine.shimmer(0.55, i % 2 ? 196 : 246.9, 3.5, 0.035);
    }
  }
  mixFor(i) { return i <= 0 ? 0 : this.pages.length === 1 ? 0.7 : lerp(0.25, 1, (i - 1) / (this.pages.length - 1)); }

  /** Put page k on screen; its words start rising at time t0. */
  showPage(k, t0) {
    this.page = k; this.tOut = Infinity; this.pendingPage = -1;
    const text = this.pages[k];
    const q = this.dom.quote;
    q.innerHTML = wordsHtml(text);
    q.dataset.size = baseSize(text.replace(/\*/g, ''));
    this.words = [...q.querySelectorAll('.qd-w')].map((el) => ({ el, inner: el.firstChild, d: 0, em: el.classList.contains('em') }));
    this.tPage = t0;
    this.isLast = k === this.pages.length - 1;
    this.tAuthor = Infinity;
    this.setCount(k);
    this._settled = false;            // the new words must be settled visible too (a hurried page rebuilds its words)
    this.dom.by.style.display = this.isLast && this.hasAuthor ? '' : 'none';
    this.needLayout = true;
    this.layout();
  }

  /** Size the type to fit, find the lines, time each word, and move the mark above the text. */
  layout() {
    if (this.el.style.display === 'none' || !this.words.length) return;
    const H = window.innerHeight || this.ctx.size.h;
    const q = this.dom.quote;
    let px = +q.dataset.size * H;
    q.style.fontSize = px.toFixed(1) + 'px';
    for (let n = 0; n < 12 && q.offsetHeight > H * 0.5 && px > H * 0.036; n++) { px *= 0.93; q.style.fontSize = px.toFixed(1) + 'px'; }
    if (!q.offsetHeight) return;          // not laid out yet: try again next frame
    // lines: words that share a top edge; each line starts 0.2 s after the one above
    let line = -1, top = -1e9, inLine = 0;
    for (const w of this.words) {
      const y = w.el.offsetTop;
      if (y > top + 4) { line++; top = y; inLine = 0; }
      w.d = line * 0.24 + inLine * 0.045; inLine++;
    }
    const qw = q.offsetWidth || 1, qh = q.offsetHeight || 1;
    for (const w of this.words) w.x = (w.el.offsetLeft + w.el.offsetWidth / 2) / qw + 0.18 * (w.el.offsetTop / qh);
    const last = this.words[this.words.length - 1];
    this.revealEnd = this.tPage + (last ? last.d : 0) + 0.95;
    this.tAuthor = this.isLast && this.hasAuthor ? this.revealEnd + 0.25 : Infinity;
    this.anchorTo(q, 'quote');
    this.placeHorizon();
    this.needLayout = false;
  }

  /** The quotation mark sits centred just above this element. */
  anchorTo(el, kind) {
    const r = el.getBoundingClientRect();
    const W = window.innerWidth || this.ctx.size.w, H = window.innerHeight || this.ctx.size.h;
    if (!r.height) { this.anchor = kind === 'title' ? { x: 0.5, y: 0.27 } : { x: 0.5, y: 0.2 }; }
    else this.anchor = { x: (r.left + r.width / 2) / W, y: Math.max(0.1, (r.top - H * (kind === 'title' ? 0.105 : 0.1)) / H) };
    this.markScale = kind === 'title' ? 0.62 : 0.5;
    this.markGoalFromAnchor();
  }
  markGoalFromAnchor() {
    const cam = this.camera;
    cam.updateMatrixWorld();
    const v = new THREE.Vector3(this.anchor.x * 2 - 1, -(this.anchor.y * 2 - 1), 0.5).unproject(cam);
    const dir = v.sub(cam.position).normalize();
    const k = (MARK_Z - cam.position.z) / dir.z;
    this.markGoal.copy(cam.position).addScaledVector(dir, k);
  }

  /** The horizon sits a little under whatever text is on screen, never through it. */
  placeHorizon() {
    const H = window.innerHeight || this.ctx.size.h;
    const els = this.page >= 0 ? [this.dom.quote, ...(this.isLast && this.hasAuthor ? [this.dom.by] : [])] : [this.dom.cover];
    let bottom = 0;
    for (const el of els) { const r = el.getBoundingClientRect(); if (r.height) bottom = Math.max(bottom, r.bottom); }
    // the author block is hidden until it draws in, but it still takes its space
    if (this.page >= 0 && this.isLast && this.hasAuthor) bottom += this.dom.by.offsetHeight ? 0 : H * 0.12;
    this.horizonYGoal = bottom ? clamp(bottom / H + 0.075, 0.72, 0.93) : 0.8;
  }

  setCount(k) {
    const n = this.pages.length;
    this.dom.count.textContent = k >= 0 && n > 1 ? `${String(k + 1).padStart(2, '0')} / ${String(n).padStart(2, '0')}` : '';
  }

  hurry() {
    const t = this.time;
    if (this.step === 0 && t < this.tTitle + 1.6) { this.setStep(0, true); return true; }
    if (this.step >= 1 && (this.pendingPage >= 0 || t < this.revealEnd || (this.isLast && this.hasAuthor && t < this.tAuthor + 0.8))) {
      this.setStep(this.step, true); return true;
    }
    return false;
  }

  // ---------------------------------------------------------------- frame
  update(t, dt) {
    this.fieldU.uT.value = t;
    this.uPx.value = this.ctx.size.h * this.ctx.show.pixelRatio / (2 * Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2)));

    // seam: the aperture opens
    this.aperture.update(dt, this.post.exposure);

    // the page waiting to come in
    if (this.pendingPage >= 0 && t >= this.tPending) this.showPage(this.pendingPage, t + 0.05);
    if (this.needLayout) this.layout();

    // ---- DOM: title letters
    const tin = t - this.tTitle, tout = t - this.tTitleOut;
    const outK = smooth(clamp(tout / 0.55));
    for (const L of this.titleL) {
      const k = ease.silk(clamp((tin - L.d) / 1.0));
      L.el.style.transform = `translate3d(0, ${((1 - k) * 105 - outK * 40).toFixed(2)}%, 0)`;
    }
    const D = this.dom;
    D.cover.style.opacity = (smooth(clamp(tin / 0.3)) * (1 - outK)).toFixed(3);
    D.ck.style.opacity = smooth(invLerp(0.6, 1.4, tin)).toFixed(3);
    D.cover.style.display = outK >= 1 ? 'none' : '';
    D.head.style.opacity = smooth(invLerp(0.3, 1.0, tout)).toFixed(3);
    D.head.style.letterSpacing = lerp(0.5, 0.34, ease.silk(clamp((tout - 0.3) / 1.2))).toFixed(3) + 'em';

    // ---- DOM: quote words
    const o = smooth(clamp((t - this.tOut) / 0.38));
    D.quote.style.opacity = (1 - o).toFixed(3);
    D.quote.style.transform = `translate3d(0, ${(-o * 2.2).toFixed(2)}vh, 0)`;
    if (t < this.revealEnd + 0.2) {
      for (const w of this.words) {
        const k = ease.silk(clamp((t - this.tPage - w.d) / 0.9));
        w.inner.style.transform = `translate3d(0, ${((1 - k) * 108).toFixed(2)}%, 0)`;
        w.inner.style.opacity = smooth(clamp((t - this.tPage - w.d) / 0.5)).toFixed(3);
      }
    } else if (!this._settled || this._settledPage !== this.page) {
      for (const w of this.words) { w.inner.style.transform = 'none'; w.inner.style.opacity = '1'; }
      this._settled = true; this._settledPage = this.page;
    }
    if (t < this.revealEnd) this._settled = false;
    // a slow sheen of light passes across the finished words
    const since = t - this.revealEnd - SHEEN.after;
    if (this.page >= 0 && since > 0 && o < 1) {
      const ph = since % SHEEN.every, s = -0.35 + (ph / SHEEN.pass) * 1.9;
      const live = ph < SHEEN.pass;
      if (live || this._sheenOn) {
        for (const w of this.words) {
          const g = live ? Math.exp(-((((w.x || 0) - s) / SHEEN.width) ** 2)) : 0;
          // the light tints each word toward warm gold as it passes (no glow box: the word masks clip shadows)
          const [b, h] = w.em ? SHEEN_EM : SHEEN_TXT;
          w.inner.style.color = g > 0.01 ? `rgb(${b.map((c, j) => Math.round(lerp(c, h[j], g))).join(', ')})` : '';
        }
        this._sheenOn = live;
      }
    } else if (this._sheenOn) { for (const w of this.words) w.inner.style.color = ''; this._sheenOn = false; }
    D.count.style.opacity = (smooth(clamp((t - this.tPage) / 0.6)) * (1 - o) * 0.9).toFixed(3);

    // ---- DOM: the author
    const a = t - this.tAuthor;
    const show = this.isLast && this.page >= 0 && a > 0;
    D.by.style.visibility = show ? 'visible' : 'hidden';
    if (show) {
      D.rule.style.transform = `scaleX(${ease.silk(clamp(a / 0.9)).toFixed(3)})`;
      D.name.style.opacity = smooth(invLerp(0.35, 1.0, a)).toFixed(3);
      D.name.style.letterSpacing = lerp(0.42, 0.24, ease.silk(clamp((a - 0.3) / 1.6))).toFixed(3) + 'em';
      if (D.role) D.role.style.opacity = (smooth(invLerp(0.6, 1.3, a)) * 0.8).toFixed(3);
      if (!this._authorSnd && a < 0.2 && this.sound) { this.cine.tick(0, 2600, 0.03); this.cine.shimmer(0.1, 329.6, 3, 0.03); }
      this._authorSnd = true;
    } else this._authorSnd = false;
    D.by.style.opacity = (1 - o).toFixed(3);

    // ---- DOM: hairline corner marks frame the screen like a film title
    const fk = ease.silk(clamp((t - this.tTitle - 0.2) / 1.4));
    D.frame.style.opacity = (fk * 0.6).toFixed(3);
    D.frame.style.setProperty('--fk', fk.toFixed(3));

    // ---- light: past (bronze) to future (daylight blue)
    this.mix = damp(this.mix, this.mixGoal, 1.1, dt || 0);
    this.fieldU.uMix.value = this.mix; this.motesU.uMix.value = this.mix;
    this.fieldU.uLift.value = 0.85 + 0.15 * Math.sin(t * 0.35);
    const ma = smooth(this.mix / 0.55), mb = smooth((this.mix - 0.45) / 0.55);
    this.markMat.color.copy(this.pastCol).lerp(this.midCol, ma).lerp(this.futCol, mb);
    this.markMat.emissive.copy(this.pastEm).lerp(this.midEm, ma).lerp(this.futEm, mb);
    this.rim.color.setRGB(lerp(1, 0.7, this.mix), lerp(0.84, 0.88, this.mix), lerp(0.6, 1, this.mix));
    hiAt(this.mix, this.hiCol);
    this.raysU.uCol.value.copy(this.hiCol); this.horizonU.uCol.value.copy(this.hiCol);

    // ---- the mark: floats in, glides to its anchor, turns slowly; glints sweep across it
    const appear = ease.silk(clamp((t - this.tTitle + 0.6) / 1.6));
    this.markGoalFromAnchor();
    const kk = 1 - Math.exp(-(dt || 0) * 3.2);
    this.markPos.lerp(this.markGoal, dt ? kk : 1);
    this.mark.position.copy(this.markPos);
    this.mark.position.y += Math.sin(t * 0.9) * 0.04;
    const sc = lerp(0.001, this.markScale, appear) * (this.mark.scale.x > 0 ? 1 : 1);
    this.mark.scale.setScalar(damp(this.mark.scale.x || sc, sc, 4, dt || 1));
    this.mark.rotation.set(Math.sin(t * 0.31) * 0.12, Math.sin(t * 0.23) * 0.38 + (1 - appear) * 1.6, Math.sin(t * 0.17) * 0.04);
    this.mark.visible = appear > 0.001;
    // rays sit just behind the mark and breathe with it
    this.rays.position.set(this.markPos.x, this.markPos.y + 0.15, MARK_Z - 1.2);
    this.rays.scale.setScalar(0.6 + this.mark.scale.x * 1.6);
    this.raysU.uOn.value = appear * (0.85 + 0.15 * Math.sin(t * 0.6));
    // the horizon: slides to sit under the text, a glint drifts slowly from side to side
    this.horizonY = damp(this.horizonY, this.horizonYGoal, 3, dt || 0);
    const halfH = (10 - this.horizon.position.z) * Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2));
    this.horizon.position.y = -(this.horizonY * 2 - 1) * halfH;
    this.horizonU.uGlint.value = 0.5 + Math.sin(t * 0.21) * 0.22;
    this.horizonU.uOn.value = ease.silk(clamp((t - this.tTitle - 0.4) / 1.8)) * (0.9 + 0.1 * Math.sin(t * 0.47));
    this.rim.intensity = 14 * (1 - 0.6 * clamp((this.camPush || 0) / 1.6));
    this.rim.position.set(this.markPos.x + Math.sin(t * 0.5) * 3.2, this.markPos.y + 0.8, this.markPos.z + 2.2 + Math.cos(t * 0.5) * 1.2);

    // ---- camera: always drifting a little
    const cam = this.camera;
    const push = this.camPush || 0;
    cam.position.set(Math.sin(t * 0.13) * 0.25, Math.sin(t * 0.11) * 0.12, 10 - push);
    cam.lookAt(Math.sin(t * 0.13) * 0.08, 0, 0);
    cam.updateMatrixWorld();
  }

  async leave() {
    this.dom.root.classList.add('out');
    if (this.sound) this.cine.whoosh(0, 0.9, -0.4, 0.4, 0.22);
    await this.ctx.anim(0.75, (k) => { this.camPush = k * 1.6; }, ease.silk);
    return null;
  }
  exit() {
    this.padStop?.(1); this.padStop = null;
    if (this.sound) this.ctx.audio.fade('thought', 0, 1);
    this.el.style.display = 'none';
  }
  resize(w, h) {
    fitFov(this.camera, w / h);
    if (this.page >= 0) { this.needLayout = true; } else this.anchorTo(this.dom.ck, 'title');
  }
}

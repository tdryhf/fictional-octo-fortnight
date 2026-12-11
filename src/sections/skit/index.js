// SKITS (role plays): PAST | PRESENT.
//
// One idea, used twice (Skit 1 before the band, Skit 2 after it), each with its own colour mood
// and its own stereotypes (src/content.js -> skits).
//
// The screen is split by a vertical seam of light. Left of it is the PAST: warm, sepia, flickering
// like old film, set in a heavy letterpress serif. Right of it is the PRESENT: clean glass dark,
// a neon gradient, set in a tall poster face. Everything that crosses the seam is REWRITTEN:
//   * the hero ("SKIT 1") is literally half old type and half new type, cut exactly at the seam
//   * behind it, rows of stereotypes stream left to right on tilted planes at different depths;
//     as a phrase crosses the seam it turns from the old saying into its rewrite
//     ("BOYS DON'T CRY" -> "BOYS CAN CRY")
// Entry: the seam of light is always made out of the slide before.
//   from the Thought of the Day (a printed sheet): the page is TORN down the middle. The rip runs
//        top to bottom with a crackle, the two halves are pulled apart; the left half ages into
//        sepia (it becomes the PAST), the right half goes dark glass and neon (the PRESENT), and
//        the ragged gap between them is where the seam burns.
//   from the Band (its last frame is one bright star, centred): the star is PULLED TAUT into a
//        vertical string of light, top and bottom at once, and that string is the seam.
// Steps: 0 the seam opens the two worlds, the title lands; 1 THE PRESENT WINS: the seam sweeps across the whole screen, every phrase is
//        rewritten at once, the hero becomes fully new.
import * as THREE from 'three';
import { Section } from '../../core/section.js';
import { clamp, lerp, smooth, smoother, ease, invLerp } from '../../core/util.js';
import { HeldFrame } from '../_shared/frame.js';
import { GoldString } from '../_shared/exits.js';
import { Cine } from '../_shared/cine.js';
import { storySkit } from './story1.js';

const SHOT = typeof location !== 'undefined' && new URLSearchParams(location.search).has('shot');
const MOODS = {
  cyan: { a: new THREE.Color(0.1, 0.85, 1.0), b: new THREE.Color(0.55, 0.35, 1.0), c: new THREE.Color(0.2, 1.0, 0.6) },
  magenta: { a: new THREE.Color(1.0, 0.2, 0.75), b: new THREE.Color(1.0, 0.6, 0.15), c: new THREE.Color(0.6, 0.3, 1.0) },
};

const COMMON = /* glsl */`
uniform float uSeam, uT, uRes, uSoft, uGlare, uGrid; uniform vec2 uView;
uniform vec3 uA, uB, uC;
float h21(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x*p.y); }
float side(){ float sx = gl_FragCoord.x/uView.x; float wob = (h21(vec2(floor(gl_FragCoord.y*0.25), floor(uT*24.0))) - 0.5)*0.0025; return smoothstep(uSeam - uSoft, uSeam + uSoft, sx + wob); }
vec3 sepia(float k){ return mix(vec3(0.16, 0.09, 0.04), vec3(0.98, 0.84, 0.6), k); }
vec3 now(float x){ x = 1.0 - abs(fract(x)*2.0 - 1.0); return x < 0.5 ? mix(uA, uB, x*2.0) : mix(uB, uC, (x - 0.5)*2.0); }
`;

const BG_FS = /* glsl */`
varying vec2 vUv;
${COMMON}
uniform float uOn;
void main(){
  vec2 uv = vUv; float s = side();
  // PAST: dark paper, film flicker, dust and scratches
  float fl = 0.92 + 0.08*h21(vec2(floor(uT*18.0), 1.0));
  float grain = h21(uv*vec2(1920.0, 1080.0) + floor(uT*24.0)) - 0.5;
  float scratch = step(0.997, h21(vec2(floor(uv.x*420.0 + floor(uT*12.0)*13.0), 2.0)))*0.35;
  vec3 past = sepia(0.12 + 0.1*(1.0 - length(uv - 0.5)))*fl + grain*0.05 + scratch*vec3(0.9, 0.75, 0.5);
  // PRESENT: deep glass dark, a perspective floor grid, a horizon glow
  vec2 g = uv - vec2(0.5, 0.36);
  float hz = exp(-abs(g.y)*18.0);
  vec3 pres = mix(vec3(0.01, 0.012, 0.03), now(uv.x*0.6 + uT*0.03)*0.12, smoothstep(0.0, 1.0, uv.y));
  if (g.y < 0.0) { float z = 0.08/(-g.y + 0.001); vec2 gp = vec2(g.x*z, z + uT*0.9);
    vec2 gl = abs(fract(gp) - 0.5); float line = smoothstep(0.47, 0.5, max(gl.x, gl.y*1.0));
    pres += now(gp.y*0.05 + uv.x*0.3)*line*0.7*smoothstep(8.0, 0.2, z)*uGrid; }
  pres += now(uv.x + uT*0.05)*hz*0.5;
  vec3 col = mix(past, pres, s);
  // the seam itself: a hot white core with a coloured halo, flickering with sparks
  float sx = gl_FragCoord.x/uView.x; float d = abs(sx - uSeam)*uView.x/uView.y;
  float core = exp(-d*900.0)*3.0 + exp(-d*90.0)*0.7;
  float spark = step(0.985, h21(vec2(floor(uv.y*160.0), floor(uT*30.0))))*exp(-d*220.0)*4.0;
  col += (vec3(1.0)*core + now(uv.y + uT*0.2)*(exp(-d*30.0)*0.35 + spark))*step(0.001, uSeam)*step(uSeam, 0.999)*uGlare;
  gl_FragColor = vec4(col*uOn, 1.0);
}`;

const ROW_FS = /* glsl */`
varying vec2 vUv;
${COMMON}
uniform sampler2D tPast, tNow; uniform float uScroll, uRep, uOp;
void main(){
  vec2 uv = vec2(fract(vUv.x*uRep - uScroll), vUv.y);
  float s = side();
  float a = texture2D(tPast, uv).r, b = texture2D(tNow, uv).r;
  float edge = smoothstep(0.0, 0.08, vUv.x)*smoothstep(1.0, 0.92, vUv.x);
  vec3 past = sepia(0.75)*a*0.75;
  vec3 pres = now(vUv.x*1.3 - uT*0.1)*b*0.85;
  vec3 col = min(mix(past, pres, s), vec3(0.9));
  float al = mix(a, b, s)*edge*uOp;
  gl_FragColor = vec4(col*edge*uOp, al);
}`;

const HERO_FS = /* glsl */`
varying vec2 vUv;
${COMMON}
uniform sampler2D tPast, tNow; uniform float uOp, uIn, uSplit;
void main(){
  float s = side();
  vec2 o = vec2(uSplit, 0.0);
  float a = texture2D(tPast, vUv).r;
  float b = texture2D(tNow, vUv).r, br = texture2D(tNow, vUv + o).r, bb = texture2D(tNow, vUv - o).r;
  vec3 past = sepia(0.95)*a*0.95 + vec3(0.3, 0.15, 0.05)*texture2D(tPast, vUv + vec2(0.003, -0.006)).r*0.4;
  vec3 pres = vec3(br, b, bb)*mix(vec3(1.0), now(vUv.x*0.8 + uT*0.08), 0.6)*0.9;
  vec3 col = mix(past, pres, s);
  float al = max(mix(a, max(b, max(br, bb)), s), 0.0);
  // the landing: a white flash that burns off the letters
  col += vec3(1.0)*al*(1.0 - uIn)*0.6;
  col = min(col, vec3(0.9 + 0.3*(1.0 - uIn)));     // settled type stays under the bloom threshold: crisp, no haze
  gl_FragColor = vec4(col*uOp, al*uOp);
}`;
// seam in from a printed page: the sheet rips along a ragged vertical line and the halves part
const TEAR_FS = /* glsl */`
uniform sampler2D tPrev; uniform float uAspect, uStress, uRip, uPart, uAge; uniform vec3 uA, uB;
varying vec2 vUv;
float h11(float x){ return fract(sin(x*127.1)*43758.5453); }
float vn(float x){ float i = floor(x), f = fract(x); f = f*f*(3.0 - 2.0*f); return mix(h11(i), h11(i + 1.0), f); }
float tearX(float y){ return 0.5 + (vn(y*7.0) - 0.5)*0.03 + (vn(y*31.0 + 4.0) - 0.5)*0.012 + (vn(y*140.0 + 9.0) - 0.5)*0.004; }
vec2 rot(vec2 p, vec2 o, float a){ p -= o; p.x *= uAspect; p = mat2(cos(a), -sin(a), sin(a), cos(a))*p; p.x /= uAspect; return p + o; }
vec3 sepia(vec3 c){ float l = dot(c, vec3(0.3, 0.59, 0.11)); return mix(vec3(0.16, 0.09, 0.04), vec3(1.0, 0.84, 0.58), l*1.2); }
// one half: undo its motion to find where on the sheet this pixel came from
vec4 piece(vec2 uv, float s){                       // s = -1 left, +1 right
  float off = uPart*uPart*0.75, ang = -s*uPart*0.16;
  vec2 piv = vec2(s < 0.0 ? 0.0 : 1.0, 1.0);    // each half hinges on its outer top corner, as if pulled by a hand there
  vec2 src = rot(uv - vec2(s*off, -uPart*uPart*0.05), piv, -ang);
  if (src.x < 0.0 || src.x > 1.0 || src.y < 0.0 || src.y > 1.0) return vec4(0.0);
  float tx = tearX(src.y);
  float d = (src.x - tx)*s;                    // > 0 on this half's side of the tear
  float ripped = step(1.0 - uRip, src.y);
  if (d < 0.0 && ripped > 0.5) return vec4(0.0);
  // tension before the rip: the sheet crinkles toward the line
  vec2 pull = vec2(-s*uStress*0.004*exp(-abs(src.x - tx)*60.0), 0.0);
  vec3 c = texture2D(tPrev, src + pull).rgb;
  c *= 1.0 - uStress*0.35*exp(-abs(src.x - tx)*120.0);
  // the torn edge shows white paper fibres
  float fib = ripped*exp(-max(d, 0.0)*uAspect*420.0)*(0.6 + 0.4*vn(src.y*900.0));
  c = mix(c, vec3(1.0, 0.95, 0.86)*1.4, fib);
  // the halves age: left into the past, right into the present
  vec3 aged = s < 0.0 ? sepia(c)*1.05 : mix(vec3(0.0), mix(uA, uB, src.y), dot(c, vec3(0.33))*1.4) + c*0.25;
  c = mix(c, aged, uAge);
  return vec4(c, 1.0);
}
void main(){
  vec4 L = piece(vUv, -1.0), R = piece(vUv, 1.0);
  vec4 c = L.a > 0.0 ? L : R;
  // the running end of the rip: a hot point where the fibres give
  float front = 1.0 - uRip;
  vec2 fp = vec2(tearX(front), front); vec2 d = (vUv - fp)*vec2(uAspect, 1.0);
  float hot = exp(-dot(d, d)*9000.0)*step(0.001, uRip)*step(uRip, 0.999)*3.0;
  float a = c.a*(1.0 - smoothstep(0.55, 1.0, uPart));
  gl_FragColor = vec4(c.rgb*a + vec3(1.0, 0.9, 0.7)*hot, a);
}`;
// seam in from the Band's last star: the point is pulled into a vertical string of light
const STAR_FS = /* glsl */`
uniform sampler2D tPrev; uniform float uAspect, uFade, uLen, uThin, uFlick; uniform vec2 uPt; uniform vec3 uCol;
varying vec2 vUv;
void main(){
  vec3 prev = texture2D(tPrev, vUv).rgb*uFade;
  float dx = abs(vUv.x - uPt.x)*uAspect, dy = max(0.0, abs(vUv.y - uPt.y) - uLen);
  float w = mix(0.012, 0.0009, uThin);
  float line = (exp(-dx/w)*1.6 + exp(-dx*28.0)*0.35)*exp(-dy*dy*900.0);
  float knot = exp(-length((vUv - uPt)*vec2(uAspect, 1.0))*mix(30.0, 70.0, uThin))*(1.0 - uThin*0.6)*2.0;
  vec3 col = prev + (uCol*1.6 + vec3(1.0)*exp(-dx/w*2.0))*line*uFlick + mix(vec3(1.0), uCol, 0.4)*knot;
  gl_FragColor = vec4(col, uFade);
}`;
const VS = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position, 1.0); }';

function typeCanvas(text, font, W = 2048, H = 512, fill = '#fff', spacing = 0) {
  const c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d');
  g.fillStyle = '#000'; g.fillRect(0, 0, W, H);
  let size = parseFloat(font.match(/(\d+)px/)[1]);
  const set = () => { g.font = font.replace(/\d+px/, size + 'px'); if ('letterSpacing' in g) g.letterSpacing = spacing * size + 'px'; };
  set(); while (g.measureText(text).width > W * 0.92 && size > 30) { size -= 6; set(); }
  g.fillStyle = fill; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(text, W / 2 + spacing * size * 0.5, H * 0.54);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.NoColorSpace; t.anisotropy = 8; return t;
}
/** One row of phrases, past and present, laid out in shared slots so each phrase changes in place. */
function rowTextures(pairs, size) {
  const W = 4096, H = 256, cp = document.createElement('canvas'), cn = document.createElement('canvas');
  cp.width = cn.width = W; cp.height = cn.height = H;
  const gp = cp.getContext('2d'), gn = cn.getContext('2d');
  const fp = `900 ${size}px "Playfair Display"`, fn = `400 ${size * 1.1}px Anton`;
  gp.font = fp; gn.font = fn;
  const slots = pairs.map(([a, b]) => { gp.font = fp; gn.font = fn; return Math.max(gp.measureText(a).width, gn.measureText(b).width) + size * 1.6; });
  const total = slots.reduce((x, y) => x + y, 0), k = W / total;
  for (const g of [gp, gn]) { g.fillStyle = '#000'; g.fillRect(0, 0, W, H); g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle'; }
  let x = 0;
  pairs.forEach(([a, b], i) => {
    const w = slots[i] * k, cx = x + w / 2;
    gp.font = fp; gp.save(); gp.translate(cx, H * 0.55); gp.scale(Math.min(1, k), 1); gp.fillText(a, 0, 0); gp.restore();
    gn.font = fn; gn.save(); gn.translate(cx, H * 0.55); gn.scale(Math.min(1, k), 1); gn.fillText(b, 0, 0); gn.restore();
    x += w;
  });
  const mk = (c) => { const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.NoColorSpace; t.wrapS = THREE.RepeatWrapping; t.anisotropy = 8; return t; };
  return { past: mk(cp), now: mk(cn) };
}

// Skit 1 tells its own story on top of this (story1.js); Skit 2 is this class as it is.
export function makeSkit(index) {
  const Skit = makeSeamSkit(index);
  return index === 0 ? storySkit(Skit) : Skit;
}

function makeSeamSkit(index) {
  return class Skit extends Section {
    static id = 'skit' + (index + 1);
    static title = 'Skit ' + (index + 1);

    constructor(ctx) {
      super(ctx);
      this.cfg = ctx.content.skits[index];
      this.steps = 2;
      this.post = { bloom: 0.42, bloomThreshold: 1.0, bloomRadius: 0.5, toneMap: 1, exposure: 1, vignette: 0.32, grain: 0.035, saturation: 1.08 };
      this.camera = new THREE.PerspectiveCamera(40, ctx.size.aspect, 0.05, 200);
      this.camera.position.set(0, 0, 10);
      this.scene.add(this.camera);
      this.scene.background = new THREE.Color(0);
      const m = MOODS[this.cfg.mood] || MOODS.cyan;
      this.U = { uSeam: { value: 0.5 }, uSoft: { value: 0.0015 }, uGlare: { value: 1 }, uGrid: { value: 1 }, uT: { value: 0 }, uRes: { value: 1 }, uView: { value: new THREE.Vector2(1920, 1080) }, uA: { value: m.a }, uB: { value: m.b }, uC: { value: m.c } };
    }

    async load() {
      await Promise.all([document.fonts.load('900 100px "Playfair Display"'), document.fonts.load('400 100px Anton')]);
      const U = this.U;
      // background (fixed to the camera, fills the frame)
      this.bgU = { ...U, uOn: { value: 1 } };
      this.bg = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({ uniforms: this.bgU, vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.9999, 1.0); }', fragmentShader: BG_FS, depthWrite: false }));
      this.bg.frustumCulled = false; this.bg.renderOrder = -10; this.scene.add(this.bg);
      // streaming rows of stereotypes at several depths
      const pairs = this.cfg.pairs;
      this.rows = [];
      const layout = [
        { y: 2.6, z: -6, rx: 0.12, ry: -0.18, h: 0.9, sp: 0.018, size: 150, op: 0.5 },
        { y: -2.5, z: -4, rx: -0.1, ry: 0.14, h: 0.8, sp: 0.024, size: 150, op: 0.6 },
        { y: 3.9, z: -14, rx: 0.2, ry: 0.1, h: 1.6, sp: 0.012, size: 150, op: 0.35 },
        { y: -4.2, z: -12, rx: -0.25, ry: -0.08, h: 1.6, sp: 0.014, size: 150, op: 0.35 },
        { y: 0.2, z: -22, rx: 0.0, ry: 0.22, h: 2.4, sp: 0.008, size: 150, op: 0.22 },
      ];
      layout.forEach((L, i) => {
        const rot = pairs.slice(i % pairs.length).concat(pairs.slice(0, i % pairs.length));
        const tx = rowTextures(rot, L.size);
        const u = { ...U, tPast: { value: tx.past }, tNow: { value: tx.now }, uScroll: { value: 0 }, uRep: { value: 1 }, uOp: { value: 0 } };
        const w = L.h * 16 * 1.6;
        const m = new THREE.Mesh(new THREE.PlaneGeometry(w, L.h), new THREE.ShaderMaterial({ uniforms: u, vertexShader: VS, fragmentShader: ROW_FS, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
        m.position.set(0, L.y, L.z); m.rotation.set(L.rx, L.ry, 0); m.renderOrder = -1 - i;
        this.scene.add(m); this.rows.push({ m, u, L });
      });
      // the hero: two lines, each drawn in both eras
      const mk = (text, h, y, pastFont, nowFont, spacingNow = 0.02) => {
        const u = { ...U, tPast: { value: typeCanvas(text, pastFont) }, tNow: { value: typeCanvas(text.toUpperCase(), nowFont, 2048, 512, '#fff', spacingNow) }, uOp: { value: 0 }, uIn: { value: 0 }, uSplit: { value: 0 } };
        const m = new THREE.Mesh(new THREE.PlaneGeometry(h * 4, h), new THREE.ShaderMaterial({ uniforms: u, vertexShader: VS, fragmentShader: HERO_FS, transparent: true, depthWrite: false, depthTest: false }));
        m.position.set(0, y, 0); m.renderOrder = 10; this.scene.add(m); return { m, u, y, h };
      };
      this.hero = mk(this.cfg.hero, 3.2, 0.55, '900 380px "Playfair Display"', '400 420px Anton', 0.03);
      this.sub = mk(this.cfg.name, 1.0, -1.55, 'italic 700 300px "Playfair Display"', '400 300px Anton', 0.12);
      const m = MOODS[this.cfg.mood] || MOODS.cyan;
      this.tearU = { uStress: { value: 0 }, uRip: { value: 0 }, uPart: { value: 0 }, uAge: { value: 0 }, uA: { value: m.a }, uB: { value: m.b } };
      this.tear = new HeldFrame(this.camera, TEAR_FS, this.tearU);
      this.starU = { uFade: { value: 1 }, uLen: { value: 0 }, uThin: { value: 0 }, uFlick: { value: 1 }, uPt: { value: new THREE.Vector2(0.5, 0.5) }, uCol: { value: new THREE.Color() } };
      this.star = new HeldFrame(this.camera, STAR_FS, this.starU);
      this.cine = new Cine(this.ctx.audio, this.constructor.id, { wet: 0.34 });
      if (index === 0) this.goldString = new GoldString(this.camera);   // seam 5 into the Band
    }
    get sound() { return !SHOT && this.ctx.audio.ac.state === 'running'; }

    enter(from) {
      this.el.style.display = '';
      this.ctx.audio.bus(this.constructor.id).gain.value = 1;
      this.sweepT = Infinity; this.seamFrom = 0.5; this.tear.release(); this.star.release();
      const pt = from && from.tex && from.state && from.state.point;
      if (pt) {                                         // the Band's star becomes the seam
        this.mode = 'star'; this.star.hold(this.ctx.renderer, from.tex);
        this.starU.uPt.value.set(pt[0], pt[1]); this.starU.uCol.value.set(from.state.color || '#ffffff');
        this.t0 = 0.62;
      } else if (from && from.tex) {                     // any other slide is a sheet: tear it
        this.mode = 'tear'; this.tear.hold(this.ctx.renderer, from.tex);
        this.t0 = 0.62;
      } else { this.mode = null; this.t0 = 0; }
      this.seamT = 0;
      if (this.sound) {
        this.padStop?.(0.3); this.padStop = this.cine.pad(index ? [87.3, 130.8, 174.6, 207.7] : [98, 146.8, 196, 233.1], 0.025, 900);
        if (this.mode === 'tear') { this.cine.tear(0.3, 0.34, 0.5); this.cine.impact(this.t0 + 0.2, 0.35); }
        else if (this.mode === 'star') { this.cine.zing(0.18, index ? 349 : 392, index ? 1046 : 1175, 0.11); this.cine.impact(this.t0 + 0.12, 0.5); }
        else this.cine.impact(0.5, 0.5);
        this.cine.tick(this.t0 + 0.9, 3200, 0.05);
      }
    }
    setStep(i, instant = false) {
      this.step = i;
      if (instant) { this.endSeam(); this.t0 = this.time - 10; this.sweepT = i >= 1 ? this.time - 10 : Infinity; return; }
      if (i >= 1) { this.sweepT = this.time; if (this.sound) { this.cine.riser(0, 0.9); this.cine.impact(0.95, 1); this.cine.shimmer(1.0, index ? 174.6 : 196, 4, 0.05); } }
    }
    hurry() { if (this.step === 0 && this.time - this.t0 < 1.6) { this.endSeam(); this.t0 = this.time - 3; return true; } return false; }
    endSeam() { this.tear.release(); this.star.release(); this.mode = null; }

    seamUpdate(t) {
      const k = t - this.seamT;
      if (this.tear.active) {
        this.tear.fit(); const U = this.tearU;
        U.uStress.value = smooth(invLerp(0, 0.3, k)) * (1 - smooth(invLerp(0.3, 0.6, k)));
        U.uRip.value = ease.expoOut(invLerp(0.3, 0.64, k));
        U.uPart.value = ease.glide(invLerp(0.62, 1.75, k));
        U.uAge.value = smooth(invLerp(0.55, 1.3, k));
        if (k > 1.8) this.tear.release();
      }
      if (this.star.active) {
        this.star.fit(); const U = this.starU;
        // the star breathes in, then snaps out to full height, thins to a filament and hands over
        U.uLen.value = 0.75 * ease.expoOut(invLerp(0.18, 0.62, k));
        U.uThin.value = smooth(invLerp(0.2, 0.7, k));
        U.uFlick.value = 0.85 + 0.15 * Math.sin(t * 90) * (1 - smooth(invLerp(0.6, 1, k)));
        U.uFade.value = 1 - smooth(invLerp(0.55, 1.05, k));
        if (k > 1.1) this.star.release();
      }
    }

    update(t, dt) {
      this.seamUpdate(t);
      // gl_FragCoord counts pixels of the buffer the scene is drawn into: the composer's target, which
      // is larger than the canvas on a scaled (high-DPI) screen. Measure that, or the seam sits off centre.
      const U = this.U; U.uT.value = t; const pr = this.ctx.show.pixelRatio, rt = this.ctx.show.post?.composer?.renderTarget1;
      if (rt) U.uView.value.set(rt.width, rt.height); else U.uView.value.set(this.ctx.size.w * pr, this.ctx.size.h * pr);
      const et = t - this.t0;
      // the seam tears open from the centre, breathes, then (step 1) sweeps across to the left edge
      const open = smoother(invLerp(0.15, 0.9, et));
      let seam = 0.5 + Math.sin(t * 0.35) * 0.04 * open;
      const sw = this.sweepT < Infinity ? ease.glide(invLerp(0, 1.1, t - this.sweepT)) : 0;
      seam = lerp(seam, -0.01, sw);
      U.uSeam.value = open < 0.01 ? -1 : seam;     // before the tear everything is past-dark
      this.bgU.uOn.value = smooth(invLerp(0.1, 0.7, et));
      this.rows.forEach((r, i) => {
        r.u.uScroll.value = t * r.L.sp * (1 + sw * 2) + i * 0.17;
        r.u.uOp.value = r.L.op * smooth(invLerp(0.4 + i * 0.1, 1.4 + i * 0.1, et)) * (1 + sw * 0.6);
        r.m.position.x = Math.sin(t * 0.1 + i) * 0.3;
      });
      // hero lands with weight just after the tear
      for (const [h, delay] of [[this.hero, 0.55], [this.sub, 0.85]]) {
        const k = clamp((et - delay) / 0.6);
        const land = ease.land(k);
        h.u.uOp.value = smooth(k * 3);
        h.u.uIn.value = smooth(invLerp(0.0, 0.7, k));
        h.u.uSplit.value = (1 - smooth(k)) * 0.02 + (sw > 0 && sw < 1 ? Math.sin(sw * Math.PI) * 0.01 : 0);
        const s = lerp(1.6, 1, land);
        h.m.scale.set(s, s, 1);
        h.m.position.z = lerp(3, 0, land);
      }
      // camera: a slow orbit so the rows show their depth, a push-in during the sweep
      const cam = this.camera;
      cam.position.set(Math.sin(t * 0.12) * 0.8, Math.cos(t * 0.1) * 0.35, 10 - sw * 0.8 + (1 - open) * 2);
      cam.lookAt(0, 0, -6);
    }

    async leave() {
      if (this.goldString) {
        // seam 5: the house folds shut into one warm-gold string, which the band plucks
        await this.goldString.close(this, { dur: 1.25 });
        return { string: true, color: '#e9c48a' };
      }
      // the present, having won, holds still for a beat and brightens: the next slide takes it from here
      await this.ctx.anim(0.7, (k) => { this.camera.position.z -= k * 0.2; this.post.exposure = 1 + k * 0.25; }, ease.silk);
      return null;
    }
    exit() { this.padStop?.(1); this.padStop = null; if (this.sound) this.ctx.audio.fade(this.constructor.id, 0, 1); this.post.exposure = 1; this.el.style.display = 'none'; this.goldString?.release(); }
    resize(w, h) { super.resize(w, h); this.tear?.fit(); this.star?.fit(); }
  };
}

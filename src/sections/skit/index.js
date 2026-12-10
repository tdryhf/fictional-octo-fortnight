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
// Steps: 0 the previous slide blows apart in 3D and the seam tears open the two worlds, the title
//        lands; 1 THE PRESENT WINS: the seam sweeps across the whole screen, every phrase is
//        rewritten at once, the hero becomes fully new.
import * as THREE from 'three';
import { Section } from '../../core/section.js';
import { clamp, lerp, smooth, smoother, ease, invLerp } from '../../core/util.js';
import { Shatter } from '../_shared/shatter.js';
import { Cine } from '../_shared/cine.js';

const SHOT = typeof location !== 'undefined' && new URLSearchParams(location.search).has('shot');
const MOODS = {
  cyan: { a: new THREE.Color(0.1, 0.85, 1.0), b: new THREE.Color(0.55, 0.35, 1.0), c: new THREE.Color(0.2, 1.0, 0.6) },
  magenta: { a: new THREE.Color(1.0, 0.2, 0.75), b: new THREE.Color(1.0, 0.6, 0.15), c: new THREE.Color(0.6, 0.3, 1.0) },
};

const COMMON = /* glsl */`
uniform float uSeam, uT, uRes; uniform vec2 uView;
uniform vec3 uA, uB, uC;
float h21(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x*p.y); }
float side(){ float sx = gl_FragCoord.x/uView.x; float wob = (h21(vec2(floor(gl_FragCoord.y*0.25), floor(uT*24.0))) - 0.5)*0.0025; return smoothstep(uSeam - 0.0015, uSeam + 0.0015, sx + wob); }
vec3 sepia(float k){ return mix(vec3(0.16, 0.09, 0.04), vec3(0.98, 0.84, 0.6), k); }
vec3 now(float x){ x = fract(x); return x < 0.5 ? mix(uA, uB, x*2.0) : mix(uB, uC, (x - 0.5)*2.0); }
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
    pres += now(gp.y*0.05 + uv.x*0.3)*line*0.7*smoothstep(8.0, 0.2, z); }
  pres += now(uv.x + uT*0.05)*hz*0.5;
  vec3 col = mix(past, pres, s);
  // the seam itself: a hot white core with a coloured halo, flickering with sparks
  float sx = gl_FragCoord.x/uView.x; float d = abs(sx - uSeam)*uView.x/uView.y;
  float core = exp(-d*900.0)*3.0 + exp(-d*90.0)*0.7;
  float spark = step(0.985, h21(vec2(floor(uv.y*160.0), floor(uT*30.0))))*exp(-d*220.0)*4.0;
  col += (vec3(1.0)*core + now(uv.y + uT*0.2)*(exp(-d*30.0)*0.35 + spark))*step(0.001, uSeam)*step(uSeam, 0.999);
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
  vec3 pres = now(vUv.x*1.3 - uT*0.1)*b*1.05;
  vec3 col = mix(past, pres, s);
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
  vec3 pres = vec3(br, b, bb)*mix(vec3(1.0), now(vUv.x*0.8 + uT*0.08), 0.6)*1.2;
  vec3 col = mix(past, pres, s);
  float al = max(mix(a, max(b, max(br, bb)), s), 0.0);
  // the landing: a white flash that burns off the letters
  col += vec3(1.0)*al*(1.0 - uIn)*2.0;
  gl_FragColor = vec4(col*uOp, al*uOp);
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

export function makeSkit(index) {
  return class Skit extends Section {
    static id = 'skit' + (index + 1);
    static title = 'Skit ' + (index + 1);

    constructor(ctx) {
      super(ctx);
      this.cfg = ctx.content.skits[index];
      this.steps = 2;
      this.post = { bloom: 0.42, bloomThreshold: 0.84, bloomRadius: 0.5, toneMap: 1, exposure: 1, vignette: 0.32, grain: 0.035, saturation: 1.08 };
      this.camera = new THREE.PerspectiveCamera(40, ctx.size.aspect, 0.05, 200);
      this.camera.position.set(0, 0, 10);
      this.scene.add(this.camera);
      this.scene.background = new THREE.Color(0);
      const m = MOODS[this.cfg.mood] || MOODS.cyan;
      this.U = { uSeam: { value: 0.5 }, uT: { value: 0 }, uRes: { value: 1 }, uView: { value: new THREE.Vector2(1920, 1080) }, uA: { value: m.a }, uB: { value: m.b }, uC: { value: m.c } };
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
      this.shatter = new Shatter(this.camera);
      this.cine = new Cine(this.ctx.audio, this.constructor.id, { wet: 0.34 });
    }
    get sound() { return !SHOT && this.ctx.audio.ac.state === 'running'; }

    enter(from) {
      this.el.style.display = '';
      this.ctx.audio.bus(this.constructor.id).gain.value = 1;
      const had = this.shatter.start(this.ctx.renderer, from && from.tex, { mode: 'explode', origin: [0.5, 0.5], dur: 1.4 });
      this.t0 = had ? 0.25 : 0; this.sweepT = Infinity; this.seamFrom = 0.5;
      if (this.sound) { this.cine.whoosh(0, 1.0, -0.6, 0.6, 0.45); this.cine.impact(this.t0 + 0.55, 0.7); this.cine.tick(this.t0 + 0.9, 3200, 0.05); this.padStop?.(0.3); this.padStop = this.cine.pad(index ? [87.3, 130.8, 174.6, 207.7] : [98, 146.8, 196, 233.1], 0.025, 900); }
    }
    setStep(i, instant = false) {
      this.step = i;
      if (instant) { this.shatter.finish(); this.t0 = this.time - 10; this.sweepT = i >= 1 ? this.time - 10 : Infinity; return; }
      if (i >= 1) { this.sweepT = this.time; if (this.sound) { this.cine.riser(0, 0.9); this.cine.impact(0.95, 1); this.cine.shimmer(1.0, index ? 174.6 : 196, 4, 0.05); } }
    }
    hurry() { if (this.step === 0 && this.time - this.t0 < 1.6) { this.shatter.finish(); this.t0 = this.time - 3; return true; } return false; }

    update(t, dt) {
      this.shatter.update(dt);
      const U = this.U; U.uT.value = t; const pr = this.ctx.show.pixelRatio; U.uView.value.set(this.ctx.size.w * pr, this.ctx.size.h * pr);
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
      if (this.sound) this.cine.whoosh(0, 0.9, 0.7, -0.7, 0.4);
      await this.ctx.anim(0.9, (k) => { this.camera.position.z -= k * 0.25; this.post.exposure = 1 + k * 0.4; }, ease.expoIn);
      return null;
    }
    exit() { this.padStop?.(1); this.padStop = null; if (this.sound) this.ctx.audio.fade(this.constructor.id, 0, 1); this.post.exposure = 1; this.el.style.display = 'none'; }
    resize(w, h) { super.resize(w, h); this.shatter?.fit(); }
  };
}

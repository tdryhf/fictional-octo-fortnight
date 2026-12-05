// THOUGHT OF THE DAY: "You were born an original. Don't die a copy." (John Mason)
//
// One sheet of cream paper is the hero. The prayer's dawn glow lands on it, the title soaks
// into the paper, then the line is written across it in ink and stamped ORIGINAL. A copier lamp
// sweeps it and copies of copies stack up in front of it, each one greyer and blurrier, and the
// words drift as they're copied: "an original" becomes "ordinary", then "a copy". The stack
// scatters into an endless grey field and the original is lost among them. The lights die row by row; one
// sheet warms back to life, rises out of the field and lands face to camera: "Don't die a copy."
//
// Steps: 0 title · 1 the line + ORIGINAL stamp · 2 the copier and the field · 3 the final line.
// Every frame is a pure function of (step, seconds into the step), so going back, jumping and
// screenshots all land on exactly the same pictures.
import * as THREE from 'three';
import { Section } from '../../core/section.js';
import { clamp, lerp, ease, smooth, smoother, rng, screenQuad } from '../../core/util.js';
import { NOISE, FRAME, needsDecode } from './glsl.js';
import { Sfx } from './sfx.js';
import './totd.css';

const SW = 4, SH = 4 / Math.SQRT2;                   // the sheet: A-series landscape
const CW = 2048, CH = Math.round(2048 / Math.SQRT2); // its ink canvas
const COLS = 25, ROWS = 16, PITCH_X = 4.55, PITCH_Z = 3.4, FIELD_Y = -3.2;
const N_COPIES = COLS * ROWS - 1;                     // one slot is kept for the original
const ORIG_SLOT = { c: 0, r: 4 };            // far enough in to be lost, still in the middle of the shot
const N_SOLO = 8;                                     // copies made one at a time before the flood
const SOLO_GEN = [0.1, 0.2, 0.3, 0.4, 0.5, 0.6, 0.68, 0.75];   // how worn each of them is
const SOLO_VAR = [0, 1, 1, 2, 2, 2, 2, 2];             // which words it carries: original, ordinary, a copy
const FINAL_AT = 2.3;                                 // step 3: "Don't die a copy." lands
const EMERGE = 0.45;                                  // seconds a copy takes to come round to the front
const FOV = 35;
const OVER_POS = new THREE.Vector3(0, 11.5, 17.5);    // the camera's look over the field
const OVER_LOOK = new THREE.Vector3(0, FIELD_Y - 1, -16);

const seg = (t, a, b) => clamp((t - a) / (b - a));
const lin = (hex) => new THREE.Color(hex);            // three converts sRGB hex to linear

// ---------------------------------------------------------------------------------- shaders
const PAPER_VS = /* glsl */`
uniform vec2 uSize; uniform float uCurl, uFlutter, uTime;
#ifdef COPY
attribute float aGen; attribute float aSeed; attribute float aLit; attribute float aVar; attribute float aSolo;
#endif
varying vec2 vUv; varying vec3 vN; varying vec3 vW; varying float vGen, vSeed, vLit, vVar, vSolo; varying vec4 vClip;
void main(){
  vUv = uv;
#ifdef COPY
  vGen = aGen; vSeed = aSeed; vLit = aLit; vVar = aVar; vSolo = aSolo;
  float seed = aSeed; float curl = 0.35 + 0.4*fract(aSeed*7.13); float flut = 0.25;
#else
  vGen = 0.0; vSeed = 0.37; vLit = 1.0; vVar = 0.0; vSolo = 0.0;
  float seed = 0.37; float curl = uCurl; float flut = uFlutter;
#endif
  vec3 p = position;
  float hx = uSize.x*0.5, hy = uSize.y*0.5;
  float nx = p.x/hx, ny = p.y/hy;
  float ph = uTime*2.1 + seed*6.2831;
  float w = sin(nx*2.4 + ph)*(0.55 + 0.45*ny);
  p.z += curl*0.10*(nx*nx - 0.35) + curl*0.025*nx*ny + flut*0.07*w;
  float dzdx = (curl*0.20*nx + curl*0.025*ny + flut*0.07*2.4*cos(nx*2.4 + ph)*(0.55 + 0.45*ny))/hx;
  float dzdy = (curl*0.025*nx + flut*0.07*sin(nx*2.4 + ph)*0.45)/hy;
  mat4 m = modelMatrix;
#ifdef USE_INSTANCING
  m = modelMatrix * instanceMatrix;
#endif
  vec4 wp = m*vec4(p, 1.0);
  vW = wp.xyz;
  vN = normalize(mat3(m)*normalize(vec3(-dzdx, -dzdy, 1.0)));
  gl_Position = projectionMatrix*viewMatrix*wp;
  vClip = gl_Position;
}`;

const PAPER_FS = /* glsl */`
uniform sampler2D tInk;
uniform vec4 uReveal;          // x title (soak), y line (written), z final (soak), w stamp (soak)
uniform float uTitleGone;      // title dissolving away
uniform vec2 uLineXf;          // line layer: scale, lift (in uv)
uniform vec2 uKick;            // title channel: uv.y above x or below y is printed in bronze
uniform vec3 uPaper, uPaperGrey, uInk, uKickInk, uStampInk;
uniform float uWarm, uLight, uFlare, uDawnS, uAspect;
varying vec4 vClip;
uniform vec3 uKeyDir, uKeyCol, uAmb, uSpotPos, uSpotCol; uniform float uSpotI;
uniform float uBarX, uBarI;
uniform vec3 uFog, uCam; uniform float uFogD;
varying vec2 vUv; varying vec3 vN; varying vec3 vW; varying float vGen, vSeed, vLit, vVar, vSolo;
uniform sampler2D tCopy; uniform float uSoloLit;
const vec3 DAWN = vec3(1.0, 0.6654, 0.3231);   // #ffd59a, linear
${NOISE}
float soak(float r, float core, float n){ float v = 0.55*core + 0.45*n; return smoothstep(1.0 - r - 0.06, 1.0 - r + 0.02, v)*step(0.001, r); }
float written(float r, float x, float n){ float e = r*1.14 - 0.07; return 1.0 - smoothstep(e - 0.03, e, x + (n - 0.5)*0.035); }
void main(){
  vec2 uv = vUv;
  float g = vGen;
  vec3 N = normalize(vN); if (!gl_FrontFacing) N = -N;
#ifdef COPY
  float fib = vnoise(uv*vec2(38.0, 27.0) + vSeed*13.0);   // one octave: the copy field fills the screen on weak GPUs
#else
  float fib = fbm(uv*vec2(38.0, 27.0) + vSeed*13.0);
#endif
  float fib2 = vnoise(uv*vec2(420.0, 300.0));
  vec3 paper = mix(uPaperGrey, uPaper, max(uWarm, vSolo*(1.0 - g)*0.7)) * (0.955 + 0.06*fib + 0.02*fib2);
  vec3 col = paper;
  if (gl_FrontFacing) {
#ifdef COPY
    // a copy of a copy: shifted, slightly rescaled, blurred, toner-crushed and speckled
    vec2 iuv = uv + (vec2(hash1(vec2(vSeed, 1.7)), hash1(vec2(vSeed, 2.9))) - 0.5)*0.018*g;
    iuv = (iuv - 0.5)*(1.0 + 0.03*g*(hash1(vec2(vSeed, 4.1)) - 0.5)) + 0.5;
    // the words drift as they're copied: R "an original", G "ordinary", B "a copy" (each with its stamp)
    vec4 cv = texture2D(tCopy, iuv, mix(1.0 + g*2.6, 0.2 + g*1.3, vSolo));
    float a = vVar < 0.5 ? cv.r : vVar < 1.5 ? cv.g : cv.b;
    a = smoothstep(0.32 - 0.12*g, 0.7 - 0.1*g, a);
    vec3 inkc = mix(uInk, paper*0.45, 0.35*g);
    col = mix(col, inkc, a*(1.0 - 0.25*g));
    float speck = step(0.992 - 0.02*g, hash1(floor(uv*vec2(520.0, 368.0)) + vSeed*31.0));
    col = mix(col, vec3(0.05), speck*0.7*g);
    float sx = hash1(vec2(vSeed, 8.3));
    float dx = (uv.x - sx)*120.0; col *= 1.0 - 0.3*g*exp(-dx*dx);
    float edge = min(min(uv.x, 1.0 - uv.x)*1.414, min(uv.y, 1.0 - uv.y));
    col *= mix(1.0, 0.72, g*(1.0 - smoothstep(0.0, 0.035, edge)));
    col = vec3(dot(col, vec3(0.2126, 0.7152, 0.0722)));
#else
    vec4 ink = texture2D(tInk, uv);
    vec4 core = texture2D(tInk, uv, 3.0);
    float nI = vnoise(uv*vec2(160.0, 113.0));
    // title (R): soaks in, later dissolves away like ink lifting off
    float tA = ink.r * soak(uReveal.x, core.r, nI);
    tA *= smoothstep(uTitleGone*1.25 - 0.15, uTitleGone*1.25 - 0.02, fib*0.8 + nI*0.2);
    bool kick = uv.y > uKick.x || uv.y < uKick.y;
    col = mix(col, kick ? uKickInk : uInk, tA*0.96);
    // line (G): written left to right; in the last step it lifts and shrinks to make room
    vec2 luv = (uv - vec2(0.5, 0.5 + uLineXf.y))/uLineXf.x + vec2(0.5);
    float lA = 0.0;
    if (luv.x > 0.0 && luv.x < 1.0 && luv.y > 0.0 && luv.y < 1.0) lA = texture2D(tInk, luv).g;
    lA *= written(uReveal.y, luv.x, nI);
    col = mix(col, uInk, lA*0.95);
    // final line (B) and the ORIGINAL stamp (A) both land like a press: core first, then edges
    col = mix(col, uInk, ink.b*soak(uReveal.z, core.b, nI)*0.97);
    float sA = ink.a*soak(uReveal.w, core.a, nI)*(0.72 + 0.28*vnoise(uv*vec2(90.0, 64.0)));
    col = mix(col, uStampInk, sA);
#endif
  } else {
    col *= 0.78;
  }
  // light: key + ambient + a warm spot + the copier lamp's spill
  float dif = max(dot(N, normalize(uKeyDir)), 0.0);
  vec3 light = uAmb + uKeyCol*dif;
  vec3 L = uSpotPos - vW; float d = length(L);
  light += uSpotCol*uSpotI*max(dot(N, L/d), 0.0)/(1.0 + 0.04*d*d);
  float bx = (uv.x - uBarX)*3.2; light += vec3(1.0, 0.94, 0.82)*uBarI*exp(-bx*bx);   // a broad, soft sheen
#ifdef COPY
  light = mix(light, vec3(0.9), vSolo*uSoloLit);   // the stack in front of the original shares its light
#endif
  col *= light*uLight*vLit;
  col *= mix(vec3(1.0), DAWN*1.35, clamp(uFlare*4.0, 0.0, 1.0)*0.6);   // dawn-warm while the glow spreads
  // soft shoulder: lamps never clip the paper to flat white, so the words stay readable
  col = mix(col, 0.72 + 0.1*(1.0 - exp(-(col - 0.72)*10.0)), step(0.72, col));   // tops out under the bloom threshold
  // the prayer's dawn glow, caught on the sheet and spread across it
  vec2 dq = vClip.xy/vClip.w*0.5; dq.x *= uAspect;
  col += DAWN*uFlare*exp(-dot(dq, dq)/(2.0*uDawnS*uDawnS));
  float fd = length(vW - uCam);
  col = mix(col, uFog, 1.0 - exp(-pow(fd*uFogD, 2.0)));
  gl_FragColor = vec4(col, 1.0);
}`;

const BACK_FS = /* glsl */`
const vec3 DAWN = vec3(1.0, 0.6654, 0.3231);
uniform vec3 uBg, uBgTop, uGlowCol; uniform float uGlow, uFlare, uAspect, uDawnS; uniform vec2 uGlowPos;
varying vec2 vUv;
void main(){
  vec2 q = vUv - uGlowPos; q.x *= uAspect;
  vec3 c = mix(uBg, uBgTop, smoothstep(0.0, 1.0, vUv.y));
  c += uGlowCol*uGlow*exp(-dot(q, q)*2.2);
  vec2 dq = vUv - 0.5; dq.x *= uAspect;
  c += DAWN*uFlare*exp(-dot(dq, dq)/(2.0*uDawnS*uDawnS));
  gl_FragColor = vec4(c, 1.0);
}`;

const QUAD_VS = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }';
const MESH_VS = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position, 1.0); }';

const FRAME_FS = /* glsl */`
uniform sampler2D tPrev; uniform float uMix, uDecode; varying vec2 vUv;
${FRAME}
void main(){ gl_FragColor = vec4(frameColor(tPrev, vUv, uDecode), uMix); }`;

const BAR_FS = /* glsl */`
uniform float uI; varying vec2 vUv;
void main(){
  float x = abs(vUv.x - 0.5)*2.0, y = abs(vUv.y - 0.5)*2.0;
  float a = exp(-x*x*9.0)*(1.0 - smoothstep(0.82, 1.0, y))*mix(0.1, 1.0, smoothstep(0.84, 0.9, y));
  gl_FragColor = vec4(vec3(1.0, 0.93, 0.78)*a*uI, 1.0);
}`;

const CREDIT_FS = /* glsl */`
uniform sampler2D tText; uniform float uReveal; uniform vec3 uInk; varying vec2 vUv;
${NOISE}
void main(){
  float a = texture2D(tText, vUv).a;
  float e = uReveal*1.2 - 0.1;
  a *= 1.0 - smoothstep(e - 0.05, e, vUv.x + (vnoise(vUv*vec2(60.0, 12.0)) - 0.5)*0.05);
  gl_FragColor = vec4(uInk, a*0.92);
}`;

// ---------------------------------------------------------------------------------- ink art
function fitFont(g, text, tpl, maxW, maxPx) {
  let px = maxPx;
  g.font = tpl.replace('#', px);
  const w = g.measureText(text).width;
  if (w > maxW) px = Math.floor(px * maxW / w);
  g.font = tpl.replace('#', px);
  return px;
}

function splitQuote(q) {
  const m = q.match(/^(.*?[.!?])\s+(.*)$/);
  return m ? [m[1], m[2]] : [q, ''];
}

/** The sheet's four ink layers packed into one texture: R title, G line, B final line, A stamp. */
function buildInk(content) {
  const layer = () => {
    const c = document.createElement('canvas'); c.width = CW; c.height = CH;
    const g = c.getContext('2d'); g.fillStyle = '#fff'; g.strokeStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle';
    return { c, g };
  };
  const T = layer(), L = layer(), F = layer(), S = layer();
  const [line1, line2] = splitQuote(content.thought.quote);

  T.g.letterSpacing = '18px';
  T.g.font = '700 64px "Space Mono"'; T.g.fillText('CLASS 8I ASSEMBLY', CW / 2, 352);
  T.g.letterSpacing = '0px';
  fitFont(T.g, 'Thought', '900 #px "Playfair Display"', 1560, 330); T.g.fillText('Thought', CW / 2, 640);
  fitFont(T.g, 'of the Day', 'italic 400 #px "Playfair Display"', 1300, 210); T.g.fillText('of the Day', CW / 2, 890);
  T.g.letterSpacing = '14px';
  T.g.font = '400 60px "Space Mono"'; T.g.fillText('11 · 12 · 2026', CW / 2, 1160);
  T.g.fillRect(CW / 2 - 60, 1068, 120, 3);

  fitFont(L.g, line1, 'italic 400 #px "Playfair Display"', 1720, 168);
  L.g.fillText(line1, CW / 2, CH / 2);

  fitFont(F.g, line2, '900 #px "Playfair Display"', 1760, 236);
  F.g.fillText(line2, CW / 2, 770);

  S.g.save(); S.g.translate(1660, 1240); S.g.rotate(-0.14); S.g.scale(1.28, 1.28);   // big enough to read from the back
  S.g.letterSpacing = '16px'; S.g.font = '700 66px "Space Mono"';
  const sw = S.g.measureText('ORIGINAL').width + 70;
  S.g.lineWidth = 9; S.g.strokeRect(-sw / 2, -62, sw, 124);
  S.g.lineWidth = 3; S.g.strokeRect(-sw / 2 + 14, -48, sw - 28, 96);
  S.g.fillText('ORIGINAL', 8, 4);
  S.g.restore();
  const r = rng(91); S.g.globalCompositeOperation = 'destination-out';
  for (let i = 0; i < 1200; i++) { S.g.globalAlpha = 0.3 + r() * 0.7; S.g.beginPath(); S.g.arc(1300 + r() * 720, 1100 + r() * 290, 0.8 + r() * 3.6, 0, 7); S.g.fill(); }

  const dT = T.g.getImageData(0, 0, CW, CH).data, dL = L.g.getImageData(0, 0, CW, CH).data;
  const dF = F.g.getImageData(0, 0, CW, CH).data, dS = S.g.getImageData(0, 0, CW, CH).data;
  const d = new Uint8Array(CW * CH * 4);
  for (let i = 0; i < d.length; i += 4) { d[i] = dT[i + 3]; d[i + 1] = dL[i + 3]; d[i + 2] = dF[i + 3]; d[i + 3] = dS[i + 3]; }
  // a DataTexture keeps the four channels independent (a canvas would premultiply them by alpha)
  const tex = new THREE.DataTexture(d, CW, CH, THREE.RGBAFormat);
  tex.flipY = true; tex.generateMipmaps = true; tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter; tex.anisotropy = 8; tex.colorSpace = THREE.NoColorSpace;
  tex.needsUpdate = true;
  return tex;
}

/** What the copies carry: the line and its stamp, drifting as they're copied.
 *  R "You were born an original." ORIGINAL · G "You were born ordinary." ORDINARY · B "You were born a copy." COPY */
function buildCopyInk(content) {
  const [line1] = splitQuote(content.thought.quote);
  const drift = (to) => /an original/i.test(line1) ? line1.replace(/an original/i, to) : line1;
  const variants = [[line1, 'ORIGINAL'], [drift('ordinary'), 'ORDINARY'], [drift('a copy'), 'COPY']];
  const out = new Uint8Array(CW * CH * 4);
  variants.forEach(([line, stamp], ch) => {
    const c = document.createElement('canvas'); c.width = CW; c.height = CH;
    const g = c.getContext('2d'); g.fillStyle = '#fff'; g.strokeStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle';
    // same face, size and place as the original's line, so the words change in place
    fitFont(g, line1, 'italic 400 #px "Playfair Display"', 1720, 168);
    g.fillText(line, CW / 2, CH / 2);
    g.save(); g.translate(1660, 1240); g.rotate(-0.14); g.scale(1.28, 1.28);
    g.letterSpacing = '16px'; g.font = '700 66px "Space Mono"';
    const sw = g.measureText(stamp).width + 70;
    g.lineWidth = 9; g.strokeRect(-sw / 2, -62, sw, 124);
    g.lineWidth = 3; g.strokeRect(-sw / 2 + 14, -48, sw - 28, 96);
    g.fillText(stamp, 8, 4);
    g.restore();
    const d = g.getImageData(0, 0, CW, CH).data;
    for (let i = 0; i < out.length; i += 4) out[i + ch] = d[i + 3];
  });
  const tex = new THREE.DataTexture(out, CW, CH, THREE.RGBAFormat);
  tex.flipY = true; tex.generateMipmaps = true; tex.minFilter = THREE.LinearMipmapLinearFilter;
  tex.magFilter = THREE.LinearFilter; tex.anisotropy = 8; tex.colorSpace = THREE.NoColorSpace;
  tex.needsUpdate = true;
  return tex;
}

function creditTexture(author) {
  const c = document.createElement('canvas'); c.width = 1024; c.height = 128;
  const g = c.getContext('2d'); g.fillStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.letterSpacing = '10px'; g.font = '700 94px "Space Mono"';   // >= 3.2 vh on a projector
  g.fillText('— ' + author.toUpperCase(), 512, 66);
  const t = new THREE.CanvasTexture(c); t.anisotropy = 8;
  return t;
}

const ONE = new THREE.Vector3(1, 1, 1);
const ZERO = new THREE.Vector3(0, 0, 0);
const IDENT = new THREE.Quaternion();
const ORIGIN_BEHIND = new THREE.Vector3(0, 0, -0.25);
const AXIS_Y = new THREE.Vector3(0, 1, 0), AXIS_Z = new THREE.Vector3(0, 0, 1);
function hashf(x) { const s = Math.sin(x * 127.1) * 43758.5453; return s - Math.floor(s); }

// ---------------------------------------------------------------------------------- section
export default class Thought extends Section {
  static id = 'totd';
  static title = 'Thought of the Day';

  constructor(ctx) {
    super(ctx);
    this.steps = 4;
    this.post = { toneMap: 0, bloom: 0, bloomThreshold: 0.85, bloomRadius: 0.6, vignette: 0, grain: 0.03 };
    this.camera.fov = FOV; this.camera.near = 0.1; this.camera.far = 400; this.camera.updateProjectionMatrix();
    this.stepT = 0; this.lastT = 0; this.hold = -1; this.entryTex = false; this.D0 = 6; this.shake = 0;
    this.sfx = new Sfx(ctx.audio, 'totd', 3.2);   // about -22 dB RMS after the show limiter, like the other sections
    // scratch objects, so a frame allocates nothing
    this._m = new THREE.Matrix4(); this._q = new THREE.Quaternion(); this._q2 = new THREE.Quaternion(); this._q3 = new THREE.Quaternion();
    this._p = new THREE.Vector3(); this._e = new THREE.Euler(); this._cam = new THREE.Vector3();
    this._look = new THREE.Vector3(); this._a = new THREE.Vector3(); this._b = new THREE.Vector3();
    this.qFlat = new THREE.Quaternion().setFromEuler(new THREE.Euler(-Math.PI / 2, 0, 0));

    this.el.innerHTML = '<div class="totd-cap"><span>Fit in.</span><span>Copy.</span><span>Repeat.</span></div>';
    this.cap = this.el.querySelector('.totd-cap');
  }

  async load() {
    await Promise.all([
      document.fonts.load('900 100px "Playfair Display"'), document.fonts.load('italic 400 100px "Playfair Display"'),
      document.fonts.load('700 40px "Space Mono"'), document.fonts.load('400 40px "Space Mono"'),
    ]).catch(() => {});
    this.inkTex = buildInk(this.ctx.content);
    this.copyTex = buildCopyInk(this.ctx.content);
    this.build();
  }

  build() {
    const S = this.scene;
    // backdrop: warm black with a soft pool of light behind the sheet; it also carries the flare
    this.backMat = new THREE.ShaderMaterial({
      vertexShader: QUAD_VS, fragmentShader: BACK_FS, depthTest: false, depthWrite: false,
      uniforms: { uBg: { value: lin('#0b0907') }, uBgTop: { value: lin('#050403') }, uGlowCol: { value: lin('#3a2a18') },
        uGlow: { value: 1 }, uFlare: { value: 1 }, uAspect: { value: 1.7 }, uDawnS: { value: 0.058 }, uGlowPos: { value: new THREE.Vector2(0.5, 0.52) } },
    });
    const back = screenQuad(this.backMat); back.renderOrder = -10; S.add(back);

    // the incoming frame (the prayer's flare), laid over everything for the first half second
    this.frameMat = new THREE.ShaderMaterial({
      vertexShader: QUAD_VS, fragmentShader: FRAME_FS, transparent: true, depthTest: false, depthWrite: false,
      uniforms: { tPrev: { value: null }, uMix: { value: 0 }, uDecode: { value: 1 } },
    });
    this.frameQuad = screenQuad(this.frameMat); this.frameQuad.renderOrder = 100; S.add(this.frameQuad);

    const uniforms = () => ({
      tInk: { value: this.inkTex }, tCopy: { value: this.copyTex }, uSoloLit: { value: 0 }, uSize: { value: new THREE.Vector2(SW, SH) }, uTime: { value: 0 },
      uCurl: { value: 0.5 }, uFlutter: { value: 0 },
      uReveal: { value: new THREE.Vector4() }, uTitleGone: { value: 0 }, uLineXf: { value: new THREE.Vector2(1, 0) },
      uKick: { value: new THREE.Vector2(1 - 420 / CH, 1 - 1030 / CH) },
      uPaper: { value: lin('#efe5cf') }, uPaperGrey: { value: lin('#a8a7a3') }, uInk: { value: lin('#17120d') },
      uKickInk: { value: lin('#8a6534') }, uStampInk: { value: lin('#8a3a1f') },
      uWarm: { value: 1 }, uLight: { value: 1 }, uFlare: { value: 0 }, uDawnS: { value: 0.058 }, uAspect: { value: 1.7 },
      uKeyDir: { value: new THREE.Vector3(-0.35, 0.45, 1) }, uKeyCol: { value: new THREE.Vector3(0.7, 0.68, 0.62) },
      uAmb: { value: new THREE.Vector3(0.36, 0.34, 0.31) },
      uSpotPos: { value: new THREE.Vector3(0, 6, 3) }, uSpotCol: { value: new THREE.Vector3(1.0, 0.82, 0.58) }, uSpotI: { value: 0 },
      uBarX: { value: -1 }, uBarI: { value: 0 },
      uFog: { value: lin('#0b0907') }, uCam: { value: new THREE.Vector3() }, uFogD: { value: 0 },
    });

    // the original
    this.paperMat = new THREE.ShaderMaterial({ vertexShader: PAPER_VS, fragmentShader: PAPER_FS, uniforms: uniforms(), side: THREE.DoubleSide });
    this.sheet = new THREE.Group(); S.add(this.sheet);
    this.paper = new THREE.Mesh(new THREE.PlaneGeometry(SW, SH, 48, 34), this.paperMat);
    this.sheet.add(this.paper);
    // the credit, which writes itself under the final line
    this.creditMat = new THREE.ShaderMaterial({ vertexShader: MESH_VS, fragmentShader: CREDIT_FS, transparent: true, depthWrite: false,
      uniforms: { tText: { value: creditTexture(this.ctx.content.thought.author) }, uReveal: { value: 0 }, uInk: { value: lin('#5a4024') } } });
    const cw = SW * 0.5;
    this.credit = new THREE.Mesh(new THREE.PlaneGeometry(cw, cw / 8), this.creditMat);
    this.credit.position.set(0, -SH * 0.5 + SH * 0.27, 0.025);   // clear above the stamp
    this.sheet.add(this.credit);
    // the copier lamp
    this.barMat = new THREE.ShaderMaterial({ vertexShader: MESH_VS, fragmentShader: BAR_FS, transparent: true, depthWrite: false,
      blending: THREE.AdditiveBlending, uniforms: { uI: { value: 0 } } });
    this.bar = new THREE.Mesh(new THREE.PlaneGeometry(0.34, SH * 1.12), this.barMat);
    this.bar.position.z = 0.06; this.sheet.add(this.bar);

    // the copies: one instanced mesh, lit by a cold overhead light and lost in fog far away
    this.copyMat = new THREE.ShaderMaterial({ vertexShader: PAPER_VS, fragmentShader: PAPER_FS, uniforms: uniforms(), defines: { COPY: '' }, side: THREE.DoubleSide });
    const cu = this.copyMat.uniforms;
    cu.uWarm.value = 0; cu.uKeyDir.value.set(0.1, 1, 0.35); cu.uKeyCol.value.set(0.62, 0.63, 0.66); cu.uAmb.value.set(0.14, 0.14, 0.15);
    cu.uFogD.value = 0.03;
    const geo = new THREE.PlaneGeometry(SW, SH, 6, 4);
    this.aGen = new Float32Array(N_COPIES); this.aSeed = new Float32Array(N_COPIES); this.aLit = new Float32Array(N_COPIES).fill(1);
    geo.setAttribute('aGen', new THREE.InstancedBufferAttribute(this.aGen, 1));
    geo.setAttribute('aSeed', new THREE.InstancedBufferAttribute(this.aSeed, 1));
    this.aVar = new Float32Array(N_COPIES).fill(2); this.aSolo = new Float32Array(N_COPIES);
    geo.setAttribute('aVar', new THREE.InstancedBufferAttribute(this.aVar, 1));
    geo.setAttribute('aSolo', new THREE.InstancedBufferAttribute(this.aSolo, 1));
    this.litAttr = new THREE.InstancedBufferAttribute(this.aLit, 1); this.litAttr.setUsage(THREE.DynamicDrawUsage);
    geo.setAttribute('aLit', this.litAttr);
    this.copies = new THREE.InstancedMesh(geo, this.copyMat, N_COPIES);
    this.copies.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.copies.frustumCulled = false;
    S.add(this.copies);

    // slots: the original keeps one near the middle; copies fill outwards from it
    const r = rng(23);
    const slot = (c, rr) => new THREE.Vector3(c * PITCH_X + (r() - 0.5) * 0.9, FIELD_Y + r() * 0.14, 1.2 - rr * PITCH_Z + (r() - 0.5) * 0.8);
    this.origSlot = slot(ORIG_SLOT.c, ORIG_SLOT.r); this.origSlot.y += 0.02;
    this.origSlotQ = new THREE.Quaternion().setFromAxisAngle(AXIS_Y, 0.05).multiply(this.qFlat);
    const slots = [];
    for (let rr = 0; rr < ROWS; rr++) for (let c = -(COLS - 1) / 2; c <= (COLS - 1) / 2; c++) {
      if (c === ORIG_SLOT.c && rr === ORIG_SLOT.r) continue;
      const p = slot(c, rr);
      slots.push({ p, row: rr, d: Math.hypot((p.x - this.origSlot.x) * 0.8, p.z - this.origSlot.z) + r() * 2.5, yaw: (r() - 0.5) * 0.3 });
    }
    slots.sort((a, b) => a.d - b.d);
    this.slots = slots;
    // when each copy leaves the original (seconds into step 2)
    this.passes = []; let t = 0.6;
    for (let k = 0; k < N_SOLO; k++) { const dur = 0.78 * Math.pow(0.8, k); this.passes.push({ t, dur }); t += dur + 0.16 * Math.pow(0.8, k); }
    this.floodA = t; this.floodB = t + 2.5;
    slots.forEach((s, i) => {
      this.aGen[i] = i < N_SOLO ? SOLO_GEN[i] : 1 - Math.exp(-(i + 1) * 0.22);   // each generation a little worse
      this.aSeed[i] = r();
      if (i < N_SOLO) {
        // the first copies stack up in front of the original, where their drifting words can be read;
        // when the flood starts they peel off the top of the stack and scatter into the field
        this.aVar[i] = SOLO_VAR[i]; this.aSolo[i] = 1;
        s.emerge = this.passes[i].t + this.passes[i].dur; s.swing = i % 2 ? -1 : 1;
        s.front = new THREE.Vector3((r() - 0.5) * 0.12, (r() - 0.5) * 0.08, 0.16 + 0.09 * i);
        s.frontQ = new THREE.Quaternion().setFromAxisAngle(AXIS_Z, (r() - 0.5) * 0.07);
        s.launch = this.floodA + 0.05 + (N_SOLO - 1 - i) * 0.1; s.dur = 1.4;
      } else {
        s.launch = lerp(this.floodA, this.floodB, (i - N_SOLO) / (N_COPIES - N_SOLO)) + r() * 0.05;
        s.dur = 1.55 + r() * 0.3;
      }
      s.side = (i % 2 ? 1 : -1) * (0.6 + r() * 1.6);
      s.lift = 1.2 + r() * 2.2;
      s.spin = (r() - 0.5) * 1.2;
      s.qEnd = new THREE.Quaternion().setFromAxisAngle(AXIS_Y, s.yaw).multiply(this.qFlat);
    });
    this.origLaunch = this.floodB + 0.25; this.origDur = 1.5;
  }

  // ------------------------------------------------------------------------------ lifecycle
  enter(from) {
    const tex = from && from.tex;
    this.frameMat.uniforms.tPrev.value = tex || null;
    this.frameMat.uniforms.uDecode.value = 0;   // from.tex is linear light
    this.entryTex = !!tex;
    this.stepT = 0; this.lastT = 0; this.step = 0; this.hold = -1;
    this.cap.classList.remove('on');
    this.sfx.open(0.2);
    if (this.isShot() && this.shotStep() > 0) this.stepT = -1000; // shots of later steps start settled
    this.resize(this.ctx.size.w, this.ctx.size.h);
  }

  setStep(i, instant = false) {
    if (this.isShot() && i === this.shotStep()) instant = false;   // so ?t= samples the animation
    const prevStep = this.step, prevT = this.time - this.stepT;
    this.step = i;
    this.stepT = instant ? this.time - 1000 : this.time;
    this.lastT = instant ? 1000 : 0;
    this.cap.classList.toggle('on', i === 2 && instant);
    // clicked before the step has finished? let it finish first, then start the next one
    this.hold = -1; this.ffDur = 0;
    if (!instant && !this.isShot() && i === prevStep + 1 && prevT >= 0 && prevT < this.settle(prevStep)) {
      // ...but fast: the rest of it plays sped up, so a click always lands within a second
      const rest = this.settle(prevStep) - prevT;
      this.holdDur = Math.min(rest, 0.9); this.holdA = prevT;
      this.stepT = this.time + this.holdDur; this.hold = prevStep; this.lastT = prevT;
    }
  }

  /** A click before the last step's payoff is on screen finishes it (fast) instead of leaving. */
  hurry() {
    if (this.isShot() || this.step !== this.steps - 1) return false;
    let T = this.time - this.stepT;
    if (this.hold >= 0) { this.hold = -1; this.lastT = 0; T = 0; }   // still finishing the step before
    if (this.ffDur > 0) T = this.ffT(this.time);
    const end = this.settle(this.step);
    if (T >= end - 0.3) return false;
    this.ffA = Math.max(T, 0); this.ffT0 = this.time; this.ffDur = Math.min(end - this.ffA, 0.9);
    return true;
  }
  ffT(t) { const u = (t - this.ffT0) / this.ffDur; return u < 1 ? this.ffA + (this.settle(this.step) - this.ffA) * Math.max(u, 0) : this.settle(this.step) + (t - this.ffT0 - this.ffDur); }

  async leave() {
    this.cap.classList.remove('on');
    await this.ctx.anim(0.35, () => {});
    return null;
  }

  exit() { this.sfx.close(1); this.cap.classList.remove('on'); }

  resize(w, h) {
    this.camera.aspect = w / h; this.camera.updateProjectionMatrix();
    const tan = Math.tan(THREE.MathUtils.degToRad(FOV / 2));
    this.D0 = Math.max(SW / (0.7 * 2 * tan * this.camera.aspect), SH / (0.76 * 2 * tan));
    if (this.backMat) this.backMat.uniforms.uAspect.value = w / h;
    if (this.paperMat) { this.paperMat.uniforms.uAspect.value = w / h; this.copyMat.uniforms.uAspect.value = w / h; }
  }

  isShot() { return import.meta.env.DEV && /[?&]shot\b/.test(location.search); }
  /** The ?step= of a shot, only when the shot is of this section (?s= names another one: -1). */
  shotStep() {
    const q = new URLSearchParams(location.search), sid = q.get('s');
    if (sid && sid !== this.constructor.id) return -1;
    return +(q.get('step') || 0);
  }

  /** Play a sound once when the step's clock crosses `at` (never when jumping straight to a step). */
  hit(T, at) { return this.lastT < at && T >= at && T - at < 0.25; }

  // ------------------------------------------------------------------------------ frame
  /** Seconds step i needs to come to rest. */
  settle(i) {
    if (i === 0) return 3.4;
    if (i === 1) return 3.6;
    if (i === 2) {
      let e = Math.max(this.origLaunch + this.origDur + 0.6, 4.8);
      for (const sl of this.slots) e = Math.max(e, sl.launch + sl.dur);
      return e + 0.1;
    }
    return FINAL_AT + 1.4;
  }

  update(t) {
    let T = t - this.stepT, s = this.step;
    if (this.hold >= 0) {
      if (T < 0) { s = this.hold; T = this.holdA + (this.settle(s) - this.holdA) * (1 + T / this.holdDur); } else { this.hold = -1; this.lastT = -1; }
    }
    if (this.ffDur > 0 && this.hold < 0) T = this.ffT(t);
    const P = this.paperMat.uniforms, C = this.copyMat.uniforms;
    P.uTime.value = t; C.uTime.value = t;

    // defaults are the settled state of the earlier steps
    const cam = this._cam.set(0, 0, this.D0), look = this._look.set(0, 0, 0);
    let flare = 0, frameMix = 0, glow = 1, vig = 0.3, bloom = 0.45, dawnS = 0.058, backDawn = 0;
    let titleR = s === 0 ? 0 : 1.2, titleGone = s >= 1 ? 1 : 0;
    let lineR = s >= 1 ? 1.2 : 0, stampR = s >= 1 ? 1.3 : 0, finalR = 0, creditR = 0;
    let lineXf = 1, lineLift = 0, warm = 1, flutter = 0, light = 1;
    let barI = 0, barX = -1, spotI = 0, fieldMix = 0, jolt = 0, drifting = true;
    const sheetP = this._p.set(0, 0, 0), sheetQ = this._q.identity();
    this.shake = 0;

    if (s === 0) {
      // the prayer leaves one dawn glow on near-black; it lands on the sheet and becomes its light
      frameMix = this.entryTex ? 1 - smooth(seg(T, 0.05, 0.6)) : 0;
      // glow -> warm rectangle -> sheet: the light only ever spreads over the paper, never the surround
      const spread = smoother(seg(T, 0.35, 2.3));
      dawnS = lerp(0.058, 0.3, spread);
      flare = Math.pow(0.058 / dawnS, 0.8) * (1 - smooth(seg(T, 1.8, 3.0)));
      backDawn = 1 - smooth(seg(T, 0.25, 0.9));
      light = lerp(0.002, 1, smooth(seg(T, 0.45, 2.5)));
      const dolly = ease.glide(seg(T, 0, 3.0));
      cam.z = lerp(this.D0 * 1.12, this.D0, dolly);   // a slow push in: the sheet always sits on black
      sheetQ.setFromEuler(this._e.set(lerp(-0.16, 0, dolly), lerp(0.22, 0, dolly), lerp(0.05, 0, dolly)));
      titleR = 1.2 * ease.silk(seg(T, 1.5, 3.4));
      glow = seg(T, 0.6, 2.6);
      vig = 0.3 * seg(T, 0.4, 2.2); bloom = 0.45 * seg(T, 0.6, 2.2);
      if (this.hit(T, 0.2)) { this.sfx.swell(0, 0.05, 4.5, 196); }
      if (this.hit(T, 1.7)) { this.sfx.bell(0, 587, 0.045); }
    } else if (s === 1) {
      titleGone = ease.silk(seg(T, 0, 1.0));
      lineR = 1.2 * smooth(seg(T, 0.8, 2.8));
      stampR = 1.3 * seg(T, 3.25, 3.4);
      jolt = T > 3.25 ? Math.exp(-(T - 3.25) * 9) : 0;
      cam.z = lerp(this.D0, this.D0 * 0.95, ease.glide(seg(T, 0, 4)));
      if (this.hit(T, 0.85)) { this.sfx.paper(0, 0.07, 1.8); }
      if (this.hit(T, 3.25)) { this.sfx.thump(0, 0.27); }
    } else if (s === 2) {
      cam.z = this.D0 * 0.95;
      // the copier lamp: solo passes, then a fast strobe while the flood pours out
      let solo = null; for (const p of this.passes) if (T >= p.t && T < p.t + p.dur) solo = p;
      if (solo) { barX = (T - solo.t) / solo.dur; barI = 1.5 * Math.sqrt(Math.sin(Math.PI * barX)); }
      else if (T >= this.floodA && T < this.floodB) { const f = (T - this.floodA) * 5.5; barX = 1 - Math.abs((f % 2) - 1); barI = 0.95 * (1 - seg(T, this.floodB - 0.3, this.floodB)); }
      barX = barX * 1.1 - 0.05;
      for (const p of this.passes) if (this.hit(T, p.t)) this.sfx.copierPass(0, p.dur, 0.13);
      if (this.hit(T, this.floodA)) { this.sfx.copierPass(0, this.floodB - this.floodA, 0.12); for (let i = 0; i < 14; i++) this.sfx.paper(i * 0.18, 0.05, 0.3); }
      // the camera eases back, then rises to look over the whole field
      const pull = ease.glide(seg(T, 0, 3.0)), rise = ease.glide(seg(T, this.floodA - 0.6, this.origLaunch + this.origDur + 0.4));
      cam.set(lerp(0, 0.8, pull), lerp(0, 0.6, pull), lerp(this.D0 * 0.95, this.D0 * 1.45, pull)).lerp(OVER_POS, rise);
      look.lerp(OVER_LOOK, rise);
      // the original drops into its slot, and the cold room light takes it
      const op = seg(T, this.origLaunch, this.origLaunch + this.origDur);
      if (op > 0) { this.flight(sheetP, sheetQ, ZERO, IDENT, this.origSlot, this.origSlotQ, op, 1.8, 0.6, -0.8); drifting = false; }
      fieldMix = smooth(seg(T, this.origLaunch, this.origLaunch + this.origDur + 0.5));
      warm = 1 - 0.85 * fieldMix; flutter = Math.sin(Math.PI * op);
      glow = 1 - smooth(seg(T, 0, 3));
      if (T >= this.floodA && T < 1000 && !this.cap.classList.contains('on')) this.cap.classList.add('on');
    } else {
      drifting = false;
      if (this.cap.classList.contains('on')) this.cap.classList.remove('on');
      if (this.hit(T, 0.05)) { for (let i = 0; i < 7; i++) this.sfx.relay(0.04 + i * 0.08, 0.09); }
      // a warm spot finds the original; it warms back up, rises out of the field and turns to us
      // strong enough to pick the sheet out of the dark field, then easing off so the final page isn't blown out
      // (tight: on a hall projector a dark field reads as nothing, so the card is back up in about 2 s)
      spotI = lerp(1.4, 0.3, smooth(seg(T, 1.25, 2.6))) * smooth(seg(T, 0.7, 1.05)) * (T > 0.7 && T < 0.95 ? 0.6 + 0.4 * Math.sin(T * 90) : 1);
      warm = lerp(0.15, 1, smooth(seg(T, 0.8, 1.45)));
      fieldMix = 1 - smooth(seg(T, 0.9, 2.0));
      const op = seg(T, 0.8, 2.0);
      this.flight(sheetP, sheetQ, this.origSlot, this.origSlotQ, ZERO, IDENT, ease.glide(op), 2.6, 0, 0);
      flutter = Math.sin(Math.PI * op) * 0.8;
      light = T < 0.7 ? lerp(1, 0.25, smooth(seg(T, 0.3, 0.6))) : lerp(0.25, 1, smooth(seg(T, 0.7, 1.2)));
      // the camera comes back down to the front
      const back = ease.glide(seg(T, 0.7, 2.1));
      cam.copy(OVER_POS).lerp(this._a.set(0, 0.55, this.D0), back);
      look.copy(OVER_LOOK).lerp(ZERO, back);
      // the first sentence lifts and shrinks; the second one lands
      const lx = ease.glide(seg(T, 1.75, 2.25));
      lineXf = lerp(1, 0.78, lx); lineLift = lerp(0, 0.272, lx);   // stays >= 3.2 vh on the final card
      finalR = 1.3 * seg(T, FINAL_AT, FINAL_AT + 0.15);
      jolt = T > FINAL_AT ? Math.exp(-(T - FINAL_AT) * 8) : 0;
      this.shake = T > FINAL_AT ? Math.exp(-(T - FINAL_AT) * 7) * 0.035 : 0;
      creditR = smooth(seg(T, FINAL_AT + 0.45, FINAL_AT + 1.2));
      glow = 0.6 * smooth(seg(T, 1.5, 3));
      if (op >= 1) drifting = true;
      if (this.hit(T, 0.72)) { this.sfx.hum(0, 1.2, 0.04); this.sfx.bell(0.1, 440, 0.05); }
      if (this.hit(T, 0.85)) { this.sfx.whoosh(0, 1.2, 0.07); }
      if (this.hit(T, FINAL_AT)) { this.sfx.thump(0, 0.34); this.sfx.swell(0.05, 0.075, 5, 220); }
      if (this.hit(T, FINAL_AT + 0.45)) { this.sfx.paper(0, 0.04, 0.9); }
    }

    // ---- the copies
    this.updateCopies(s, T);
    if (s === 3) this.updateLights(T);
    else if (this.aLit[0] !== 1) { this.aLit.fill(1); this.litAttr.needsUpdate = true; }

    // ---- the original sheet, breathing gently whenever it is at rest
    if (drifting) {
      this._q2.setFromEuler(this._e.set(Math.sin(t * 0.23 + 1) * 0.025, Math.sin(t * 0.31) * 0.035, 0));
      sheetQ.multiply(this._q2);
      sheetP.y += Math.sin(t * 0.4) * 0.025;
    }
    this.sheet.position.copy(sheetP); this.sheet.position.z -= jolt * 0.12;
    this.sheet.quaternion.copy(sheetQ);
    this.bar.visible = false;   // the sweep is carried by the sheen on the paper alone
    this.bar.position.x = (barX - 0.5) * SW; this.barMat.uniforms.uI.value = barI;
    this.credit.visible = creditR > 0.001;
    this.creditMat.uniforms.uReveal.value = creditR;

    P.uReveal.value.set(titleR, lineR, finalR, stampR);
    P.uTitleGone.value = titleGone; P.uLineXf.value.set(lineXf, lineLift);
    P.uWarm.value = warm; P.uLight.value = light; P.uFlare.value = flare; P.uDawnS.value = dawnS; P.uFlutter.value = flutter;
    P.uBarX.value = barX; P.uBarI.value = barI * 0.16;
    // the stack of copies in front of the original: lit like it, and swept by the same lamp
    C.uSoloLit.value = s === 2 ? 1 - smooth(seg(T, this.floodA, this.floodA + 1.0)) : 0;
    C.uBarX.value = barX; C.uBarI.value = s === 2 && T < this.floodA ? barI * 0.16 : 0;
    P.uSpotI.value = spotI; P.uSpotPos.value.set(sheetP.x - 1.5, sheetP.y + 5, sheetP.z + 4);
    // while it lies among the copies the original takes the field's cold light
    P.uKeyDir.value.set(-0.35, 0.45, 1).lerp(C.uKeyDir.value, fieldMix);
    P.uKeyCol.value.set(0.7, 0.68, 0.62).lerp(C.uKeyCol.value, fieldMix);
    P.uAmb.value.set(0.36, 0.34, 0.31).lerp(C.uAmb.value, fieldMix);
    P.uFogD.value = C.uFogD.value * fieldMix;

    this.frameMat.uniforms.uMix.value = frameMix; this.frameQuad.visible = frameMix > 0.001;
    this.backMat.uniforms.uFlare.value = backDawn; this.backMat.uniforms.uDawnS.value = 0.058; this.backMat.uniforms.uGlow.value = glow;

    // ---- camera: always drifting a little, plus the final line's small shake
    cam.x += Math.sin(t * 0.21) * 0.06; cam.y += Math.sin(t * 0.17 + 1.3) * 0.04;
    if (this.shake > 0) { cam.x += Math.sin(t * 61) * this.shake; cam.y += Math.cos(t * 53) * this.shake; }
    this.camera.position.copy(cam);
    this.camera.lookAt(look);
    P.uCam.value.copy(cam); C.uCam.value.copy(cam);
    this.post.vignette = vig; this.post.bloom = bloom;
    this.lastT = T;
  }

  /** Arc from (pa,qa) to (pb,qb): rises by `lift`, swings sideways by `side`, back by `back`. */
  flight(outP, outQ, pa, qa, pb, qb, p, lift, side, back) {
    const e = smoother(p), u = 1 - e;
    const mx = (pa.x + pb.x) / 2 + side, my = Math.max(pa.y, pb.y) + lift, mz = (pa.z + pb.z) / 2 + back;
    outP.set(u * u * pa.x + 2 * u * e * mx + e * e * pb.x, u * u * pa.y + 2 * u * e * my + e * e * pb.y, u * u * pa.z + 2 * u * e * mz + e * e * pb.z);
    outQ.copy(qa).slerp(qb, smooth(p));
  }

  updateCopies(s, T) {
    const m = this._m, p = this._a, q = this._q3;
    for (let i = 0; i < N_COPIES; i++) {
      const sl = this.slots[i];
      const k = s < 2 ? -1 : s > 2 ? 1 : (T - sl.launch) / sl.dur;
      if (sl.front && s === 2 && k < 0) {
        const e = (T - sl.emerge) / EMERGE;
        if (e < 0) m.compose(sl.p, sl.qEnd, ZERO);
        else if (e >= 1) m.compose(sl.front, sl.frontQ, ONE);
        else {
          // out from behind the original, wide round its edge, and in on top of the stack
          const w = smooth(seg(e, 0.33, 0.67));
          p.set(sl.swing * 4.7 * Math.sin(Math.PI * e) + sl.front.x * w, 0.18 * Math.sin(Math.PI * e) + sl.front.y * w, lerp(ORIGIN_BEHIND.z, sl.front.z, w));
          q.copy(IDENT).slerp(sl.frontQ, w); this._q2.setFromAxisAngle(AXIS_Y, -sl.swing * 0.35 * Math.sin(Math.PI * e)); q.multiply(this._q2);
          m.compose(p, q, ONE);
        }
      } else if (k < 0) m.compose(sl.p, sl.qEnd, ZERO);
      else if (k >= 1) m.compose(sl.p, sl.qEnd, ONE);
      else {
        if (sl.front) this.flight(p, q, sl.front, sl.frontQ, sl.p, sl.qEnd, k, sl.lift, sl.side, -0.6);
        else this.flight(p, q, ORIGIN_BEHIND, IDENT, sl.p, sl.qEnd, k, sl.lift, sl.side, -1.2);
        this._q2.setFromAxisAngle(AXIS_Z, Math.sin(Math.PI * k) * sl.spin); q.multiply(this._q2);
        m.compose(p, q, ONE);
      }
      this.copies.setMatrixAt(i, m);
    }
    this.copies.instanceMatrix.needsUpdate = true;
  }

  updateLights(T) {
    for (let i = 0; i < N_COPIES; i++) {
      const row = this.slots[i].row;
      const off = 0.06 + (ROWS - 1 - row) / (ROWS - 1) * 0.5;    // far rows go first
      let lit;
      if (T < off - 0.1) lit = 1;
      else if (T < off) lit = hashf(Math.floor(T * 28) + row * 7.1) > 0.45 ? 1 : 0.3;
      else lit = lerp(0.2, 0.3, seg(T, 1.5, 3));   // dim, never black: it must survive a washed-out projector
      this.aLit[i] = lit;
    }
    this.litAttr.needsUpdate = true;
  }
}

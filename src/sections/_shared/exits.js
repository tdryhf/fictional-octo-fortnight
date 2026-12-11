// Exits: 3D outgoing halves of a seam, played from a section's leave(). No fades, no dims.
// Each one grabs the section's own last frame (DOM excluded, so hide DOM text first), lays it on
// a live 3D surface hung off the section's camera, puts black behind it, and moves that surface.
//
//   Vortex  the whole picture is a rubber sheet that gets sucked into a whirlpool: it swirls,
//           sinks into a deep funnel (real depth, real perspective) and collapses into one hot
//           warm point in the centre, all toned bronze. Ends: one warm point, centred, on black.
//           (Band -> Skit 2)
//   Embers  the picture burns away from its dark parts first; the burning edge glows gold and each
//           burnt bit lifts off as an ember that rises and drifts through depth toward the camera.
//           Ends: a sparse field of gold embers drifting up on black. (Dance -> Thank you)
//
// Usage (in a section):
//   load():  this.exitFx = new Vortex(this.camera);         // built in load() so the show warms it up
//   leave(): await this.exitFx.play(this, { dur: 1.5 });    // then return your state
//   enter()/exit(): this.exitFx.release();
// play() sets the section's post to a neutral grade (no tone map, vignette or grain) so the held
// frame shows 1:1; the section's own exit() restores its grade as before.
import * as THREE from 'three';
import { HeldFrame } from './frame.js';
import { INV_ACES } from './stage3d.js';

const BLACK_VS = 'void main(){ gl_Position = vec4(position.xy, 0.9999, 1.0); }';
const BLACK_FS = 'void main(){ gl_FragColor = vec4(0.0, 0.0, 0.0, 1.0); }';
function blackBacking(camera) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({
    vertexShader: BLACK_VS, fragmentShader: BLACK_FS, transparent: true, depthTest: false, depthWrite: false, toneMapped: false }));
  m.frustumCulled = false; m.renderOrder = 997; m.visible = false; camera.add(m);
  return m;
}
const NEUTRAL = { toneMap: 0, vignette: 0, grain: 0, exposure: 1, saturation: 1 };

const NOISE = /* glsl */`
float h21(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x*p.y); }
float vnoise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0 - 2.0*f);
  return mix(mix(h21(i), h21(i + vec2(1.0, 0.0)), f.x), mix(h21(i + vec2(0.0, 1.0)), h21(i + vec2(1.0, 1.0)), f.x), f.y); }
float fbm(vec2 p){ return vnoise(p)*0.55 + vnoise(p*2.1 + 3.7)*0.3 + vnoise(p*4.3 + 9.1)*0.15; }
`;

/* ------------------------------------------------------------------------------------ Vortex */
const VORTEX_VS = /* glsl */`
uniform float uK, uAspect, uDepth;
varying vec2 vUv; varying float vSpin; varying float vR;
void main(){
  vUv = uv;
  vec2 p = vec2((uv.x - 0.5)*uAspect, uv.y - 0.5);
  float r = length(p), k = uK;
  // the pull starts in the middle and spreads out; the inner ring always leads
  float lead = clamp(k*1.35 - r*0.5, 0.0, 1.0);
  float pull = lead*lead*(3.0 - 2.0*lead);
  // swirl: tighter near the eye (angular speed ~ 1/r), growing all the way in
  float ang = pull*(1.6 + 2.6/(r + 0.25)) + k*k*3.0;
  float rr = r*(1.0 - pull*0.97);
  vec2 q = rr > 0.0 ? mat2(cos(ang), -sin(ang), sin(ang), cos(ang))*p*(rr/max(r, 1e-4)) : p;
  // the funnel: the sheet sinks away from the camera, deepest where it has been pulled furthest
  float z = -uDepth*(pull*pull*(0.6 + 0.4/(r + 0.35)) + k*k*k*0.6);
  // a soft bulge toward the camera at the rim, as if the surface tension lifts before it gives
  z += 0.35*sin(clamp(lead*3.14159, 0.0, 3.14159))*(1.0 - k);
  vSpin = pull; vR = rr;
  vec3 pos = vec3(q.x/uAspect, q.y + 0.5, z);
  gl_Position = projectionMatrix*modelViewMatrix*vec4(pos, 1.0);
}`;
const VORTEX_FS = /* glsl */`
uniform sampler2D tPrev; uniform float uK, uAspect; uniform vec3 uCol;
varying vec2 vUv; varying float vSpin; varying float vR;
void main(){
  vec3 src = texture2D(tPrev, vUv).rgb;
  // one colour: the picture is toned to the seam colour as it starts to turn, so the whirl reads as
  // a single warm metal, not a rainbow
  float lum = dot(src, vec3(0.3, 0.59, 0.11));
  vec3 col = mix(src, uCol*lum*1.5, smoothstep(0.0, 0.3, uK));
  // light gathers along the inner turns (the accretion glow) and warms toward the eye
  float glow = vSpin*vSpin*exp(-vR*3.0);
  col = col*(1.0 - 0.6*vSpin) + uCol*glow*1.6 + mix(uCol, vec3(1.0, 0.95, 0.85), 0.5)*pow(glow, 3.0)*1.2;
  float a = 1.0 - smoothstep(0.8, 1.0, uK);
  gl_FragColor = vec4(col*a, a);
}`;
const STAR_FS = /* glsl */`
uniform float uI, uAspect; uniform vec3 uCol; varying vec2 vUv;
void main(){
  // one warm point of light with a soft halo: no flare cross
  vec2 d = (vUv - 0.5)*vec2(uAspect, 1.0); float r = length(d);
  float core = exp(-r*r*7000.0)*2.4 + exp(-r*60.0)*0.8 + exp(-r*16.0)*0.18;
  vec3 col = mix(uCol, vec3(1.0, 0.96, 0.88), clamp(core*0.45, 0.0, 1.0))*core*uI;
  gl_FragColor = vec4(col, 0.0);                                  // additive over whatever is behind
}`;

export class Vortex {
  constructor(camera, { segments = 128 } = {}) {
    this.camera = camera;
    this.black = blackBacking(camera);
    this.u = { uK: { value: 0 }, uDepth: { value: 7 }, uCol: { value: new THREE.Color('#e9c48a') } };
    this.frame = new HeldFrame(camera, VORTEX_FS, this.u, { segments, vertexShader: VORTEX_VS, renderOrder: 998 });
    this.starU = { uI: { value: 0 }, uCol: this.u.uCol };
    this.star = new HeldFrame(camera, STAR_FS, this.starU, { renderOrder: 999, D: 3.9 });
    this.star.pivot.visible = false;
  }
  async play(section, { dur = 1.2, color = '#e9c48a' } = {}) {
    const ctx = section.ctx;
    const { tex } = ctx.show.capture();
    Object.assign(section.post, NEUTRAL);
    this.u.uCol.value.set(color);
    this.frame.hold(ctx.renderer, tex);
    // the star layer needs no picture; hold() only to size it (its shader ignores tPrev)
    this.star.hold(ctx.renderer, tex);
    this.black.visible = true;
    await ctx.anim(dur, (k) => {
      this.frame.fit(); this.star.fit();
      this.u.uK.value = k;
      // the eye ignites as the picture pours in, then holds as the one star the next slide takes
      this.starU.uI.value = Math.min(1, Math.pow(Math.max(0, (k - 0.25) / 0.6), 1.6));
    }, (t) => t);
    this.frame.release();                                           // leave only the star on black
  }
  release() { this.frame.release(); this.star.release(); this.black.visible = false; this.u.uK.value = 0; this.starU.uI.value = 0; }
}

/* ------------------------------------------------------------------------------------ Embers */
const BURN_FS = /* glsl */`
uniform sampler2D tPrev; uniform float uK, uAspect, uEdge; varying vec2 vUv;
${NOISE}
float burnAt(vec2 uv, vec3 c){
  float lum = dot(c, vec3(0.3, 0.59, 0.11));
  return fbm(uv*vec2(uAspect, 1.0)*5.0)*0.62 + (1.0 - clamp(lum*2.0, 0.0, 1.0))*-0.25 + uv.y*0.25 + 0.12;
}
void main(){
  vec3 c = texture2D(tPrev, vUv).rgb;
  float b = burnAt(vUv, c), th = uK*1.3 - 0.15;
  float d = b - th;                                              // < 0: already burnt
  if (uEdge < 0.5) {
    // soft mode: no hard holes and no outline. The picture sinks smoothly into the dark while the
    // lit parts of it lift off as warm embers, so nothing reads as a gap in the stage.
    float keepc = smoothstep(-0.14, 0.06, d);
    gl_FragColor = vec4(c*keepc, 1.0);
    return;
  }
  if (d < 0.0) discard;
  float edge = (1.0 - smoothstep(0.0, 0.022, d)) * uEdge;   // uEdge 0: no glowing burn line, a clean dissolve
  vec3 ember = mix(vec3(1.0, 0.35, 0.05), vec3(1.0, 0.85, 0.45), edge*edge)*1.7;
  // the paper chars just ahead of the flame
  c *= 1.0 - (1.0 - smoothstep(0.0, 0.12, d))*0.75*uEdge;
  gl_FragColor = vec4(mix(c, ember, edge), 1.0);
}`;
const EMBER_VS = /* glsl */`
uniform sampler2D tPrev; uniform float uK, uAspect, uPx, uD, uEdge; uniform vec2 uSize;
attribute vec4 aRnd;
varying vec3 vCol; varying float vA;
${NOISE}
float burnAt(vec2 uv, vec3 c){
  float lum = dot(c, vec3(0.3, 0.59, 0.11));
  return fbm(uv*vec2(uAspect, 1.0)*5.0)*0.62 + (1.0 - clamp(lum*2.0, 0.0, 1.0))*-0.25 + uv.y*0.25 + 0.12;
}
void main(){
  vec2 uv = position.xy;
  vec3 c = texture2D(tPrev, uv).rgb;
  float born = (burnAt(uv, c) + 0.15)/1.3;                     // the moment the flame reaches this spot
  float age = max(0.0, (uK - born)*1.5);
  float lum = dot(c, vec3(0.3, 0.59, 0.11));
  // rise with a lazy sway; some drift toward the camera, some fall back into the dark
  vec3 p = vec3((uv - 0.5)*uSize, -uD);
  float up = age*age*(0.9 + aRnd.x*1.4) + age*0.25;
  p.x += sin(age*(2.0 + aRnd.y*3.0) + aRnd.z*6.28)*0.12*age + (aRnd.w - 0.5)*age*0.5;
  p.y += up;
  p.z += (aRnd.z - 0.35)*age*2.6;
  vec4 mv = modelViewMatrix*vec4(p, 1.0);
  gl_Position = projectionMatrix*mv;
  float keep = step(0.8, aRnd.x) + step(0.6, lum)*0.6;          // a few embers (and the lights) outlive the rest
  float life = exp(-age*mix(2.2, 0.28, clamp(keep, 0.0, 1.0)));
  vA = step(0.0001, age)*life*(0.35 + 0.65*smoothstep(0.0, 0.08, age));
  float sm = 1.0 - uEdge;                                        // soft mode: brighter, warmer, larger embers
  vCol = mix(c*1.6, vec3(1.0, 0.72, 0.32)*2.2, smoothstep(0.0, mix(0.5, 0.12, sm), age))*(0.7 + 0.6*aRnd.y)*(1.0 + 0.15*sm);
  vA *= mix(1.0, 0.12 + 0.88*smoothstep(0.04, 0.45, lum), sm);     // soft mode: embers come from what was lit
  gl_PointSize = (1.0 + 0.2*sm)*uPx*(1.4 + aRnd.w*2.6 + 3.0*smoothstep(0.6, 1.0, lum) + 2.5*step(0.8, aRnd.x))*(1.0 + age*0.5)*(uD/max(0.5, -mv.z));
}`;
const EMBER_FS = /* glsl */`
varying vec3 vCol; varying float vA;
void main(){
  vec2 d = gl_PointCoord - 0.5; float r = length(d);
  float a = exp(-r*r*18.0)*vA; if (a < 0.004) discard;
  gl_FragColor = vec4(vCol*a, 0.0);                              // additive
}`;

export class Embers {
  constructor(camera, { cols = 220, rows = 124 } = {}) {
    this.camera = camera; this.D = 4;
    this.black = blackBacking(camera);
    this.u = { uK: { value: 0 }, uEdge: { value: 1 } };
    this.frame = new HeldFrame(camera, BURN_FS, this.u, { renderOrder: 998, D: this.D });
    const n = cols * rows, pos = new Float32Array(n * 3), rnd = new Float32Array(n * 4);
    let s = 7; const R = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
    for (let y = 0, i = 0; y < rows; y++) for (let x = 0; x < cols; x++, i++) {
      pos[i * 3] = (x + R()) / cols; pos[i * 3 + 1] = (y + R()) / rows; pos[i * 3 + 2] = 0;
      rnd.set([R(), R(), R(), R()], i * 4);
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    g.setAttribute('aRnd', new THREE.BufferAttribute(rnd, 4));
    this.pu = { tPrev: this.frame.u.tPrev, uK: this.u.uK, uAspect: this.frame.u.uAspect, uPx: { value: 1 }, uD: { value: this.D }, uEdge: this.u.uEdge, uSize: { value: new THREE.Vector2(1, 1) } };
    this.points = new THREE.Points(g, new THREE.ShaderMaterial({ uniforms: this.pu, vertexShader: EMBER_VS, fragmentShader: EMBER_FS,
      transparent: true, depthTest: false, depthWrite: false, toneMapped: false, blending: THREE.CustomBlending,
      blendSrc: THREE.OneFactor, blendDst: THREE.OneFactor }));
    this.points.frustumCulled = false; this.points.renderOrder = 999; this.points.visible = false;
    camera.add(this.points);
  }
  async play(section, { dur = 1.6, edge = 1 } = {}) {
    const ctx = section.ctx; this.u.uEdge.value = edge;
    const { tex } = ctx.show.capture();
    Object.assign(section.post, NEUTRAL);
    this.frame.hold(ctx.renderer, tex);
    this.black.visible = true; this.points.visible = true;
    await ctx.anim(dur, (k) => {
      this.frame.fit();
      this.pu.uSize.value.set(this.frame.w, this.frame.h);
      this.pu.uPx.value = ctx.renderer.getPixelRatio() * ctx.size.h / 1080;
      this.u.uK.value = k;
    }, (t) => t);
  }
  release() { this.frame.release(); this.points.visible = false; this.black.visible = false; this.u.uK.value = 0; }
}

/* ---------------------------------------------------------------------------- Aperture (entry) */
// An ENTRY, not an exit: the previous slide's last frame is cut into eight curved blades, like a
// camera's aperture. The centre flares, then the blades swing open toward and past the camera,
// twisting as they go, their cut edges burning gold, and the new scene is behind them.
//   load():  this.aperture = new Aperture(this.camera, { invAces: true });   // invAces if the scene is ACES-graded
//   enter(): this.aperture.start(renderer, from.tex)   update(): this.aperture.update(dt, exposure)
//   setStep(instant)/hurry(): this.aperture.release()
const AP_VS = /* glsl */`
attribute vec2 aPolar; attribute float aBlade;
uniform float uK, uAsp, uN;
varying vec2 vUv; varying float vEdge; varying float vBack; varying float vR;
void main(){
  float r = aPolar.x, th = aPolar.y;
  vec2 p = vec2(cos(th), sin(th))*r;
  vUv = vec2(p.x/uAsp + 0.5, p.y + 0.5);
  float w = 6.28318/uN, c = (aBlade + 0.5)*w;
  vEdge = min(th - aBlade*w, (aBlade + 1.0)*w - th)*r;            // distance to the blade's cut sides
  vR = r;
  // open: each blade swings about a hinge tangent to a circle outside the frame, lifting its tip
  // toward the camera; the whole aperture twists as it opens
  float k = uK, open = k*k*(3.0 - 2.0*k);
  float phi = open*(1.75 + 0.25*sin(aBlade*2.3));
  float tw = open*0.75;
  vec2 dir = vec2(cos(c + tw), sin(c + tw));
  vec2 q = vec2(cos(th + tw), sin(th + tw))*r;
  float along = dot(q, dir), H = 1.35;
  vec2 side = q - dir*along;
  float d = H - along;                                           // distance from the hinge, inward
  vec3 pos = vec3(dir*(H - d*cos(phi)) + side, d*sin(phi));
  vBack = step(1.5708, phi)*0.0 + smoothstep(1.2, 2.0, phi);
  gl_Position = projectionMatrix*modelViewMatrix*vec4(pos, 1.0);
}`;
const AP_FS = /* glsl */`
uniform sampler2D tPrev; uniform float uK, uFlare, uExp, uInv; varying vec2 vUv; varying float vEdge; varying float vBack; varying float vR;
${INV_ACES}
void main(){
  vec3 c = texture2D(tPrev, clamp(vUv, 0.0, 1.0)).rgb;
  if (uInv > 0.5) c = invAces(c)/uExp;
  c += vec3(1.0, 0.82, 0.55)*uFlare*exp(-vR*vR*30.0)*1.1;         // the centre flares before it opens
  float rim = exp(-vEdge*140.0)*smoothstep(0.0, 0.12, uK);
  c = c*(1.0 - 0.6*vBack)*(1.0 - 0.4*smoothstep(0.1, 0.6, uK)) + vec3(3.0, 2.0, 0.9)*rim*(1.0 - smoothstep(0.7, 1.0, uK));
  float a = 1.0 - smoothstep(0.86, 1.0, uK);
  gl_FragColor = vec4(c*a, a);
}`;
function copier() {
  let rt = null, scene, cam, mat;
  return (renderer, tex) => {
    const img = tex.image || {}; const w = img.width || 1920, h = img.height || 1080;
    if (!rt || rt.width !== w || rt.height !== h) {
      rt?.dispose();
      rt = new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, depthBuffer: false });
      scene = new THREE.Scene(); cam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
      mat = new THREE.ShaderMaterial({ uniforms: { t: { value: null } }, depthTest: false, depthWrite: false,
        vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }',
        fragmentShader: 'uniform sampler2D t; varying vec2 vUv; void main(){ gl_FragColor=texture2D(t,vUv); }' });
      const q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), mat); q.frustumCulled = false; scene.add(q);
    }
    mat.uniforms.t.value = tex;
    const prev = renderer.getRenderTarget(); renderer.setRenderTarget(rt); renderer.render(scene, cam); renderer.setRenderTarget(prev);
    return rt.texture;
  };
}
export class Aperture {
  constructor(camera, { blades = 8, rings = 28, segs = 18, invAces = false, D = 4, renderOrder = 1000 } = {}) {
    this.camera = camera; this.D = D; this.copy = copier();
    const pol = [], bl = [], idx = []; const R = 1.3;
    for (let b = 0; b < blades; b++) {
      const base = pol.length / 2;
      for (let i = 0; i <= rings; i++) for (let j = 0; j <= segs; j++) {
        pol.push(R * Math.pow(i / rings, 1.15), (b + j / segs) * Math.PI * 2 / blades); bl.push(b);
      }
      for (let i = 0; i < rings; i++) for (let j = 0; j < segs; j++) {
        const a = base + i * (segs + 1) + j, c = a + segs + 1;
        idx.push(a, c, a + 1, a + 1, c, c + 1);
      }
    }
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(pol.length / 2 * 3), 3));
    g.setAttribute('aPolar', new THREE.BufferAttribute(new Float32Array(pol), 2));
    g.setAttribute('aBlade', new THREE.BufferAttribute(new Float32Array(bl), 1));
    g.setIndex(idx);
    this.u = { tPrev: { value: null }, uK: { value: 0 }, uFlare: { value: 0 }, uAsp: { value: 16 / 9 }, uN: { value: blades }, uExp: { value: 1 }, uInv: { value: invAces ? 1 : 0 } };
    this.mesh = new THREE.Mesh(g, new THREE.ShaderMaterial({ uniforms: this.u, vertexShader: AP_VS, fragmentShader: AP_FS, side: THREE.DoubleSide,
      transparent: true, depthTest: false, depthWrite: false, toneMapped: false, fog: false, blending: THREE.CustomBlending,
      blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor }));
    this.mesh.frustumCulled = false; this.mesh.renderOrder = renderOrder; this.mesh.visible = false;
    camera.add(this.mesh);
    this.t = 0; this.active = false;
  }
  start(renderer, tex, { delay = 0.1, flare = 0.35, open = 1.5 } = {}) {
    if (!tex) { this.release(); return false; }
    this.u.tPrev.value = this.copy(renderer, tex);
    this.t = -delay; this.flare = flare; this.open = open; this.active = true; this.mesh.visible = true;
    this.u.uK.value = 0; this.u.uFlare.value = 0; this.fit();
    return true;
  }
  fit() {
    const c = this.camera, h = 2 * this.D * Math.tan(THREE.MathUtils.degToRad(c.fov / 2));
    this.mesh.position.set(0, 0, -this.D); this.mesh.scale.setScalar(h * 1.002); this.u.uAsp.value = c.aspect;
  }
  /** dt in seconds; exposure: the section's post exposure (used with invAces). Returns true while running. */
  update(dt, exposure = 1) {
    if (!this.active) return false;
    this.t += dt; this.fit(); this.u.uExp.value = exposure;
    const f = Math.max(0, Math.min(1, this.t / this.flare));
    this.u.uFlare.value = f * f;
    const k = Math.max(0, Math.min(1, (this.t - this.flare * 0.7) / this.open));
    this.u.uK.value = k;
    if (k >= 1) this.release();
    return true;
  }
  release() { this.active = false; this.mesh.visible = false; }
}

/* ------------------------------------------------------------------------------- Gold string */
// Skit 1 -> Band (CONTRACT seam 5). close(): the last frame folds shut like a book closing away from
// the camera, top and bottom halves hinging back on the centre line, until it is edge-on: one
// warm-gold string (#e9c48a), horizontal, centred, full width, humming on black.
// open() (the Band's entry): the string is plucked, then splits into two black doors that swing
// open toward and past the camera, their inner edges still glowing gold, onto the stage.
const FOLD_VS = /* glsl */`
uniform float uK, uH; varying vec2 vUv; varying float vShade;
void main(){
  vUv = uv;
  float dy = uv.y - 0.5, s = sign(dy), a = uK*1.5708;
  // a little curl: the far edges lead, as paper does when it folds
  float ac = min(a*(1.0 + 0.18*abs(dy)*2.0), 1.5708);
  vec3 pos = vec3(position.x, 0.5 + dy*cos(ac), -abs(dy)*sin(ac)*uH);
  vShade = cos(ac);
  gl_Position = projectionMatrix*modelViewMatrix*vec4(pos, 1.0);
}`;
const FOLD_FS = /* glsl */`
uniform sampler2D tPrev; uniform float uK; uniform vec3 uCol; varying vec2 vUv; varying float vShade;
void main(){
  vec3 c = texture2D(tPrev, vUv).rgb;
  // the pages darken as they turn away; the light gathers along the fold, in the string's colour
  float fold = exp(-abs(vUv.y - 0.5)*18.0);
  c = c*mix(0.25, 1.0, vShade) + uCol*fold*uK*1.2;
  float a = 1.0 - smoothstep(0.9, 1.0, uK);
  gl_FragColor = vec4(c*a, a);
}`;
const STRING_FS = /* glsl */`
uniform float uI, uAmp, uPhase, uMode; uniform vec3 uCol; uniform vec2 uView; varying vec2 vUv;
void main(){
  float x = vUv.x;
  // the standing wave of a plucked string: fixed at both ends, the fundamental plus a little of the 2nd
  float y = 0.5 + uAmp*(sin(3.14159*x)*sin(uPhase) + 0.3*sin(6.28318*x)*sin(uPhase*2.03 + 0.7));
  float d = abs(vUv.y - y)*uView.y;                       // distance in drawing-buffer pixels
  float px = uView.y/1080.0;
  float core = exp(-d*d/(2.2*px*px))*1.7 + exp(-d/(7.0*px))*0.4 + exp(-d/(60.0*px))*0.07;
  float ends = smoothstep(0.0, 0.03, x)*smoothstep(1.0, 0.97, x);
  vec3 col = mix(uCol, vec3(1.0, 0.97, 0.9), clamp(core*0.35, 0.0, 1.0))*core*uI*mix(0.6, 1.0, ends);
  gl_FragColor = vec4(col, 0.0);                                  // additive
}`;
const DOOR_FS = /* glsl */`
uniform float uK, uTop; uniform vec3 uCol; uniform vec2 uView; varying vec2 vUv;
void main(){
  // inner edge (the split string) is at v = 0 on the bottom door's top edge, v = 1 ... we pass uTop
  float e = uTop > 0.5 ? vUv.y : 1.0 - vUv.y;               // 0 at the inner (string) edge
  float d = e*uView.y*0.5, px = uView.y/1080.0;
  float glow = (exp(-d/(3.0*px))*1.2 + exp(-d/(40.0*px))*0.15)*(1.0 - smoothstep(0.55, 1.0, uK));
  gl_FragColor = vec4(uCol*glow, 1.0);
}`;

export class GoldString {
  constructor(camera, { color = '#e9c48a' } = {}) {
    this.camera = camera;
    this.col = new THREE.Color(color);
    this.black = blackBacking(camera);
    this.u = { uK: { value: 0 }, uH: { value: 1 }, uCol: { value: this.col } };
    this.frame = new HeldFrame(camera, FOLD_FS, this.u, { segments: 96, vertexShader: FOLD_VS, renderOrder: 998 });
    this.su = { uI: { value: 0 }, uAmp: { value: 0 }, uPhase: { value: 0 }, uMode: { value: 1 }, uCol: { value: this.col } };
    this.str = new HeldFrame(camera, STRING_FS, this.su, { renderOrder: 1000, D: 3.9 });
    // the doors: two black half-screen panels hinged at the top and bottom edges of the view
    this.doors = [];
    for (const top of [1, 0]) {
      const du = { uK: { value: 0 }, uTop: { value: top }, uCol: { value: this.col }, uView: this.str.u.uView };
      const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.ShaderMaterial({ uniforms: du,
        vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position, 1.0); }',
        fragmentShader: DOOR_FS, depthTest: false, depthWrite: false, toneMapped: false, side: THREE.DoubleSide }));
      m.geometry.translate(0, top ? -0.5 : 0.5, 0);           // hinge line on the outer edge
      m.frustumCulled = false; m.renderOrder = 999;
      const hinge = new THREE.Group(); hinge.add(m); hinge.visible = false; camera.add(hinge);
      this.doors.push({ hinge, m, du, top });
    }
    this.t = -1;
  }
  _fitDoors(D = 3.95) {
    const c = this.camera, h = 2 * D * Math.tan(THREE.MathUtils.degToRad(c.fov / 2)), w = h * c.aspect;
    for (const d of this.doors) {
      d.hinge.position.set(0, d.top ? h / 2 : -h / 2, -D);
      d.m.scale.set(w * 1.01, h / 2 * 1.004, 1);
    }
  }
  /** Skit 1's leave(): fold the frame shut into the string. */
  async close(section, { dur = 1.25 } = {}) {
    const ctx = section.ctx;
    const { tex } = ctx.show.capture();
    Object.assign(section.post, NEUTRAL);
    this.frame.hold(ctx.renderer, tex);
    this.str.hold(ctx.renderer, tex);                       // sizing only; the shader ignores the picture
    this.black.visible = true;
    await ctx.anim(dur, (k) => {
      this.frame.fit(); this.str.fit();
      this.u.uH.value = this.frame.h;
      this.u.uK.value = k * k * (3 - 2 * k);
      this.su.uI.value = Math.min(1, Math.max(0, (k - 0.45) / 0.45));
      this.su.uAmp.value = 0.0025 * this.su.uI.value; this.su.uPhase.value = k * 60;
    }, (t) => t);
    this.frame.release();                                    // only the string, humming on black
  }
  /** The Band's enter(): pluck the string and swing the doors open. Returns false if there was no string. */
  open(renderer, tex) {
    if (!tex) { this.release(); return false; }
    this.str.hold(renderer, tex);
    for (const d of this.doors) d.hinge.visible = true;
    this.t = 0; this._fitDoors(); this.update(0);
    return true;
  }
  update(dt) {
    if (this.t < 0) return;
    this.t += Math.min(dt, 1 / 20); const t = this.t;          // a long first frame must not skip the pluck
    this.str.fit(); this._fitDoors();
    // pluck at 0.12 s: a bright twang that rings down
    const pl = Math.max(0, t - 0.12);
    this.su.uI.value = t < 0.12 ? 1 : 1 + 0.8 * Math.exp(-pl * 5);
    this.su.uAmp.value = t < 0.12 ? 0.0025 : 0.03 * Math.exp(-pl * 3.2) + 0.002;
    this.su.uPhase.value = t * 55;
    // the doors start to swing as the ring dies, opening toward and past the camera
    const k = Math.min(1, Math.max(0, (t - 0.5) / 1.5));
    const e = k < 0.5 ? 4 * k * k * k : 1 - Math.pow(-2 * k + 2, 3) / 2;
    for (const d of this.doors) {
      d.hinge.rotation.x = (d.top ? -1 : 1) * e * 1.95;     // past 90 degrees: edge-on, then gone
      d.du.uK.value = k;
    }
    // the string itself splits into the doors' edges as they part
    this.su.uI.value *= 1 - Math.min(1, k * 4);
    if (k >= 1) this.release();
  }
  release() {
    this.t = -1; this.frame.release(); this.str.release(); this.black.visible = false;
    for (const d of this.doors) d.hinge.visible = false;
    this.u.uK.value = 0; this.su.uI.value = 0;
  }
}

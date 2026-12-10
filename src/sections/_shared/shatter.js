// Shatter: a 3D transition built from the previous section's last frame (from.tex).
// The frame is cut into a grid of glass shards that sit exactly where the picture was, so frame 0
// is identical to what the hall just saw. Then, per shard, staggered outward from an origin point:
//   mode 'explode' : shards blow toward and past the camera, tumbling, edges lit with neon
//   mode 'implode' : shards swirl into the origin and shrink to a white-hot point (a singularity)
//   mode 'peel'    : shards flip over like a departures board, revealing the scene behind
// Usage: const s = new Shatter(camera); scene.add(camera); s.start(tex, { mode, origin: [u,v] });
//        each frame s.update(dt, aspect). s.done tells you it is over. The mesh hangs off the camera.
import * as THREE from 'three';

const VS = /* glsl */`
attribute vec4 aCell; attribute vec4 aRnd;
uniform float uT, uMode, uD; uniform vec2 uSize, uO;
varying vec2 vUv; varying vec2 vLocal; varying float vP; varying vec4 vR;
mat3 rot(vec3 a, float t){ a = normalize(a); float c = cos(t), s = sin(t), C = 1.0 - c;
  return mat3(c + a.x*a.x*C, a.y*a.x*C + a.z*s, a.z*a.x*C - a.y*s,
              a.x*a.y*C - a.z*s, c + a.y*a.y*C, a.z*a.y*C + a.x*s,
              a.x*a.z*C + a.y*s, a.y*a.z*C - a.x*s, c + a.z*a.z*C); }
void main(){
  vec2 uvC = (aCell.xy + aCell.zw)*0.5;
  vec2 cell = (aCell.zw - aCell.xy)*uSize;
  vUv = mix(aCell.xy, aCell.zw, uv); vLocal = uv; vR = aRnd;
  vec2 c = (uvC - 0.5)*uSize; vec2 o = (uO - 0.5)*uSize;
  float dist = length((uvC - uO)*vec2(uSize.x/uSize.y, 1.0));
  float delay = clamp(dist/1.2, 0.0, 1.0)*0.5 + aRnd.w*0.12;
  float p = clamp((uT*1.12 - delay)/0.5, 0.0, 1.0); vP = p;
  vec3 local = vec3(position.xy*cell*1.004, 0.0);
  vec3 pos;
  if (uMode < 0.5) {                               // explode
    float e = p*p*(3.0 - 2.0*p)*p;
    vec2 dir = normalize(c - o + (aRnd.xy - 0.5)*0.3*uSize.y);
    local = rot(vec3(aRnd.xyz - 0.5), e*(4.0 + aRnd.z*7.0))*local;
    pos = vec3(c + dir*e*uSize.y*(0.6 + aRnd.x), -uD + e*uD*(0.7 + aRnd.y*0.9)) + local;
  } else if (uMode < 1.5) {                        // implode into the origin
    float e = p*p*p;
    float ang = e*(2.6 + aRnd.x*2.0);
    vec2 r = c - o; r = mat2(cos(ang), -sin(ang), sin(ang), cos(ang))*r;
    local = rot(vec3(aRnd.xyz - 0.5), e*6.0)*local*(1.0 - e*0.96);
    pos = vec3(o + r*(1.0 - e), -uD - e*uD*0.35*aRnd.y) + local;
  } else {                                          // peel: flip on the vertical axis, fall back
    float e = p*p*(3.0 - 2.0*p);
    local = rot(vec3(0.0, 1.0, 0.15*(aRnd.x - 0.5)), e*3.14159)*local;
    pos = vec3(c, -uD - e*e*uD*0.5) + local;
  }
  gl_Position = projectionMatrix*modelViewMatrix*vec4(pos, 1.0);
}`;
const FS = /* glsl */`
uniform sampler2D tPrev; uniform float uMode, uT, uHot;
varying vec2 vUv; varying vec2 vLocal; varying float vP; varying vec4 vR;
vec3 neon(float x){ return 0.5 + 0.5*cos(6.2832*(x + vec3(0.0, 0.33, 0.67))); }
void main(){
  vec3 col = texture2D(tPrev, vUv).rgb;
  if (!gl_FrontFacing) col *= 0.18;
  vec2 e = min(vLocal, 1.0 - vLocal); float edge = 1.0 - smoothstep(0.0, 0.08, min(e.x, e.y));
  float lit = smoothstep(0.0, 0.25, vP)*(1.0 - smoothstep(0.75, 1.0, vP));
  col += neon(vR.x*0.6 + vP*0.5 + 0.8)*edge*lit*3.0;
  if (uMode > 0.5 && uMode < 1.5) col = mix(col, vec3(4.0, 3.4, 4.2), smoothstep(0.55, 1.0, vP)*uHot);
  float a = uMode < 0.5 ? 1.0 - smoothstep(0.7, 1.0, vP) : (uMode < 1.5 ? 1.0 - smoothstep(0.92, 1.0, vP) : 1.0 - smoothstep(0.55, 0.95, vP));
  if (a <= 0.003) discard;
  gl_FragColor = vec4(col*a, a);
}`;

export class Shatter {
  constructor(camera, { cols = 40, rows = 24 } = {}) {
    this.camera = camera; this.cols = cols; this.rows = rows;
    const n = cols * rows, g = new THREE.InstancedBufferGeometry();
    const base = new THREE.PlaneGeometry(1, 1); base.translate(0, 0, 0);
    g.index = base.index; g.attributes.position = base.attributes.position; g.attributes.uv = base.attributes.uv;
    const cell = new Float32Array(n * 4), rnd = new Float32Array(n * 4);
    let s = 12345; const R = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
    for (let y = 0, k = 0; y < rows; y++) for (let x = 0; x < cols; x++, k++) {
      cell.set([x / cols, y / rows, (x + 1) / cols, (y + 1) / rows], k * 4);
      rnd.set([R(), R(), R(), R()], k * 4);
    }
    g.setAttribute('aCell', new THREE.InstancedBufferAttribute(cell, 4));
    g.setAttribute('aRnd', new THREE.InstancedBufferAttribute(rnd, 4));
    g.instanceCount = n;
    this.u = { tPrev: { value: null }, uT: { value: 0 }, uMode: { value: 0 }, uD: { value: 4 }, uSize: { value: new THREE.Vector2(1, 1) }, uO: { value: new THREE.Vector2(0.5, 0.5) }, uHot: { value: 1 } };
    this.mat = new THREE.ShaderMaterial({ uniforms: this.u, vertexShader: VS, fragmentShader: FS, side: THREE.DoubleSide,
      transparent: true, depthTest: false, depthWrite: false, toneMapped: false, premultipliedAlpha: true, blending: THREE.CustomBlending,
      blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor });
    this.mesh = new THREE.Mesh(g, this.mat); this.mesh.frustumCulled = false; this.mesh.renderOrder = 999; this.mesh.visible = false;
    camera.add(this.mesh);
    this.t = 0; this.dur = 1.6; this.done = true;
    this.copy = null;
  }
  /** Keep our own copy of the frame: from.tex is overwritten at the next hand-off. */
  _copy(renderer, tex) {
    const img = tex.image || {}; const w = img.width || 1920, h = img.height || 1080;
    if (!this.copy || this.copy.width !== w || this.copy.height !== h) {
      this.copy?.dispose();
      this.copy = new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, depthBuffer: false });
      this.cs = new THREE.Scene(); this.cc = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
      this.cm = new THREE.ShaderMaterial({ uniforms: { t: { value: null } }, depthTest: false, depthWrite: false,
        vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }',
        fragmentShader: 'uniform sampler2D t; varying vec2 vUv; void main(){ gl_FragColor=texture2D(t,vUv); }' });
      const q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.cm); q.frustumCulled = false; this.cs.add(q);
    }
    this.cm.uniforms.t.value = tex;
    const prev = renderer.getRenderTarget(); renderer.setRenderTarget(this.copy); renderer.render(this.cs, this.cc); renderer.setRenderTarget(prev);
    return this.copy.texture;
  }
  start(renderer, tex, { mode = 'explode', origin = [0.5, 0.5], dur = 1.6, hot = 1 } = {}) {
    if (!tex) { this.mesh.visible = false; this.done = true; return false; }
    this.u.tPrev.value = this._copy(renderer, tex);
    this.u.uMode.value = mode === 'explode' ? 0 : mode === 'implode' ? 1 : 2;
    this.u.uO.value.set(origin[0], origin[1]); this.u.uHot.value = hot;
    this.t = 0; this.dur = dur; this.done = false; this.mesh.visible = true; this.u.uT.value = 0;
    this.fit();
    return true;
  }
  fit() {
    const c = this.camera, D = 4;
    const h = 2 * D * Math.tan(THREE.MathUtils.degToRad(c.fov / 2)), w = h * c.aspect;
    this.u.uD.value = D; this.u.uSize.value.set(w, h);
  }
  /** Settle instantly (going back, or hurry). */
  finish() { this.t = this.dur; this.u.uT.value = 1.0; this.mesh.visible = false; this.done = true; }
  update(dt) {
    if (this.done) return;
    this.fit();
    this.t += dt; const p = Math.min(1, this.t / this.dur);
    this.u.uT.value = p;
    if (p >= 1) this.finish();
  }
}

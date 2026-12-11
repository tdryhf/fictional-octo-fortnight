// Sky lanterns over a still lake at dusk: one instanced draw for the lanterns, one for their
// reflections, and one sky dome that also paints the water and the far hills.
import * as THREE from 'three';
import { rng } from '../../core/util.js';

export const COUNT = 640;
export const HERO = 30;          // the first HERO lanterns are the mirror-ball spots from the dance
export const CAM_H = 1.0;        // camera height above the water

// ---------- lantern path, mirrored in JS so leave() can find them ----------
// y = yb + mod(t*sp + ph, H)   (normal: lit near the water, rise, fade high up, relit below)
// y = yh + t*sp                (hero: starts where the dance's light spot was)
export function lanternPos(A, i, t, out) {
  const o = i * 4;
  const bx = A.base[o], bz = A.base[o + 1], H = A.base[o + 2], yb = A.base[o + 3];
  const sp = A.motion[o], ph = A.motion[o + 1];
  const hero = A.hero[o + 3] > 0.5;
  let y;
  if (hero) y = A.hero[o + 1] + t * sp;
  else y = yb + ((t * sp + ph * H) % H);
  const sw = Math.sin(t * 0.37 + ph * 17.0) * 0.18 + Math.sin(t * 0.13 + ph * 5.0) * 0.25;
  const x = hero ? A.hero[o] + sw * 0.5 : bx + sw;
  const z = hero ? A.hero[o + 2] : bz;
  return out.set(x, y, z);
}

const COMMON = /* glsl */`
uniform float uTime, uFlip, uGather, uFade, uSize, uPx, uHeroIn, uBoxZ;
uniform vec4 uBox;   // screen box (NDC x0, y0, x1, y1) of the words; lanterns nearer than uBoxZ stay out of it
attribute vec4 aBase;    // bx, bz, H, yb
attribute vec4 aMotion;  // speed, phase, size, delay
attribute vec4 aHero;    // x, y, z, isHero
attribute vec4 aTarget;  // x, y, z, chosen
varying vec2 vUv; varying float vA; varying float vWarm; varying float vFlick; varying float vDist; varying float vGrow;
vec3 lanternPos(){
  float sp = aMotion.x, ph = aMotion.y;
  float H = aBase.z;
  float local = mod(uTime*sp + ph*H, H);
  float y = aHero.w > 0.5 ? aHero.y + uTime*sp : aBase.w + local;
  float sw = sin(uTime*0.37 + ph*17.0)*0.18 + sin(uTime*0.13 + ph*5.0)*0.25;
  float x = aHero.w > 0.5 ? aHero.x + sw*0.5 : aBase.x + sw;
  float z = aHero.w > 0.5 ? aHero.z : aBase.y;
  // lit near the water, fade out high in the sky (normal lanterns only)
  vGrow = aHero.w > 0.5 ? uHeroIn : 1.0;
  vA = aHero.w > 0.5 ? 1.0 : smoothstep(0.0, 0.9, local) * smoothstep(H, H*0.72, local) * smoothstep(aMotion.w, aMotion.w + 1.4, uTime);
  return vec3(x, y, z);
}
`;

const VERT = /* glsl */`
${COMMON}
void main(){
  vec3 p = lanternPos();
  float g = uGather * aTarget.w;
  float gs = smoothstep(0.0, 1.0, clamp((uGather - fract(aMotion.y*7.0)*0.25) / 0.75, 0.0, 1.0)) * aTarget.w;
  p = mix(p, aTarget.xyz, gs);
  vA *= mix(1.0 - smoothstep(0.0, 0.6, uGather), 1.0, aTarget.w);
  vA *= 1.0 - uFade;
  vWarm = fract(aMotion.y * 13.7);
  vFlick = 0.9 + 0.1*sin(uTime*7.0 + aMotion.y*20.0)*sin(uTime*3.1 + aMotion.y*5.0);
  // about 40% fewer lanterns, thinned most in the middle of the frame so the words sit in calm dark
  float nx = abs(aBase.x) / (-aBase.y * 0.775 + 2.5);
  float drop = mix(0.62, 0.2, smoothstep(0.08, 0.7, nx));
  if (aHero.w < 0.5) vA *= mix(step(drop, fract(aMotion.y * 91.7 + aMotion.z * 13.1)), 1.0, gs);
  float sz = uSize * aMotion.z * mix(1.0, 0.42, gs) * mix(0.3, 1.0, vGrow);
  vec3 wp = p;
  if (uFlip < 0.0) {
    wp.y = -p.y;
    vA *= 0.42 * exp(-p.y*0.09) * (1.0 - uGather);
    wp.x += sin(uTime*1.3 + p.y*3.0 + aMotion.y*9.0) * 0.03 * (1.0 + p.y*0.2);
  }
  vec4 mv = viewMatrix * vec4(wp, 1.0);
  vDist = -mv.z;
  // the words stay clear: a lantern in front of them fades while it crosses their box
  if (uFlip > 0.0 && vDist < uBoxZ) {
    vec4 cp = projectionMatrix * mv; vec2 nd = cp.xy / max(cp.w, 1e-4);
    float inb = smoothstep(uBox.x - 0.14, uBox.x - 0.02, nd.x) * smoothstep(uBox.z + 0.14, uBox.z + 0.02, nd.x)
              * smoothstep(uBox.y - 0.16, uBox.y - 0.03, nd.y) * smoothstep(uBox.w + 0.16, uBox.w + 0.03, nd.y);
    vA *= 1.0 - inb * (1.0 - uGather);
  }
  // keep far lanterns at least ~1.6 px, so the far sky is full of points rather than nothing
  float minW = 1.6 * (-mv.z) * 2.0 * 0.364 / (1080.0 * uPx) * 2.2;
  float w = max(sz, minW);
  vec2 q = position.xy;  // -1..1
  vUv = q;
  float stretch = uFlip < 0.0 ? 1.9 : 1.0;
  mv.xy += vec2(q.x * w * 0.62, q.y * w * 0.9 * stretch);
  gl_Position = projectionMatrix * mv;
}
`;

const FRAG = /* glsl */`
uniform float uTime, uFlip;
varying vec2 vUv; varying float vA; varying float vWarm; varying float vFlick; varying float vDist; varying float vGrow;
void main(){
  vec2 u = vUv;
  // paper body: a little wider at the top, open at the bottom; spans y -0.55..0.6
  float yy = u.y;
  float hw = mix(0.34, 0.44, smoothstep(-0.55, 0.6, yy));
  float inX = smoothstep(hw, hw - 0.06, abs(u.x));
  float inY = smoothstep(-0.6, -0.5, yy) * smoothstep(0.66, 0.56, yy);
  float body = inX * inY * smoothstep(0.15, 0.9, vGrow);
  // light inside: hottest at the flame near the opening, paper glows warmer and softer higher up
  float flame = exp(-pow(length((u - vec2(0.0, -0.42)) * vec2(2.6, 3.4)), 2.0));
  float grad = mix(1.0, 0.42, smoothstep(-0.5, 0.6, yy));
  float ribs = 0.88 + 0.12*cos(u.x / hw * 3.14159 * 2.0);
  float edge = 1.0 - 0.45*smoothstep(hw*0.55, hw, abs(u.x));
  vec3 paperA = vec3(1.0, 0.52, 0.18), paperB = vec3(1.0, 0.66, 0.3);
  vec3 paper = mix(paperA, paperB, vWarm);
  vec3 c = paper * body * grad * ribs * edge * 0.62 + vec3(1.0, 0.9, 0.66) * flame * 0.95 * body;
  // halo (carries far lanterns, which are only a pixel or two of body)
  float r = length(u * vec2(1.0, 0.8));
  float far = smoothstep(18.0, 60.0, vDist);
  c += mix(vec3(1.0, 0.8, 0.55), paper, vGrow) * exp(-r*r*mix(9.0, 3.2, vGrow)) * mix(1.6, 0.07 + 0.4*far, vGrow);
  c *= vFlick * vA;
  if (uFlip < 0.0) c *= vec3(0.9, 0.82, 0.78);
  gl_FragColor = vec4(c, 1.0);
}
`;

export function makeLanterns() {
  const r = rng(2026);
  const base = new Float32Array(COUNT * 4), motion = new Float32Array(COUNT * 4);
  const hero = new Float32Array(COUNT * 4), target = new Float32Array(COUNT * 4);
  for (let i = 0; i < COUNT; i++) {
    const depth = 5 + Math.pow(r(), 0.85) * 105;
    const z = -depth;
    const x = (r() - 0.5) * (depth * 1.55 + 5);
    const H = 5 + depth * 0.62;
    base.set([x, z, H, 0.25 + r() * 0.3], i * 4);
    motion.set([0.1 + r() * 0.16 + depth * 0.0015, r(), 0.8 + r() * 0.45, 0.3 + r() * 3.6], i * 4);
  }
  const quad = new THREE.PlaneGeometry(2, 2);
  const geo = new THREE.InstancedBufferGeometry();
  geo.index = quad.index; geo.setAttribute('position', quad.getAttribute('position'));
  geo.instanceCount = COUNT;
  const A = {
    base, motion, hero, target,
    aBase: new THREE.InstancedBufferAttribute(base, 4), aMotion: new THREE.InstancedBufferAttribute(motion, 4),
    aHero: new THREE.InstancedBufferAttribute(hero, 4), aTarget: new THREE.InstancedBufferAttribute(target, 4),
  };
  geo.setAttribute('aBase', A.aBase); geo.setAttribute('aMotion', A.aMotion);
  geo.setAttribute('aHero', A.aHero); geo.setAttribute('aTarget', A.aTarget);
  const uniforms = { uTime: { value: 0 }, uFlip: { value: 1 }, uGather: { value: 0 }, uFade: { value: 0 }, uSize: { value: 0.44 }, uPx: { value: 1 }, uHeroIn: { value: 1 }, uBox: { value: new THREE.Vector4(0, 0, 0, 0) }, uBoxZ: { value: 0 } };
  const mk = (flip) => {
    const m = new THREE.Mesh(geo, new THREE.ShaderMaterial({
      uniforms: { ...uniforms, uFlip: { value: flip } }, vertexShader: VERT, fragmentShader: FRAG,
      transparent: true, depthWrite: false, depthTest: true, blending: THREE.AdditiveBlending,
    }));
    m.frustumCulled = false; m.renderOrder = flip > 0 ? 3 : 1;
    return m;
  };
  return { mesh: mk(1), mirror: mk(-1), uniforms, A };
}

// ---------- the sky dome: dusk gradient, stars, far hills, and the lake that mirrors them ----------
export function makeSky() {
  const u = { uTime: { value: 0 }, uAmt: { value: 1 }, uNight: { value: 0 } };
  const mesh = new THREE.Mesh(new THREE.SphereGeometry(300, 64, 32), new THREE.ShaderMaterial({
    uniforms: u, side: THREE.BackSide, depthWrite: false,
    vertexShader: `varying vec3 vD; void main(){ vD = position; vec4 w = modelMatrix*vec4(position,1.0); gl_Position = projectionMatrix*viewMatrix*w; }`,
    fragmentShader: /* glsl */`
      uniform float uTime, uAmt, uNight; varying vec3 vD;
      float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
      float noise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);
        return mix(mix(hash(i),hash(i+vec2(1,0)),f.x), mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x), f.y); }
      float fbm(vec2 p){ float s=0.0,a=0.5; for(int i=0;i<5;i++){ s+=a*noise(p); p*=2.07; a*=0.5;} return s; }
      vec3 sky(vec3 d){
        float y = max(d.y, 0.0);
        float az = atan(d.x, -d.z);
        vec3 night = vec3(0.004, 0.005, 0.016), indigo = vec3(0.014, 0.016, 0.05), rose = vec3(0.085, 0.032, 0.048), amber = vec3(0.95, 0.42, 0.14);
        vec3 c = mix(rose, indigo, smoothstep(0.03, 0.22, y));
        c = mix(c, night, smoothstep(0.2, 0.7, y));
        float glow = exp(-y*y/0.004) * (0.35 + 0.65*exp(-az*az*2.2));
        c = mix(c, amber, glow*0.42);
        c += amber * exp(-y/0.03) * exp(-az*az*6.0) * 0.16;
        // high thin cloud catching the last light
        float cl = fbm(vec2(az*2.2, y*14.0) + vec2(uTime*0.004, 0.0));
        c += vec3(0.16, 0.06, 0.07) * smoothstep(0.55, 0.85, cl) * smoothstep(0.02, 0.08, y) * smoothstep(0.35, 0.1, y) * 0.22;
        // stars, fading in towards the zenith
        vec2 g = vec2(az*150.0, y*150.0); vec2 id = floor(g); float h = hash(id);
        vec2 jit = vec2(hash(id+3.1), hash(id+7.7))*0.6 + 0.2;
        float st = step(0.986, h) * smoothstep(0.09, 0.0, length(fract(g)-jit)) * (0.6 + 0.4*sin(uTime*(1.0+h*3.0) + h*40.0));
        c += vec3(0.85, 0.88, 1.0) * st * smoothstep(0.1, 0.45, y) * 0.5;
        // a thin new moon high on the right, clear of the words, with a faint halo (the lake mirrors it)
        vec3 md = normalize(vec3(0.47, 0.31, -0.83));
        float ma = length(d - md);
        float disc = smoothstep(0.0165, 0.0145, ma);
        float shade = smoothstep(0.0145, 0.0165, length(d - md - vec3(-0.0055, 0.0042, 0.0)));
        c += vec3(1.0, 0.93, 0.8) * disc * shade * 0.9;
        c += vec3(0.55, 0.5, 0.6) * exp(-ma*ma/0.0035) * 0.03;
        return c;
      }
      // a nearer, darker ridge that rises at both sides and frames the lake: a second layer of depth
      float ridge2(float az){ return -0.006 + 0.15*fbm(vec2(az*2.3, 5.3)) * smoothstep(0.28, 0.9, abs(az)); }
      float ridge(float az){ return 0.006 + 0.016*fbm(vec2(az*1.6, 1.7)) * smoothstep(1.6, 0.3, abs(az)) + 0.003*noise(vec2(az*30.0, 0.0)); }
      void main(){
        vec3 d = normalize(vD);
        float az = atan(d.x, -d.z);
        float rh = ridge(az);
        vec3 hills = mix(vec3(0.006,0.006,0.014), vec3(0.03,0.014,0.016), exp(-az*az*3.0)*0.6);
        vec3 c;
        if (d.y >= 0.0) {
          c = sky(d);
          float hm = smoothstep(rh + 0.0015, rh - 0.0015, d.y);
          c = mix(c, hills * (1.0 + 0.6*smoothstep(rh, rh*0.2, d.y)*0.0), hm);
          float r2 = ridge2(az);
          c += vec3(0.95, 0.42, 0.14) * exp(-pow((d.y - r2) / 0.0022, 2.0)) * 0.025 * exp(-az*az*1.5);
          c = mix(c, vec3(0.0025, 0.0025, 0.006), smoothstep(r2 + 0.0015, r2 - 0.0015, d.y));
        } else {
          // the lake: plane coords for ripples, mirror the sky and hills, fresnel
          vec2 pc = d.xz / -d.y;
          float rip = fbm(vec2(pc.x*0.35, pc.y*2.2) + vec2(0.0, uTime*0.12)) - 0.5;
          vec3 r = normalize(vec3(d.x + rip*0.01, -d.y + rip*0.006*(1.0+(-d.y)*30.0), d.z));
          vec3 rc = sky(r);
          float hm = smoothstep(rh + 0.002, rh - 0.002, r.y);
          rc = mix(rc, hills*0.8, hm);
          rc = mix(rc, vec3(0.002, 0.002, 0.005), smoothstep(ridge2(az) + 0.002, ridge2(az) - 0.002, r.y));
          float fres = mix(0.85, 0.28, smoothstep(0.0, 0.5, -d.y));
          c = rc * fres;
          c += vec3(1.0,0.6,0.3) * smoothstep(0.004, 0.0, abs(rip)) * exp(-pow(az*1.6,2.0)) * smoothstep(0.25, 0.0, -d.y) * 0.03;
        }
        // low mist lying on the water at the far shore, drifting very slowly
        float mist = exp(-abs(d.y) / 0.022) * (0.55 + 0.45 * fbm(vec2(az*3.2 + uTime*0.008, d.y*30.0)));
        c = mix(c, vec3(0.075, 0.05, 0.06), mist * 0.22);
        c = mix(vec3(0.0), c, uAmt);
        c = mix(c, vec3(0.01,0.012,0.03) + c*0.05, uNight);
        gl_FragColor = vec4(c, 1.0);
      }`,
  }));
  mesh.renderOrder = -1;
  return { mesh, uniforms: u };
}

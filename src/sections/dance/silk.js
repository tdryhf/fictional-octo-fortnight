// The silk flare: a dancer's skirt caught mid-spin, with no body inside it.
// Every pleat is a GPU ribbon; one draw call. It can lie flat on the floor (entry),
// spin up into the flare, and change its cloth for each era (THEN / BRIDGE / NOW).
import * as THREE from 'three';
import { rng } from '../../core/util.js';

export const SKIRT = 40;   // pleats
export const FREE = 6;     // long free trails (dupatta)
const SEG = 120;

const SHARED = /* glsl */`
uniform float uTime, uMorph, uSpin, uFlare, uCount, uFree, uEra, uFlip, uSnap;
attribute float aS, aSide, aRib;
attribute vec3 aRand;

vec3 skirtPos(float s, float i, out vec3 wdir, out float width){
  float a = 6.2831853 * i / uCount + aRand.x*0.06;
  float fl = uFlare;
  float sp = pow(s, 0.85);
  float now = smoothstep(1.4, 2.0, uEra);
  float th = a + uSpin + s*(0.55 - 0.35*now)*fl;
  // a bell, not a cone: narrow and close at the waist, opening fast towards a hem that the spin lifts
  float bell = pow(s, 1.35);
  float r = 0.13 + (1.5*fl + 0.3) * bell + mod(i, 2.0) * 0.02 * sp;
  float wave = sin(th*5.0 - uTime*2.4 + aRand.y*6.0) + 0.5*sin(th*3.0 + uTime*1.3);
  r += 0.11*s*s*wave*fl;
  float drop = 2.05 - 0.95*fl*fl;
  float y = 2.3 - drop*(1.0 - pow(1.0 - s, 1.7)) + 0.2*s*s*fl*sin(th*2.0 - uSpin*0.5 - uTime*1.7);
  wdir = vec3(-sin(th), 0.0, cos(th));
  width = (6.2831853*r/uCount)*1.18 + 0.008;
  return vec3(cos(th)*r, y, sin(th)*r);
}
vec3 freePos(float s, float i, out vec3 wdir, out float width){
  float a = 6.2831853 * i / uFree + aRand.z*1.3;
  float th = a + uSpin*0.62 + s*(3.0 + aRand.x);
  float r = 1.85 + 0.32*sin(s*5.0 + uTime*0.8 + a) + 0.45*uFlare;
  float y = 2.9 - s*2.7 + 0.22*sin(th*2.0 + uTime*1.1);
  wdir = normalize(vec3(-sin(th)*0.25, 1.0, cos(th)*0.25));
  width = 0.05 * sin(3.14159*s);
  return vec3(cos(th)*r, y, sin(th)*r);
}
// laid flat on the floor, like a skirt spread out in a circle (seen from above it reads as the drumhead)
vec3 floorPos(float s, float i, out vec3 wdir, out float width){
  bool fr = i >= uCount;
  float a = fr ? 6.2831853*(i-uCount)/uFree + 0.3 : 6.2831853*i/uCount;
  float r = fr ? 0.3 + s*2.6 : 0.12 + s*2.55;
  float th = a + (fr ? s*1.6 : 0.0);
  wdir = vec3(-sin(th), 0.0, cos(th));
  width = fr ? 0.04 : (6.2831853*r/uCount)*1.1 + 0.01;
  return vec3(cos(th)*r, 0.012 + 0.004*aRand.y + s*0.01*sin(th*9.0), sin(th)*r);
}
// NOW: the silk snaps down and lies straight on the floor as the lines of a grid of light
vec3 gridPos(float s, float i, out vec3 wdir, out float width){
  float R = 3.2, G = 0.32;
  float k = mod(i, 20.0); bool alongX = i < 20.0;
  float c = -R + (k + 0.5) * G;
  float half_ = sqrt(max(R*R - c*c, 0.0));
  float a = mix(-half_, half_, s);
  width = 0.024;
  if (alongX) { wdir = vec3(0.0, 0.0, 1.0); return vec3(a, 0.014, c); }
  wdir = vec3(1.0, 0.0, 0.0); return vec3(c, 0.016, a);
}
vec3 placeAt(float s, out vec3 wdir, out float width){
  float d = aRand.x * 0.4;
  float m = smoothstep(d, d + 0.6, uMorph); m = m*m*(3.0-2.0*m);
  vec3 w0, w1; float wd0, wd1;
  vec3 p0 = floorPos(s, aRib, w0, wd0);
  vec3 p1 = aRib < uCount ? skirtPos(s, aRib, w1, wd1) : freePos(s, aRib - uCount, w1, wd1);
  vec3 lift = vec3(0.0, 1.1, 0.0) * sin(3.14159*m) * (0.5 + aRand.y) * s;
  wdir = normalize(mix(w0, w1, m));
  width = mix(wd0, wd1, m);
  vec3 p = mix(p0, p1, m) + lift;
  // the snap: each ribbon goes in a hard, fast move, a few frames after the one before it
  float sd = aRand.x * 0.35;
  float g = clamp((uSnap - sd) / 0.4, 0.0, 1.0); g = 1.0 - pow(1.0 - g, 3.0);
  if (g > 0.0 && aRib < uCount) {
    vec3 wg; float wdg; vec3 pg = gridPos(s, aRib, wg, wdg);
    p = mix(p, pg, g); wdir = normalize(mix(wdir, wg, g) + vec3(1e-5)); width = mix(width, wdg, g);
  }
  return p;
}
`;

const VERT = /* glsl */`
${SHARED}
varying float vS, vRib, vEdge, vDepth, vPal;
varying vec3 vN, vT, vWP;
void main(){
  vPal = floor(fract(sin(aRib*7.13 + 1.7)*43758.5453)*3.999) + 0.5;
  vec3 wdir; float width; vec3 wd2; float w2;
  vec3 p = placeAt(aS, wdir, width);
  float e = aS > 0.99 ? -0.01 : 0.01;
  vec3 q = placeAt(aS + e, wd2, w2);
  vec3 T = normalize((q - p) * sign(e) + vec3(1e-5));
  vec3 W = normalize(wdir - T*dot(wdir, T) + vec3(1e-6));
  // accordion pleats: alternate panels lean in and out, so the skirt reads as one folded cloth
  if (aRib < uCount) {
    vec2 rd = normalize(p.xz + vec2(1e-5));
    float tilt = (mod(aRib, 2.0) * 2.0 - 1.0) * smoothstep(0.0, 0.25, aS);
    W = normalize(W + vec3(rd.x, 0.0, rd.y) * 0.16 * tilt * smoothstep(0.2, 1.0, uMorph) * (1.0 - uSnap));
  }
  vec3 pos = p + W * aSide * width * 0.5;
  pos.y *= uFlip;
  vS = aS; vRib = aRib; vEdge = aSide;
  vT = T; vN = normalize(cross(T, W)); vT.y *= uFlip; vN.y *= uFlip;
  vec4 wp = modelMatrix * vec4(pos, 1.0);
  vWP = wp.xyz;
  vec4 mv = viewMatrix * wp; vDepth = -mv.z;
  gl_Position = projectionMatrix * mv;
}
`;

const FRAG = /* glsl */`
uniform float uTime, uCount, uOpacity, uEra, uFlip, uLight, uSnap, uBeat;
uniform vec3 uKeyDir, uRimDir, uKeyCol;
uniform vec3 uPalA[4], uPalB[4], uPalC[4];
varying float vS, vRib, vEdge, vDepth, vPal;
varying vec3 vN, vT, vWP;
float hash(float n){ return fract(sin(n)*43758.5453); }
float hash2(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
vec3 pal(vec3 P[4], float h){ int k = int(h); return P[k]; }
void main(){
  bool isFree = vRib >= uCount - 0.5;
  float h = vPal;
  float hr = floor(vRib + 0.5);
  float eB = smoothstep(0.4, 1.0, uEra) * (1.0 - smoothstep(1.4, 2.0, uEra));
  float eC = smoothstep(1.4, 2.0, uEra);
  float eA = 1.0 - smoothstep(0.4, 1.0, uEra);
  vec3 base = pal(uPalA, h)*eA + pal(uPalB, h)*eB + pal(uPalC, h)*eC;
  vec3 N = normalize(vN); if (!gl_FrontFacing) N = -N;
  vec3 V = normalize(cameraPosition - vWP);
  float ndl = dot(N, uKeyDir);
  float diff = 0.22 + 0.62*max(ndl, 0.0);
  float back = max(-ndl, 0.0);
  vec3 T = normalize(vT);
  vec3 H = normalize(uKeyDir + V); float th = dot(T, H);
  float silk = pow(sqrt(max(1.0 - th*th, 0.0)), mix(34.0, 60.0, eC));
  vec3 H2 = normalize(uRimDir + V); float th2 = dot(T, H2);
  float silk2 = pow(sqrt(max(1.0 - th2*th2, 0.0)), 22.0);
  float rim = pow(1.0 - abs(dot(N, V)), 3.0);
  vec3 day = vec3(0.9, 0.95, 1.0);
  vec3 col = base * uKeyCol * (diff*0.95 + back*0.32);
  col += silk * uKeyCol * (0.42 + 0.25*eC) + silk2 * day * 0.22 + rim * mix(day, vec3(0.62,0.85,1.0), eC) * (0.14 + 0.2*eC);
  col += base * uKeyCol * back * 0.55 * vS;               // light through thin silk near the hem
  col *= 0.8 + 0.2*cos(vEdge*1.5);                          // the fold across each pleat
  // BRIDGE: sequins catch the mirror ball
  float sq = hash2(floor(vec2(vS*260.0, (vEdge*0.5+0.5)*5.0 + hr*9.0)) + floor(uTime*9.0 + h*7.0));
  col += eB * step(0.975, sq) * vec3(1.0, 0.88, 0.7) * 3.0 * (0.3 + silk);
  // THEN: a gold gota border on the hem that glints as it turns
  float gota = smoothstep(0.955, 0.975, vS);
  float gl = hash2(floor(vec2(vS*90.0, hr*7.0 + (vEdge*0.5+0.5)*3.0)) + floor(uTime*7.0));
  col = mix(col, vec3(0.86, 0.62, 0.3) * uKeyCol * (0.6 + 0.9*silk), gota * eA * 0.85);
  col += eA * gota * step(0.93, gl) * vec3(1.0, 0.86, 0.6) * 2.2;
  // NOW: once flat on the floor, each line is a thin strip of cool white light that kicks on the beat
  col = mix(col, vec3(0.78, 0.84, 0.9) * (0.28 + 0.85*uBeat), uSnap * (1.0 - step(uCount - 0.5, vRib)));
  col *= uLight;
  float a = uOpacity;
  if (isFree) a *= smoothstep(0.0, 0.15, vS) * smoothstep(1.0, 0.7, vS) * 0.85 * (1.0 - smoothstep(0.0, 0.5, uSnap));
  if (uFlip < 0.0) { col *= 0.35; a *= 0.55 * smoothstep(-2.2, 0.0, vWP.y); }
  // a faded-out trail must not write depth (it would punch holes in the dancer)
  if (a < 0.004) discard;
  gl_FragColor = vec4(col, a);
  #include <colorspace_fragment>
}
`;

function geometry() {
  const total = SKIRT + FREE, n = total * (SEG + 1) * 2;
  const aS = new Float32Array(n), aSide = new Float32Array(n), aRib = new Float32Array(n), aRand = new Float32Array(n * 3);
  const idx = []; const r = rng(91); let v = 0;
  for (let k = 0; k < total; k++) {
    const R = [r(), r(), r()], start = v;
    for (let i = 0; i <= SEG; i++) for (const side of [-1, 1]) { aS[v] = i / SEG; aSide[v] = side; aRib[v] = k; aRand.set(R, v * 3); v++; }
    for (let i = 0; i < SEG; i++) { const a = start + i * 2; idx.push(a, a + 2, a + 1, a + 1, a + 2, a + 3); }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3));
  g.setAttribute('aS', new THREE.BufferAttribute(aS, 1));
  g.setAttribute('aSide', new THREE.BufferAttribute(aSide, 1));
  g.setAttribute('aRib', new THREE.BufferAttribute(aRib, 1));
  g.setAttribute('aRand', new THREE.BufferAttribute(aRand, 3));
  g.setIndex(idx);
  return g;
}

const cols = (a) => a.map((c) => new THREE.Color(c));

export function makeSilk() {
  const uniforms = {
    uTime: { value: 0 }, uMorph: { value: 1 }, uSpin: { value: 0 }, uFlare: { value: 0.85 },
    uCount: { value: SKIRT }, uFree: { value: FREE }, uEra: { value: 0 }, uFlip: { value: 1 },
    uOpacity: { value: 1 }, uLight: { value: 1 }, uSnap: { value: 0 }, uBeat: { value: 0 },
    uKeyDir: { value: new THREE.Vector3(-0.5, 0.8, 0.35).normalize() },
    uRimDir: { value: new THREE.Vector3(0.35, 0.35, -0.87).normalize() },
    uKeyCol: { value: new THREE.Color(1.0, 0.8, 0.56) },
    // THEN: Kathak silk in bronze, saffron-gold, ivory and oxblood
    uPalA: { value: cols(['#7a3f17', '#b8772e', '#d6b783', '#5e1712']) },
    // BRIDGE: retro Bollywood sequins: deep rose, gold, wine, amber
    uPalB: { value: cols(['#9c2340', '#d3a24a', '#4e1230', '#c8642a']) },
    // NOW: clean daylight cloth: white, glass blue, graphite, cream
    uPalC: { value: cols(['#e9ecef', '#8fc9ee', '#2a2e33', '#f1e6cf']) },
  };
  const geo = geometry();
  const mk = (flip) => {
    const u = { ...uniforms, uFlip: { value: flip } };
    const m = new THREE.ShaderMaterial({ uniforms: u, vertexShader: VERT, fragmentShader: FRAG, side: THREE.DoubleSide, transparent: true, depthWrite: flip > 0 });
    const mesh = new THREE.Mesh(geo, m); mesh.frustumCulled = false; mesh.renderOrder = flip > 0 ? 2 : 0;
    return mesh;
  };
  const mesh = mk(1), mirror = mk(-1);
  return { mesh, mirror, uniforms };
}

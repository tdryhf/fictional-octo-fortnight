// The dancer: articulated, colored bodies with reflective seam lights. One pose per era is blended;
// in NOW the formation snaps between poses together on the beat.
// Built from capsules on a small joint tree (a few dozen triangles' worth of work), drawn twice: once
// standing, once flipped as its reflection in the lacquered floor.
import * as THREE from 'three';

export const HIP_Y = 2.3;            // the skirt's waistband sits here

// Limbs and torso are swept as continuous tubes through the joints (so the body has no seams at
// knees, hips or waist). Fold normals drive a satin sheen; the second, slightly larger pass supplies
// a clean colored edge against the moving light rig.
const BODY_VERT = /* glsl */`
uniform float uOut;
attribute float aFold;
varying vec3 vWP; varying vec3 vN; varying float vUp; varying float vFold;
void main(){
  vec3 p = position + normal * uOut;
  vec4 wp = modelMatrix * vec4(p, 1.0);
  vWP = wp.xyz; vFold = aFold;
  vN = normalize(mat3(modelMatrix) * normal); vUp = vN.y;
  gl_Position = projectionMatrix * viewMatrix * wp;
}`;
const BODY_FRAG = /* glsl */`
uniform vec3 uBody, uKeyCol, uRimCol;
uniform float uLight, uOpacity, uFlip, uRim, uOut, uMirror, uClipY;
varying vec3 vWP; varying vec3 vN; varying float vUp; varying float vFold;
void main(){
  float h = uFlip < 0.0 ? -vWP.y : vWP.y;
  vec3 col;
  if (uOut > 0.0) col = uRimCol * uRim * (0.55 + 0.45 * smoothstep(0.5, 3.8, h));
  else {
    float top = smoothstep(0.25, 3.8, h);
    float weave = 0.5 + 0.5 * sin(h*23.0 + vWP.x*5.0 + vFold*13.0);
    float shine = pow(max(dot(normalize(vN), normalize(vec3(-0.38,0.72,0.58))),0.0), 3.0);
    vec3 base = uBody * uKeyCol;
    col = base * (0.48 + 0.72*top + 0.34*max(vUp,0.0)) * (0.82 + 0.18*weave);
    col += uRimCol * (0.035 + 0.12*weave*max(vFold,0.0) + 0.18*shine) * (0.55 + 0.45*top);
  }
  col *= uLight;
  float a = uOpacity;
  // the dancer rises out of the silk: nothing shows below the waistband until it is up
  if (uFlip > 0.0 && uOut >= 0.0 && vWP.y < uClipY) discard;
  if (uFlip < 0.0) { if (length(vWP.xz) > 3.15 || uMirror < 0.002) discard; col *= 0.3 * uMirror; a *= 0.5 * smoothstep(-2.4, -0.2, vWP.y); }
  gl_FragColor = vec4(col, a);
  #include <colorspace_fragment>
}`;

// joint rotations in radians [x, y, z]; arms hang down (-Y) at rest, the figure faces +Z.
// +z on the left (+X side) arm swings it out and up; on the right (-X) it is -z.
const P = {
  // THEN, Kathak chakkar: arms open wide and a touch raised, head tilted into the turn
  then: { spine: [-0.05, 0, 0.03], neck: [0.05, 0, 0.16],
    shL: [0, 0, 1.78], elL: [0, 0, 0.22], shR: [0, 0, -1.78], elR: [0, 0, -0.22],
    hipL: [0, 0, 0.05], knL: [0, 0, 0], hipR: [0, 0, -0.05], knR: [0, 0, 0], drop: 0 },
  // BRIDGE, retro Bollywood: the disco point, one hand to the ceiling, the other low, hip out
  bridge: { spine: [0, 0, -0.1], neck: [0.06, 0.25, -0.18],
    shL: [0, 0, 2.6], elL: [0, 0, 0.12], shR: [0.1, 0, -0.55], elR: [0, 0, -0.25],
    hipL: [0, 0, 0.14], knL: [0, 0, 0], hipR: [-0.15, 0, -0.04], knR: [0.42, 0, 0], drop: 0.03 },
  // NOW, hip-hop: three shapes it pops between on the beat, each with its weight on one leg. The
  // legs are placed by planting the feet (feet: [x, z] of the left and right foot, in the dancer's own
  // frame) under a pelvis that is shifted, dropped and tilted; the arms and spine are posed directly.
  // the lean: weight on the right leg, left hip dropped and knee bent, right fist up in a hit, left arm loose
  now0: { spine: [0.06, 0.1, 0.16], neck: [0.12, 0.35, -0.14],
    shL: [0.1, 0, 0.22], elL: [-0.35, 0, 0.1], shR: [-0.55, 0.2, -1.25], elR: [-1.55, 0, -0.55],
    hipL: [0, 0, 0], knL: [0, 0, 0], hipR: [0, 0, 0], knR: [0, 0, 0], drop: 0.24,
    pel: [-0.16, 0.03], tilt: -0.16, feet: [[0.5, 0.18], [-0.24, -0.02]] },
  // the point: weight shifts left, the right leg steps out with a bent knee, right arm thrown up and out
  now1: { spine: [0.02, -0.15, -0.12], neck: [0.0, -0.4, 0.12],
    shL: [-0.25, 0, 0.6], elL: [-1.2, 0, 0.35], shR: [0.0, 0, -2.45], elR: [0, 0, -0.08],
    hipL: [0, 0, 0], knL: [0, 0, 0], hipR: [0, 0, 0], knR: [0, 0, 0], drop: 0.3,
    pel: [0.14, 0.0], tilt: 0.14, feet: [[0.26, 0.0], [-0.68, 0.14]] },
  // the hit: a deep drop on bent knees, left arm punched down and across, right elbow high
  now2: { spine: [0.3, 0.2, 0.06], neck: [-0.18, 0.15, -0.05],
    shL: [-0.7, 0, 0.75], elL: [-0.2, 0, 0.15], shR: [-1.1, -0.2, -1.5], elR: [0, 0.2, -1.9],
    hipL: [0, 0, 0], knL: [0, 0, 0], hipR: [0, 0, 0], knR: [0, 0, 0], drop: 0.55,
    pel: [-0.05, -0.04], tilt: -0.06, feet: [[0.55, 0.12], [-0.5, -0.08]] },
};
const JOINTS = ['spine', 'neck', 'shL', 'elL', 'shR', 'elR', 'hipL', 'knL', 'hipR', 'knR'];
for (const k of ['then', 'bridge']) Object.assign(P[k], { pel: [0, 0], tilt: 0, feet: [[0.1, 0], [-0.1, 0]] });

const L_THIGH = 1.12, L_SHIN = 1.1, ANKLE_Y = 0.06;
const smooth = (x, a, b) => THREE.MathUtils.smoothstep(x, a, b);

// A tube swept along a smooth path through a few points, with an elliptical cross-section whose
// radii come from a profile function; the ends are rounded shut. One geometry, rewritten each frame.
class Sweep {
  constructor(rings, seg) {
    this.rings = rings; this.seg = seg;
    const n = rings * seg, g = new THREE.BufferGeometry();
    this.pos = new Float32Array(n * 3); this.nor = new Float32Array(n * 3); this.fold = new Float32Array(n);
    g.setAttribute('position', new THREE.BufferAttribute(this.pos, 3).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('normal', new THREE.BufferAttribute(this.nor, 3).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('aFold', new THREE.BufferAttribute(this.fold, 1).setUsage(THREE.DynamicDrawUsage));
    const idx = [];
    for (let i = 0; i < rings - 1; i++) for (let j = 0; j < seg; j++) {
      const a = i * seg + j, b = i * seg + (j + 1) % seg, c = a + seg, d = b + seg;
      idx.push(a, c, b, b, c, d);
    }
    g.setIndex(idx);
    g.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 6);
    this.geo = g;
    this.curve = new THREE.CatmullRomCurve3([new THREE.Vector3(), new THREE.Vector3(), new THREE.Vector3()], false, 'centripetal', 0.5);
    this._P = new THREE.Vector3(); this._T = new THREE.Vector3(); this._N1 = new THREE.Vector3(); this._N2 = new THREE.Vector3();
  }
  /** pts: path points; prof(s) -> [ra, rb, foldAmt, foldFreq]; ref: vector the a-radius lies along; cap: end rounding (of length) */
  update(pts, prof, ref, cap0 = 0.08, cap1 = 0.08) {
    const C = this.curve;
    while (C.points.length < pts.length) C.points.push(new THREE.Vector3());
    C.points.length = pts.length;
    pts.forEach((p, i) => C.points[i].copy(p));
    const { rings, seg, pos, nor, fold } = this, P = this._P, T = this._T, N1 = this._N1, N2 = this._N2;
    let prevN = null;
    for (let i = 0; i < rings; i++) {
      // rings are spread over [0,1] with extra rings packed into the rounded ends
      const u = i / (rings - 1);
      const s = u;
      C.getPoint(Math.min(Math.max(s, 0), 1), P); C.getTangent(Math.min(Math.max(s, 0.001), 0.999), T);
      const [ra0, rb0, fa, ff] = prof(s);
      // rounded ends: the radius closes like a hemisphere over the first/last cap fraction
      const e0 = cap0 > 0 ? Math.sqrt(Math.max(0, 1 - Math.pow(1 - Math.min(s / cap0, 1), 2))) : 1;
      const e1 = cap1 > 0 ? Math.sqrt(Math.max(0, 1 - Math.pow(1 - Math.min((1 - s) / cap1, 1), 2))) : 1;
      const e = Math.min(e0, e1);
      // a frame that turns as little as it can along the path (parallel transport from `ref`)
      if (!prevN) N1.copy(ref); else N1.copy(prevN);
      N1.addScaledVector(T, -N1.dot(T));
      if (N1.lengthSq() < 1e-6) N1.set(0, 1, 0).addScaledVector(T, -T.y);
      N1.normalize(); N2.crossVectors(T, N1);
      prevN = prevN || new THREE.Vector3(); prevN.copy(N1);
      for (let j = 0; j < seg; j++) {
        const a = (j / seg) * Math.PI * 2, ca = Math.cos(a), sa = Math.sin(a);
        // soft folds: the radius ripples a little where the cloth gathers
        const f = fa * Math.sin(s * ff + 1.7 * Math.sin(a * 2.0 + s * 9.0));
        const ra = ra0 * e * (1 + 0.07 * f), rb = rb0 * e * (1 + 0.07 * f);
        const k = (i * seg + j) * 3;
        pos[k] = P.x + N1.x * ca * ra + N2.x * sa * rb;
        pos[k + 1] = P.y + N1.y * ca * ra + N2.y * sa * rb;
        pos[k + 2] = P.z + N1.z * ca * ra + N2.z * sa * rb;
        let nx = N1.x * ca / Math.max(ra0, 1e-3) + N2.x * sa / Math.max(rb0, 1e-3);
        let ny = N1.y * ca / Math.max(ra0, 1e-3) + N2.y * sa / Math.max(rb0, 1e-3);
        let nz = N1.z * ca / Math.max(ra0, 1e-3) + N2.z * sa / Math.max(rb0, 1e-3);
        // close the ends: bend the normals toward the path's direction over the caps
        const cl = 1 - e;
        const sg = s < 0.5 ? -1 : 1;
        const l = Math.hypot(nx, ny, nz) || 1; nx = nx / l * (1 - cl) + T.x * sg * cl; ny = ny / l * (1 - cl) + T.y * sg * cl; nz = nz / l * (1 - cl) + T.z * sg * cl;
        const l2 = Math.hypot(nx, ny, nz) || 1;
        nor[k] = nx / l2; nor[k + 1] = ny / l2; nor[k + 2] = nz / l2;
        fold[i * seg + j] = f;
      }
    }
    this.geo.attributes.position.needsUpdate = true; this.geo.attributes.normal.needsUpdate = true; this.geo.attributes.aFold.needsUpdate = true;
  }
}

// cross-section profiles: [radius across, radius front-to-back, fold amount, fold frequency] along s
const lerp = THREE.MathUtils.lerp;
const legProfile = (w) => (s) => {
  // THEN: a slim leg; NOW: wide trousers, fullest at the knee, stacking in soft folds over the shoe
  const slim = s < 0.5 ? lerp(0.095, 0.07, s / 0.5) : lerp(0.07, 0.048, (s - 0.5) / 0.5);
  const bag = s < 0.5 ? lerp(0.2, 0.215, s / 0.5) : lerp(0.215, 0.19, (s - 0.5) / 0.5) * (1 - 0.18 * smooth(s, 0.9, 1.0));
  const r = lerp(slim, bag, w);
  const fa = w * (0.25 * smooth(s, 0.35, 0.55) * (1 - smooth(s, 0.6, 0.7)) + 0.9 * smooth(s, 0.72, 0.9));
  return [r, r * lerp(1, 0.92, w), fa, 46];
};
const armProfile = (w) => (s) => {
  const slim = lerp(0.055, 0.036, s);
  const bag = lerp(0.115, 0.1, s) * (1 - 0.35 * smooth(s, 0.88, 1.0));   // hoodie sleeve, ribbed cuff
  const r = lerp(slim, bag, w);
  const fa = w * (0.4 * smooth(s, 0.38, 0.5) * (1 - smooth(s, 0.55, 0.65)) + 0.7 * smooth(s, 0.68, 0.86) * (1 - smooth(s, 0.88, 0.92)));
  return [r, r, fa, 52];
};
const torsoProfile = (w) => (s) => {
  // s: 0 at the hips, ~0.85 at the shoulders, 1 at the neck
  const slimA = s < 0.3 ? lerp(0.125, 0.12, s / 0.3) : s < 0.8 ? lerp(0.12, 0.2, smooth(s, 0.3, 0.8)) : lerp(0.2, 0.05, smooth(s, 0.8, 1.0));
  const slimB = s < 0.8 ? lerp(0.1, 0.13, smooth(s, 0.2, 0.75)) : lerp(0.13, 0.05, smooth(s, 0.8, 1.0));
  // the hoodie: boxy and loose, hem a little gathered over the hips, a thick collar where the hood sits
  const bagA = s < 0.12 ? lerp(0.25, 0.29, s / 0.12) : s < 0.78 ? 0.29 + 0.02 * smooth(s, 0.5, 0.78) : lerp(0.31, 0.13, smooth(s, 0.78, 1.0));
  const bagB = s < 0.78 ? lerp(0.19, 0.2, s) : lerp(0.2, 0.12, smooth(s, 0.78, 1.0));
  const fa = w * (0.45 * (1 - smooth(s, 0.05, 0.16)) + 0.35 * smooth(s, 0.25, 0.4) * (1 - smooth(s, 0.5, 0.6)));
  return [lerp(slimA, bagA, w), lerp(slimB, bagB, w), fa, 38];
};

function build(mat, outMat) {
  const root = new THREE.Group(); root.position.y = HIP_Y;
  const J = {};
  const withLine = (m) => { const o = new THREE.Mesh(m.geometry, outMat); o.renderOrder = m.renderOrder - 1; m.add(o); return m; };
  const cap = (r, len, y, sx = 1, sz = 1) => { const m = withLine(new THREE.Mesh(new THREE.CapsuleGeometry(r, len, 6, 14), mat)); m.position.y = y; m.scale.set(sx, 1, sz); return m; };
  const ball = (r, y, sy = 1) => { const m = withLine(new THREE.Mesh(new THREE.SphereGeometry(r, 18, 12), mat)); m.position.y = y; m.scale.y = sy; return m; };
  const pivot = (parent, name, x, y, z) => { const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g); J[name] = g; return g; };

  const spine = pivot(root, 'spine', 0, 0, 0);
  const neck = pivot(spine, 'neck', 0, 0.98, 0);
  const head = ball(0.135, 0.28, 1.16); neck.add(head);
  const bun = ball(0.07, 0.32); bun.position.z = -0.12; neck.add(bun);   // hair tied back
  // the hood, up: a soft rounded cowl over the head, fuller at the back
  const hood = ball(0.17, 0.3, 1.12); hood.position.z = -0.035; neck.add(hood);
  const hands = [], feet = [];
  for (const [s, x] of [['L', 1], ['R', -1]]) {
    const sh = pivot(spine, 'sh' + s, x * 0.25, 0.9, 0);
    const el = pivot(sh, 'el' + s, 0, -0.48, 0);
    const hand = ball(0.045, -0.44, 1.3); el.add(hand); hands.push(hand);
    const hip = pivot(root, 'hip' + s, x * 0.1, -0.02, 0);
    const kn = pivot(hip, 'kn' + s, 0, -L_THIGH, 0);
    const an = pivot(kn, 'an' + s, 0, -L_SHIN, 0);
    const foot = cap(0.042, 0.13, 0); foot.rotation.x = Math.PI / 2; foot.position.set(0, -0.03, 0.06); an.add(foot); feet.push(foot);
  }
  return { root, J, head, bun, hood, hands, feet };
}

export function makeDancer() {
  const uniforms = {
    uBody: { value: new THREE.Color(0.06, 0.035, 0.025) }, uKeyCol: { value: new THREE.Color(1, 0.8, 0.56) },
    uRimCol: { value: new THREE.Color(1, 0.82, 0.6) }, uKeyDir: { value: new THREE.Vector3(-0.3, 0.9, 0.3).normalize() },
    uLight: { value: 1 }, uOpacity: { value: 1 }, uRim: { value: 1.0 }, uMirror: { value: 1 }, uClipY: { value: -10 },
  };
  const mk = (flip, out) => new THREE.ShaderMaterial({ uniforms: { ...uniforms, uFlip: { value: flip }, uOut: { value: out } },
    vertexShader: BODY_VERT, fragmentShader: BODY_FRAG, transparent: true, depthWrite: flip > 0 && out === 0, side: out > 0 ? THREE.BackSide : THREE.FrontSide });
  const matA = mk(1, 0), outA = mk(1, 0.016), matB = mk(-1, 0), outB = mk(-1, 0.016);
  const a = build(matA, outA), b = build(matB, outB);
  const mirror = new THREE.Group(); mirror.scale.y = -1; mirror.add(b.root);

  // the swept body: torso, two arms, two legs; one geometry each, shared by the figure and its reflection
  const sweeps = { torso: new Sweep(30, 20), armL: new Sweep(22, 12), armR: new Sweep(22, 12), legL: new Sweep(30, 14), legR: new Sweep(30, 14) };
  for (const R of [a, b]) {
    const [m, o] = R === a ? [matA, outA] : [matB, outB];
    for (const sw of Object.values(sweeps)) { const f = new THREE.Mesh(sw.geo, m); f.add(new THREE.Mesh(sw.geo, o)); f.frustumCulled = false; f.children[0].frustumCulled = false; R.root.add(f); }
  }
  a.root.traverse((o) => { if (o.isMesh) o.renderOrder = o.material.uniforms.uOut.value > 0 ? 2 : 3; });
  b.root.traverse((o) => { if (o.isMesh) o.renderOrder = 0; });

  // ghungroo: the ankle bells, a ring of tiny glints on each ankle (Kathak only)
  const N = 14, gp = new Float32Array(N * 3), gs = new Float32Array(N);
  for (let i = 0; i < N; i++) { const t = (i / N) * Math.PI * 2; gp.set([Math.cos(t) * 0.075, 0.1, Math.sin(t) * 0.075], i * 3); gs[i] = i * 1.37; }
  const gg = new THREE.BufferGeometry();
  gg.setAttribute('position', new THREE.BufferAttribute(gp, 3)); gg.setAttribute('aSeed', new THREE.BufferAttribute(gs, 1));
  const bellU = { uTime: { value: 0 }, uAmt: { value: 1 }, uPx: { value: 1 }, uSpin: { value: 0 } };
  const bellMat = new THREE.ShaderMaterial({ uniforms: bellU, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: `uniform float uTime, uPx, uSpin; attribute float aSeed; varying float vA;
      void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.0); gl_Position = projectionMatrix * mv;
        float tw = pow(max(sin(uTime*11.0 + aSeed*5.0 + uSpin*3.0), 0.0), 18.0);
        vA = 0.25 + 1.6*tw; gl_PointSize = uPx * (5.0 + 9.0*tw) * (8.0 / -mv.z); }`,
    fragmentShader: `uniform float uAmt; varying float vA; void main(){ vec2 c = gl_PointCoord - 0.5; float d = length(c);
      float s = smoothstep(0.5, 0.0, d) * 0.4 + smoothstep(0.12, 0.0, d) + smoothstep(0.03,0.0,abs(c.x))*smoothstep(0.5,0.0,abs(c.y))*0.35 + smoothstep(0.03,0.0,abs(c.y))*smoothstep(0.5,0.0,abs(c.x))*0.35;
      gl_FragColor = vec4(vec3(1.0, 0.86, 0.6) * s * vA * uAmt, 1.0); }` });
  for (const s of ['L', 'R']) { const p = new THREE.Points(gg, bellMat); p.frustumCulled = false; p.renderOrder = 4; a.J['an' + s].add(p); }

  const blank = () => { const o = {}; JOINTS.forEach((j) => { o[j] = [0, 0, 0]; }); o.drop = 0; o.pel = [0, 0]; o.tilt = 0; o.feet = [[0, 0], [0, 0]]; return o; };
  const cur = blank(), tmp = blank(), nowPose = blank();
  const mixInto = (out, A, B, k) => {
    for (const j of JOINTS) for (let c = 0; c < 3; c++) out[j][c] = A[j][c] + (B[j][c] - A[j][c]) * k;
    out.drop = A.drop + (B.drop - A.drop) * k; out.tilt = A.tilt + (B.tilt - A.tilt) * k;
    for (let c = 0; c < 2; c++) out.pel[c] = A.pel[c] + (B.pel[c] - A.pel[c]) * k;
    for (let f = 0; f < 2; f++) for (let c = 0; c < 2; c++) out.feet[f][c] = A.feet[f][c] + (B.feet[f][c] - A.feet[f][c]) * k;
  };
  const copyPose = (out, A) => mixInto(out, A, A, 0);

  // two-bone leg IK: plant the ankle at a point on the floor, knee bending forward
  const V = () => new THREE.Vector3();
  const _h = V(), _t = V(), _u = V(), _p = V(), _k = V(), _d = V(), _q = new THREE.Quaternion(), _qi = new THREE.Quaternion(), _down = new THREE.Vector3(0, -1, 0);
  const _ikQ = { hip: new THREE.Quaternion(), kn: new THREE.Quaternion() }, _fkQ = new THREE.Quaternion(), _e = new THREE.Euler();
  const _m = new THREE.Matrix4(), _fwd = V();
  function legIK(R, s, footX, footZ, amt) {
    const hip = R.J['hip' + s], kn = R.J['kn' + s];
    // everything in the root's own frame: the floor target comes in from world space
    _m.copy(R.root.matrix).invert();
    const yaw = R.root.rotation.y;
    _t.set(footX * Math.cos(yaw) + footZ * Math.sin(yaw), ANKLE_Y, -footX * Math.sin(yaw) + footZ * Math.cos(yaw)).applyMatrix4(_m);
    _h.copy(hip.position);
    _d.subVectors(_t, _h); let d = _d.length();
    d = Math.min(d, L_THIGH + L_SHIN - 0.002); _u.copy(_d).normalize();
    // pole: forward (+z) so the knee bends forward, a little out to the side
    _fwd.set(0.85 * (s === 'L' ? 1 : -1), 0, 0.55);   // knees out, as a hip-hop stance is
    _p.copy(_fwd).addScaledVector(_u, -_u.dot(_fwd)).normalize();
    const ca = (L_THIGH * L_THIGH + d * d - L_SHIN * L_SHIN) / (2 * L_THIGH * d);
    const al = Math.acos(Math.max(-1, Math.min(1, ca)));
    _k.copy(_h).addScaledVector(_u, Math.cos(al) * L_THIGH).addScaledVector(_p, Math.sin(al) * L_THIGH);
    _ikQ.hip.setFromUnitVectors(_down, _d.subVectors(_k, _h).normalize());
    _qi.copy(_ikQ.hip).invert();
    _d.copy(_u).multiplyScalar(d).add(_h).sub(_k).normalize().applyQuaternion(_qi);
    _ikQ.kn.setFromUnitVectors(_down, _d);
    _fkQ.setFromEuler(hip.rotation); hip.quaternion.copy(_fkQ).slerp(_ikQ.hip, amt);
    _fkQ.setFromEuler(kn.rotation); kn.quaternion.copy(_fkQ).slerp(_ikQ.kn, amt);
  }

  const wp = (o, x, y, z, R, out) => out.set(x, y, z).applyMatrix4(o.matrixWorld).applyMatrix4(_m.copy(R.root.matrixWorld).invert());
  const pts = { torso: [V(), V(), V(), V(), V()], armL: [V(), V(), V(), V()], armR: [V(), V(), V(), V()], legL: [V(), V(), V(), V()], legR: [V(), V(), V(), V()] };
  const fwd = new THREE.Vector3(0, 0, 1), side = new THREE.Vector3(1, 0, 0);

  /**
   * era: 0..2 (blended); spin: the skirt's turn; beatN / beatPh: beat count and phase (NOW only);
   * face: the angle that faces the camera, used while the figure stops spinning in NOW.
   */
  function pose(era, spin, beatN, beatPh, face, sink = 0) {
    const now = THREE.MathUtils.clamp(era - 1, 0, 1);
    // NOW: snap to the beat's pose in ~0.16 of a beat, with a little overshoot, then settle
    const seq = [P.now0, P.now1, P.now0, P.now2];
    const A = seq[((beatN - 1) % 4 + 4) % 4], B = seq[(beatN % 4 + 4) % 4];
    const x = Math.min(beatPh / 0.16, 1); const snap = 1 + 2.4 * Math.pow(x - 1, 3) + 1.4 * Math.pow(x - 1, 2);
    mixInto(tmp, A, B, snap); copyPose(nowPose, tmp);
    // a small bounce on every beat: the knees give and come back
    nowPose.drop += 0.05 * Math.sin(Math.min(beatPh / 0.5, 1) * Math.PI);
    if (era <= 1) mixInto(cur, P.then, P.bridge, THREE.MathUtils.clamp(era, 0, 1));
    else mixInto(cur, P.bridge, nowPose, now);
    // NOW wears loose clothes: a hoodie with the hood up, wide trousers and chunky shoes
    const wear = smooth(era, 1.3, 1.9);
    const turns = [0, 0.55, 0, -0.55][(beatN % 4 + 4) % 4] * Math.min(beatPh / 0.12, 1) + [0, 0.55, 0, -0.55][((beatN - 1) % 4 + 4) % 4] * (1 - Math.min(beatPh / 0.12, 1));
    for (const R of [a, b]) {
      for (const j of JOINTS) R.J[j].rotation.set(cur[j][0], cur[j][1], cur[j][2]);
      // spins with the skirt in THEN and BRIDGE; in NOW faces front and turns in hard steps on the beat
      R.root.rotation.set(0, -spin * (1 - now) + (face + turns) * now, 0);
      R.root.rotation.z = cur.tilt;
      const yaw = R.root.rotation.y;
      R.root.position.set(cur.pel[0] * Math.cos(yaw) + cur.pel[1] * Math.sin(yaw), HIP_Y - cur.drop - sink, -cur.pel[0] * Math.sin(yaw) + cur.pel[1] * Math.cos(yaw));
      R.root.updateMatrix();
      if (now > 0) { legIK(R, 'L', cur.feet[0][0], cur.feet[0][1], now); legIK(R, 'R', cur.feet[1][0], cur.feet[1][1], now); }
      R.bun.scale.setScalar(Math.max(1 - wear, 1e-3)); R.hood.scale.set(1, 1.12, 1).multiplyScalar(Math.max(wear, 1e-3));
      R.head.scale.set(1, 1.16, 1).multiplyScalar(1 - 0.1 * wear);
      for (const h of R.hands) h.scale.set(1, 1.3, 1).multiplyScalar(1 + 0.45 * wear);
      for (const f of R.feet) f.scale.set(1 + 1.0 * wear, 1 + 0.4 * wear, 1 + 1.1 * wear);
    }
    // sweep the body through the posed joints (in the root's frame, shared by both copies)
    const R = a; R.root.updateMatrixWorld(true);
    const J = R.J, T = pts.torso;
    wp(R.root, 0, -0.1, 0, R, T[0]); wp(J.spine, 0, 0.3, 0, R, T[1]); wp(J.spine, 0, 0.66, 0, R, T[2]); wp(J.spine, 0, 0.92, 0, R, T[3]); wp(J.neck, 0, 0.16, 0, R, T[4]);
    sweeps.torso.update(T, torsoProfile(wear), side, 0.1, 0.05);
    for (const s of ['L', 'R']) {
      const A2 = pts['arm' + s], L2 = pts['leg' + s];
      wp(J['sh' + s], -0.04 * (s === 'L' ? 1 : -1), 0.02, 0, R, A2[0]); wp(J['el' + s], 0, 0.0, 0, R, A2[1]); wp(J['el' + s], 0, -0.22, 0, R, A2[2]); wp(J['el' + s], 0, -0.4, 0, R, A2[3]);
      sweeps['arm' + s].update(A2, armProfile(wear), fwd, 0.1, 0.06);
      wp(J['hip' + s], 0, 0.14, 0, R, L2[0]); wp(J['kn' + s], 0, 0, 0, R, L2[1]); wp(J['kn' + s], 0, -0.55, 0, R, L2[2]); wp(J['an' + s], 0, 0.02, 0, R, L2[3]);
      sweeps['leg' + s].update(L2, legProfile(wear), fwd, 0.06, lerp(0.06, 0.02, wear));
    }
    bellU.uAmt.value = (1 - smooth(era, 0.3, 0.9)) * THREE.MathUtils.clamp(1 - sink, 0, 1);
    bellU.uSpin.value = spin;
  }

  return { group: a.root, mirror, uniforms, bellU, pose };
}

// The dancer: a slim figure seen almost as a silhouette, lit only at its edges, so the silk is the
// colour and the body is the line. One pose per era, blended; in NOW it snaps between poses on the beat.
// Built from capsules on a small joint tree (a few dozen triangles' worth of work), drawn twice: once
// standing, once flipped as its reflection in the lacquered floor.
import * as THREE from 'three';

export const HIP_Y = 2.3;            // the skirt's waistband sits here

// The body is a lit, clothed figure: skin, hair, a hoodie, trousers and trainers, each its own colour.
// A warm key light from the front and above models the forms, a cool hemisphere fills the shadows and
// the dancer's own colour catches the edges from behind. Limbs and torso are swept as continuous tubes
// through the joints (no separate parts, so no seams or gaps at knees, hips or waist); the clothes'
// folds ripple the surface so the light shows them.
const BODY_VERT = /* glsl */`
attribute float aFold; attribute float aS;
varying vec3 vWP; varying vec3 vN; varying float vFold; varying float vS;
void main(){
  vec4 wp = modelMatrix * vec4(position, 1.0);
  vWP = wp.xyz; vFold = aFold; vS = aS;
  vN = normalize(mat3(modelMatrix) * normal);
  gl_Position = projectionMatrix * viewMatrix * wp;
}`;
const BODY_FRAG = /* glsl */`
uniform vec3 uAlb, uAlb2, uKeyCol, uRimCol, uKeyDir;
uniform float uSplit, uLight, uOpacity, uRim, uClipY, uSheen;
varying vec3 vWP; varying vec3 vN; varying float vFold; varying float vS;
void main(){
  if (vWP.y < uClipY) discard;
  vec3 N = normalize(vN); if (!gl_FrontFacing) N = -N;
  vec3 V = normalize(cameraPosition - vWP);
  vec3 alb = vS > uSplit ? uAlb2 : uAlb;
  float nl = dot(N, uKeyDir);
  float diff = max(nl * 0.75 + 0.25, 0.0);
  float hemi = 0.5 + 0.5 * N.y;
  vec3 amb = mix(vec3(0.05, 0.04, 0.07), vec3(0.2, 0.19, 0.25), hemi);
  // a little darker toward the floor, as stage light falls off down a body
  float ao = 0.62 + 0.38 * smoothstep(0.1, 3.6, vWP.y);
  float fres = pow(1.0 - abs(dot(N, V)), 4.0);
  vec3 H = normalize(uKeyDir + V);
  float spec = pow(max(dot(N, H), 0.0), 28.0) * uSheen;
  vec3 col = alb * (uKeyCol * diff * 1.15 + amb) * ao;
  col += uRimCol * fres * uRim * 0.35 * (0.3 + 0.7 * smoothstep(0.4, 3.0, vWP.y));
  col += uKeyCol * spec * 0.35;
  col *= 1.0 + 0.06 * vFold;
  col *= uLight;
  gl_FragColor = vec4(col, uOpacity);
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
    this.pos = new Float32Array(n * 3); this.nor = new Float32Array(n * 3); this.fold = new Float32Array(n); this.sv = new Float32Array(n);
    g.setAttribute('position', new THREE.BufferAttribute(this.pos, 3).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('normal', new THREE.BufferAttribute(this.nor, 3).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('aFold', new THREE.BufferAttribute(this.fold, 1).setUsage(THREE.DynamicDrawUsage));
    g.setAttribute('aS', new THREE.BufferAttribute(this.sv, 1));
    for (let i = 0; i < rings; i++) for (let j = 0; j < seg; j++) this.sv[i * seg + j] = i / (rings - 1);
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

// Five looks, one per dancer: hoodie, trousers, trainers, skin, hair, and whether the hair is tied up.
export const LOOKS = [
  { top: '#e4ddd0', pants: '#3b4458', shoes: '#f1efe9', skin: '#c58b62', hair: '#1a1310', bun: true },
  { top: '#c9582a', pants: '#2c3038', shoes: '#ece8e0', skin: '#a8714c', hair: '#140f0c', bun: false },
  { top: '#e8b62e', pants: '#3a4152', shoes: '#f4f2ec', skin: '#cf9a70', hair: '#21160f', bun: true },
  { top: '#2b8f84', pants: '#30343d', shoes: '#ebe7df', skin: '#9c6644', hair: '#110c0a', bun: false },
  { top: '#5a4ab8', pants: '#383f4f', shoes: '#efece6', skin: '#c08259', hair: '#19120f', bun: true },
];

function build(M) {
  const root = new THREE.Group(); root.position.y = HIP_Y;
  const J = {};
  const mesh = (geo, mat) => new THREE.Mesh(geo, mat);
  const ball = (mat, r, y, sy = 1) => { const m = mesh(new THREE.SphereGeometry(r, 24, 16), mat); m.position.y = y; m.scale.y = sy; return m; };
  const pivot = (parent, name, x, y, z) => { const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g); J[name] = g; return g; };

  const spine = pivot(root, 'spine', 0, 0, 0);
  const neck = pivot(spine, 'neck', 0, 0.98, 0);
  // the head: a skull, a jaw that narrows to the chin, a nose and ears, so the face reads as a face
  const head = new THREE.Group(); head.position.y = 0.34; head.scale.setScalar(1.42); neck.add(head);
  const skull = ball(M.skin, 0.128, 0.02, 1.12); head.add(skull);
  const jaw = ball(M.skin, 0.092, -0.05, 1.0); jaw.position.z = 0.006; jaw.scale.set(0.95, 0.92, 0.96); head.add(jaw);
  const nose = ball(M.skin, 0.022, -0.02, 1.3); nose.position.z = 0.128; head.add(nose);
  // eyes and brows: small and dark, enough for a face to read from the back of a hall
  for (const x of [-1, 1]) {
    const eye = ball(M.dark, 0.017, 0.012, 1.25); eye.position.set(x * 0.044, 0.012, 0.112); eye.scale.z = 0.5; head.add(eye);
    const brow = mesh(new THREE.CapsuleGeometry(0.008, 0.034, 3, 8), M.hair); brow.rotation.z = Math.PI / 2 + x * 0.12; brow.position.set(x * 0.046, 0.05, 0.116); head.add(brow);
  }
  const mouth = mesh(new THREE.CapsuleGeometry(0.007, 0.028, 3, 8), M.lip); mouth.rotation.z = Math.PI / 2; mouth.position.set(0, -0.072, 0.108); head.add(mouth);
  for (const x of [-1, 1]) { const ear = ball(M.skin, 0.028, -0.005, 1.4); ear.position.x = x * 0.124; ear.scale.z = 0.55; head.add(ear); }
  // hair: a cap over the crown and the back of the head, leaving the face open
  const hair = ball(M.hair, 0.138, 0.06, 1.0); hair.position.z = -0.03; hair.scale.set(1.04, 1.0, 1.06); head.add(hair);
  const fringe = ball(M.hair, 0.12, 0.1, 0.55); fringe.position.z = 0.03; fringe.scale.x = 1.02; head.add(fringe);
  const bun = ball(M.hair, 0.065, 0.1); bun.position.z = -0.15; head.add(bun);
  // the hood, down: it lies in a soft roll on the shoulders behind the neck
  const hood = ball(M.top, 0.15, 0.02, 0.5); hood.position.z = -0.15; hood.scale.set(1.15, 0.55, 0.7); neck.add(hood);
  const hands = [], feet = [];
  for (const [s, x] of [['L', 1], ['R', -1]]) {
    const sh = pivot(spine, 'sh' + s, x * 0.25, 0.9, 0);
    const el = pivot(sh, 'el' + s, 0, -0.48, 0);
    const hand = ball(M.skin, 0.065, -0.46, 1.35); hand.scale.z = 0.7; el.add(hand); hands.push(hand);
    const hip = pivot(root, 'hip' + s, x * 0.1, -0.02, 0);
    const kn = pivot(hip, 'kn' + s, 0, -L_THIGH, 0);
    const an = pivot(kn, 'an' + s, 0, -L_SHIN, 0);
    // a trainer: a chunky sole and a rounded upper
    const foot = new THREE.Group(); foot.position.set(0, -0.02, 0.07); an.add(foot);
    const upper = mesh(new THREE.CapsuleGeometry(0.05, 0.14, 6, 14), M.shoes); upper.rotation.x = Math.PI / 2; upper.position.y = 0.025; upper.scale.set(1.15, 1, 0.9); foot.add(upper);
    const sole = mesh(new THREE.CapsuleGeometry(0.052, 0.16, 4, 14), M.sole); sole.rotation.x = Math.PI / 2; sole.position.y = -0.015; sole.scale.set(1.25, 1, 0.45); foot.add(sole);
    feet.push(foot);
  }
  return { root, J, head, bun, hood, hands, feet };
}

export function makeDancer(look = LOOKS[0]) {
  // the uniforms the section drives, shared by every part of this dancer
  const uniforms = {
    uBody: { value: new THREE.Color(0.06, 0.035, 0.025) }, uKeyCol: { value: new THREE.Color(1, 0.95, 0.88) },
    uRimCol: { value: new THREE.Color(1, 0.82, 0.6) }, uKeyDir: { value: new THREE.Vector3(-0.35, 0.75, 0.6).normalize() },
    uLight: { value: 1 }, uOpacity: { value: 1 }, uRim: { value: 1.0 }, uMirror: { value: 0 }, uClipY: { value: -10 },
  };
  const mk = (a, b = a, split = 2, sheen = 0.15) => new THREE.ShaderMaterial({
    uniforms: { ...uniforms, uAlb: { value: new THREE.Color(a) }, uAlb2: { value: new THREE.Color(b) }, uSplit: { value: split }, uSheen: { value: sheen } },
    vertexShader: BODY_VERT, fragmentShader: BODY_FRAG });
  const M = {
    skin: mk(look.skin, look.skin, 2, 0.45), hair: mk(look.hair, look.hair, 2, 0.6),
    top: mk(look.top), torso: mk(look.top, look.skin, 0.87), pants: mk(look.pants), shoes: mk(look.shoes, look.shoes, 2, 0.3), sole: mk('#d8d4cc'),
    dark: mk('#120c0a', '#120c0a', 2, 0.9), lip: mk('#6e3a2e'),
  };
  const a = build(M);
  if (!look.bun) a.bun.visible = false;
  const mirror = new THREE.Group();   // kept for the API; this stage has no mirror floor

  // the swept body: torso, two arms, two legs; one geometry each
  const sweeps = { torso: new Sweep(30, 20), armL: new Sweep(22, 12), armR: new Sweep(22, 12), legL: new Sweep(30, 14), legR: new Sweep(30, 14) };
  const sweepMat = { torso: M.torso, armL: M.top, armR: M.top, legL: M.pants, legR: M.pants };
  for (const [k, sw] of Object.entries(sweeps)) { const f = new THREE.Mesh(sw.geo, sweepMat[k]); f.frustumCulled = false; a.root.add(f); }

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
    for (const R of [a]) {
      for (const j of JOINTS) R.J[j].rotation.set(cur[j][0], cur[j][1], cur[j][2]);
      // spins with the skirt in THEN and BRIDGE; in NOW faces front and turns in hard steps on the beat
      R.root.rotation.set(0, -spin * (1 - now) + (face + turns) * now, 0);
      R.root.rotation.z = cur.tilt;
      const yaw = R.root.rotation.y;
      R.root.position.set(cur.pel[0] * Math.cos(yaw) + cur.pel[1] * Math.sin(yaw), HIP_Y - cur.drop - sink, -cur.pel[0] * Math.sin(yaw) + cur.pel[1] * Math.cos(yaw));
      R.root.updateMatrix();
      if (now > 0) { legIK(R, 'L', cur.feet[0][0], cur.feet[0][1], now); legIK(R, 'R', cur.feet[1][0], cur.feet[1][1], now); }
      for (const f of R.feet) f.scale.setScalar(1 + 0.25 * wear);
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

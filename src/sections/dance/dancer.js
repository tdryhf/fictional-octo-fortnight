// The dancer: a slim figure seen almost as a silhouette, lit only at its edges, so the silk is the
// colour and the body is the line. One pose per era, blended; in NOW it snaps between poses on the beat.
// Built from capsules on a small joint tree (a few dozen triangles' worth of work), drawn twice: once
// standing, once flipped as its reflection in the lacquered floor.
import * as THREE from 'three';

export const HIP_Y = 2.3;            // the skirt's waistband sits here

// The body is one flat, near-black shape (so no seams show where the parts meet), shaded only by a
// soft fall-off from the light above; its outline is a second, slightly fattened copy drawn behind it
// in the rim colour, so the whole figure is edged by a single clean line of light.
const BODY_VERT = /* glsl */`
uniform float uOut;
varying vec3 vWP; varying float vUp;
void main(){
  vec3 p = position + normal * uOut;
  vec4 wp = modelMatrix * vec4(p, 1.0);
  vWP = wp.xyz;
  vUp = normalize(mat3(modelMatrix) * normal).y;
  gl_Position = projectionMatrix * viewMatrix * wp;
}`;
const BODY_FRAG = /* glsl */`
uniform vec3 uBody, uKeyCol, uRimCol;
uniform float uLight, uOpacity, uFlip, uRim, uOut, uMirror, uClipY;
varying vec3 vWP; varying float vUp;
void main(){
  float h = uFlip < 0.0 ? -vWP.y : vWP.y;
  vec3 col;
  if (uOut > 0.0) col = uRimCol * uRim * (0.55 + 0.45 * smoothstep(0.5, 3.8, h));
  else col = uBody * uKeyCol * (0.7 + 0.8 * smoothstep(0.8, 4.0, h) + 0.5 * max(vUp, 0.0));
  col *= uLight;
  float a = uOpacity;
  // the dancer rises out of the silk: nothing shows below the waistband until it is up
  if (uFlip > 0.0 && uOut >= 0.0 && vWP.y < uClipY) discard;
  if (uFlip < 0.0) { if (length(vWP.xz) > 3.15) discard; col *= 0.3 * uMirror; a *= 0.5 * smoothstep(-2.4, -0.2, vWP.y); }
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
  // NOW, hip-hop: three hard shapes it pops between on the beat
  now0: { spine: [0.08, 0, 0], neck: [0.1, 0, 0],                      // goalpost, wide low stance
    shL: [0, 0, 1.57], elL: [0, 0, 1.57], shR: [0, 0, -1.57], elR: [0, 0, -1.57],
    hipL: [0, 0, 0.42], knL: [0, 0, -0.5], hipR: [0, 0, -0.42], knR: [0, 0, 0.5], drop: 0.2 },
  now1: { spine: [0, 0, -0.14], neck: [0.0, -0.3, -0.1],              // point up, hand on hip, step out
    shL: [0, 0, 2.95], elL: [0, 0, 0.0], shR: [0, 0, -0.55], elR: [0, 0, -2.1],
    hipL: [0, 0, 0.12], knL: [0, 0, 0], hipR: [0, 0, -0.5], knR: [0, 0, 0.55], drop: 0.12 },
  now2: { spine: [0.22, 0, 0], neck: [-0.1, 0, 0],                    // the hit: arms crossed high, deep bend
    shL: [0, 0, 2.35], elL: [0, 0, -1.05], shR: [0, 0, -2.35], elR: [0, 0, 1.05],
    hipL: [-0.25, 0, 0.3], knL: [0.6, 0, -0.2], hipR: [-0.25, 0, -0.3], knR: [0.6, 0, 0.2], drop: 0.34 },
};
const JOINTS = ['spine', 'neck', 'shL', 'elL', 'shR', 'elR', 'hipL', 'knL', 'hipR', 'knR'];

function build(mat, outMat) {
  const root = new THREE.Group(); root.position.y = HIP_Y;
  const J = {}; const bulk = { limbs: [], legs: [], torso: [] };
  const withLine = (m) => { const o = new THREE.Mesh(m.geometry, outMat); o.renderOrder = m.renderOrder - 1; m.add(o); return m; };
  const cap = (r, len, y, sx = 1, sz = 1) => { const m = withLine(new THREE.Mesh(new THREE.CapsuleGeometry(r, len, 6, 14), mat)); m.position.y = y; m.scale.set(sx, 1, sz); return m; };
  const ball = (r, y, sy = 1) => { const m = withLine(new THREE.Mesh(new THREE.SphereGeometry(r, 18, 12), mat)); m.position.y = y; m.scale.y = sy; return m; };
  const pivot = (parent, name, x, y, z) => { const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g); J[name] = g; return g; };

  const pelvis = cap(0.125, 0.12, -0.02, 1, 0.85); pelvis.rotation.z = Math.PI / 2; root.add(pelvis);
  const spine = pivot(root, 'spine', 0, 0, 0);
  const waist = cap(0.13, 0.5, 0.36, 1.1, 0.8), chest = cap(0.17, 0.22, 0.78, 1.25, 0.78);
  spine.add(waist, chest);
  const neck = pivot(spine, 'neck', 0, 0.98, 0);
  neck.add(cap(0.05, 0.12, 0.06));
  neck.add(ball(0.135, 0.28, 1.16));                     // head
  const bun = ball(0.07, 0.32); bun.position.z = -0.12; neck.add(bun);   // hair tied back
  for (const [s, x] of [['L', 1], ['R', -1]]) {
    const sh = pivot(spine, 'sh' + s, x * 0.25, 0.9, 0);
    sh.add(ball(0.06, 0));
    const ua = cap(0.05, 0.42, -0.24); sh.add(ua);
    const el = pivot(sh, 'el' + s, 0, -0.48, 0);
    const fa = cap(0.042, 0.36, -0.2); el.add(fa);
    el.add(ball(0.045, -0.44, 1.3));                      // hand
    const hip = pivot(root, 'hip' + s, x * 0.1, -0.02, 0);
    const th = cap(0.085, 1.0, -0.56); hip.add(th);
    const kn = pivot(hip, 'kn' + s, 0, -1.12, 0);
    const sn = cap(0.062, 0.98, -0.55); kn.add(sn);
    bulk.limbs.push(ua, fa); bulk.legs.push(th, sn);
    const an = pivot(kn, 'an' + s, 0, -1.1, 0);
    const foot = cap(0.042, 0.13, 0); foot.rotation.x = Math.PI / 2; foot.position.set(0, -0.03, 0.06); an.add(foot);
  }
  bulk.torso.push(waist, chest);
  bulk.base = new Map(); [...bulk.limbs, ...bulk.legs, ...bulk.torso].forEach((m) => bulk.base.set(m, m.scale.clone()));
  return { root, J, bulk };
}

export function makeDancer() {
  const uniforms = {
    uBody: { value: new THREE.Color(0.06, 0.035, 0.025) }, uKeyCol: { value: new THREE.Color(1, 0.8, 0.56) },
    uRimCol: { value: new THREE.Color(1, 0.82, 0.6) }, uKeyDir: { value: new THREE.Vector3(-0.3, 0.9, 0.3).normalize() },
    uLight: { value: 1 }, uOpacity: { value: 1 }, uRim: { value: 1.0 }, uMirror: { value: 1 }, uClipY: { value: -10 },
  };
  const mk = (flip, out) => new THREE.ShaderMaterial({ uniforms: { ...uniforms, uFlip: { value: flip }, uOut: { value: out } },
    vertexShader: BODY_VERT, fragmentShader: BODY_FRAG, transparent: true, depthWrite: flip > 0 && out === 0, side: out > 0 ? THREE.BackSide : THREE.FrontSide });
  const a = build(mk(1, 0), mk(1, 0.016)), b = build(mk(-1, 0), mk(-1, 0.016));
  const mirror = new THREE.Group(); mirror.scale.y = -1; mirror.add(b.root);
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

  const cur = {}; JOINTS.forEach((j) => { cur[j] = [0, 0, 0]; }); cur.drop = 0;
  const tmp = {}; JOINTS.forEach((j) => { tmp[j] = [0, 0, 0]; }); tmp.drop = 0;
  const mixInto = (out, A, B, k) => { for (const j of JOINTS) for (let c = 0; c < 3; c++) out[j][c] = A[j][c] + (B[j][c] - A[j][c]) * k; out.drop = A.drop + (B.drop - A.drop) * k; };

  /**
   * era: 0..2 (blended); spin: the skirt's turn; beatN / beatPh: beat count and phase (NOW only);
   * face: the angle that faces the camera, used while the figure stops spinning in NOW.
   */
  function pose(era, spin, beatN, beatPh, face, sink = 0) {
    const now = THREE.MathUtils.clamp(era - 1, 0, 1);
    // NOW: snap to the beat's pose in ~0.1 of a beat, with a little overshoot, then hold
    const seq = [P.now0, P.now1, P.now0, P.now2];
    const A = seq[((beatN - 1) % 4 + 4) % 4], B = seq[(beatN % 4 + 4) % 4];
    const x = Math.min(beatPh / 0.16, 1); const snap = 1 + 2.4 * Math.pow(x - 1, 3) + 1.4 * Math.pow(x - 1, 2);
    mixInto(tmp, A, B, snap);
    const nowPose = { ...tmp }; JOINTS.forEach((j) => { nowPose[j] = tmp[j].slice(); });
    if (era <= 1) mixInto(cur, P.then, P.bridge, THREE.MathUtils.clamp(era, 0, 1));
    else mixInto(cur, P.bridge, nowPose, now);
    // NOW wears loose clothes: a hoodie and wide trousers make the hip-hop silhouette
    const wear = THREE.MathUtils.smoothstep(era, 1.3, 1.9);
    for (const R of [a, b]) {
      const { bulk } = R;
      for (const [list, k] of [[bulk.legs, 2.25], [bulk.limbs, 1.6], [bulk.torso, 1.32]]) for (const m of list) {
        const s0 = bulk.base.get(m), f = 1 + (k - 1) * wear; m.scale.set(s0.x * f, s0.y, s0.z * f);
      }
      for (const j of JOINTS) R.J[j].rotation.set(cur[j][0], cur[j][1], cur[j][2]);
      R.root.position.y = HIP_Y - cur.drop - sink;
      // spins with the skirt in THEN and BRIDGE; in NOW faces front and turns in hard steps on the beat
      const turns = [0, 0.55, 0, -0.55][(beatN % 4 + 4) % 4] * Math.min(beatPh / 0.12, 1) + [0, 0.55, 0, -0.55][((beatN - 1) % 4 + 4) % 4] * (1 - Math.min(beatPh / 0.12, 1));
      R.root.rotation.y = -spin * (1 - now) + (face + turns) * now;
    }
    bellU.uAmt.value = 1 - THREE.MathUtils.smoothstep(era, 0.3, 0.9);
    bellU.uSpin.value = spin;
  }

  return { group: a.root, mirror, uniforms, bellU, pose };
}

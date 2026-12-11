import * as THREE from 'three';

// "Voice threads": each instrument's sound as a ribbon of light that leads you on through the
// dark and finally braids with the others into a halo over the stage.
// Styles: 0 filament (guitar), 1 beads (keys), 2 silk (voices), 3 pulses (drums).

const VS = /* glsl */`
  attribute vec3 aTan; attribute float aSide; attribute float aU;
  uniform float uWidth; uniform float uTime; uniform float uLevel; uniform float uStyle; uniform float uLen;
  varying float vU; varying float vSide; varying float vDepth;
  void main(){
    vec4 wp = modelMatrix * vec4(position, 1.0);
    vec3 T = normalize(mat3(modelMatrix) * aTan);
    vec3 V = normalize(cameraPosition - wp.xyz);
    vec3 S = normalize(cross(T, V));
    vec3 N = normalize(cross(S, T));
    float w = uWidth;
    float s = aU * uLen;
    // living wobble, stronger with the instrument's level
    float wob = 0.0;
    if (uStyle < 0.5) wob = sin(s * 7.0 - uTime * 9.0) * (0.006 + 0.03 * uLevel);
    else if (uStyle < 1.5) wob = sin(s * 1.3 - uTime * 1.6) * 0.03;
    else if (uStyle < 2.5) { wob = sin(s * 0.9 - uTime * 0.8) * 0.07; w *= 0.8 + 0.4 * sin(s * 0.5 - uTime * 0.6) + uLevel * 0.4; }
    else wob = sin(s * 2.0 - uTime * 3.0) * 0.02;
    wp.xyz += N * wob + S * aSide * w * 0.5;
    vU = aU; vSide = aSide;
    vec4 mv = viewMatrix * wp;
    vDepth = -mv.z;
    gl_Position = projectionMatrix * mv;
  }`;

const FS = /* glsl */`
  uniform vec3 uCol; uniform float uHead; uniform float uTail; uniform float uTime; uniform float uLevel;
  uniform float uStyle; uniform float uLen; uniform float uOpacity; uniform float uFogFar;
  varying float vU; varying float vSide; varying float vDepth;
  void main(){
    if (vU > uHead || vU < uTail) discard;
    float s = vU * uLen;
    float edge = max(0.0, 1.0 - vSide * vSide);
    float core = pow(edge, uStyle > 1.5 && uStyle < 2.5 ? 1.2 : 6.0);
    float a = core;
    if (uStyle > 0.5 && uStyle < 1.5) {           // beads: one pearl per note, drifting forward
      float f = fract(s / 0.42 - uTime * 0.7);
      a *= smoothstep(0.09, 0.0, abs(f - 0.5)) * 0.9 + 0.1;
    } else if (uStyle > 2.5) {                     // pulses: beats travelling down the line
      float f = fract(s / 2.6 - uTime * (60.0/84.0) * 0.5);
      a *= exp(-f * 5.0) * (0.75 + uLevel * 0.9) + 0.12;
    } else if (uStyle > 1.5) {                     // silk
      a *= 0.32 + 0.25 * sin(s * 0.7 - uTime * 1.2);
    } else {                                       // filament
      a *= 0.95 + 0.6 * uLevel;
    }
    float headGlow = smoothstep(uHead - 0.004, uHead, vU) * 2.5;
    float tail = smoothstep(uTail, uTail + 0.02, vU);
    float fog = 1.0 - smoothstep(uFogFar * 0.35, uFogFar, vDepth);
    float near = smoothstep(1.0, 3.2, vDepth);   // never sweep a ribbon across the lens
    gl_FragColor = vec4(uCol * (a + headGlow * core) * tail * fog * near * uOpacity, 1.0);
  }`;

export function buildThread(curve, { style = 0, width = 0.02, color = '#e9c48a', segments = 900 } = {}) {
  const pts = curve.getSpacedPoints(segments);
  const len = curve.getLength();
  const n = pts.length;
  const pos = new Float32Array(n * 2 * 3), tan = new Float32Array(n * 2 * 3), side = new Float32Array(n * 2), u = new Float32Array(n * 2);
  const idx = [];
  for (let i = 0; i < n; i++) {
    const p = pts[i];
    const t = curve.getTangentAt(Math.min(1, i / (n - 1)));
    for (let k = 0; k < 2; k++) {
      const j = i * 2 + k;
      pos.set([p.x, p.y, p.z], j * 3); tan.set([t.x, t.y, t.z], j * 3);
      side[j] = k ? 1 : -1; u[j] = i / (n - 1);
    }
    if (i < n - 1) { const a = i * 2; idx.push(a, a + 1, a + 2, a + 1, a + 3, a + 2); }
  }
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('aTan', new THREE.BufferAttribute(tan, 3));
  geo.setAttribute('aSide', new THREE.BufferAttribute(side, 1));
  geo.setAttribute('aU', new THREE.BufferAttribute(u, 1));
  geo.setIndex(idx);
  const mat = new THREE.ShaderMaterial({
    uniforms: {
      uWidth: { value: width }, uTime: { value: 0 }, uLevel: { value: 0 }, uStyle: { value: style }, uLen: { value: len },
      uCol: { value: new THREE.Color(color) }, uHead: { value: 0 }, uTail: { value: 0 }, uOpacity: { value: 1 }, uFogFar: { value: 40 },
    },
    vertexShader: VS, fragmentShader: FS,
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.frustumCulled = false;
  // z-lookup so "how far ahead of the camera" can drive the head
  const zs = pts.map((p) => p.z);
  return {
    mesh, mat, curve, len,
    /** parameter (0..1) of the first sample whose z is <= z (the corridor runs towards -z) */
    uAtZ(z) {
      for (let i = 0; i < n; i++) if (zs[i] <= z) return i / (n - 1);
      return 1;
    },
  };
}

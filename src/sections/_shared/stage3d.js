// Stage3D: shared building blocks for the fully 3D sections (Thought of the Day, Skit 1).
//   envMap(renderer)        a soft studio environment (RoomEnvironment through PMREM), built once, no files
//   fitFov(camera, aspect)  keep the 16:9 framing on any screen (4:3 projectors widen the view instead of cropping)
//   font()                  the bundled three.js Helvetiker Bold typeface (offline, ships with three)
//   letters(text, opts)     real extruded 3D type, one mesh per letter, each pivoted on its own baseline
//   mannequin()             an articulated artist's-mannequin figure (joints you can animate)
//   bakeMannequin(group)    the same figure merged into one geometry, for instancing
//   INV_ACES                GLSL that undoes the show's ACES grade, so a captured frame can be shown 1:1
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { FontLoader } from 'three/examples/jsm/loaders/FontLoader.js';
import { TextGeometry } from 'three/examples/jsm/geometries/TextGeometry.js';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import helvetikerBold from 'three/examples/fonts/helvetiker_bold.typeface.json';

let ENV = null;
export function envMap(renderer) {
  if (ENV) return ENV;
  const pm = new THREE.PMREMGenerator(renderer);
  ENV = pm.fromScene(new RoomEnvironment(), 0.04).texture;
  pm.dispose();
  return ENV;
}

export function fitFov(camera, aspect, base = 40, baseAspect = 16 / 9) {
  const t = Math.tan(THREE.MathUtils.degToRad(base / 2));
  camera.fov = aspect >= baseAspect ? base : 2 * THREE.MathUtils.radToDeg(Math.atan(t * baseAspect / aspect));
  camera.aspect = aspect; camera.updateProjectionMatrix();
}

let FONT = null;
export function font() { if (!FONT) FONT = new FontLoader().parse(helvetikerBold); return FONT; }

/**
 * Extruded 3D type, one mesh per glyph so each letter can move on its own.
 * Each mesh's origin sits on the baseline at the centre of its advance, so rotating a letter
 * about x makes it stand up from (or fall flat onto) the floor it stands on.
 * Returns { group, items: [{ mesh, ch, x }], width, height }.
 */
export function letters(text, { size = 1, depth = 0.25, tracking = 0.02, materials, bevel = true, curve = 6 } = {}) {
  const f = font(); const res = f.data.resolution; const sc = size / res;
  const group = new THREE.Group(); const items = [];
  const adv = [...text].map((ch) => ((f.data.glyphs[ch] || f.data.glyphs['?']).ha * sc) + tracking * size);
  const width = adv.reduce((a, b) => a + b, 0) - tracking * size;
  let x = -width / 2;
  [...text].forEach((ch, i) => {
    if (ch !== ' ') {
      const g = new TextGeometry(ch, {
        font: f, size, depth, curveSegments: curve,
        bevelEnabled: bevel, bevelThickness: depth * 0.18, bevelSize: size * 0.018, bevelOffset: 0, bevelSegments: 2,
      });
      g.translate(-(adv[i] - tracking * size) / 2, 0, -depth / 2);
      g.computeVertexNormals();
      const m = new THREE.Mesh(g, materials);
      m.position.x = x + (adv[i] - tracking * size) / 2;
      m.castShadow = true; m.receiveShadow = true;
      group.add(m); items.push({ mesh: m, ch, x: m.position.x, i });
    }
    x += adv[i];
  });
  return { group, items, width, height: size };
}

const cap = (r, len) => new THREE.CapsuleGeometry(r, len, 3, 10);
const ball = (r) => new THREE.SphereGeometry(r, 16, 10);

/**
 * An artist's mannequin about 1.9 units tall, feet at y = 0, facing +z.
 * Returns { group, j } where j holds the joints: hipL/R, kneeL/R, shL/R, elL/R, head, chest.
 */
export function mannequin(material) {
  const group = new THREE.Group(); const j = {};
  const add = (parent, geo, x, y, z, sx = 1, sy = 1, sz = 1) => {
    const m = new THREE.Mesh(geo, material); m.position.set(x, y, z); m.scale.set(sx, sy, sz);
    m.castShadow = true; m.receiveShadow = true; parent.add(m); return m;
  };
  const joint = (parent, name, x, y, z) => { const g = new THREE.Group(); g.position.set(x, y, z); parent.add(g); j[name] = g; return g; };
  const hips = joint(group, 'hips', 0, 0.95, 0);
  add(hips, ball(0.15), 0, 0, 0, 1.2, 0.75, 0.85);
  const chest = joint(hips, 'chest', 0, 0.06, 0);
  add(chest, cap(0.165, 0.34), 0, 0.3, 0, 1.22, 1, 0.74);
  add(chest, new THREE.CylinderGeometry(0.048, 0.055, 0.14, 10), 0, 0.6, 0);
  const head = joint(chest, 'head', 0, 0.66, 0);
  add(head, ball(0.122), 0, 0.11, 0.01, 0.88, 1.16, 1.0);
  for (const s of [-1, 1]) {
    const L = s < 0 ? 'L' : 'R';
    const sh = joint(chest, 'sh' + L, 0.255 * s, 0.5, 0);
    add(sh, ball(0.07), 0, 0, 0);
    add(sh, cap(0.055, 0.22), 0, -0.16, 0);
    const el = joint(sh, 'el' + L, 0, -0.32, 0);
    add(el, cap(0.047, 0.21), 0, -0.14, 0);
    add(el, ball(0.052), 0, -0.3, 0.01, 0.8, 1.15, 0.6);
    sh.rotation.z = 0.09 * s;
    const hip = joint(hips, 'hip' + L, 0.1 * s, -0.04, 0);
    add(hip, cap(0.078, 0.32), 0, -0.21, 0);
    const kn = joint(hip, 'kn' + L, 0, -0.44, 0);
    add(kn, cap(0.06, 0.34), 0, -0.2, 0);
    add(kn, ball(0.06), 0, -0.43, 0.045, 0.95, 0.62, 1.85);
  }
  return { group, j };
}

/** Merge a (posed) mannequin into one static geometry, in the group's space. */
export function bakeMannequin(group) {
  group.updateMatrixWorld(true);
  const inv = new THREE.Matrix4().copy(group.matrixWorld).invert();
  const geos = [];
  group.traverse((o) => {
    if (!o.isMesh) return;
    const g = o.geometry.clone();
    for (const k of Object.keys(g.attributes)) if (k !== 'position' && k !== 'normal') g.deleteAttribute(k);
    g.applyMatrix4(new THREE.Matrix4().multiplyMatrices(inv, o.matrixWorld));
    geos.push(g.index ? g.toNonIndexed() : g);
  });
  const m = mergeGeometries(geos, false);
  geos.forEach((g) => g.dispose());
  return m;
}

/** Undo the show's grade curve (ACES fitted, x*0.6) on a linear colour: frame-accurate hand-offs. */
export const INV_ACES = /* glsl */`
vec3 invAces(vec3 y){
  y = clamp(y, 0.0, 0.985);
  vec3 a = 2.43*y - 2.51, b = 0.59*y - 0.03, c = 0.14*y;
  vec3 x = (-b - sqrt(max(b*b - 4.0*a*c, 0.0)))/(2.0*a);
  return max(x, 0.0)/0.6;
}`;

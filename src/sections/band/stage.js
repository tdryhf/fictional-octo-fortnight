// The band's gear, built from primitives: a drum kit on a riser, an electric guitar and a bass on
// stands, a vocal mic and an amp stack. Every solid part is near-black, lit by a soft key from above
// and edged with a rim of its instrument's colour (the same look as the dancers), so the shapes read
// clearly on a dark stage without anything blowing out. Accent parts (strings, hoops, drum heads,
// speaker cones, the mic grille) are emissive and are what pulse with the music.
import * as THREE from 'three';

const RIM_VS = /* glsl */`varying vec3 vN, vV, vW;
void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vN = normalize(mat3(modelMatrix) * normal); vV = normalize(cameraPosition - w.xyz); gl_Position = projectionMatrix * viewMatrix * w; }`;
const RIM_FS = /* glsl */`uniform vec3 uBody, uRimCol; uniform float uRim, uLight, uSpot, uSheen;
varying vec3 vN, vV, vW;
void main(){
  vec3 n = normalize(vN), v = normalize(vV); if (!gl_FrontFacing) n = -n;
  float fr = pow(1.0 - max(dot(n, v), 0.0), 2.4);
  float key = max(dot(n, normalize(vec3(0.15, 1.0, 0.45))), 0.0);
  vec3 h = normalize(normalize(vec3(0.15, 1.0, 0.45)) + v);
  float spec = pow(max(dot(n, h), 0.0), 40.0) * uSheen;
  vec3 col = uBody * (0.18 + uSpot * (0.95 * key + 0.3)) + vec3(1.0, 0.92, 0.85) * spec * uSpot + uRimCol * fr * uRim;
  gl_FragColor = vec4(col * uLight, 1.0);
}`;
const GLOW_FS = /* glsl */`uniform vec3 uCol; uniform float uI, uLight; void main(){ gl_FragColor = vec4(uCol * uI * uLight, 1.0); }`;
const GLOW_VS = /* glsl */`void main(){ gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`;

/** One instrument's look: shared light uniforms, solid and glowing materials. */
export class Kit {
  constructor(rim) {
    this.U = { uRimCol: { value: new THREE.Color(rim) }, uRim: { value: 1.2 }, uLight: { value: 1 }, uSpot: { value: 0 } };
    this.glows = [];
    this.group = new THREE.Group();
  }
  solid(hex, sheen = 0.25) {
    return new THREE.ShaderMaterial({ vertexShader: RIM_VS, fragmentShader: RIM_FS, side: THREE.DoubleSide,
      uniforms: { uBody: { value: new THREE.Color(hex) }, uSheen: { value: sheen }, ...this.U } });
  }
  /** An emissive part. `tag` groups parts that pulse together; base is its resting intensity. */
  glow(hex, base = 1, tag = 'main') {
    const u = { uCol: { value: new THREE.Color(hex) }, uI: { value: base }, uLight: this.U.uLight };
    this.glows.push({ u, base, tag });
    return new THREE.ShaderMaterial({ vertexShader: GLOW_VS, fragmentShader: GLOW_FS, uniforms: u });
  }
  /** Set every glow with this tag to base * k. */
  pulse(tag, k) { for (const g of this.glows) if (g.tag === tag) g.u.uI.value = g.base * k; }
  add(mesh, x = 0, y = 0, z = 0) { mesh.position.set(x, y, z); this.group.add(mesh); return mesh; }
}

const cyl = (rt, rb, h, seg = 40, open = false) => new THREE.CylinderGeometry(rt, rb, h, seg, 1, open);
const torus = (r, t, seg = 64) => new THREE.TorusGeometry(r, t, 6, seg);

/* ------------------------------------------------------------------ drums */
export function makeDrums() {
  const K = new Kit('#ff5a3c');
  const shell = K.solid('#5a0f17', 0.6), chrome = K.solid('#8a8a92', 1.4), head = K.solid('#d8d0c4', 0.15), brass = K.solid('#7a5418', 1.3);
  const hoop = K.glow('#ffd6b0', 0.9, 'hoop'), kickRing = K.glow('#ff4a2e', 1.0, 'kick'), skin = K.glow('#ff8a5c', 0.0, 'skin');

  // bass drum, facing the hall
  const kick = new THREE.Group(); K.group.add(kick); kick.position.set(0, 1.05, 0);
  const b = new THREE.Mesh(cyl(1.05, 1.05, 0.8, 56, true), shell); b.rotation.x = Math.PI / 2; kick.add(b);
  const fh = new THREE.Mesh(new THREE.CircleGeometry(1.0, 56), head); fh.position.z = 0.4; kick.add(fh);
  for (const z of [-0.41, 0.41]) { const h = new THREE.Mesh(torus(1.05, 0.035), z > 0 ? hoop : chrome); h.position.z = z; kick.add(h); }
  const ring = new THREE.Mesh(torus(0.62, 0.03), kickRing); ring.position.z = 0.405; kick.add(ring);
  const ring2 = new THREE.Mesh(torus(0.3, 0.02), kickRing); ring2.position.z = 0.405; kick.add(ring2);
  const port = new THREE.Mesh(new THREE.CircleGeometry(0.62, 56), skin); port.position.z = 0.402; kick.add(port);
  K.kick = kick;
  // two short legs at the front
  for (const s of [-1, 1]) { const l = new THREE.Mesh(cyl(0.025, 0.025, 0.6, 8), chrome); l.position.set(s * 0.85, 0.25, 0.25); l.rotation.z = s * 0.5; K.group.add(l); }

  // a drum: shell, top head, top hoop
  const drum = (r, h, x, y, z, tiltX, tiltZ = 0) => {
    const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.set(tiltX, 0, tiltZ);
    g.add(new THREE.Mesh(cyl(r, r, h, 44, true), shell));
    const top = new THREE.Mesh(new THREE.CircleGeometry(r * 0.97, 44), head); top.rotation.x = -Math.PI / 2; top.position.y = h / 2; g.add(top);
    const sk = new THREE.Mesh(new THREE.CircleGeometry(r * 0.96, 44), skin); sk.rotation.x = -Math.PI / 2; sk.position.y = h / 2 + 0.004; g.add(sk);
    const hp = new THREE.Mesh(torus(r, 0.025, 48), hoop); hp.rotation.x = Math.PI / 2; hp.position.y = h / 2; g.add(hp);
    const hb = new THREE.Mesh(torus(r, 0.02, 48), chrome); hb.rotation.x = Math.PI / 2; hb.position.y = -h / 2; g.add(hb);
    K.group.add(g); return g;
  };
  K.toms = [drum(0.36, 0.32, -0.48, 2.35, 0.05, 0.5, 0.12), drum(0.4, 0.34, 0.5, 2.38, 0.05, 0.5, -0.12)];
  K.snare = drum(0.44, 0.2, 1.25, 1.62, 0.55, 0.28, -0.08);
  K.floorTom = drum(0.52, 0.55, -1.45, 1.25, 0.45, 0.12, 0.06);
  // stands under the snare and the floor tom
  const stand = (x, z, h) => { const p = new THREE.Mesh(cyl(0.022, 0.022, h, 8), chrome); p.position.set(x, h / 2, z); K.group.add(p);
    for (let i = 0; i < 3; i++) { const a = i * 2.094; const l = new THREE.Mesh(cyl(0.018, 0.018, 0.55, 6), chrome); l.position.set(x + Math.cos(a) * 0.2, 0.18, z + Math.sin(a) * 0.2); l.rotation.set(Math.sin(a) * 0.9, 0, -Math.cos(a) * 0.9); K.group.add(l); } };
  stand(1.25, 0.55, 1.5); stand(-1.45, 0.45, 1.0);

  // cymbals on stands (they wobble on the hits)
  const cymbal = (r, x, top, z, tilt, tag) => {
    stand(x, z, top);
    const g = new THREE.Group(); g.position.set(x, top + 0.02, z); g.rotation.x = tilt;
    g.add(new THREE.Mesh(cyl(0.035, r, 0.07, 48), brass));
    const edge = new THREE.Mesh(torus(r, 0.012, 64), K.glow('#ffcf7a', 0.25, tag)); edge.rotation.x = Math.PI / 2; edge.position.y = -0.035; g.add(edge);
    K.group.add(g); return g;
  };
  K.hat = cymbal(0.42, 1.95, 1.95, 0.25, 0.12, 'hat');
  const hat2 = new THREE.Mesh(cyl(0.42, 0.035, 0.06, 48), brass); hat2.position.set(1.95, 1.9, 0.25); hat2.rotation.x = 0.12; K.group.add(hat2);
  K.crash = cymbal(0.66, -1.55, 3.05, -0.1, 0.42, 'crash');
  K.ride = cymbal(0.74, 1.55, 2.85, -0.35, 0.36, 'ride');

  // the throne, half hidden behind the kit
  const seat = new THREE.Mesh(cyl(0.34, 0.34, 0.14, 28), K.solid('#1a1012', 0.2)); seat.position.set(0.2, 1.15, -1.1); K.group.add(seat);
  return K;
}

/* ------------------------------------------------------------------ guitars */
function guitarShape(w, h, bass) {
  // a double-cutaway solid body, drawn around (0, 0) with the neck joint at the top
  const s = new THREE.Shape(), W = w / 2, H = h / 2;
  s.moveTo(0, -H);
  s.bezierCurveTo(W * 0.9, -H, W * 1.05, -H * 0.55, W, -H * 0.1);
  s.bezierCurveTo(W * 0.95, H * 0.2, W * 0.7, H * 0.25, W * 0.78, H * 0.55);
  s.bezierCurveTo(W * 0.85, H * (bass ? 1.05 : 0.92), W * 0.55, H * (bass ? 1.15 : 1.0), W * 0.35, H * 0.62);
  s.bezierCurveTo(W * 0.25, H * 0.45, W * 0.18, H * 0.55, W * 0.16, H * 0.72);
  s.lineTo(-W * 0.16, H * 0.72);
  s.bezierCurveTo(-W * 0.2, H * 0.5, -W * 0.3, H * 0.5, -W * 0.38, H * 0.6);
  s.bezierCurveTo(-W * 0.55, H * 0.82, -W * 0.85, H * 0.75, -W * 0.82, H * 0.45);
  s.bezierCurveTo(-W * 0.75, H * 0.2, -W * 0.95, H * 0.1, -W, -H * 0.15);
  s.bezierCurveTo(-W * 1.05, -H * 0.6, -W * 0.9, -H, 0, -H);
  return s;
}

/**
 * An electric guitar (or bass) standing on a small A-frame stand.
 * opts: { bass, body, rim, strings, accent }
 */
export function makeGuitar({ bass = false, body = '#7a0c22', rim = '#3de0ff', strings = '#e8f6ff', accent = '#3de0ff' } = {}) {
  const K = new Kit(rim);
  const w = bass ? 1.25 : 1.15, h = bass ? 1.55 : 1.45, neckL = bass ? 2.55 : 1.95, nStr = bass ? 4 : 6;
  const inst = new THREE.Group(); K.group.add(inst); K.inst = inst;
  const bodyMat = K.solid(body, 1.2), dark = K.solid('#0b0b0e', 0.5), chrome = K.solid('#9a9aa4', 1.5), wood = K.solid('#3a2416', 0.4);
  const ext = new THREE.ExtrudeGeometry(guitarShape(w, h, bass), { depth: 0.12, bevelEnabled: true, bevelThickness: 0.03, bevelSize: 0.03, bevelSegments: 3, curveSegments: 24 });
  ext.translate(0, 0, -0.06);
  const bodyM = new THREE.Mesh(ext, bodyMat); inst.add(bodyM);
  // pickguard outline + pickups + bridge
  const pickups = bass ? [[0.12, 0.05]] : [[0.18, 0.04], [-0.12, 0.04]];
  for (const [y] of pickups) {
    const p = new THREE.Mesh(new THREE.BoxGeometry(bass ? 0.36 : 0.3, 0.1, 0.05), dark); p.position.set(0, y, 0.1); inst.add(p);
    const e = new THREE.Mesh(new THREE.BoxGeometry(bass ? 0.38 : 0.32, 0.012, 0.012), K.glow(accent, 0.8, 'pick')); e.position.set(0, y + 0.056, 0.125); inst.add(e);
  }
  const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.34, 0.09, 0.05), chrome); bridge.position.set(0, -0.42, 0.1); inst.add(bridge);
  for (let i = 0; i < (bass ? 2 : 3); i++) { const k = new THREE.Mesh(cyl(0.04, 0.04, 0.05, 16), chrome); k.rotation.x = Math.PI / 2; k.position.set(0.34 + (i % 2) * 0.12, -0.38 - i * 0.13, 0.1); inst.add(k); }
  // neck, fretboard, headstock
  const neck = new THREE.Mesh(new THREE.BoxGeometry(bass ? 0.17 : 0.15, neckL, 0.07), wood); neck.position.set(0, h * 0.36 + neckL / 2, 0.04); inst.add(neck);
  for (let f = 1; f < 14; f++) {
    const y = h * 0.36 + neckL * (1 - Math.pow(0.5, f / 12) * 1.0) * 0.98;
    const fr = new THREE.Mesh(new THREE.BoxGeometry(bass ? 0.17 : 0.15, 0.008, 0.012), chrome); fr.position.set(0, y, 0.08); inst.add(fr);
  }
  const headY = h * 0.36 + neckL + 0.22;
  const head = new THREE.Mesh(new THREE.BoxGeometry(bass ? 0.26 : 0.24, 0.46, 0.05), bodyMat); head.position.set(0, headY, 0.02); head.rotation.z = 0.05; inst.add(head);
  for (let i = 0; i < nStr; i++) {
    const side = bass ? (i < 2 ? -1 : 1) : (i < 3 ? -1 : 1), row = bass ? i % 2 : i % 3;
    const peg = new THREE.Mesh(cyl(0.025, 0.025, 0.08, 10), chrome); peg.rotation.z = Math.PI / 2; peg.position.set(side * 0.16, headY - 0.12 + row * 0.12, 0.03); inst.add(peg);
  }
  // strings: they glow and shimmer while the music plays
  const top = headY - 0.18, bot = -0.42, L = top - bot;
  K.strings = [];
  for (let i = 0; i < nStr; i++) {
    const x = (i - (nStr - 1) / 2) * (bass ? 0.032 : 0.022);
    const s = new THREE.Mesh(new THREE.BoxGeometry(bass ? 0.009 : 0.006, L, 0.006), K.glow(strings, 0.35, 'str')); s.position.set(x, bot + L / 2, 0.095); inst.add(s);
    K.strings.push(s);
  }
  // the instrument leans back against its stand
  inst.position.set(0, 0.55 + h / 2, 0); inst.rotation.x = -0.16;
  // A-frame stand
  for (const s of [-1, 1]) { const l = new THREE.Mesh(cyl(0.02, 0.02, 1.0, 8), chrome); l.position.set(s * 0.32, 0.45, -0.05); l.rotation.z = s * 0.35; K.group.add(l); }
  const back = new THREE.Mesh(cyl(0.02, 0.02, 1.0, 8), chrome); back.position.set(0, 0.45, -0.42); back.rotation.x = -0.5; K.group.add(back);
  const cradle = new THREE.Mesh(new THREE.BoxGeometry(0.75, 0.05, 0.14), dark); cradle.position.set(0, 0.62, 0.06); K.group.add(cradle);
  const yoke = new THREE.Mesh(cyl(0.02, 0.02, h + neckL * 0.35, 8), chrome); yoke.position.set(0, 0.6 + (h + neckL * 0.35) / 2, -0.28); yoke.rotation.x = -0.16; K.group.add(yoke);
  return K;
}

/* ------------------------------------------------------------------ vocal mic */
export function makeMic() {
  const K = new Kit('#ffd36a');
  const black = K.solid('#101014', 0.8), chrome = K.solid('#a8a8b0', 1.6);
  const base = new THREE.Mesh(cyl(0.3, 0.36, 0.05, 32), black); base.position.y = 0.025; K.group.add(base);
  const pole = new THREE.Mesh(cyl(0.022, 0.022, 2.35, 10), chrome); pole.position.y = 1.2; K.group.add(pole);
  const clutch = new THREE.Mesh(cyl(0.045, 0.045, 0.1, 12), black); clutch.position.y = 1.35; K.group.add(clutch);
  const mic = new THREE.Group(); mic.position.set(0, 2.38, 0.0); mic.rotation.x = 0.55; K.group.add(mic);
  const clip = new THREE.Mesh(cyl(0.03, 0.03, 0.12, 10), black); clip.position.y = -0.06; mic.add(clip);
  const handle = new THREE.Mesh(cyl(0.06, 0.04, 0.34, 20), black); handle.position.y = 0.12; mic.add(handle);
  const grille = new THREE.Mesh(new THREE.SphereGeometry(0.1, 24, 16), K.glow('#ffe2a0', 0.45, 'grille')); grille.position.y = 0.33; grille.scale.y = 1.15; mic.add(grille);
  const band = new THREE.Mesh(torus(0.085, 0.012, 32), chrome); band.position.y = 0.29; band.rotation.x = Math.PI / 2; mic.add(band);
  // cable curling on the floor
  const pts = []; for (let i = 0; i <= 40; i++) { const a = i / 40; pts.push(new THREE.Vector3(Math.sin(a * 9) * 0.25 * a + a * 0.6, 0.02, Math.cos(a * 9) * 0.2 * a - a * 0.4)); }
  const cable = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 80, 0.012, 6), black); K.group.add(cable);
  K.mic = mic;
  return K;
}

/* ------------------------------------------------------------------ amp stack */
export function makeAmp() {
  const K = new Kit('#ff7a3c');
  const tolex = K.solid('#141216', 0.3), cloth = K.solid('#2a2420', 0.1), gold = K.solid('#c9a45a', 1.2);
  const cab = (y, hgt, cones) => {
    const box = new THREE.Mesh(new THREE.BoxGeometry(1.7, hgt, 0.75), tolex); box.position.y = y; K.group.add(box);
    const grille = new THREE.Mesh(new THREE.PlaneGeometry(1.52, hgt - 0.16), cloth); grille.position.set(0, y, 0.38); K.group.add(grille);
    for (const [cx, cy] of cones) {
      const r = new THREE.Mesh(torus(0.3, 0.018, 48), K.glow('#ff7a3c', 0.35, 'cone')); r.position.set(cx, y + cy, 0.39); K.group.add(r);
      const d = new THREE.Mesh(new THREE.CircleGeometry(0.11, 32), K.glow('#ff5a2c', 0.18, 'cone')); d.position.set(cx, y + cy, 0.39); K.group.add(d);
    }
  };
  cab(0.75, 1.5, [[-0.38, 0.33], [0.38, 0.33], [-0.38, -0.33], [0.38, -0.33]]);
  cab(2.15, 1.2, [[-0.38, 0], [0.38, 0]]);
  const head = new THREE.Mesh(new THREE.BoxGeometry(1.7, 0.5, 0.7), tolex); head.position.y = 3.02; K.group.add(head);
  const panel = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 0.2), gold); panel.position.set(0, 3.0, 0.355); K.group.add(panel);
  for (let i = 0; i < 8; i++) { const k = new THREE.Mesh(cyl(0.035, 0.035, 0.05, 12), K.solid('#0a0a0a', 1)); k.rotation.x = Math.PI / 2; k.position.set(-0.6 + i * 0.15, 3.0, 0.38); K.group.add(k); }
  const lamp = new THREE.Mesh(new THREE.CircleGeometry(0.03, 12), K.glow('#ff3a2a', 1.6, 'lamp')); lamp.position.set(0.68, 3.0, 0.37); K.group.add(lamp);
  return K;
}

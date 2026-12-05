import * as THREE from 'three';
import { M, canvasTex } from './materials.js';

// Every builder returns { group, bounds: Box3 (local), onNote(evt), update(t) }.
// Instruments face +Z (towards the audience / camera). Units: metres.

const TAU = Math.PI * 2;

/* ---------- shader helpers ---------- */

// Plucked string: bends sideways with a decaying sine. Exaggerated so it reads on a projector.
function stringMaterial() {
  const mat = new THREE.MeshStandardMaterial({ color: '#d8d2c6', metalness: 1, roughness: 0.25, emissive: new THREE.Color('#e9c48a'), emissiveIntensity: 0 });
  mat.userData.u = { uAmp: { value: 0 }, uTime: { value: 0 }, uLen: { value: 1 } };
  mat.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, mat.userData.u);
    s.vertexShader = 'uniform float uAmp; uniform float uTime; uniform float uLen;\n' + s.vertexShader.replace(
      '#include <begin_vertex>',
      `#include <begin_vertex>
       float su = clamp(position.y / uLen + 0.5, 0.0, 1.0);
       float env = sin(3.14159 * su);
       transformed.x += env * uAmp * sin(uTime * 71.0);
       transformed.z += env * uAmp * 0.45 * sin(uTime * 53.0 + 1.3);`
    );
  };
  return mat;
}

// Drum head: radial ripple after a hit.
function headMaterial(base) {
  const mat = base.clone();
  mat.userData.u = { uHit: { value: -100 }, uTime: { value: 0 }, uR: { value: 0.2 }, uGain: { value: 1 } };
  mat.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, mat.userData.u);
    s.vertexShader = 'uniform float uHit; uniform float uTime; uniform float uR; uniform float uGain;\n' + s.vertexShader.replace(
      '#include <begin_vertex>',
      `#include <begin_vertex>
       float rr = length(position.xy) / uR;
       float age = max(uTime - uHit, 0.0);
       float env = exp(-age * 7.0) * uGain;
       transformed.z += -env * 0.018 * uR * (1.0 - rr * rr) * cos(rr * 9.0 - age * 60.0);`
    );
  };
  return mat;
}

/* ---------- KEYBOARD ---------- */

export function buildKeyboard() {
  const group = new THREE.Group();
  const lo = 48, hi = 84; // C3..C6
  const whiteW = 0.0235 * 1.0, gap = 0.0012;
  const isBlack = (n) => [1, 3, 6, 8, 10].includes(n % 12);
  const whites = [];
  for (let n = lo; n <= hi; n++) if (!isBlack(n)) whites.push(n);
  const kbW = whites.length * whiteW;
  const keyLen = 0.15, topY = 0.86;

  // body
  const bodyW = kbW + 0.16;
  const body = new THREE.Mesh(new THREE.BoxGeometry(bodyW, 0.09, 0.34, 2, 1, 1), M.lacquerBlack());
  body.position.set(0, topY - 0.035, -0.06);
  group.add(body);
  // brass cheeks
  for (const sx of [-1, 1]) {
    const cheek = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.11, 0.35), M.brass());
    cheek.position.set(sx * (bodyW / 2 - 0.03), topY - 0.025, -0.06);
    group.add(cheek);
  }
  // back panel with a thin brass inlay line
  const panel = new THREE.Mesh(new THREE.BoxGeometry(kbW + 0.04, 0.05, 0.13), M.lacquerBlack());
  panel.position.set(0, topY + 0.015, -0.16);
  group.add(panel);
  const inlay = new THREE.Mesh(new THREE.BoxGeometry(kbW, 0.004, 0.004), M.brass());
  inlay.position.set(0, topY + 0.03, -0.0945);
  group.add(inlay);
  // knobs
  for (let i = 0; i < 7; i++) {
    const k = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.012, 0.016, 24), M.brass());
    k.position.set(-kbW / 2 + 0.05 + i * 0.05, topY + 0.048, -0.17);
    group.add(k);
  }

  const keys = new Map();
  const wGeo = new THREE.BoxGeometry(whiteW - gap, 0.022, keyLen);
  wGeo.translate(0, 0, -keyLen / 2); // pivot at the front edge? no: pivot at back -> translate so origin is back edge
  wGeo.translate(0, 0, keyLen);
  const bGeo = new THREE.BoxGeometry(whiteW * 0.58, 0.026, keyLen * 0.62);
  bGeo.translate(0, 0, keyLen * 0.31);
  let wi = 0;
  for (let n = lo; n <= hi; n++) {
    const piv = new THREE.Group();
    let mesh;
    if (!isBlack(n)) {
      mesh = new THREE.Mesh(wGeo, M.ivory());
      piv.position.set(-kbW / 2 + whiteW * (wi + 0.5), topY, -0.075);
      wi++;
    } else {
      mesh = new THREE.Mesh(bGeo, M.ebony());
      piv.position.set(-kbW / 2 + whiteW * wi, topY + 0.016, -0.075);
    }
    piv.add(mesh);
    group.add(piv);
    keys.set(n, { piv, down: -100, len: 0.2 });
  }

  // slim X stand in satin metal
  const legGeo = new THREE.CylinderGeometry(0.012, 0.012, 0.98, 12);
  for (const sx of [-1, 1]) {
    for (const s of [-1, 1]) {
      const leg = new THREE.Mesh(legGeo, M.satin());
      leg.position.set(sx * (kbW / 2 - 0.12), 0.39, -0.06);
      leg.rotation.x = s * 0.62;
      group.add(leg);
    }
    const foot = new THREE.Mesh(new THREE.BoxGeometry(0.04, 0.02, 0.56), M.rubber());
    foot.position.set(sx * (kbW / 2 - 0.12), 0.01, -0.06);
    group.add(foot);
  }

  const bounds = new THREE.Box3(new THREE.Vector3(-bodyW / 2, 0, -0.26), new THREE.Vector3(bodyW / 2, topY + 0.07, 0.12));

  function onNote(e) {
    const k = keys.get(e.midi);
    if (k) { k.down = e.time; k.len = e.dur || 0.25; }
  }
  function update(t) {
    for (const k of keys.values()) {
      const a = t - k.down;
      let d = 0;
      if (a >= 0) d = a < 0.03 ? a / 0.03 : a < k.len ? 1 : Math.max(0, 1 - (a - k.len) / 0.08);
      k.piv.rotation.x = d * 0.07;
    }
  }
  return { group, bounds, onNote, update, focus: new THREE.Vector3(0, topY - 0.05, 0) };
}

/* ---------- GUITAR ---------- */

function sunburst(w, h) {
  return canvasTex(512, 640, (g, W, H) => {
    const grd = g.createRadialGradient(W * 0.5, H * 0.34, 10, W * 0.5, H * 0.42, W * 0.62);
    grd.addColorStop(0, '#e2a24a');
    grd.addColorStop(0.45, '#b0601e');
    grd.addColorStop(0.78, '#4a1d0b');
    grd.addColorStop(1, '#120705');
    g.fillStyle = grd; g.fillRect(0, 0, W, H);
    // flame grain
    g.globalAlpha = 0.07;
    for (let i = 0; i < 90; i++) {
      g.strokeStyle = i % 2 ? '#000' : '#fff3d0';
      g.lineWidth = 2 + (i % 5);
      g.beginPath();
      const y = (i / 90) * H;
      g.moveTo(0, y);
      for (let x = 0; x <= W; x += 16) g.lineTo(x, y + Math.sin(x * 0.03 + i) * 7);
      g.stroke();
    }
    g.globalAlpha = 1;
    // f-holes (body-space coords mapped to the canvas)
    const fx = (x) => (x / w + 0.5) * W, fy = (y) => (1 - y / h) * H;
    g.fillStyle = '#060303';
    for (const sx of [-1, 1]) {
      g.save();
      g.translate(fx(sx * 0.115), fy(0.29));
      g.rotate(sx * 0.12);
      g.beginPath();
      g.ellipse(0, 0, 5, 46, 0, 0, TAU);
      g.fill();
      g.beginPath(); g.arc(0, -46, 8, 0, TAU); g.arc(0, 46, 8, 0, TAU); g.fill();
      g.restore();
    }
  });
}

export function buildGuitar() {
  const group = new THREE.Group();
  const guitar = new THREE.Group();
  group.add(guitar);
  const half = [[0.13, 0.012], [0.2, 0.07], [0.215, 0.15], [0.198, 0.22], [0.176, 0.262], [0.19, 0.32], [0.196, 0.38], [0.178, 0.44], [0.142, 0.472], [0.108, 0.458], [0.088, 0.425], [0.066, 0.414], [0.048, 0.432], [0.032, 0.462]];
  const pts = [new THREE.Vector2(0, 0)];
  half.forEach(([x, y]) => pts.push(new THREE.Vector2(x, y)));
  pts.push(new THREE.Vector2(0, 0.468));
  [...half].reverse().forEach(([x, y]) => pts.push(new THREE.Vector2(-x, y)));
  const shape = new THREE.Shape();
  shape.moveTo(0, 0);
  shape.splineThru(pts.slice(1).concat([new THREE.Vector2(0, 0)]));
  const depth = 0.07;
  const bodyGeo = new THREE.ExtrudeGeometry(shape, { depth, bevelEnabled: true, bevelThickness: 0.008, bevelSize: 0.008, bevelSegments: 3, curveSegments: 22 });
  bodyGeo.translate(0, 0, -depth / 2);
  const W = 0.44, H = 0.48;
  const tex = sunburst(W, H);
  tex.repeat.set(1 / W, 1 / H);
  tex.offset.set(0.5, 0);
  // Standard + the room reflection instead of a clearcoat layer: on a projector the lacquer reads the same
  // and the body is the biggest thing on screen at its station, so the second lighting lobe cost real time.
  const bodyMat = new THREE.MeshStandardMaterial({ map: tex, roughness: 0.2, userData: { env: true } });
  // caps get the sunburst; the sides (whose extrude UVs are meaningless) get the dark burst edge
  const sideMat = new THREE.MeshStandardMaterial({ color: '#160805', roughness: 0.22, userData: { env: true } });
  guitar.add(new THREE.Mesh(bodyGeo, [bodyMat, sideMat]));
  // cream binding: a thin ring around the edge of each face
  const outline = shape.getSpacedPoints(400);
  const ring = new THREE.Shape(outline.map((p) => new THREE.Vector2(p.x * 1.03, p.y * 1.022 - 0.004)));
  ring.holes.push(new THREE.Path(outline.map((p) => new THREE.Vector2(p.x * 1.005, p.y * 1.003 - 0.001)).reverse()));
  const bindGeo = new THREE.ExtrudeGeometry(ring, { depth: 0.004, bevelEnabled: false, curveSegments: 4 });
  for (const z of [depth / 2 + 0.004, -depth / 2 - 0.008]) {
    const b = new THREE.Mesh(bindGeo, M.ivory());
    b.position.set(0, 0, z);
    guitar.add(b);
  }
  const front = depth / 2 + 0.009;

  // neck + fretboard
  const scale = 0.628, bridgeY = 0.13, nutY = bridgeY + scale;
  const neck = new THREE.Mesh(new THREE.BoxGeometry(0.05, nutY - 0.42 + 0.02, 0.022), M.rosewood());
  neck.position.set(0, (nutY + 0.42) / 2, front - 0.016);
  guitar.add(neck);
  const fbLen = nutY - 0.3;
  const fb = new THREE.Mesh(new THREE.BoxGeometry(0.052, fbLen, 0.007), M.ebony());
  fb.position.set(0, nutY - fbLen / 2, front - 0.001);
  guitar.add(fb);
  const fretGeo = new THREE.BoxGeometry(0.052, 0.0016, 0.0025);
  for (let k = 1; k <= 22; k++) {
    const y = nutY - scale * (1 - Math.pow(2, -k / 12));
    if (y < 0.3) break;
    const f = new THREE.Mesh(fretGeo, M.satin());
    f.position.set(0, y, front + 0.003);
    guitar.add(f);
    if ([3, 5, 7, 9, 15, 17].includes(k) || k === 12) {
      const yy = y + scale * 0.5 * (Math.pow(2, -(k - 1) / 12) - Math.pow(2, -k / 12));
      for (const dx of k === 12 ? [-0.012, 0.012] : [0]) {
        const dot = new THREE.Mesh(new THREE.CylinderGeometry(0.0032, 0.0032, 0.002, 16), M.ivory());
        dot.rotation.x = Math.PI / 2;
        dot.position.set(dx, yy, front + 0.0028);
        guitar.add(dot);
      }
    }
  }
  const nut = new THREE.Mesh(new THREE.BoxGeometry(0.052, 0.004, 0.01), M.ivory());
  nut.position.set(0, nutY, front + 0.002);
  guitar.add(nut);
  // headstock, angled back
  const hsShape = new THREE.Shape();
  hsShape.moveTo(-0.026, 0); hsShape.lineTo(0.026, 0); hsShape.lineTo(0.044, 0.15); hsShape.quadraticCurveTo(0.02, 0.19, 0, 0.17); hsShape.quadraticCurveTo(-0.02, 0.19, -0.044, 0.15); hsShape.closePath();
  const hs = new THREE.Mesh(new THREE.ExtrudeGeometry(hsShape, { depth: 0.016, bevelEnabled: true, bevelSize: 0.003, bevelThickness: 0.003, bevelSegments: 3 }), M.lacquerBlack());
  hs.position.set(0, nutY, front - 0.02);
  hs.rotation.x = -0.24;
  guitar.add(hs);
  for (let i = 0; i < 6; i++) {
    const side = i < 3 ? -1 : 1;
    const j = i % 3;
    const peg = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.03, 12), M.chrome());
    peg.rotation.z = Math.PI / 2;
    peg.position.set(side * 0.05, nutY + 0.045 + j * 0.04, front - 0.012 - (0.045 + j * 0.04) * 0.24);
    guitar.add(peg);
  }
  // hardware
  for (const y of [0.205, 0.335]) {
    const pu = new THREE.Mesh(new THREE.BoxGeometry(0.072, 0.04, 0.008), M.lacquerBlack());
    pu.position.set(0, y, front + 0.002);
    guitar.add(pu);
  }
  const bridge = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.012, 0.016), M.chrome());
  bridge.position.set(0, bridgeY, front + 0.006);
  guitar.add(bridge);
  const tail = new THREE.Mesh(new THREE.BoxGeometry(0.085, 0.016, 0.01), M.chrome());
  tail.position.set(0, 0.075, front + 0.004);
  guitar.add(tail);
  for (const [x, y] of [[0.1, 0.11], [0.15, 0.13], [0.1, 0.06], [0.155, 0.08]]) {
    const k = new THREE.Mesh(new THREE.CylinderGeometry(0.011, 0.012, 0.016, 20), M.brass());
    k.rotation.x = Math.PI / 2;
    k.position.set(x, y, front + 0.006);
    guitar.add(k);
  }

  // strings
  const strings = [];
  const len = nutY - bridgeY;
  for (let i = 0; i < 6; i++) {
    const r = 0.0012 - i * 0.00012;
    const mat = stringMaterial();
    mat.userData.u.uLen.value = len;
    const s = new THREE.Mesh(new THREE.CylinderGeometry(r, r, len, 6, 64), mat);
    const xb = (i - 2.5) * 0.0105, xn = (i - 2.5) * 0.0074;
    s.position.set((xb + xn) / 2, (bridgeY + nutY) / 2, front + 0.0095);
    s.rotation.z = Math.atan2(xb - xn, len);
    guitar.add(s);
    strings.push({ mesh: s, mat, hit: -100, vel: 0 });
  }

  // stand + pose: upright, leaning back a little
  guitar.position.set(0, 0.17, 0.02);
  guitar.rotation.x = -0.16;
  const standMat = M.rubber();
  for (const sx of [-1, 1]) {
    const arm = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.3, 10), M.satin());
    arm.position.set(sx * 0.1, 0.12, 0.06);
    arm.rotation.z = sx * 0.5;
    group.add(arm);
    const cradle = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.02, 0.08), standMat);
    cradle.position.set(sx * 0.13, 0.17, 0.03);
    group.add(cradle);
  }
  const back = new THREE.Mesh(new THREE.CylinderGeometry(0.01, 0.01, 0.72, 10), M.satin());
  back.position.set(0, 0.36, -0.13);
  back.rotation.x = -0.18;
  group.add(back);
  const base = new THREE.Mesh(new THREE.BoxGeometry(0.32, 0.015, 0.3), standMat);
  base.position.set(0, 0.008, -0.02);
  group.add(base);

  const bounds = new THREE.Box3(new THREE.Vector3(-0.26, 0, -0.22), new THREE.Vector3(0.26, 1.15, 0.16));
  function onNote(e) {
    const s = strings[e.string ?? 0];
    if (s) { s.hit = e.time; s.vel = e.vel ?? 1; }
  }
  function update(t) {
    for (const s of strings) {
      const a = t - s.hit;
      const amp = a >= 0 ? (s.vel > 1.2 ? 0.0016 * Math.exp(-a * 1.6) : s.vel * 0.0032 * Math.exp(-a * 3.2)) : 0;
      s.mat.userData.u.uAmp.value = amp;
      s.mat.userData.u.uTime.value = t;
      s.mat.emissiveIntensity = a >= 0 ? (s.vel > 1.2 ? 1.05 * Math.exp(-a * 0.9) : 0.9 * Math.exp(-a * 4)) : 0;
    }
  }
  return { group, bounds, onNote, update, strings, body: guitar, focus: new THREE.Vector3(0, 0.6, 0) };
}

/* ---------- VOCAL MIC ---------- */

export function buildMic() {
  const group = new THREE.Group();
  // cast base
  const baseProfile = [[0, 0], [0.155, 0], [0.16, 0.006], [0.15, 0.022], [0.06, 0.034], [0.02, 0.04], [0, 0.04]].map(([x, y]) => new THREE.Vector2(x, y));
  const base = new THREE.Mesh(new THREE.LatheGeometry(baseProfile, 64), M.lacquerBlack());
  group.add(base);
  const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.0095, 0.0095, 1.32, 20), M.chrome());
  pole.position.y = 0.04 + 0.66;
  group.add(pole);
  const clutch = new THREE.Mesh(new THREE.CylinderGeometry(0.016, 0.016, 0.05, 20), M.lacquerBlack());
  clutch.position.y = 0.82;
  group.add(clutch);

  const head = new THREE.Group();
  head.position.y = 1.47;
  group.add(head);
  // yoke
  const yoke = new THREE.Mesh(new THREE.TorusGeometry(0.068, 0.0055, 12, 48, Math.PI), M.chrome());
  yoke.rotation.z = Math.PI;
  yoke.position.y = 0.0;
  head.add(yoke);
  const yokeStem = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 0.1, 12), M.chrome());
  yokeStem.position.y = -0.1;
  head.add(yokeStem);
  for (const sx of [-1, 1]) {
    const pin = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.009, 0.014, 16), M.brass());
    pin.rotation.z = Math.PI / 2;
    pin.position.set(sx * 0.066, 0, 0);
    head.add(pin);
  }
  // capsule: pill body, dark mesh core, chrome ribs, centre badge band
  const capsule = new THREE.Group();
  capsule.position.y = 0.02;
  capsule.rotation.x = -0.12;
  head.add(capsule);
  const coreMat = new THREE.MeshStandardMaterial({ color: '#0c0b0a', roughness: 0.9, emissive: new THREE.Color('#ffb46e'), emissiveIntensity: 0 });
  const core = new THREE.Mesh(new THREE.CapsuleGeometry(0.046, 0.12, 12, 40), coreMat);
  capsule.add(core);
  const ribs = [];
  const ribGeo = new THREE.TorusGeometry(1, 0.0032, 8, 56);
  for (let i = 0; i < 23; i++) {
    const y = -0.105 + i * (0.21 / 22);
    const yy = Math.abs(y) > 0.06 ? 0.06 : Math.abs(y);
    const rr = Math.abs(y) > 0.06 ? Math.sqrt(Math.max(0, 0.0485 ** 2 - (Math.abs(y) - 0.06) ** 2)) : 0.0485;
    if (rr < 0.012) continue;
    const r = new THREE.Mesh(ribGeo, M.chrome());
    r.rotation.x = Math.PI / 2;
    r.scale.set(rr, rr, 1);
    r.position.y = y;
    capsule.add(r);
    ribs.push({ mesh: r, rr, y, yy });
  }
  for (const sx of [-1, 1]) {
    const spine = new THREE.Mesh(new THREE.BoxGeometry(0.008, 0.2, 0.006), M.chrome());
    spine.position.set(sx * 0.05, 0, 0);
    capsule.add(spine);
  }
  const band = new THREE.Mesh(new THREE.CylinderGeometry(0.0505, 0.0505, 0.022, 48, 1, true), M.brass());
  capsule.add(band);
  const cap = new THREE.Mesh(new THREE.SphereGeometry(0.014, 20, 12), M.chrome());
  cap.position.y = 0.128;
  capsule.add(cap);

  const bounds = new THREE.Box3(new THREE.Vector3(-0.17, 0, -0.17), new THREE.Vector3(0.17, 1.62, 0.17));
  let level = 0;
  function onNote(e) { level = Math.max(level, e.vel ?? 0.8); }
  let last = 0;
  function update(t) {
    const dt = Math.min(0.05, Math.max(0, t - last)); last = t;
    level *= Math.exp(-dt * 1.6);
    coreMat.emissiveIntensity = level * 0.55;
    ribs.forEach((r, i) => {
      const s = r.rr * (1 + level * 0.06 * Math.sin(t * 9 - i * 0.6));
      r.mesh.scale.set(s, s, 1);
    });
  }
  return { group, bounds, onNote, update, focus: new THREE.Vector3(0, 1.3, 0) };
}

/* ---------- DRUM KIT ---------- */

function logoTexture() {
  return canvasTex(1024, 1024, (g, W, H) => {
    g.fillStyle = '#e9dfc8'; g.fillRect(0, 0, W, H);
    // faint coated texture
    for (let i = 0; i < 9000; i++) {
      g.fillStyle = `rgba(90,70,40,${Math.random() * 0.05})`;
      g.fillRect(Math.random() * W, Math.random() * H, 2, 2);
    }
    const cx = W / 2, cy = H / 2;
    g.strokeStyle = '#8a5a26'; g.lineWidth = 10;
    g.beginPath(); g.arc(cx, cy, 330, 0, TAU); g.stroke();
    g.lineWidth = 3;
    g.beginPath(); g.arc(cx, cy, 300, 0, TAU); g.stroke();
    g.fillStyle = '#2a1a10';
    g.textAlign = 'center';
    g.font = 'italic 600 112px "Cormorant Garamond", Georgia, serif';
    g.fillText('The Rewind', cx, cy - 10);
    g.font = '600 64px "Space Mono", monospace';
    g.fillText('B  A  N  D', cx, cy + 90);
    g.font = '500 30px "Space Mono", monospace';
    g.fillStyle = '#8a5a26';
    g.fillText('CLASS 8I  ·  EST. 2026', cx, cy + 170);
  });
}

function cymbal(r) {
  const prof = [[0, 0.028], [0.022, 0.026], [0.04, 0.016], [0.052, 0.007], [r * 0.55, 0.0035], [r, -0.004]].map(([x, y]) => new THREE.Vector2(x, y));
  const geo = new THREE.LatheGeometry(prof, 96);
  const bump = canvasTex(8, 512, (g, W, H) => {
    for (let y = 0; y < H; y++) { const v = 128 + 60 * Math.sin(y * 1.9) + 30 * Math.sin(y * 0.37); g.fillStyle = `rgb(${v},${v},${v})`; g.fillRect(0, y, W, 1); }
  }, { srgb: false });
  const mat = new THREE.MeshStandardMaterial({ color: '#c49a4c', metalness: 1, roughness: 0.3, bumpMap: bump, bumpScale: 0.6, side: THREE.DoubleSide });
  return new THREE.Mesh(geo, mat);
}

function drum(r, h, opts = {}) {
  const g = new THREE.Group();
  const shell = new THREE.Mesh(new THREE.CylinderGeometry(r, r, h, 64, 1, true), M.oxblood());
  g.add(shell);
  const inner = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.995, r * 0.995, h, 48, 1, true), new THREE.MeshStandardMaterial({ color: '#2a1a12', roughness: 0.8, side: THREE.BackSide }));
  g.add(inner);
  const heads = [];
  for (const s of [1, -1]) {
    const hoop = new THREE.Mesh(new THREE.TorusGeometry(r + 0.004, 0.0065, 10, 72), M.chrome());
    hoop.rotation.x = Math.PI / 2;
    hoop.position.y = s * h / 2;
    g.add(hoop);
    const base = s === 1 && opts.logoTop ? new THREE.MeshStandardMaterial({ map: logoTexture(), roughness: 0.75 }) : M.head();
    const mat = headMaterial(base);
    mat.userData.u.uR.value = r;
    const headMesh = new THREE.Mesh(new THREE.RingGeometry(0.0005, r, 64, 8), mat);
    if (s === 1 && opts.logoTop) {
      // RingGeometry uvs map 0..1 across the disc already
    }
    headMesh.rotation.x = s === 1 ? -Math.PI / 2 : Math.PI / 2;
    headMesh.position.y = s * (h / 2 + 0.001);
    g.add(headMesh);
    heads.push(mat);
  }
  // lugs
  const lugGeo = new THREE.BoxGeometry(0.014, Math.min(0.06, h * 0.4), 0.014);
  const n = opts.lugs ?? 8;
  for (let i = 0; i < n; i++) {
    const a = (i / n) * TAU;
    const lug = new THREE.Mesh(lugGeo, M.chrome());
    lug.position.set(Math.cos(a) * (r + 0.008), 0, Math.sin(a) * (r + 0.008));
    lug.rotation.y = -a;
    g.add(lug);
  }
  return { g, heads };
}

export function buildDrums() {
  const group = new THREE.Group();
  const pads = {};
  const stand = (x, z, h) => {
    const p = new THREE.Mesh(new THREE.CylinderGeometry(0.009, 0.009, h, 10), M.chrome());
    p.position.set(x, h / 2, z);
    group.add(p);
    for (let i = 0; i < 3; i++) {
      const a = (i / 3) * TAU + 0.5;
      const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 0.32, 8), M.chrome());
      leg.position.set(x + Math.cos(a) * 0.12, 0.12, z + Math.sin(a) * 0.12);
      leg.rotation.set(Math.sin(a) * 0.9, 0, -Math.cos(a) * 0.9);
      group.add(leg);
    }
  };

  // kick, facing the audience, logo on the front head
  const kick = drum(0.28, 0.42, { logoTop: true, lugs: 10 });
  kick.g.rotation.x = Math.PI / 2;
  kick.g.position.set(0, 0.29, 0.02);
  group.add(kick.g);
  pads.kick = kick.heads;
  // rack tom on the kick
  const tom1 = drum(0.15, 0.2, { lugs: 6 });
  tom1.g.position.set(-0.13, 0.72, -0.08);
  tom1.g.rotation.set(-0.35, 0, 0.12);
  group.add(tom1.g);
  pads.tom1 = tom1.heads;
  const tom2 = drum(0.165, 0.22, { lugs: 6 });
  tom2.g.position.set(0.17, 0.73, -0.1);
  tom2.g.rotation.set(-0.35, 0, -0.12);
  group.add(tom2.g);
  pads.tom2 = tom2.heads;
  // snare
  const snare = drum(0.18, 0.13, { lugs: 10 });
  snare.g.position.set(-0.44, 0.62, -0.18);
  snare.g.rotation.set(-0.12, 0, 0.05);
  group.add(snare.g);
  pads.snare = snare.heads;
  stand(-0.44, -0.18, 0.55);
  // floor tom
  const ftom = drum(0.2, 0.36, { lugs: 8 });
  ftom.g.position.set(0.48, 0.42, -0.2);
  group.add(ftom.g);
  pads.ftom = ftom.heads;
  for (let i = 0; i < 3; i++) {
    const a = (i / 3) * TAU + 0.3;
    const leg = new THREE.Mesh(new THREE.CylinderGeometry(0.007, 0.007, 0.42, 8), M.chrome());
    leg.position.set(0.48 + Math.cos(a) * 0.23, 0.2, -0.2 + Math.sin(a) * 0.23);
    group.add(leg);
  }

  // cymbals
  const cym = {};
  const addCym = (key, r, x, y, z, tilt) => {
    const c = cymbal(r);
    const piv = new THREE.Group();
    piv.position.set(x, y, z);
    piv.rotation.set(tilt[0], 0, tilt[1]);
    piv.add(c);
    group.add(piv);
    stand(x, z, y - 0.02);
    cym[key] = { piv, base: [tilt[0], tilt[1]], hit: -100, vel: 1 };
    return piv;
  };
  addCym('hat', 0.18, -0.74, 0.92, -0.12, [0.05, 0.02]);
  const hatBottom = cymbal(0.18); hatBottom.rotation.x = Math.PI; hatBottom.position.y = -0.012;
  cym.hat.piv.add(hatBottom);
  addCym('crash', 0.24, -0.46, 1.3, 0.02, [0.42, 0.18]);
  addCym('ride', 0.27, 0.66, 1.14, -0.02, [0.4, -0.2]);

  const bounds = new THREE.Box3(new THREE.Vector3(-1.0, 0, -0.5), new THREE.Vector3(0.98, 1.45, 0.36));
  function onNote(e) {
    const p = pads[e.pad];
    if (p) p.forEach((m) => { m.userData.u.uHit.value = e.time; m.userData.u.uGain.value = e.vel ?? 1; });
    const c = cym[e.pad];
    if (c) { c.hit = e.time; c.vel = e.vel ?? 1; }
    if (e.pad === 'crash' && cym.crash) { cym.crash.hit = e.time; }
  }
  function update(t) {
    for (const key in pads) pads[key].forEach((m) => (m.userData.u.uTime.value = t));
    for (const key in cym) {
      const c = cym[key];
      const a = t - c.hit;
      const w = a >= 0 ? c.vel * Math.exp(-a * (key === 'hat' ? 14 : 2.2)) : 0;
      c.piv.rotation.x = c.base[0] + w * 0.09 * Math.sin(a * 17);
      c.piv.rotation.z = c.base[1] + w * 0.06 * Math.cos(a * 13);
    }
  }
  return { group, bounds, onNote, update, focus: new THREE.Vector3(0, 0.72, 0) };
}

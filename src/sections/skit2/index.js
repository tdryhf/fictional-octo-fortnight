// SKIT 2: "OLD RULES, NEW ROLES" (the skit after the band).
//
// The idea in one picture: a wall of old printed rule cards gets stamped OUTDATED and flipped,
// one by one, to show the new role on the other side. The title says it too: the split-flap
// letters of "OLD RULES" clack over to "NEW ROLES" (only one letter of RULES has to change).
//
// Entry (step 0): the band's last frame is one hot star in the centre. It flares, is drawn out
//   into a line of light across the screen, and the six rule cards are dealt out of that line onto
//   a slightly curved wall. "SKIT 2" lands above them, then the split-flap tiles drop in reading
//   OLD RULES. Warm sepia dark, paper dust in the air, a slow light sweeping over the cards.
// Graphic layers: shafts of light behind the title, out-of-focus lights far back, a soft shadow
//   under each card, a hairline under the title and printer's crop marks framing the page. All of
//   them warm (bronze) before the click and turn magenta and gold after it.
// Step 1 (the click): THE NEW ROLES WIN. The tiles flip in a ripple to NEW ROLES; card by card a red
//   OUTDATED stamp slams down and the card turns over (flash, lift) to its new role in magenta and
//   gold; the room warms from sepia into colour, the dust turns into sparks.
// Hand-off: leave() pushes in a touch and brightens; the dance shatters that full-colour frame.
//
// Built only from textured planes, sprites and points with three's stock materials (no custom
// shaders), so nothing here can fail to compile on the hall's laptop.
import * as THREE from 'three';
import { Section } from '../../core/section.js';
import { clamp, lerp, smooth, ease, invLerp, rng } from '../../core/util.js';
import { Cine } from '../_shared/cine.js';

const SHOT = typeof location !== 'undefined' && new URLSearchParams(location.search).has('shot');
const OLD_WORD = 'OLD RULES', NEW_WORD = 'NEW ROLES';
const CARD_W = 3.2, CARD_H = 1.62;
// wall layout: three columns, two rows, under the title
const SLOTS = [[-3.45, -0.5], [0, -0.5], [3.45, -0.5], [-3.45, -2.3], [0, -2.3], [3.45, -2.3]];
const FLIP_ORDER = [0, 3, 1, 4, 2, 5];       // left to right, top then bottom
const ENTRY_END = 2.0;                        // seconds after t0 when the entry has settled
const SWEEP_END = 2.4;                        // seconds after the click when every card has turned

/* ------------------------------------------------------------ canvas helpers */
function canvas(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; }
function tex(c, srgb = true) {
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = srgb ? THREE.SRGBColorSpace : THREE.NoColorSpace;
  t.anisotropy = 8;
  return t;
}
/** Break text into at most `maxLines` lines that fit `width`, shrinking the font until it does. */
function fitText(g, text, fontFn, size, width, maxLines, minSize = 40) {
  for (; size >= minSize; size -= 4) {
    g.font = fontFn(size);
    const words = text.split(' '); const lines = []; let cur = '';
    for (const w of words) {
      const test = cur ? cur + ' ' + w : w;
      if (g.measureText(test).width <= width || !cur) cur = test; else { lines.push(cur); cur = w; }
    }
    if (cur) lines.push(cur);
    if (lines.length <= maxLines && lines.every((l) => g.measureText(l).width <= width)) return { lines, size };
  }
  g.font = fontFn(minSize);
  return { lines: [text], size: minSize };
}
function roundRect(g, x, y, w, h, r) {
  g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r);
  g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
}

/** A small spaced label (about 2 % of screen height on the card), centred, with a short rule either side. */
function kicker(g, text, W, y, col, ruleCol) {
  const sp = 7;
  g.font = '700 44px "Space Mono"'; g.textAlign = 'center'; g.textBaseline = 'middle';
  if ('letterSpacing' in g) g.letterSpacing = sp + 'px';
  const w = g.measureText(text).width - sp;          // letter spacing also pads after the last letter
  g.fillStyle = col; g.fillText(text, W / 2 + sp / 2, y);
  if ('letterSpacing' in g) g.letterSpacing = '0px';
  g.fillStyle = ruleCol;
  g.fillRect(W / 2 - w / 2 - 70, y - 1.5, 46, 3); g.fillRect(W / 2 + w / 2 + 24, y - 1.5, 46, 3);
}

/** The front of a card: an old printed rule on aged paper. */
function cardFront(text, n, R) {
  const W = 1024, H = Math.round(1024 * CARD_H / CARD_W), c = canvas(W, H), g = c.getContext('2d');
  const grd = g.createRadialGradient(W * 0.45, H * 0.4, 40, W * 0.5, H * 0.5, W * 0.7);
  grd.addColorStop(0, '#f4ead3'); grd.addColorStop(0.7, '#e6d3ab'); grd.addColorStop(1, '#c9ad7c');
  g.fillStyle = grd; g.fillRect(0, 0, W, H);
  // age: speckles, a couple of soft stains, darker edges
  for (let i = 0; i < 1400; i++) { g.fillStyle = `rgba(90,60,25,${(R() * 0.12).toFixed(3)})`; g.fillRect(R() * W, R() * H, 1 + R() * 2.5, 1 + R() * 2.5); }
  for (let i = 0; i < 3; i++) {
    const x = R() * W, y = R() * H, r = 40 + R() * 90, s = g.createRadialGradient(x, y, r * 0.6, x, y, r);
    s.addColorStop(0, 'rgba(150,105,45,0)'); s.addColorStop(0.85, 'rgba(150,105,45,0.10)'); s.addColorStop(1, 'rgba(150,105,45,0)');
    g.fillStyle = s; g.fillRect(0, 0, W, H);
  }
  // double rule border in bronze ink
  g.strokeStyle = '#8a6532'; g.lineWidth = 6; g.strokeRect(22, 22, W - 44, H - 44);
  g.lineWidth = 2; g.strokeRect(36, 36, W - 72, H - 72);
  // kicker
  kicker(g, `OLD RULE No. ${n}`, W, 84, '#5a3a16', '#8a6532');
  // the rule itself, in heavy letterpress serif
  const { lines, size } = fitText(g, text, (s) => `900 ${s}px "Playfair Display"`, 88, W - 150, 2, 44);
  const lh = size * 1.1, y0 = H * 0.6 - (lines.length - 1) * lh / 2;
  g.fillStyle = '#2a1a0c';
  lines.forEach((l, i) => g.fillText(l, W / 2, y0 + i * lh));
  return tex(c);
}

/** The back of a card: the new role, poster type on dark glass. */
function cardBack(text) {
  const W = 1024, H = Math.round(1024 * CARD_H / CARD_W), c = canvas(W, H), g = c.getContext('2d');
  const grd = g.createLinearGradient(0, 0, W, H);
  grd.addColorStop(0, '#1d0a26'); grd.addColorStop(1, '#0c0612');
  g.fillStyle = grd; g.fillRect(0, 0, W, H);
  const glow = g.createRadialGradient(W * 0.5, H * 1.05, 20, W * 0.5, H * 1.05, W * 0.62);
  glow.addColorStop(0, 'rgba(255,60,170,0.55)'); glow.addColorStop(1, 'rgba(255,60,170,0)');
  g.fillStyle = glow; g.fillRect(0, 0, W, H);
  // gradient frame: magenta to gold
  const fr = g.createLinearGradient(0, 0, W, 0);
  fr.addColorStop(0, '#ff3ca8'); fr.addColorStop(0.55, '#ff7a59'); fr.addColorStop(1, '#ffc24a');
  g.strokeStyle = fr; g.lineWidth = 10; roundRect(g, 18, 18, W - 36, H - 36, 26); g.stroke();
  kicker(g, 'NEW ROLE', W, 84, '#ffc3e4', '#ff6fbf');
  const { lines, size } = fitText(g, text.toUpperCase(), (s) => `400 ${s}px Anton`, 112, W - 130, 2, 52);
  const lh = size * 1.08, y0 = H * 0.62 - (lines.length - 1) * lh / 2;
  g.fillStyle = '#f4f2f4';                           // reads as white, stays under the bloom threshold: crisp letters
  g.shadowColor = 'rgba(255,70,180,0.45)'; g.shadowBlur = 11;
  lines.forEach((l, i) => g.fillText(l, W / 2, y0 + i * lh));
  return tex(c);
}

/** The red rubber stamp, a little rough. */
function stampTex(R) {
  const W = 640, H = 220, c = canvas(W, H), g = c.getContext('2d');
  g.strokeStyle = '#d42a22'; g.fillStyle = '#d42a22';
  g.lineWidth = 12; roundRect(g, 14, 14, W - 28, H - 28, 18); g.stroke();
  g.lineWidth = 4; roundRect(g, 34, 34, W - 68, H - 68, 10); g.stroke();
  g.font = '400 124px Anton'; g.textAlign = 'center'; g.textBaseline = 'middle';
  if ('letterSpacing' in g) g.letterSpacing = '10px';
  g.fillText('OUTDATED', W / 2 + 5, H / 2 + 6);
  // ink that didn't take
  g.globalCompositeOperation = 'destination-out';
  for (let i = 0; i < 900; i++) { g.globalAlpha = 0.3 + R() * 0.7; g.fillRect(R() * W, R() * H, 1 + R() * 5, 1 + R() * 3); }
  g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
  return tex(c);
}

/** One split-flap tile face. */
function tileTex(ch, era) {
  const W = 256, H = 336, c = canvas(W, H), g = c.getContext('2d');
  if (era === 'old') {
    const grd = g.createLinearGradient(0, 0, 0, H); grd.addColorStop(0, '#3a2614'); grd.addColorStop(1, '#22150a');
    g.fillStyle = grd; roundRect(g, 6, 6, W - 12, H - 12, 18); g.fill();
    g.strokeStyle = '#8a6532'; g.lineWidth = 4; roundRect(g, 6, 6, W - 12, H - 12, 18); g.stroke();
    g.fillStyle = '#efe5cf'; g.font = '900 230px "Playfair Display"';
  } else {
    const grd = g.createLinearGradient(0, 0, 0, H); grd.addColorStop(0, '#2a0c33'); grd.addColorStop(1, '#13061a');
    g.fillStyle = grd; roundRect(g, 6, 6, W - 12, H - 12, 18); g.fill();
    const fr = g.createLinearGradient(0, 0, 0, H); fr.addColorStop(0, '#ff3ca8'); fr.addColorStop(1, '#ffb347');
    g.strokeStyle = fr; g.lineWidth = 6; roundRect(g, 6, 6, W - 12, H - 12, 18); g.stroke();
    g.fillStyle = '#f4f2f4'; g.font = '400 250px Anton';
    g.shadowColor = 'rgba(255,70,180,0.5)'; g.shadowBlur = 10;
  }
  g.textAlign = 'center'; g.textBaseline = 'middle';
  g.fillText(ch, W / 2, H / 2 + (era === 'old' ? 12 : 8));
  g.shadowBlur = 0;
  // the hinge across the middle of a split-flap tile
  g.fillStyle = 'rgba(0,0,0,0.55)'; g.fillRect(6, H / 2 - 3, W - 12, 6);
  return tex(c);
}

function heroTex(era, text = 'SKIT 2') {
  const W = 2048, H = 512, c = canvas(W, H), g = c.getContext('2d');
  g.textAlign = 'center'; g.textBaseline = 'middle';
  if (era === 'old') {
    g.font = '900 360px "Playfair Display"'; g.fillStyle = '#efe5cf';
    g.shadowColor = 'rgba(0,0,0,0.6)'; g.shadowBlur = 18;
    g.fillText(text, W / 2, H * 0.56);
  } else {
    g.font = '400 400px Anton';
    if ('letterSpacing' in g) g.letterSpacing = '24px';
    const grd = g.createLinearGradient(W * 0.25, 0, W * 0.75, 0);
    grd.addColorStop(0, '#ff4fb4'); grd.addColorStop(0.5, '#f4f2f4'); grd.addColorStop(1, '#ffc24a');
    g.fillStyle = grd; g.shadowColor = 'rgba(255,60,170,0.55)'; g.shadowBlur = 26;
    g.fillText(text, W / 2 + 12, H * 0.54);
  }
  return tex(c);
}

function radial(inner, outer, size = 256) {
  const c = canvas(size, size), g = c.getContext('2d');
  const grd = g.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  grd.addColorStop(0, inner); grd.addColorStop(0.35, inner.replace(/[\d.]+\)$/, '0.45)')); grd.addColorStop(1, outer);
  g.fillStyle = grd; g.fillRect(0, 0, size, size);
  return tex(c);
}
function backdrop(era) {
  const W = 1024, H = 576, c = canvas(W, H), g = c.getContext('2d');
  g.fillStyle = era === 'old' ? '#0b0907' : '#07040c'; g.fillRect(0, 0, W, H);
  const add = (x, y, r, col) => { const s = g.createRadialGradient(x, y, 0, x, y, r); s.addColorStop(0, col); s.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = s; g.fillRect(0, 0, W, H); };
  if (era === 'old') {
    add(W * 0.5, H * 0.42, W * 0.62, 'rgba(92,58,26,0.85)');
    add(W * 0.5, H * 0.2, W * 0.3, 'rgba(140,96,48,0.35)');
  } else {
    add(W * 0.5, H * 0.95, W * 0.7, 'rgba(255,60,160,0.55)');
    add(W * 0.12, H * 0.2, W * 0.45, 'rgba(120,50,255,0.45)');
    add(W * 0.9, H * 0.25, W * 0.42, 'rgba(255,150,40,0.38)');
    add(W * 0.5, H * 0.4, W * 0.4, 'rgba(60,20,90,0.6)');
  }
  return tex(c);
}


/** A soft vertical shaft of light (for the beams behind the title). */
function beamTex() {
  const W = 128, H = 512, c = canvas(W, H), g = c.getContext('2d'), img = g.createImageData(W, H);
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const dx = (x - W / 2) / (W / 2), v = y / H;
    const a = Math.exp(-dx * dx * 5) * Math.pow(1 - v, 1.6) * Math.min(1, v * 8);
    const i = (y * W + x) * 4; img.data[i] = img.data[i + 1] = img.data[i + 2] = 255; img.data[i + 3] = Math.round(a * 255);
  }
  g.putImageData(img, 0, 0);
  return tex(c);
}
/** An out-of-focus light: a soft disc with a slightly brighter rim, like a lens bokeh. */
function bokehTex() {
  const S = 128, c = canvas(S, S), g = c.getContext('2d');
  const grd = g.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2);
  grd.addColorStop(0, 'rgba(255,255,255,0.35)'); grd.addColorStop(0.78, 'rgba(255,255,255,0.5)');
  grd.addColorStop(0.9, 'rgba(255,255,255,0.75)'); grd.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = grd; g.fillRect(0, 0, S, S);
  return tex(c);
}
/** Printer's crop marks in the four corners and a small kicker: the frame of the "page". */
function frameTex() {
  const W = 1920, H = 1080, c = canvas(W, H), g = c.getContext('2d');
  g.strokeStyle = '#ffffff'; g.lineWidth = 2;
  const m = 56, L = 54;
  for (const [x, y, sx, sy] of [[m, m, 1, 1], [W - m, m, -1, 1], [m, H - m, 1, -1], [W - m, H - m, -1, -1]]) {
    g.beginPath(); g.moveTo(x, y + sy * L); g.lineTo(x, y); g.lineTo(x + sx * L, y); g.stroke();
    g.beginPath(); g.arc(x + sx * 18, y + sy * 18, 4, 0, Math.PI * 2); g.stroke();
  }
  g.fillStyle = '#ffffff'; g.font = '700 22px "Space Mono"'; g.textBaseline = 'middle';
  if ('letterSpacing' in g) g.letterSpacing = '6px';
  g.textAlign = 'left'; g.fillText('CLASS 8I', m + 70, m + 2);
  g.textAlign = 'right'; g.fillText('SKIT 02', W - m - 70, m + 2);
  return tex(c);
}
/** A soft rectangular shadow for a card. */
function shadowTex() {
  const W = 256, H = 160, c = canvas(W, H), g = c.getContext('2d');
  // draw the rectangle off the canvas and keep only its blurred shadow
  g.shadowColor = 'rgba(0,0,0,1)'; g.shadowBlur = 26; g.shadowOffsetX = 1000; g.fillStyle = '#000';
  g.fillRect(44 - 1000, 40, W - 88, H - 80);
  return tex(c);
}

const basic = (map, extra = {}) => new THREE.MeshBasicMaterial({ map, transparent: true, depthWrite: false, toneMapped: false, ...extra });

/* ------------------------------------------------------------ the section */
export default class Skit2 extends Section {
  static id = 'skit2';
  static title = 'Skit 2';

  constructor(ctx) {
    super(ctx);
    this.cfg = ctx.content.skits[1];
    this.steps = 2;
    // flat print and paper: no tone mapping, so the cream stays cream; bloom only on the flashes
    this.post = { bloom: 0.5, bloomThreshold: 1.0, bloomRadius: 0.55, toneMap: 0, exposure: 1, vignette: 0.34, grain: 0.04, saturation: 1.05 };
    this.camera = new THREE.PerspectiveCamera(40, ctx.size.aspect, 0.05, 200);
    this.camera.position.set(0, 0, 10);
    this.scene.add(this.camera);
    this.scene.background = new THREE.Color(0x0b0907);
    this.t0 = 0; this.sweepT = Infinity; this.push = 0;
  }

  async load() {
    await Promise.all([
      document.fonts.load('900 100px "Playfair Display"'), document.fonts.load('400 100px Anton'),
      document.fonts.load('700 30px "Space Mono"'),
    ]);
    const R = rng(82);
    const pairs = this.cfg.pairs.slice(0, 6);

    // backdrop: past and present, cross-faded
    const bgGeo = new THREE.PlaneGeometry(40, 22.5);
    this.bgOld = new THREE.Mesh(bgGeo, basic(backdrop('old'), { transparent: false }));
    this.bgNew = new THREE.Mesh(bgGeo, basic(backdrop('new'), { opacity: 0 }));
    this.bgOld.position.z = -14; this.bgNew.position.z = -13.9;
    this.bgOld.renderOrder = -20; this.bgNew.renderOrder = -19;
    this.scene.add(this.bgOld, this.bgNew);

    // paper dust that becomes sparks
    const N = 420, pos = new Float32Array(N * 3); this.dustSeed = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) {
      pos[i * 3] = (R() - 0.5) * 20; pos[i * 3 + 1] = (R() - 0.5) * 11; pos[i * 3 + 2] = -9 + R() * 11;
      this.dustSeed[i * 3] = R(); this.dustSeed[i * 3 + 1] = R(); this.dustSeed[i * 3 + 2] = R();
    }
    this.dustBase = pos.slice();
    const dg = new THREE.BufferGeometry(); dg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    this.dustMat = new THREE.PointsMaterial({ size: 0.07, map: radial('rgba(255,255,255,1)', 'rgba(255,255,255,0)', 64), color: new THREE.Color(0.85, 0.66, 0.42),
      transparent: true, opacity: 0, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false, sizeAttenuation: true });
    this.dust = new THREE.Points(dg, this.dustMat); this.dust.frustumCulled = false; this.dust.renderOrder = -5;
    this.scene.add(this.dust);

    // the hero, in both eras
    const heroGeo = new THREE.PlaneGeometry(6.4, 1.6);
    this.heroOld = new THREE.Mesh(heroGeo, basic(heroTex('old', this.cfg.hero), { opacity: 0 }));
    this.heroNew = new THREE.Mesh(heroGeo, basic(heroTex('new', this.cfg.hero), { opacity: 0 }));
    this.hero = new THREE.Group(); this.hero.add(this.heroOld, this.heroNew); this.heroNew.position.z = 0.01;
    this.hero.position.set(0, 2.5, 0); this.hero.renderOrder = 5;
    this.scene.add(this.hero);

    // the split-flap title: OLD RULES -> NEW ROLES
    const tw = 0.7, gap = 0.08, tileGeo = new THREE.PlaneGeometry(tw, tw * 336 / 256);
    this.tiles = [];
    const n = OLD_WORD.length, x0 = -((n - 1) * (tw + gap)) / 2;
    for (let i = 0; i < n; i++) {
      const a = OLD_WORD[i], b = NEW_WORD[i];
      if (a === ' ') { this.tiles.push(null); continue; }
      const grp = new THREE.Group();
      const front = new THREE.Mesh(tileGeo, basic(tileTex(a, 'old'), { opacity: 0 }));
      const back = new THREE.Mesh(tileGeo, basic(tileTex(b, 'new'), { opacity: 0 }));
      back.rotation.x = Math.PI;                 // upright and facing the hall once the tile has turned over
      grp.add(front, back);
      grp.position.set(x0 + i * (tw + gap), 1.08, 0.2);
      this.scene.add(grp);
      this.tiles.push({ grp, front, back, changed: a !== b });
    }

    // the wall of rule cards
    const cardGeo = new THREE.PlaneGeometry(CARD_W, CARD_H), stampGeo = new THREE.PlaneGeometry(2.3, 2.3 * 220 / 640);
    const flashTex = radial('rgba(255,255,255,1)', 'rgba(255,255,255,0)', 128);
    this.cards = pairs.map(([oldRule, newRole], i) => {
      const grp = new THREE.Group();
      const front = new THREE.Mesh(cardGeo, basic(cardFront(oldRule, i + 1, R), { opacity: 0, depthWrite: true }));
      const back = new THREE.Mesh(cardGeo, basic(cardBack(newRole), { opacity: 0, depthWrite: true }));
      back.rotation.y = Math.PI;
      const stamp = new THREE.Mesh(stampGeo, basic(stampTex(R), { opacity: 0 }));
      stamp.position.set((R() - 0.5) * 0.4, (R() - 0.5) * 0.2, 0.02); stamp.rotation.z = -0.2 + (R() - 0.5) * 0.18;
      const flash = new THREE.Sprite(new THREE.SpriteMaterial({ map: flashTex, color: new THREE.Color(1, 0.45, 0.85), transparent: true, opacity: 0,
        depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending, toneMapped: false }));
      flash.renderOrder = 20;
      grp.add(front, back, stamp);
      this.scene.add(grp, flash);
      const [x, y] = SLOTS[i];
      return { grp, front, back, stamp, flash, x, y, z: -Math.abs(x) * 0.14, ry: -x * 0.045,
        from: { rx: -1.3 + R() * 0.4, ry: (R() - 0.5) * 1.2, rz: (R() - 0.5) * 0.8 }, phase: R() * 6.28, stampRz: stamp.rotation.z };
    });

    // a slow light sweeping over the wall
    this.sheen = new THREE.Mesh(new THREE.PlaneGeometry(4.5, 6), basic(radial('rgba(255,226,170,1)', 'rgba(255,226,170,0)'), { opacity: 0, blending: THREE.AdditiveBlending }));
    this.sheen.position.set(0, -1.4, 0.4); this.sheen.renderOrder = 8;
    this.scene.add(this.sheen);

    // hand-off from the band: its last frame on a plane that fills the view, and the star flaring out of it
    this.prev = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), basic(null, { opacity: 1, depthTest: false }));
    this.prev.renderOrder = 900; this.prev.visible = false; this.prev.frustumCulled = false;
    this.camera.add(this.prev);
    this.star = new THREE.Sprite(new THREE.SpriteMaterial({ map: radial('rgba(255,255,255,1)', 'rgba(255,255,255,0)', 128), color: new THREE.Color(1, 0.35, 0.24),
      transparent: true, opacity: 0, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending, toneMapped: false }));
    this.star.renderOrder = 950; this.star.visible = false;
    this.camera.add(this.star);

    // GRAPHIC LAYERS ------------------------------------------------------------------
    // light shafts falling behind the title, swaying very slowly
    const beamT = beamTex();
    this.beams = [[-3.2, 0.16, 3.2], [0.4, -0.05, 4.2], [3.6, -0.2, 3.0]].map(([x, rz, wdt]) => {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(wdt, 16), basic(beamT, { opacity: 0, blending: THREE.AdditiveBlending, color: new THREE.Color(1, 0.8, 0.55) }));
      m.geometry.translate(0, -8, 0);                 // hang from the top
      m.position.set(x, 7.5, -7); m.rotation.z = rz; m.renderOrder = -15; m.userData.rz = rz;
      this.scene.add(m); return m;
    });
    // out-of-focus lights far behind the wall, drifting
    const bokT = bokehTex();
    this.bokeh = Array.from({ length: 14 }, (_, i) => {
      const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: bokT, transparent: true, opacity: 0, depthWrite: false,
        blending: THREE.AdditiveBlending, toneMapped: false, color: new THREE.Color(0.9, 0.65, 0.4) }));
      const sz = 0.8 + R() * 1.8; m.scale.set(sz, sz, 1);
      const side = i % 3 === 0;   // most sit high behind the title; a few out at the far sides
      m.userData = { x: side ? (i % 2 ? 1 : -1) * (11.5 + R() * 2) : (R() - 0.5) * 22, y: side ? (R() - 0.5) * 9 : 2.2 + R() * 4, z: -11 + R() * 3, ph: R() * 6.28, sp: 0.04 + R() * 0.06, a: 0.05 + R() * 0.08, hue: R() };
      m.renderOrder = -16; this.scene.add(m); return m;
    });
    // a soft shadow under every card, so the wall has depth
    const shT = shadowTex(), shGeo = new THREE.PlaneGeometry(CARD_W * 1.25, CARD_H * 1.4);
    for (const c of this.cards) {
      c.shadow = new THREE.Mesh(shGeo, basic(shT, { opacity: 0 }));
      c.shadow.renderOrder = -2; this.scene.add(c.shadow);
    }
    // a hairline rule under the split-flap title, drawn out from the centre
    this.rule = new THREE.Mesh(new THREE.PlaneGeometry(7.4, 0.018), basic(null, { opacity: 0, color: new THREE.Color(0.78, 0.62, 0.39) }));
    this.rule.position.set(0, 0.47, 0.2); this.scene.add(this.rule);
    // crop marks and kickers, fixed to the lens like a printed page's frame
    this.frame = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), basic(frameTex(), { opacity: 0, depthTest: false, color: new THREE.Color(0.78, 0.62, 0.39) }));
    this.frame.renderOrder = 800; this.frame.frustumCulled = false; this.camera.add(this.frame);

    this.cine = new Cine(this.ctx.audio, 'skit2', { wet: 0.34 });
  }

  get sound() { return !SHOT && this.ctx.audio.ac.state === 'running'; }

  /* -------------------------------------------------------------- enter */
  enter(from) {
    this.el.style.display = '';
    this.ctx.audio.bus('skit2').gain.value = 1;
    this.sweepT = Infinity; this.push = 0; this.post.exposure = 1;
    this.prev.visible = false; this.star.visible = false; this.mode = null;
    if (from && from.tex) {
      this.prev.material.map = from.tex; this.prev.material.needsUpdate = true; this.prev.visible = true;
      const pt = from.state && from.state.point;
      if (pt) {
        this.mode = 'star'; this.star.visible = true;
        this.star.material.color.set(from.state.color || '#ff5a3c').multiplyScalar(3);
        this.starPt = pt;
      } else this.mode = 'fade';
      this.t0 = this.mode === 'star' ? 0.55 : 0.35;
    } else this.t0 = 0.05;
    if (this.sound) {
      this.padStop?.(0.3); this.padStop = this.cine.pad([87.3, 130.8, 174.6, 207.7], 0.025, 900);
      if (this.mode === 'star') { this.cine.zing(0.05, 349, 1046, 0.1); this.cine.whoosh(0.3, 0.6, -0.8, 0.8, 0.3); }
      this.cine.impact(this.t0 + 0.45, 0.5);
      for (let i = 0; i < 6; i++) this.cine.tick(this.t0 + 0.1 + i * 0.09, 2600 + i * 120, 0.05);
      for (let i = 0; i < 8; i++) this.cine.tick(this.t0 + 0.95 + i * 0.05, 3400, 0.04);
    }
  }

  setStep(i, instant = false) {
    this.step = i;
    if (instant) { this.t0 = Math.min(this.t0, this.time - 10); this.sweepT = i >= 1 ? this.time - 10 : Infinity; this.endHandoff(); return; }
    if (i >= 1) {
      this.sweepT = this.time;
      if (this.sound) {
        this.cine.riser(0, 0.5);
        for (let k = 0; k < this.tiles.length; k++) if (this.tiles[k]) this.cine.tick(0.05 + k * 0.06, this.tiles[k].changed ? 2200 : 3000, 0.06);
        FLIP_ORDER.forEach((c, k) => { const d = 0.3 + k * 0.22; this.cine.impact(d, 0.35); this.cine.whoosh(d + 0.28, 0.45, -0.4, 0.4, 0.14); });
        this.cine.shimmer(SWEEP_END - 0.2, 174.6, 4, 0.05);
      }
    }
  }
  hurry() {
    if (this.step === 0 && this.time - this.t0 < ENTRY_END) { this.t0 = this.time - 10; this.endHandoff(); return true; }
    if (this.step >= 1 && this.time - this.sweepT < SWEEP_END) { this.sweepT = this.time - 10; return true; }
    return false;
  }
  endHandoff() { this.prev.visible = false; this.star.visible = false; this.mode = null; }

  /* -------------------------------------------------------------- per frame */
  handoff(t) {
    if (!this.prev.visible && !this.star.visible) return;
    const cam = this.camera, D = 4;
    const h = 2 * D * Math.tan(THREE.MathUtils.degToRad(cam.fov / 2)), w = h * cam.aspect;
    this.prev.position.set(0, 0, -D); this.prev.scale.set(w * 1.002, h * 1.002, 1);
    this.prev.material.opacity = 1 - smooth(invLerp(0.15, 0.6, t));
    if (this.star.visible) {
      const [u, v] = this.starPt;
      // flare, then pull out into a line of light right across the screen, then fade as the cards arrive
      const flare = smooth(invLerp(0, 0.25, t)), line = ease.expoOut(invLerp(0.22, 0.55, t)), out = smooth(invLerp(0.55, 0.95, t));
      this.star.position.set((u - 0.5) * w, (v - 0.5) * h, -D + 0.01);
      const s = lerp(0.25, 0.9, flare) * (1 - line * 0.85);
      this.star.scale.set(s + line * w * 1.4, s * (1 - line) + line * 0.07, 1);
      this.star.material.opacity = Math.min(1, flare * 1.5) * (1 - out);
    }
    if (t > 1.0) this.endHandoff();
  }

  update(t, dt) {
    this.handoff(t);
    const et = t - this.t0;
    const sw = t - this.sweepT;              // < 0 (or -Infinity) before the click
    const win = clamp(sw / 1.8);             // how far the room has turned to colour
    const winS = smooth(win);

    // room
    this.bgNew.material.opacity = winS;
    this.bgOld.material.color.setScalar(smooth(invLerp(0.0, 0.7, et)));
    this.bgNew.material.color.setScalar(1);

    // dust: rises slowly; after the click it goes faster and brighter and turns magenta-gold
    const P = this.dust.geometry.attributes.position, A = P.array, B = this.dustBase, S = this.dustSeed;
    const speed = 0.12 + winS * 0.5;
    for (let i = 0; i < A.length; i += 3) {
      const rise = ((t * speed * (0.5 + S[i])) + S[i + 1] * 11) % 11;
      A[i] = B[i] + Math.sin(t * 0.3 + S[i + 2] * 6.28) * 0.4;
      A[i + 1] = -5.5 + rise;
    }
    P.needsUpdate = true;
    this.dustMat.opacity = smooth(invLerp(0.2, 1.2, et)) * (0.55 + winS * 0.45);
    this.dustMat.color.setRGB(lerp(0.85, 1.6, winS), lerp(0.66, 0.5, winS), lerp(0.42, 1.2, winS));
    this.dustMat.size = 0.07 + winS * 0.03;

    // hero: lands with weight, then on the click the new face punches in over the old
    {
      const k = clamp((et - 0.35) / 0.8), land = ease.land(k);
      const s = lerp(1.5, 1, land) * (1 + Math.sin(clamp((sw - 0.15) / 0.5) * Math.PI) * 0.06);
      this.hero.scale.set(s, s, 1);
      this.hero.position.set(0, 2.5 + Math.sin(t * 0.7) * 0.03, lerp(3, 0, land));
      const on = smooth(k * 2.5);
      const nw = smooth(invLerp(0.15, 0.55, sw));
      this.heroOld.material.opacity = on * (1 - nw);
      this.heroNew.material.opacity = on * nw;
    }

    // split-flap: tiles drop in, then flip over in a ripple
    this.tiles.forEach((tl, i) => {
      if (!tl) return;
      const kin = clamp((et - 0.95 - i * 0.05) / 0.45);
      const flip = ease.land(clamp((sw - 0.05 - i * 0.06) / 0.55));
      tl.grp.rotation.x = -(1 - ease.silk(kin)) * Math.PI * 0.5 - flip * Math.PI;
      tl.grp.position.y = 1.08 + Math.sin(t * 0.7 + 0.4) * 0.03;
      tl.grp.position.z = 0.2 + Math.sin(clamp(flip) * Math.PI) * 0.35;
      const op = smooth(kin * 2);
      tl.front.material.opacity = op; tl.back.material.opacity = op;
    });

    // the cards: dealt out of the line, then stamped and turned over one by one
    this.cards.forEach((c, i) => {
      const kin = clamp((et - 0.05 - i * 0.09) / 0.9), land = ease.land(kin), si = ease.silk(kin);
      const order = FLIP_ORDER.indexOf(i), d = 0.3 + order * 0.22;
      const stampK = clamp((sw - d) / 0.16);
      const flipK = clamp((sw - d - 0.28) / 0.6), flip = ease.land(flipK);
      const bob = Math.sin(t * 0.8 + c.phase) * 0.035;
      c.grp.position.set(lerp(0, c.x, si), lerp(0, c.y, land) + bob * si, lerp(2.2, c.z, si) + Math.sin(flipK * Math.PI) * 0.9);
      c.grp.rotation.set(lerp(c.from.rx, 0, land) + Math.sin(t * 0.5 + c.phase) * 0.02,
        lerp(c.from.ry, c.ry, land) + flip * Math.PI, lerp(c.from.rz, 0, land));
      const sc = lerp(0.25, 1, si); c.grp.scale.set(sc, sc, 1);
      const op = smooth(kin * 4);
      c.front.material.opacity = op; c.back.material.opacity = op;
      // stamp slams down (big to small), stays on the front as it turns away
      const sk = ease.land(stampK);
      c.stamp.material.opacity = stampK > 0 ? Math.min(1, stampK * 3) * op : 0;
      const ss = lerp(2.2, 1, sk); c.stamp.scale.set(ss, ss, 1);
      c.stamp.rotation.z = c.stampRz + (1 - sk) * 0.25;
      // a flash as the card turns
      const fk = clamp((sw - d - 0.38) / 0.5);
      c.flash.position.set(c.grp.position.x, c.grp.position.y, c.grp.position.z + 0.3);
      const fs = lerp(1.5, 6.5, ease.silk(fk)); c.flash.scale.set(fs, fs * 0.65, 1);
      c.flash.material.opacity = fk > 0 && fk < 1 ? (1 - fk) * 0.9 : 0;
      c.flash.material.color.setRGB(2.4, 1.0, 2.0);
    });

    // GRAPHIC LAYERS: beams, bokeh, card shadows, hairline, frame. Warm in the past, magenta and gold after the click.
    const warm = smooth(invLerp(0.0, 1.2, et));
    this.beams.forEach((b, i) => {
      b.rotation.z = b.userData.rz + Math.sin(t * 0.17 + i * 1.7) * 0.05;
      b.material.opacity = warm * (0.13 + 0.03 * Math.sin(t * 0.6 + i)) * (1 + winS * 0.25);
      const pink = i === 1 ? [1.0, 0.75, 0.45] : [1.0, 0.35, 0.75];
      b.material.color.setRGB(lerp(1, pink[0], winS), lerp(0.8, pink[1], winS), lerp(0.55, pink[2], winS));
    });
    this.bokeh.forEach((b) => {
      const u = b.userData;
      b.position.set(u.x + Math.sin(t * u.sp + u.ph) * 1.2, u.y + Math.cos(t * u.sp * 0.8 + u.ph) * 0.6, u.z);
      b.material.opacity = warm * u.a * (0.8 + 0.2 * Math.sin(t * 0.9 + u.ph)) * (1 + winS * 0.6);
      const hot = u.hue < 0.5 ? [1.0, 0.3, 0.7] : [1.0, 0.72, 0.3];
      b.material.color.setRGB(lerp(0.9, hot[0], winS), lerp(0.65, hot[1], winS), lerp(0.4, hot[2], winS));
    });
    this.cards.forEach((c) => {
      const p = c.grp.position, lift = p.z - c.z;          // lifts during the flip: shadow drops and softens
      c.shadow.position.set(p.x + 0.06 + lift * 0.18, p.y - 0.16 - lift * 0.25, p.z - 0.3);
      c.shadow.rotation.set(0, c.ry, c.grp.rotation.z);    // follows the card's tilt on the wall
      const turn = Math.abs(Math.cos(c.grp.rotation.y - c.ry));
      c.shadow.scale.set(c.grp.scale.x * Math.max(0.12, turn) * (1 + lift * 0.15), c.grp.scale.y * (1 + lift * 0.15), 1);
      c.shadow.material.opacity = c.front.material.opacity * 0.5 * (1 - lift * 0.4);
    });
    {
      const k = ease.silk(clamp((et - 1.3) / 0.9));
      this.rule.scale.x = Math.max(0.001, k);
      this.rule.material.opacity = k * 0.85;
      this.rule.material.color.setRGB(lerp(0.78, 1.0, winS), lerp(0.62, 0.4, winS), lerp(0.39, 0.75, winS));
      const cam = this.camera, D = 3.95, h = 2 * D * Math.tan(THREE.MathUtils.degToRad(cam.fov / 2));
      this.frame.position.set(0, 0, -D); this.frame.scale.set(h * cam.aspect, h, 1);
      this.frame.material.opacity = smooth(invLerp(1.4, 2.2, et)) * 0.55;
      this.frame.material.color.setRGB(lerp(0.78, 1.0, winS), lerp(0.62, 0.5, winS), lerp(0.39, 0.8, winS));
    }

    // the sweeping light: warm over the old cards, fades once they have all turned
    this.sheen.position.x = Math.sin(t * 0.45) * 4.2;
    this.sheen.material.opacity = smooth(invLerp(1.2, 2.2, et)) * 0.22 * (1 - winS);

    // camera: never still, a slow drift; a touch closer once the new roles are up; push on leave.
    // Each stamp lands with a small, quickly dying jolt, so the click is felt as well as seen.
    let shake = 0;
    for (let k = 0; k < FLIP_ORDER.length; k++) { const age = sw - 0.3 - k * 0.22; if (age > 0 && age < 0.3) shake += (1 - age / 0.3) * 0.05; }
    { const age = et - 0.75; if (age > 0 && age < 0.35) shake += (1 - age / 0.35) * 0.04; }   // the hero landing
    const cam = this.camera;
    cam.position.set(Math.sin(t * 0.13) * 0.35 + Math.sin(t * 61) * shake, Math.cos(t * 0.11) * 0.15 + Math.cos(t * 47) * shake,
      10.4 - smooth(invLerp(0, 0.9, et)) * 0.4 - winS * 0.25 - this.push);
    cam.lookAt(0, 0.05, 0);
  }

  /* -------------------------------------------------------------- exit */
  async leave() {
    await this.ctx.anim(0.7, (k) => { this.push = k * 0.5; this.post.exposure = 1 + k * 0.18; }, ease.silk);
    return null;
  }
  exit() {
    this.padStop?.(1); this.padStop = null;
    if (this.sound) this.ctx.audio.fade('skit2', 0, 1);
    this.post.exposure = 1; this.push = 0;
    this.endHandoff();
    this.el.style.display = 'none';
  }
}

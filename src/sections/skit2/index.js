// SKIT 2: "OLD RULES, NEW ROLES" (the skit after the band). Played in two halves: PAST, then PRESENT.
//
// The idea in one picture: the past is a place, a dim wall papered with old printed notices, and on it
// six rule cards. On the click each card is stamped OUTDATED, the stamp catches fire, and the old paper
// burns away outward from it to show the new role underneath. Then the whole papered wall burns away in
// a ring from the centre, and the present is there behind it. The title changes last: the split-flap
// letters of "OLD RULES" clack over to "NEW ROLES".
//
// Step 0 (the PAST half): the band's last frame is one warm point in the centre. It flares, is drawn
//   out into a line of light, and the six cards are dealt out of that line onto a slightly curved wall
//   in front of the papered wall. "SKIT 2" lands above them, the split-flap tiles drop in reading
//   OLD RULES. Warm sepia and bronze, letterpress type, paper dust, a slow light sweeping the cards.
// Step 1 (the TRANSFORMATION, then the PRESENT half): stamps slam down card by card; each stamp flares
//   and its card burns out from it with an ember edge and sparks, revealing the new role on dark glass
//   with a thin future-blue hairline. The papered wall burns away outward, revealing deep blue-violet;
//   light, bokeh and dust turn cool; the title clacks to NEW ROLES and lands.
// Graphic layers: shafts of light, out-of-focus lights, a soft shadow under each card, a hairline under
//   the title and printer's crop marks. Warm before the click, cool future-blue after it.
// Hand-off: leave() pushes in a touch, then the frame swirls down the gold vortex (as Band → Skit 2) and Thank you lifts its lanterns.
//
// The burns are stock materials too: an opaque plane with an alphaMap (how late each point burns) and a
// rising alphaTest, and an additive copy just behind it that only shows along the burning edge.
// Built only from textured planes, sprites and points with three's stock materials (no custom
// shaders), so nothing here can fail to compile on the hall's laptop.
import * as THREE from 'three';
import { Section } from '../../core/section.js';
import { clamp, lerp, smooth, ease, invLerp, rng } from '../../core/util.js';
import { Cine } from '../_shared/cine.js';
import { Vortex } from '../_shared/exits.js';

const SHOT = typeof location !== 'undefined' && new URLSearchParams(location.search).has('shot');
const OLD_WORD = 'OLD RULES', NEW_WORD = 'NEW ROLES';
const CARD_W = 3.2, CARD_H = 1.62;
// wall layout: three columns, two rows, under the title
// Layout: the skit is played live in front of the screen, so the focal detail sits in the upper part and the
// lower third stays calm (only the wall). Cards a touch smaller, the title compact above them.
const CS = 0.84;                              // card scale on the wall
const SLOTS = [[-2.95, 0.9], [0, 0.9], [2.95, 0.9], [-2.95, -0.55], [0, -0.55], [2.95, -0.55]];
const HERO_Y = 3.02, HS = 0.42;               // "SKIT 2", small, at the top
const TILE_Y = 2.22, TS = 0.84;               // OLD RULES / NEW ROLES split-flap
const RULE_Y = 1.72;
const FLIP_ORDER = [0, 3, 1, 4, 2, 5];       // left to right, top then bottom
const ENTRY_END = 2.0;                        // seconds after t0 when the entry has settled
const SWEEP_END = 3.2;                        // seconds after the click when the past has burned away
const BURN = 1.1;                             // seconds for one card to burn out from its stamp
const WALL_AT = 1.45, WALL_DUR = 1.6;         // the papered wall burns outward from the centre
const TITLE_AT = 2.0;                         // the title clacks to NEW ROLES last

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

/** A spaced label (letters about 2.4 % of screen height), centred, with a short rule either side. */
function kicker(g, text, W, y, col, ruleCol) {
  const sp = 6;
  g.font = '700 64px "Space Mono"'; g.textAlign = 'center'; g.textBaseline = 'middle';
  if ('letterSpacing' in g) g.letterSpacing = sp + 'px';
  const w = g.measureText(text).width - sp;          // letter spacing also pads after the last letter
  g.fillStyle = col; g.fillText(text, W / 2 + sp / 2, y);
  if ('letterSpacing' in g) g.letterSpacing = '0px';
  g.fillStyle = ruleCol;
  g.fillRect(W / 2 - w / 2 - 76, y - 1.5, 48, 3); g.fillRect(W / 2 + w / 2 + 28, y - 1.5, 48, 3);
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
  kicker(g, `OLD RULE No. ${n}`, W, 92, '#5a3a16', '#8a6532');
  // the rule itself, in heavy letterpress serif
  const { lines, size } = fitText(g, text, (s) => `900 ${s}px "Playfair Display"`, 96, W - 150, 2, 44);
  const lh = size * 1.1, y0 = H * 0.6 - (lines.length - 1) * lh / 2;
  g.fillStyle = '#2a1a0c';
  lines.forEach((l, i) => g.fillText(l, W / 2, y0 + i * lh));
  return tex(c);
}

/** The back of a card: the new role, poster type on dark glass. */
function cardBack(text) {
  const W = 1024, H = Math.round(1024 * CARD_H / CARD_W), c = canvas(W, H), g = c.getContext('2d');
  const grd = g.createLinearGradient(0, 0, W, H);
  grd.addColorStop(0, '#141b30'); grd.addColorStop(1, '#070a15');
  g.fillStyle = grd; g.fillRect(0, 0, W, H);
  // dark glass: a cool glow from below and a faint reflection across the top
  const glow = g.createRadialGradient(W * 0.5, H * 1.05, 20, W * 0.5, H * 1.05, W * 0.62);
  glow.addColorStop(0, 'rgba(159,216,255,0.16)'); glow.addColorStop(1, 'rgba(159,216,255,0)');
  g.fillStyle = glow; g.fillRect(0, 0, W, H);
  const gl = g.createLinearGradient(0, 0, 0, H * 0.45);
  gl.addColorStop(0, 'rgba(255,255,255,0.07)'); gl.addColorStop(1, 'rgba(255,255,255,0)');
  g.fillStyle = gl; g.fillRect(0, 0, W, H * 0.45);
  // thin future-blue hairline frame
  g.strokeStyle = '#9fd8ff'; g.lineWidth = 3; roundRect(g, 20, 20, W - 40, H - 40, 24); g.stroke();
  kicker(g, 'NEW ROLE', W, 92, '#cfe9ff', '#9fd8ff');
  const { lines, size } = fitText(g, text.toUpperCase(), (s) => `400 ${s}px Anton`, 120, W - 130, 2, 52);
  const lh = size * 1.08, y0 = H * 0.62 - (lines.length - 1) * lh / 2;
  g.fillStyle = '#f4f2f4';                           // reads as white, stays under the bloom threshold: crisp letters
  g.shadowColor = 'rgba(0,0,0,0.55)'; g.shadowBlur = 8;  // a dark lift, no coloured halo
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
    const grd = g.createLinearGradient(0, 0, 0, H); grd.addColorStop(0, '#161d33'); grd.addColorStop(1, '#090c18');
    g.fillStyle = grd; roundRect(g, 6, 6, W - 12, H - 12, 18); g.fill();
    g.strokeStyle = '#9fd8ff'; g.lineWidth = 3; roundRect(g, 6, 6, W - 12, H - 12, 18); g.stroke();
    g.fillStyle = '#f4f2f4'; g.font = '400 250px Anton';
    g.shadowColor = 'rgba(0,0,0,0.5)'; g.shadowBlur = 8;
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
    g.fillStyle = '#f4f2f4'; g.shadowColor = 'rgba(159,216,255,0.5)'; g.shadowBlur = 22;   // paper white, a soft future-blue edge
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
  g.fillStyle = era === 'old' ? '#0b0907' : '#04060e'; g.fillRect(0, 0, W, H);
  const add = (x, y, r, col) => { const s = g.createRadialGradient(x, y, 0, x, y, r); s.addColorStop(0, col); s.addColorStop(1, 'rgba(0,0,0,0)'); g.fillStyle = s; g.fillRect(0, 0, W, H); };
  if (era === 'old') {
    add(W * 0.5, H * 0.42, W * 0.62, 'rgba(92,58,26,0.85)');
    add(W * 0.5, H * 0.2, W * 0.3, 'rgba(140,96,48,0.35)');
  } else {
    add(W * 0.5, H * 0.95, W * 0.7, 'rgba(70,62,170,0.42)');      // deep blue-violet
    add(W * 0.12, H * 0.2, W * 0.45, 'rgba(50,90,200,0.32)');
    add(W * 0.9, H * 0.25, W * 0.42, 'rgba(105,72,185,0.28)');
    add(W * 0.5, H * 0.4, W * 0.4, 'rgba(18,24,70,0.6)');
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
/** Printer's crop marks in the four corners: the frame of the "page". */
function frameTex() {
  const W = 1920, H = 1080, c = canvas(W, H), g = c.getContext('2d');
  g.strokeStyle = '#ffffff'; g.lineWidth = 2;
  const m = 56, L = 54;
  for (const [x, y, sx, sy] of [[m, m, 1, 1], [W - m, m, -1, 1], [m, H - m, 1, -1], [W - m, H - m, -1, -1]]) {
    g.beginPath(); g.moveTo(x, y + sy * L); g.lineTo(x, y); g.lineTo(x + sx * L, y); g.stroke();
    g.beginPath(); g.arc(x + sx * 18, y + sy * 18, 4, 0, Math.PI * 2); g.stroke();
  }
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

/** Smooth value noise in [0,1] (a few octaves), seeded. */
function makeNoise(R) {
  const G = 64, g = new Float32Array(G * G); for (let i = 0; i < g.length; i++) g[i] = R();
  const at = (x, y) => g[((y % G + G) % G) * G + ((x % G + G) % G)];
  const one = (x, y) => {
    const xi = Math.floor(x), yi = Math.floor(y), xf = x - xi, yf = y - yi;
    const u = xf * xf * (3 - 2 * xf), v = yf * yf * (3 - 2 * yf);
    return lerp(lerp(at(xi, yi), at(xi + 1, yi), u), lerp(at(xi, yi + 1), at(xi + 1, yi + 1), u), v);
  };
  return (x, y) => one(x, y) * 0.55 + one(x * 2.3 + 17, y * 2.3 + 5) * 0.3 + one(x * 5.1 + 3, y * 5.1 + 29) * 0.15;
}
/** A burn map: how late each point burns (green channel, 0 = first), spreading out from (cx, cy) with a ragged edge.
 *  Used as an alphaMap with a rising alphaTest, so the paper is eaten away from the ignition point. */
function burnMap(W, H, cx, cy, aspect, noise, scale) {
  const c = canvas(W, H), g = c.getContext('2d'), img = g.createImageData(W, H);
  const far = Math.max(...[[0, 0], [1, 0], [0, 1], [1, 1]].map(([x, y]) => Math.hypot((x - cx) * aspect, y - cy)));
  for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
    const fx = x / W, fy = y / H, r = Math.hypot((fx - cx) * aspect, fy - cy) / far;
    const n = noise(fx * scale * aspect, fy * scale);
    const v = clamp(0.04 + r * 0.8 + (n - 0.5) * 0.3, 0.02, 0.98);
    const i = (y * W + x) * 4; img.data[i] = img.data[i + 1] = img.data[i + 2] = Math.round(v * 255); img.data[i + 3] = 255;
  }
  g.putImageData(img, 0, 0);
  return tex(c, false);
}
/** The PAST as a place: a dim wall papered with old printed notices, lit from the middle. Low contrast, so it
 *  is a world behind the cards and never competes with them. */
const WALL_W = 2048, WALL_H = 1144;
/** Where the notices hang. Shared by the past wall and the present wall, so the present is the same place. */
function boardLayout(R) {
  const out = [];
  for (let row = 0; row < 4; row++) for (let col = 0; col < 7; col++) {
    const w = 250 + R() * 80, h = 250 + R() * 60;
    out.push({ w, h, x: col * (WALL_W / 7) + (R() - 0.5) * 60 + 20, y: row * (WALL_H / 4) + (R() - 0.5) * 50 + 10, rot: (R() - 0.5) * 0.06 });
  }
  return out;
}
function wallTex(R, layout) {
  const W = WALL_W, H = WALL_H, c = canvas(W, H), g = c.getContext('2d');
  // warm, low key light raking in from the left, like a lamp at the side of an old room
  const base = g.createRadialGradient(W * 0.18, H * 0.3, 60, W * 0.35, H * 0.5, W * 0.85);
  base.addColorStop(0, '#5a3d20'); base.addColorStop(0.45, '#2c1d0f'); base.addColorStop(1, '#0d0804');
  g.fillStyle = base; g.fillRect(0, 0, W, H);
  // old notices pasted edge to edge, each a little tilted, a little lighter or darker
  const ink = (a) => `rgba(239,229,207,${a})`;
  const heads = ['NOTICE', 'BY ORDER', 'HOUSEHOLD RULES', 'EST. 1952', 'THE WAY THINGS ARE', 'PUBLIC NOTICE', 'MIND YOUR MANNERS', 'RULES OF CONDUCT'];
  let hi = 0;
  for (const { w, h, x, y, rot } of layout) {
    g.save(); g.translate(x + w / 2, y + h / 2); g.rotate(rot);
    g.fillStyle = `rgba(210,180,130,${(0.05 + R() * 0.06).toFixed(3)})`; g.fillRect(-w / 2, -h / 2, w, h);
    g.strokeStyle = ink(0.07); g.lineWidth = 2; g.strokeRect(-w / 2 + 10, -h / 2 + 10, w - 20, h - 20);
    g.fillStyle = ink(0.1); g.textAlign = 'center'; g.textBaseline = 'middle';
    g.font = `900 ${26 + Math.round(R() * 14)}px "Playfair Display"`;
    g.fillText(heads[hi++ % heads.length], 0, -h / 2 + 46);
    g.fillRect(-w / 2 + 30, -h / 2 + 72, w - 60, 2);
    // lines of small print, as grey bars
    g.fillStyle = ink(0.06);
    for (let ly = -h / 2 + 92; ly < h / 2 - 24; ly += 15) { const lw = (w - 60) * (0.55 + R() * 0.45); g.fillRect(-w / 2 + 30, ly, lw, 5); }
    g.restore();
  }
  // speckle and soft stains
  for (let i = 0; i < 9000; i++) { g.fillStyle = `rgba(20,12,5,${(R() * 0.25).toFixed(3)})`; g.fillRect(R() * W, R() * H, 1 + R() * 3, 1 + R() * 3); }
  // edges fall off into the dark
  const vg = g.createRadialGradient(W * 0.5, H * 0.48, W * 0.2, W * 0.5, H * 0.5, W * 0.62);
  vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,0.75)');
  g.fillStyle = vg; g.fillRect(0, 0, W, H);
  return tex(c);
}
/** THE PRESENT, same place: the same wall relit in cool daylight from the same side, each old notice now a
 *  clean glass panel with a future-blue hairline. Calm and mid-dark so the white words on the cards read. */
function presentWallTex(layout) {
  const W = WALL_W, H = WALL_H, c = canvas(W, H), g = c.getContext('2d');
  const base = g.createRadialGradient(W * 0.18, H * 0.28, 60, W * 0.35, H * 0.5, W * 0.85);
  base.addColorStop(0, '#3f5f82'); base.addColorStop(0.45, '#18253d'); base.addColorStop(1, '#060a14');
  g.fillStyle = base; g.fillRect(0, 0, W, H);
  for (const { w, h, x, y } of layout) {
    g.save(); g.translate(x + w / 2, y + h / 2);              // squared up: the present hangs straight
    g.fillStyle = 'rgba(159,216,255,0.05)'; g.fillRect(-w / 2, -h / 2, w, h);
    const sh = g.createLinearGradient(-w / 2, -h / 2, w / 2, h / 2);
    sh.addColorStop(0, 'rgba(255,255,255,0.07)'); sh.addColorStop(0.4, 'rgba(255,255,255,0)');
    g.fillStyle = sh; g.fillRect(-w / 2, -h / 2, w, h);
    g.strokeStyle = 'rgba(159,216,255,0.32)'; g.lineWidth = 2; g.strokeRect(-w / 2, -h / 2, w, h);
    g.restore();
  }
  const vg = g.createRadialGradient(W * 0.5, H * 0.48, W * 0.2, W * 0.5, H * 0.5, W * 0.62);
  vg.addColorStop(0, 'rgba(0,0,0,0)'); vg.addColorStop(1, 'rgba(0,0,0,0.6)');
  g.fillStyle = vg; g.fillRect(0, 0, W, H);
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
    this.vortex = new Vortex(this.camera);   // the exit into Thank you: the gold swirl Band → Skit 2 uses (11 Dec)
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

    // THE PAST as a place: a papered wall of old notices. On the click a soft ring of light spreads out from the
    // centre and the old wall gives way behind it to the same wall relit (a soft-edged radial alpha that grows).
    const noise = makeNoise(R);
    const wallGeo = new THREE.PlaneGeometry(36, 20.1);
    const layout = boardLayout(R);
    const hole = (() => {
      const S = 256, c = canvas(S, S), g = c.getContext('2d');
      const grd = g.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2);
      grd.addColorStop(0, '#000'); grd.addColorStop(0.55, '#000'); grd.addColorStop(1, '#fff');
      g.fillStyle = '#fff'; g.fillRect(0, 0, S, S); g.fillStyle = grd; g.fillRect(0, 0, S, S);
      const t = tex(c, false); t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping;
      t.generateMipmaps = false; t.minFilter = THREE.LinearFilter; t.anisotropy = 1;   // no mip blur at large repeats
      return t;
    })();
    this.wall = new THREE.Mesh(wallGeo, new THREE.MeshBasicMaterial({ map: wallTex(R, layout), alphaMap: hole, transparent: true, depthWrite: false, toneMapped: false }));
    // the light that travels with it: a soft annulus riding just outside the opening
    const ringT = (() => {
      const S = 256, c = canvas(S, S), g = c.getContext('2d');
      const grd = g.createRadialGradient(S / 2, S / 2, 0, S / 2, S / 2, S / 2);
      grd.addColorStop(0, 'rgba(255,255,255,0)'); grd.addColorStop(0.5, 'rgba(255,255,255,0)');
      grd.addColorStop(0.78, 'rgba(255,255,255,1)'); grd.addColorStop(1, 'rgba(255,255,255,0)');
      g.fillStyle = grd; g.fillRect(0, 0, S, S);
      return tex(c);
    })();
    this.wallLight = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), basic(ringT, { opacity: 0, blending: THREE.AdditiveBlending }));
    this.wallLight.position.set(0, -0.3, -12.4); this.wallLight.renderOrder = -15;
    // the same wall in the present, waiting behind the old one
    this.wallNow = new THREE.Mesh(wallGeo, new THREE.MeshBasicMaterial({ map: presentWallTex(layout), toneMapped: false }));
    this.wallNow.position.set(0, -0.3, -12.62); this.wallNow.renderOrder = -18; this.scene.add(this.wallNow);
    this.wall.position.set(0, -0.3, -12.5); this.wall.renderOrder = -17;
    this.scene.add(this.wall, this.wallLight);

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
    this.hero.position.set(0, HERO_Y, 0); this.hero.renderOrder = 5;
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
      grp.position.set((x0 + i * (tw + gap)) * TS, TILE_Y, 0.2); grp.scale.setScalar(TS);
      this.scene.add(grp);
      this.tiles.push({ grp, front, back, changed: a !== b });
    }

    // the wall of rule cards
    const cardGeo = new THREE.PlaneGeometry(CARD_W, CARD_H), stampGeo = new THREE.PlaneGeometry(2.3, 2.3 * 220 / 640);
    const flashTex = radial('rgba(255,255,255,1)', 'rgba(255,255,255,0)', 128);
    this.cards = pairs.map(([oldRule, newRole], i) => {
      const grp = new THREE.Group();
      const frontT = cardFront(oldRule, i + 1, R);
      const front = new THREE.Mesh(cardGeo, basic(frontT, { opacity: 0, depthWrite: true }));   // for the entry fade
      const back = new THREE.Mesh(cardGeo, basic(cardBack(newRole), { opacity: 0, depthWrite: true }));
      back.position.z = -0.03; back.renderOrder = 1;          // the new role waits beneath the old paper
      const stamp = new THREE.Mesh(stampGeo, basic(stampTex(R), { opacity: 0 }));
      stamp.position.set((R() - 0.5) * 0.4, (R() - 0.5) * 0.2, 0.02); stamp.rotation.z = -0.2 + (R() - 0.5) * 0.18;
      stamp.renderOrder = 3;
      // the fire starts at the stamp and eats the paper outward from it
      const bm = burnMap(256, 130, (stamp.position.x + CARD_W / 2) / CARD_W, 1 - (stamp.position.y + CARD_H / 2) / CARD_H, CARD_W / CARD_H, noise, 3.2);
      const burn = new THREE.Mesh(cardGeo, new THREE.MeshBasicMaterial({ map: frontT, alphaMap: bm, alphaTest: 1.01, toneMapped: false }));
      const ember = new THREE.Mesh(cardGeo, basic(null, { alphaMap: bm, alphaTest: 1.01, blending: THREE.AdditiveBlending, color: new THREE.Color(2.4, 1.0, 0.3) }));
      ember.position.z = -0.015; ember.renderOrder = 2;
      const flash = new THREE.Sprite(new THREE.SpriteMaterial({ map: flashTex, color: new THREE.Color(1, 0.45, 0.85), transparent: true, opacity: 0,
        depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending, toneMapped: false }));
      flash.renderOrder = 20;
      grp.add(front, back, stamp, burn, ember);
      this.scene.add(grp, flash);
      const [x, y] = SLOTS[i];
      return { grp, front, back, stamp, flash, burn, ember, sx: stamp.position.x, sy: stamp.position.y, x, y, z: -Math.abs(x) * 0.14, ry: -x * 0.045,
        from: { rx: -1.3 + R() * 0.4, ry: (R() - 0.5) * 1.2, rz: (R() - 0.5) * 0.8 }, phase: R() * 6.28, stampRz: stamp.rotation.z };
    });

    // embers: sparks that lift off each card's burning edge
    {
      const per = 46, N = this.cards.length * per, pos = new Float32Array(N * 3), col = new Float32Array(N * 3);
      this.sparks = [];
      this.cards.forEach((c, ci) => {
        const order = FLIP_ORDER.indexOf(ci);
        for (let k = 0; k < per; k++) {
          const a = R() * Math.PI * 2, rr = 0.1 + R() * 0.9;
          const ox = clamp(c.sx + Math.cos(a) * rr * CARD_W * 0.6, -CARD_W / 2, CARD_W / 2);
          const oy = clamp(c.sy + Math.sin(a) * rr * CARD_H * 0.6, -CARD_H / 2, CARD_H / 2);
          this.sparks.push({ c, ox, oy, at: 0.3 + order * 0.22 + 0.22 + rr * BURN * 0.85, life: 0.8 + R() * 0.8,
            vy: 0.5 + R() * 0.9, vx: (R() - 0.5) * 0.5, ph: R() * 6.28 });
        }
      });
      const sg = new THREE.BufferGeometry();
      sg.setAttribute('position', new THREE.BufferAttribute(pos, 3)); sg.setAttribute('color', new THREE.BufferAttribute(col, 3));
      this.sparkPts = new THREE.Points(sg, new THREE.PointsMaterial({ size: 0.075, map: radial('rgba(255,255,255,1)', 'rgba(255,255,255,0)', 64),
        vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false, sizeAttenuation: true }));
      this.sparkPts.frustumCulled = false; this.sparkPts.renderOrder = 12;
      this.scene.add(this.sparkPts);
    }

    // a slow light sweeping over the wall
    this.sheen = new THREE.Mesh(new THREE.PlaneGeometry(4.5, 6), basic(radial('rgba(255,226,170,1)', 'rgba(255,226,170,0)'), { opacity: 0, blending: THREE.AdditiveBlending }));
    this.sheen.position.set(0, 0.2, 0.4); this.sheen.renderOrder = 8;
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
    this.bokeh = Array.from({ length: 4 }, (_, i) => {
      const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: bokT, transparent: true, opacity: 0, depthWrite: false,
        blending: THREE.AdditiveBlending, toneMapped: false, color: new THREE.Color(0.9, 0.65, 0.4) }));
      const sz = 0.4 + R() * 0.8; m.scale.set(sz, sz, 1);
      const side = false;          // all sit high behind the title, none at the edges of the frame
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
    this.rule = new THREE.Mesh(new THREE.PlaneGeometry(7.4 * TS, 0.018), basic(null, { opacity: 0, color: new THREE.Color(0.78, 0.62, 0.39) }));
    this.rule.position.set(0, RULE_Y, 0.2); this.scene.add(this.rule);
    // crop marks and kickers, fixed to the lens like a printed page's frame
    this.frame = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), basic(frameTex(), { opacity: 0, depthTest: false, color: new THREE.Color(0.78, 0.62, 0.39) }));
    this.frame.renderOrder = 800; this.frame.frustumCulled = false; this.camera.add(this.frame);

    this.cine = new Cine(this.ctx.audio, 'skit2', { wet: 0.34 });
  }

  get sound() { return !SHOT && this.ctx.audio.ac.state === 'running'; }

  /* -------------------------------------------------------------- enter */
  enter(from) {
    this.el.style.display = '';
    this.hero.visible = true;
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
        FLIP_ORDER.forEach((c, k) => { const d = 0.3 + k * 0.22; this.cine.impact(d, 0.35); this.cine.tear(d + 0.24, 0.5, 0.12); });
        this.cine.whoosh(WALL_AT, WALL_DUR, -0.6, 0.6, 0.3);
        for (let k = 0; k < this.tiles.length; k++) if (this.tiles[k]) this.cine.tick(TITLE_AT + 0.05 + k * 0.06, this.tiles[k].changed ? 2200 : 3000, 0.06);
        this.cine.impact(TITLE_AT + 0.6, 0.5);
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
    const win = clamp((sw - WALL_AT) / WALL_DUR);   // how far the past has burned away
    const winS = smooth(win);

    // room
    this.bgNew.material.opacity = smooth(invLerp(WALL_AT - 0.5, WALL_AT, sw));   // waits hidden behind the wall
    {
      const wk = clamp((sw - WALL_AT) / WALL_DUR);
      // radius (in wall units) of the opening's outer edge; fully open inside 55 % of it
      const Rad = wk <= 0 ? 0.001 : lerp(0.6, 34, ease.silk(wk)), k = 0.5 / Rad;
      const am = this.wall.material.alphaMap;
      am.repeat.set(36 * k, 20.1 * k); am.offset.set(0.5 - 0.5 * 36 * k, 0.5 - 0.5 * 20.1 * k);
      this.wall.visible = wk < 1;
      this.wall.material.color.setScalar(smooth(invLerp(0.0, 0.7, et)));
      this.wallNow.material.color.setScalar(smooth(invLerp(0.0, 0.7, et)));
      this.wallLight.scale.set(Rad * 2, Rad * 2, 1);
      this.wallLight.material.opacity = wk > 0 && wk < 1 ? Math.sin(wk * Math.PI) * 0.22 : 0;
      this.wallLight.material.color.setRGB(lerp(1.0, 0.62, wk), lerp(0.78, 0.85, wk), lerp(0.5, 1.0, wk));
      this.post.grain = lerp(0.07, 0.03, smooth(wk));        // old film grain in the past, clean in the present
    }
    this.bgOld.material.color.setScalar(smooth(invLerp(0.0, 0.7, et)));
    this.bgNew.material.color.setScalar(1);

    // dust: rises slowly; after the click it goes faster and turns cool blue
    const P = this.dust.geometry.attributes.position, A = P.array, B = this.dustBase, S = this.dustSeed;
    const speed = 0.12 + winS * 0.5;
    for (let i = 0; i < A.length; i += 3) {
      const rise = ((t * speed * (0.5 + S[i])) + S[i + 1] * 11) % 11;
      A[i] = B[i] + Math.sin(t * 0.3 + S[i + 2] * 6.28) * 0.4;
      A[i + 1] = -5.5 + rise;
    }
    P.needsUpdate = true;
    this.dustMat.opacity = smooth(invLerp(0.2, 1.2, et)) * (0.55 + winS * 0.45);
    this.dustMat.color.setRGB(lerp(0.85, 0.85, winS), lerp(0.66, 1.05, winS), lerp(0.42, 1.3, winS));
    this.dustMat.size = 0.07 + winS * 0.03;

    // hero: lands with weight, then on the click the new face punches in over the old
    {
      const k = clamp((et - 0.35) / 0.8), land = ease.land(k);
      const s = lerp(1.5, 1, land) * (1 + Math.sin(clamp((sw - TITLE_AT - 0.1) / 0.5) * Math.PI) * 0.06);
      this.hero.scale.set(s * HS, s * HS, 1);
      this.hero.position.set(0, HERO_Y + Math.sin(t * 0.7) * 0.03, lerp(3, 0, land));
      const on = smooth(k * 2.5);
      const nw = smooth(invLerp(TITLE_AT + 0.1, TITLE_AT + 0.5, sw));
      this.heroOld.material.opacity = on * (1 - nw);
      this.heroNew.material.opacity = on * nw;
    }

    // split-flap: tiles drop in, then flip over in a ripple
    this.tiles.forEach((tl, i) => {
      if (!tl) return;
      const kin = clamp((et - 0.95 - i * 0.05) / 0.45);
      const flip = ease.land(clamp((sw - TITLE_AT - 0.05 - i * 0.06) / 0.55));
      tl.grp.rotation.x = -(1 - ease.silk(kin)) * Math.PI * 0.5 - flip * Math.PI;
      tl.grp.position.y = TILE_Y + Math.sin(t * 0.7 + 0.4) * 0.03;
      tl.grp.position.z = 0.2 + Math.sin(clamp(flip) * Math.PI) * 0.35;
      const op = smooth(kin * 2);
      tl.front.material.opacity = op; tl.back.material.opacity = op;
    });

    // the cards: dealt out of the line; on the click stamped OUTDATED one by one, and each stamp sets its card alight:
    // the old paper burns outward from the stamp, with an ember edge, and the new role is underneath
    this.cards.forEach((c, i) => {
      const kin = clamp((et - 0.05 - i * 0.09) / 0.9), land = ease.land(kin), si = ease.silk(kin);
      const order = FLIP_ORDER.indexOf(i), d = 0.3 + order * 0.22, ig = d + 0.22;
      const stampK = clamp((sw - d) / 0.16);
      const bk = clamp((sw - ig) / BURN), th = ease.silk(bk) * 1.06;
      const bob = Math.sin(t * 0.8 + c.phase) * 0.035;
      const lift = Math.sin(bk * Math.PI) * 0.25 + smooth(bk) * 0.08;
      c.grp.position.set(lerp(0, c.x, si), lerp(0, c.y, land) + bob * si, lerp(2.2, c.z, si) + lift);
      c.grp.rotation.set(lerp(c.from.rx, 0, land) + Math.sin(t * 0.5 + c.phase) * 0.02,
        lerp(c.from.ry, c.ry, land), lerp(c.from.rz, 0, land));
      const sc = lerp(0.25, 1, si) * CS; c.grp.scale.set(sc, sc, 1);
      const op = smooth(kin * 4), lit = sw >= ig;
      c.front.visible = !lit; c.front.material.opacity = op;
      c.burn.material.alphaTest = lit ? Math.max(0.001, th) : 1.01;
      c.back.material.opacity = lit ? 1 : 0;
      c.ember.material.alphaTest = lit && bk < 1 ? Math.max(0.001, th - 0.06) : 1.01;
      c.ember.material.color.setRGB(2.4, 1.0, 0.3).multiplyScalar(1 / Math.max(0.15, th) * (1 - smooth(invLerp(0.85, 1, bk))));
      // stamp slams down (big to small); it is where the fire starts: it flares hot, then goes with the paper
      const sk = ease.land(stampK);
      c.stamp.material.opacity = stampK > 0 ? Math.min(1, stampK * 3) * op * (1 - smooth(invLerp(0.05, 0.3, bk))) : 0;
      const hot = smooth(invLerp(0, 0.12, bk));
      c.stamp.material.color.setRGB(1 + hot * 1.2, 1 + hot * 0.4, 1 + hot * 0.1);
      const ss = lerp(2.2, 1, sk); c.stamp.scale.set(ss, ss, 1);
      c.stamp.rotation.z = c.stampRz + (1 - sk) * 0.25;
      // a small warm flash as it catches
      const fk = clamp((sw - ig) / 0.5);
      c.flash.position.set(c.grp.position.x + c.sx * CS, c.grp.position.y + c.sy * CS, c.grp.position.z + 0.3);
      const fs = lerp(0.8, 3.2, ease.silk(fk)); c.flash.scale.set(fs, fs * 0.7, 1);
      c.flash.material.opacity = fk > 0 && fk < 1 ? (1 - fk) * 0.7 : 0;
      c.flash.material.color.setRGB(2.2, 1.1, 0.45);
    });
    // sparks off the burning edges
    {
      const P = this.sparkPts.geometry.attributes.position, C = this.sparkPts.geometry.attributes.color;
      this.sparks.forEach((s, k) => {
        const age = sw - s.at, c = s.c;
        if (age > 0 && age < s.life) {
          const f = 1 - age / s.life;
          P.setXYZ(k, c.grp.position.x + s.ox * CS + s.vx * age + Math.sin(age * 5 + s.ph) * 0.05, c.grp.position.y + s.oy * CS + s.vy * age + 0.25 * age * age, c.grp.position.z + 0.06);
          C.setXYZ(k, 2.2 * f * f, 0.95 * f * f * f, 0.3 * f * f * f);
        } else C.setXYZ(k, 0, 0, 0);
      });
      P.needsUpdate = true; C.needsUpdate = true;
    }

    // GRAPHIC LAYERS: beams, bokeh, card shadows, hairline, frame. Warm in the past, cool future-blue after the click.
    const warm = smooth(invLerp(0.0, 1.2, et));
    this.beams.forEach((b, i) => {
      b.rotation.z = b.userData.rz + Math.sin(t * 0.17 + i * 1.7) * 0.05;
      b.material.opacity = warm * (0.13 + 0.03 * Math.sin(t * 0.6 + i)) * (1 + winS * 0.25);
      const cool = i === 1 ? [0.82, 0.9, 1.0] : [0.6, 0.76, 1.0];
      b.material.color.setRGB(lerp(1, cool[0], winS), lerp(0.8, cool[1], winS), lerp(0.55, cool[2], winS));
    });
    this.bokeh.forEach((b) => {
      const u = b.userData;
      b.position.set(u.x + Math.sin(t * u.sp + u.ph) * 1.2, u.y + Math.cos(t * u.sp * 0.8 + u.ph) * 0.6, u.z);
      b.material.opacity = warm * u.a * (0.8 + 0.2 * Math.sin(t * 0.9 + u.ph)) * (1 + winS * 0.6);
      const hot = u.hue < 0.5 ? [0.6, 0.82, 1.0] : [0.72, 0.68, 1.0];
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
      this.rule.material.color.setRGB(lerp(0.78, 0.62, winS), lerp(0.62, 0.85, winS), lerp(0.39, 1.0, winS));
      const cam = this.camera, D = 3.95, h = 2 * D * Math.tan(THREE.MathUtils.degToRad(cam.fov / 2));
      this.frame.position.set(0, 0, -D); this.frame.scale.set(h * cam.aspect, h, 1);
      this.frame.material.opacity = smooth(invLerp(1.4, 2.2, et)) * 0.45;
      this.frame.material.color.setRGB(lerp(0.78, 0.62, winS), lerp(0.62, 0.85, winS), lerp(0.39, 1.0, winS));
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
    await this.ctx.anim(0.5, (k) => { this.push = k * 0.5; this.post.exposure = 1 + k * 0.18; }, ease.silk);
    if (this.sound) this.cine.whoosh(0, 1.1, -0.6, 0.8, 0.4);
    // the rule wall swirls down the gold vortex into one star; Thank you lifts its lanterns out of the dark
    const spots = [];
    for (let i = 0; i < 30; i++) {
      const a = i * 2.39996, r = Math.sqrt((i + 0.5) / 30);
      spots.push({ x: Math.cos(a) * r * 0.72, y: Math.sin(a) * r * 0.5 - 0.05, a: 0.8 });
    }
    this._post = { ...this.post };
    const swirl = this.vortex.play(this, { dur: 1.2, color: '#e9c48a' });   // captures the frame (title included) at once
    this.hero.visible = false;                                             // so the live title doesn't sit over the swirl
    await swirl;
    return { spots };
  }
  exit() {
    this.padStop?.(1); this.padStop = null;
    if (this.sound) this.ctx.audio.fade('skit2', 0, 1);
    if (this._post) { Object.assign(this.post, this._post); this._post = null; }
    this.vortex.release(); this.hero.visible = true;
    this.post.exposure = 1; this.push = 0;
    this.endHandoff();
    this.el.style.display = 'none';
  }
}

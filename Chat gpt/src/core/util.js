// Shared helpers. Owned by the integrator: ask before changing.
import * as THREE from 'three';

export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const lerp = (a, b, t) => a + (b - a) * t;
export const invLerp = (a, b, x) => clamp((x - a) / (b - a));
export const smooth = (t) => { t = clamp(t); return t * t * (3 - 2 * t); };
export const smoother = (t) => { t = clamp(t); return t * t * t * (t * (t * 6 - 15) + 10); };
/** Frame-rate independent exponential approach. k ~ 1/seconds. */
export const damp = (cur, target, k, dt) => lerp(cur, target, 1 - Math.exp(-k * dt));

// The show's motion language. Use these, not ad-hoc curves.
export const ease = {
  linear: (t) => t,
  // the house curve: fast departure, long silky arrival (like expo-out but softer)
  silk: (t) => 1 - Math.pow(1 - clamp(t), 3.2),
  // for big camera moves and reveals: slow-in, slow-out
  glide: (t) => { t = clamp(t); return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2; },
  // for objects landing with weight (tiny overshoot)
  land: (t) => { t = clamp(t); const c1 = 1.15, c3 = c1 + 1; return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2); },
  expoIn: (t) => (t <= 0 ? 0 : Math.pow(2, 10 * clamp(t) - 10)),
  expoOut: (t) => (t >= 1 ? 1 : 1 - Math.pow(2, -10 * clamp(t))),
};

/** Seeded PRNG (mulberry32) so every run looks the same. */
export function rng(seed = 1) {
  let a = seed >>> 0;
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Draw text into a canvas texture. Returns { tex, w, h, aspect }. Waits for fonts. */
export function textTexture(lines, {
  font = '600 120px "Playfair Display"', color = '#f3e7cf', lineHeight = 1.15, pad = 24,
  align = 'center', letterSpacing = 0, shadow = null, maxWidth = 4096,
} = {}) {
  lines = Array.isArray(lines) ? lines : [lines];
  const c = document.createElement('canvas');
  const g = c.getContext('2d');
  g.font = font;
  const size = parseFloat(font.match(/(\d+(?:\.\d+)?)px/)[1]);
  const widths = lines.map((l) => g.measureText(l).width + letterSpacing * l.length);
  const w = Math.min(maxWidth, Math.ceil(Math.max(...widths) + pad * 2));
  const h = Math.ceil(size * lineHeight * lines.length + pad * 2);
  c.width = w; c.height = h;
  g.font = font; g.fillStyle = color; g.textBaseline = 'middle'; g.textAlign = align;
  if ('letterSpacing' in g) g.letterSpacing = letterSpacing + 'px';
  if (shadow) { g.shadowColor = shadow.color; g.shadowBlur = shadow.blur; }
  lines.forEach((l, i) => {
    const x = align === 'center' ? w / 2 : align === 'right' ? w - pad : pad;
    g.fillText(l, x, pad + size * lineHeight * (i + 0.5));
  });
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return { tex, w, h, aspect: w / h, canvas: c };
}

/**
 * Sample N points that fill the shape of some text. Returns Float32Array [x,y, x,y ...]
 * in units where the text's width = `width`, centred on 0,0 (y up).
 */
export function sampleText(lines, count, { font = '900 220px "Playfair Display"', width = 10, seed = 7, lineHeight = 1.0 } = {}) {
  const { canvas } = textTexture(lines, { font, color: '#fff', pad: 8, lineHeight });
  const g = canvas.getContext('2d');
  const { width: W, height: H } = canvas;
  const data = g.getImageData(0, 0, W, H).data;
  const inside = [];
  const step = Math.max(1, Math.floor(Math.sqrt((W * H) / (count * 6))));
  for (let y = 0; y < H; y += step) for (let x = 0; x < W; x += step) if (data[(y * W + x) * 4 + 3] > 128) inside.push(x, y);
  const r = rng(seed); const out = new Float32Array(count * 2); const n = inside.length / 2;
  const s = width / W;
  for (let i = 0; i < count; i++) {
    const k = Math.floor(r() * n) * 2;
    out[i * 2] = (inside[k] + (r() - 0.5) * step - W / 2) * s;
    out[i * 2 + 1] = -(inside[k + 1] + (r() - 0.5) * step - H / 2) * s;
  }
  return out;
}

/** Full-screen quad helpers for sections that composite textures in screen space. */
export function screenQuad(material) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
  m.frustumCulled = false;
  return m;
}

/** Cover-fit UV scale/offset for a texture of aspect `ta` on a screen of aspect `sa`. */
export function coverUV(ta, sa) {
  return ta > sa ? { sx: sa / ta, sy: 1, ox: (1 - sa / ta) / 2, oy: 0 } : { sx: 1, sy: ta / sa, ox: 0, oy: (1 - ta / sa) / 2 };
}

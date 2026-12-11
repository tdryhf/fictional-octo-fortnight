// ROLE PLAY: the labels people stick on you.
// The Thought's illuminated text frame becomes a field of hanging social expectations. The labels
// part around the live scene; during the performance, the strings release and the labels fall away.
//
// Leaving, the fallen labels spiral in, turn gloss black and fuse into a spinning vinyl record
// with a bronze centre label, which is exactly where the band section picks up.
//
// Steps: 0 shatter into labels · 1 the curtain parts, the title in the spotlight · 2 the labels
// fall (hold while the scene is performed). Every frame is a pure function of (step, seconds
// into the step), so going back, jumping and screenshots all land on the same pictures.
import * as THREE from 'three';
import { Section } from '../../core/section.js';
import { clamp, lerp, ease, smooth, smoother, rng, screenQuad, textTexture } from '../../core/util.js';
import { NOISE, FRAME, needsDecode } from '../totd/glsl.js';
import { Sfx } from '../totd/sfx.js';

const FOV = 35, DZ = 10;
const COLS = 6, ROWS = 6, N = COLS * ROWS;
const LABEL_ASPECT = 2.56;                       // a luggage tag, 512 x 200
const STAGE_Z = -2.6, FLOOR = -3.15;
const RPM = 33.3, VINYL_FRAC = 0.7, LABEL_FRAC = 0.34;   // record = 70% of screen height
const RINGS = [{ r: 0.9, n: 16 }, { r: 0.72, n: 12 }, { r: 0.54, n: 8 }];   // 36 slots
const SNAP_ORDER = [2, 3, 1, 4, 0, 5];           // which column's strings snap first
const FLIP = 1.35;                               // seconds for one tile to flip into a label
const LEAVE = 1.45;

const seg = (t, a, b) => clamp((t - a) / (b - a));
// Minimum-jerk quintic: zero velocity and acceleration at both ends for a soft, settled draw.
const curtainEase = (t) => {
  const x = clamp(t);
  return x * x * x * (10 + x * (-15 + 6 * x));
};
const lin = (hex) => new THREE.Color(hex);
const AY = new THREE.Vector3(0, 1, 0), AX = new THREE.Vector3(1, 0, 0), AZ = new THREE.Vector3(0, 0, 1);

// ---------------------------------------------------------------------------------- shaders
const QUAD_VS = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }';
const MESH_VS = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position, 1.0); }';
const WORLD_VS = /* glsl */`
varying vec2 vUv; varying vec3 vW; varying vec3 vN;
void main(){ vUv = uv; vec4 w = modelMatrix*vec4(position, 1.0); vW = w.xyz; vN = normalize(mat3(modelMatrix)*normal);
  gl_Position = projectionMatrix*viewMatrix*w; }`;

const LABEL_VS = /* glsl */`
attribute vec4 aTile; attribute vec4 aInfo; attribute vec2 aDyn;
varying vec2 vUv; varying vec3 vN; varying vec3 vW; varying vec4 vTile; varying vec4 vInfo; varying vec2 vDyn;
void main(){
  vUv = uv; vTile = aTile; vInfo = aInfo; vDyn = aDyn;
  vec3 p = position;
  float b = aDyn.y;                                  // paper bending while it flies or falls
  p.z += b*0.6*(p.x*p.x - 0.083);
  vec3 n = normalize(vec3(-b*1.2*p.x, 0.0, 1.0));
  mat4 m = modelMatrix*instanceMatrix;
  vec4 w = m*vec4(p, 1.0); vW = w.xyz;
  vN = normalize(mat3(m)*n);
  gl_Position = projectionMatrix*viewMatrix*w;
}`;

const LABEL_FS = /* glsl */`
uniform sampler2D tFrame; uniform sampler2D tAtlas;
uniform float uFrameOn, uDecode, uT, uLight, uSpotI;
uniform vec2 uTilePx;
uniform vec3 uKeyDir, uKeyCol, uAmb, uSpotPos, uSpotDir, uSpotCol, uCam;
uniform vec3 uP0, uP1, uP2, uP3, uInk, uCrack;
varying vec2 vUv; varying vec3 vN; varying vec3 vW; varying vec4 vTile; varying vec4 vInfo; varying vec2 vDyn;
${NOISE}
${FRAME}
void main(){
  bool front = gl_FrontFacing;
  vec3 N = normalize(vN); if (!front) N = -N;
  vec3 col;
  if (front && uFrameOn > 0.5) {
    // the piece of the previous frame this tile carries; unlit so the first frame is exact
    col = frameColor(tFrame, mix(vTile.xy, vTile.zw, vUv), uDecode);
    col *= mix(0.25, 1.0, clamp(N.z, 0.0, 1.0));
    float d = min(min(vUv.x, 1.0 - vUv.x)*uTilePx.x, min(vUv.y, 1.0 - vUv.y)*uTilePx.y);
    float k = clamp((uT - vInfo.w)/0.22, 0.0, 1.0);
    float burn = k*(1.0 - smoothstep(0.0, 3.0, d)) + k*0.15*(1.0 - smoothstep(0.0, 14.0, d));
    col = mix(col, col*0.2, k*(1.0 - smoothstep(0.0, 1.2, d)));
    float paperHere = smoothstep(0.06, 0.35, dot(col, vec3(0.3, 0.59, 0.11)));
    col += uCrack*burn*paperHere*(1.0 - smoothstep(0.6, 1.0, (uT - vInfo.w)/1.2));
  } else {
    vec2 u = vUv; if (!front) u.x = 1.0 - u.x;
    float cell = floor(vInfo.x + 0.5);   // varyings are not exact: snap to the cell
    vec2 cuv = vec2((mod(cell, 4.0) + u.x)/4.0, 1.0 - (floor(cell/4.0) + 1.0 - u.y)/4.0);
    float ink = texture2D(tAtlas, cuv).a;
    float t = floor(vInfo.y + 0.5);
    vec3 paper = t < 0.5 ? uP0 : t < 1.5 ? uP1 : t < 2.5 ? uP2 : uP3;
    float seed = vInfo.z*91.7;
    paper *= 0.9 + 0.1*fbm(u*vec2(26.0, 10.0) + seed) + 0.04*(vnoise(u*vec2(180.0, 70.0) + seed) - 0.5);
    float e = min(min(u.x, 1.0 - u.x)*${LABEL_ASPECT.toFixed(2)}, min(u.y, 1.0 - u.y));
    paper *= mix(0.72, 1.0, smoothstep(0.0, 0.07 + 0.04*fbm(u*9.0 + seed), e));
    col = mix(paper, uInk, ink*0.93);
    // light: a soft warm key, low ambient, and the stage lamp's cone
    vec3 L = normalize(uKeyDir);
    float spot = smoothstep(0.86, 0.95, dot(normalize(vW - uSpotPos), uSpotDir));
    vec3 lit = uAmb + uKeyCol*max(dot(N, L), 0.0) + uSpotCol*uSpotI*spot*max(dot(N, normalize(uSpotPos - vW)), 0.0)*1.4;
    col *= lit*uLight;
  }
  // turning into vinyl: gloss black with a moving sheen
  vec3 V = normalize(uCam - vW);
  float sh = pow(max(dot(reflect(-normalize(uKeyDir), N), V), 0.0), 24.0);
  vec3 black = vec3(0.011, 0.010, 0.009) + vec3(0.09, 0.085, 0.08)*sh;
  col = mix(col, black, vDyn.x);
  gl_FragColor = vec4(col, 1.0);
}`;

const BACK_FS = /* glsl */`
uniform vec3 uBg, uGlowCol; uniform float uGlow, uAspect; uniform vec2 uGlowPos; varying vec2 vUv;
${NOISE}
void main(){
  vec2 p = vUv - uGlowPos; p.x *= uAspect;
  float g = exp(-dot(p, p)*3.2);
  float haze = 0.6 + 0.4*fbm(vUv*vec2(3.0*uAspect, 3.0));
  gl_FragColor = vec4(uBg + uGlowCol*g*haze*uGlow, 1.0);
}`;

const FLOOR_FS = /* glsl */`
uniform vec3 uWood, uSpotCol, uFog, uCam; uniform vec2 uPool; uniform float uPoolR, uI, uLight;
varying vec2 vUv; varying vec3 vW; varying vec3 vN;
${NOISE}
void main(){
  float pw = 0.62; float id = floor(vW.x/pw); float f = fract(vW.x/pw);
  float seamL = smoothstep(0.0, 0.025, f)*smoothstep(1.0, 0.975, f);
  float grain = fbm(vec2(vW.x*5.0, vW.z*0.55 + id*13.7));
  float tone = 0.8 + 0.4*fract(sin(id*91.3)*4375.5);
  vec3 wood = uWood*tone*(0.7 + 0.55*grain)*mix(0.45, 1.0, seamL);
  float d = length(vW.xz - uPool)/uPoolR;
  float pool = exp(-d*d*2.0);
  vec3 col = wood*(vec3(0.05) + uSpotCol*pool*1.8*uI)*uLight;
  float dist = length(vW - uCam);
  col = mix(col, uFog, smoothstep(12.0, 26.0, dist));
  gl_FragColor = vec4(col, 1.0);
}`;

const CONE_VS = /* glsl */`
uniform float uLen; varying vec3 vN; varying vec3 vW; varying float vH;
void main(){ vH = position.y/uLen + 0.5; vec4 w = modelMatrix*vec4(position, 1.0); vW = w.xyz;
  vN = normalize(mat3(modelMatrix)*normal); gl_Position = projectionMatrix*viewMatrix*w; }`;
const CONE_FS = /* glsl */`
uniform vec3 uCol, uCam; uniform float uI; varying vec3 vN; varying vec3 vW; varying float vH;
void main(){
  float f = abs(dot(normalize(vN), normalize(uCam - vW)));
  float a = pow(f, 2.2)*mix(0.15, 1.0, vH*vH)*smoothstep(0.0, 0.12, vH)*uI;
  gl_FragColor = vec4(uCol*a, 1.0);
}`;

const DUST_VS = /* glsl */`
attribute vec3 aSeed; uniform float uTime, uPx, uLen; uniform vec3 uTop, uAxis;
varying float vB;
void main(){
  float h = fract(aSeed.x + uTime*0.012*(0.5 + aSeed.y));
  float r = 2.3*h*sqrt(aSeed.z);
  float a = aSeed.y*6.2831 + uTime*0.05;
  vec3 side = normalize(cross(uAxis, vec3(0.0, 0.0, 1.0)));
  vec3 up = cross(side, uAxis);
  vec3 p = uTop + uAxis*(h*uLen) + side*cos(a)*r + up*sin(a)*r;
  p.x += sin(uTime*0.3 + aSeed.x*20.0)*0.08;
  vB = (0.4 + 0.6*fract(aSeed.z*13.1))*smoothstep(0.02, 0.2, h)*smoothstep(1.0, 0.7, h);
  vec4 mv = viewMatrix*vec4(p, 1.0);
  gl_PointSize = uPx*(1.0 + 1.5*fract(aSeed.x*7.7))*(6.0/-mv.z);
  gl_Position = projectionMatrix*mv;
}`;
const DUST_FS = /* glsl */`
uniform vec3 uCol; uniform float uI; varying float vB;
void main(){ vec2 c = gl_PointCoord - 0.5; float a = smoothstep(0.5, 0.1, length(c));
  gl_FragColor = vec4(uCol*a*vB*uI, 1.0); }`;

const TEXT_FS = /* glsl */`
uniform sampler2D tText; uniform vec3 uColA, uColB; uniform float uVis, uLit, uWipe; varying vec2 vUv;
void main(){
  float a = texture2D(tText, vUv).a;
  float m = clamp((uWipe*1.3 - vUv.x)/0.3, 0.0, 1.0);
  vec3 col = mix(uColB, uColA, smoothstep(0.2, 0.8, vUv.y))*(0.03 + 0.97*uLit);
  gl_FragColor = vec4(col, a*uVis*m);
}`;

const GOLD_FS = /* glsl */`
uniform vec3 uCol; uniform float uOp, uAmp, uPhase, uPx, uH; varying vec2 vUv;
void main(){
  float x = vUv.x, y = (vUv.y - 0.5)*uH;
  float d = abs(y - uAmp*sin(3.14159265*x)*sin(uPhase));
  float core = 1.0 - smoothstep(uPx*0.8, uPx*1.8, d);
  float halo = exp(-d*d/(2.0*pow(uPx*4.0, 2.0)))*0.22;
  float ends = smoothstep(0.0, 0.03, x)*smoothstep(1.0, 0.97, x);
  gl_FragColor = vec4(uCol*(core + halo)*uOp*ends, 1.0);
}`;

const DISC_FS = /* glsl */`
uniform sampler2D tLabel; uniform float uAngle, uOpacity, uLabelK, uLabelR; uniform vec3 uBg; varying vec2 vUv;
${NOISE}
void main(){
  vec2 p = vUv*2.0 - 1.0; float r = length(p);
  float edge = 1.0 - smoothstep(0.994, 1.0, r);
  if (edge <= 0.0) discard;
  float a = atan(p.y, p.x);
  float g = 0.5 + 0.5*sin(r*820.0);
  vec3 col = vec3(0.010, 0.0095, 0.009) + g*0.005;
  float gaps = smoothstep(0.004, 0.0, abs(r - 0.62)) + smoothstep(0.004, 0.0, abs(r - 0.79)) + smoothstep(0.003, 0.0, abs(r - 0.5));
  col += gaps*0.012;
  float sheen = pow(max(cos(a - 0.85), 0.0), 26.0) + pow(max(cos(a - 0.85 - 3.14159), 0.0), 26.0)*0.7;
  col += sheen*vec3(0.12, 0.11, 0.095)*(0.55 + 0.45*g)*smoothstep(uLabelR, uLabelR + 0.08, r);
  col += smoothstep(0.97, 0.993, r)*0.045;
  float c = cos(-uAngle), s = sin(-uAngle);
  vec2 q = vec2(c*p.x - s*p.y, s*p.x + c*p.y);
  col += step(0.9975, hash1(floor(q*160.0)))*0.04*step(uLabelR + 0.02, r);
  float lr = uLabelR*uLabelK;
  if (r < lr) {
    vec2 luv = q/(2.0*uLabelR) + 0.5;
    vec3 lab = texture2D(tLabel, luv).rgb;
    col = mix(col, lab, smoothstep(lr, lr - 0.006, r));
  }
  col = mix(col, uBg, smoothstep(0.024, 0.02, r));          // spindle hole
  gl_FragColor = vec4(col, uOpacity*edge);
}`;

// ---------------------------------------------------------------------------------- textures
/** fillText, but draws "→" as a path: the label font has no arrow glyph. */
function drawLine(g, text, x, y, size) {
  if (!text.includes('→')) { g.fillText(text, x, y); return; }
  const parts = text.split('→').map((p) => p.trim());
  const aw = size * 0.78, gap = size * 0.18;
  const ws = parts.map((p) => (p ? g.measureText(p).width : 0));
  const total = ws.reduce((a, b) => a + b, 0) + (parts.length - 1) * (aw + gap * 2);
  let cx = x - total / 2;
  g.save(); g.textAlign = 'left';
  parts.forEach((p, i) => {
    if (p) g.fillText(p, cx, y);
    cx += ws[i];
    if (i < parts.length - 1) {
      const ax = cx + gap, h = size * 0.13;
      g.fillRect(ax, y - h / 2, aw * 0.72, h);
      g.beginPath(); g.moveTo(ax + aw, y); g.lineTo(ax + aw * 0.55, y - size * 0.3); g.lineTo(ax + aw * 0.55, y + size * 0.3); g.closePath(); g.fill();
      cx += aw + gap * 2;
    }
  });
  g.restore();
}

function buildAtlas(labels) {
  const CWd = 512, CHt = 200;
  const c = document.createElement('canvas'); c.width = CWd * 4; c.height = CHt * 4;
  const g = c.getContext('2d');
  g.fillStyle = '#fff'; g.strokeStyle = '#fff'; g.textAlign = 'center'; g.textBaseline = 'middle';
  [...labels.slice(0, 15), ...Array(Math.max(0, 15 - labels.length)).fill(null), ''].forEach((txt, i) => {
    if (txt === null) return;
    const ox = (i % 4) * CWd, oy = Math.floor(i / 4) * CHt;
    g.save(); g.translate(ox, oy);
    g.globalAlpha = 0.85; g.lineWidth = 3; g.strokeRect(14, 14, CWd - 28, CHt - 28);
    g.globalAlpha = 0.45; g.lineWidth = 1.5; g.strokeRect(22, 22, CWd - 44, CHt - 44);
    g.globalAlpha = 1; g.lineWidth = 4; g.beginPath(); g.arc(CWd / 2, 40, 9, 0, Math.PI * 2); g.stroke();
    // one or two balanced lines, as large as fits
    if (!txt) { g.restore(); return; }
    const words = txt.split(' ');
    let lines = [txt];
    g.font = '400 84px "Anton"';
    if (words.length > 1 && g.measureText(txt).width > 420) {
      let best = null;
      for (let k = 1; k < words.length; k++) {
        const a = words.slice(0, k).join(' '), b = words.slice(k).join(' ');
        const w = Math.max(g.measureText(a).width, g.measureText(b).width);
        if (!best || w < best.w) best = { w, l: [a, b] };
      }
      lines = best.l;
    }
    let size = lines.length === 1 ? 92 : 66;
    g.font = `400 ${size}px "Anton"`;
    const widest = Math.max(...lines.map((l) => g.measureText(l).width));
    if (widest > 450) { size = Math.floor(size * 450 / widest); g.font = `400 ${size}px "Anton"`; }
    if ('letterSpacing' in g) g.letterSpacing = '2px';
    const cy = lines.length === 1 ? 117 : 120, lh = size * 1.0;
    lines.forEach((l, k) => drawLine(g, l, CWd / 2, cy + (k - (lines.length - 1) / 2) * lh, size));
    g.restore();
  });
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.NoColorSpace; t.anisotropy = 8; t.generateMipmaps = true;
  t.minFilter = THREE.LinearMipmapLinearFilter;
  return t;
}

function vinylLabel() {
  const S = 1024, c = document.createElement('canvas'); c.width = S; c.height = S;
  const g = c.getContext('2d'); const m = S / 2;
  const grd = g.createRadialGradient(m, m * 0.85, 40, m, m, m);
  grd.addColorStop(0, '#e2bd84'); grd.addColorStop(0.6, '#c79f63'); grd.addColorStop(1, '#8e6a3a');
  g.fillStyle = grd; g.beginPath(); g.arc(m, m, m, 0, Math.PI * 2); g.fill();
  g.strokeStyle = 'rgba(23,18,13,0.55)'; g.lineWidth = 3;
  [0.94, 0.9].forEach((r) => { g.beginPath(); g.arc(m, m, m * r, 0, Math.PI * 2); g.stroke(); });
  g.fillStyle = '#17120d'; g.textAlign = 'center'; g.textBaseline = 'middle';
  if ('letterSpacing' in g) g.letterSpacing = '10px';
  g.font = '700 44px "Space Mono"'; g.fillText('SIDE A', m, m - 300);
  if ('letterSpacing' in g) g.letterSpacing = '0px';
  g.font = '900 150px "Playfair Display"'; g.fillText('CLASS 8I', m, m - 140);
  g.fillRect(m - 180, m - 40, 360, 4);
  if ('letterSpacing' in g) g.letterSpacing = '8px';
  g.font = '700 40px "Space Mono"'; g.fillText('33 1/3 RPM', m, m + 230);
  g.font = '400 30px "Space Mono"'; g.fillText('ASSEMBLY · 11 · 12 · 2026', m, m + 300);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return t;
}

/** Direct section jumps have no previous frame: draw a small likeness of the Thought's portal. */
function standInFrame(w, h) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  const g = c.getContext('2d');
  const bg = g.createRadialGradient(w / 2, h / 2, 0, w / 2, h / 2, w * .6);
  bg.addColorStop(0, '#402154'); bg.addColorStop(.55, '#171127'); bg.addColorStop(1, '#080914');
  g.fillStyle = bg; g.fillRect(0, 0, w, h);
  const sw = h * 0.78 * Math.SQRT2, sh = h * 0.78;
  g.strokeStyle = '#d39cff'; g.lineWidth = Math.max(2, h * .009); g.strokeRect((w - sw) / 2, (h - sh) / 2, sw, sh);
  g.strokeStyle = '#79dcff'; g.lineWidth = Math.max(1, h * .003);
  g.strokeRect((w - sw * .91) / 2, (h - sh * .9) / 2, sw * .91, sh * .9);
  g.fillStyle = '#f9f3ff'; g.textAlign = 'center'; g.textBaseline = 'middle';
  g.font = `700 ${Math.round(h * 0.078)}px Inter, sans-serif`;
  g.fillText('You are more than', w / 2, h * .46);
  g.fillText("anyone's first impression.", w / 2, h * .56);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace;
  return t;
}

function curtainPoint(u, v, width, height) {
  const fold = u * Math.PI * 20 + 0.16 * Math.sin(v * Math.PI * 2.4) + 0.055 * Math.sin(u * Math.PI * 6);
  const pleat = Math.cos(fold), secondary = Math.cos(fold * 2.03 + v * Math.PI * 1.6);
  const belly = Math.pow(1 - v, 1.7);
  const x = u * width + 0.035 * Math.sin(v * Math.PI * 2 + fold * 0.16) * Math.sin(u * Math.PI) ** 2;
  const y = -3.04 + v * height + (0.035 * pleat + 0.012 * secondary + 0.035 * Math.sin(u * Math.PI * 4)) * belly;
  const z = 0.34 * pleat + 0.064 * secondary + 0.03 * Math.sin(v * Math.PI * 3 + fold * 0.48);
  return new THREE.Vector3(x, y, z);
}

/** Closed, double skinned velvet with deep, irregular pleats and real edge thickness. */
function curtainGeometry(width = 4.8, height = 5.95) {
  const cols = 128, rows = 48, half = 0.022, count = (cols + 1) * (rows + 1);
  const front = new Array(count), back = new Array(count), uv = new Array(count);
  for (let y = 0; y <= rows; y++) for (let x = 0; x <= cols; x++) {
    const u = x / cols, v = y / rows, i = y * (cols + 1) + x;
    const du = 1 / (cols * 2), dv = 1 / (rows * 2);
    const pu = curtainPoint(Math.min(1, u + du), v, width, height).sub(curtainPoint(Math.max(0, u - du), v, width, height));
    const pv = curtainPoint(u, Math.min(1, v + dv), width, height).sub(curtainPoint(u, Math.max(0, v - dv), width, height));
    const normal = pu.cross(pv).normalize(), p = curtainPoint(u, v, width, height);
    front[i] = p.clone().addScaledVector(normal, half);
    back[i] = p.clone().addScaledVector(normal, -half);
    uv[i] = [u, v];
  }

  const positions = [], uvs = [], clothUvs = [], frontIndices = [], backIndices = [], sideIndices = [];
  for (const p of front) positions.push(p.x, p.y, p.z);
  for (const p of back) positions.push(p.x, p.y, p.z);
  for (const q of uv) { uvs.push(q[0], q[1]); clothUvs.push(q[0], q[1]); }
  for (const q of uv) { uvs.push(1 - q[0], q[1]); clothUvs.push(q[0], q[1]); } // mirrored lining, shared cloth coordinates
  const backStart = count;
  for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
    const a = y * (cols + 1) + x, b = a + 1, c = a + cols + 1, d = c + 1;
    frontIndices.push(a, b, c, b, d, c);
    backIndices.push(backStart + a, backStart + c, backStart + b, backStart + b, backStart + c, backStart + d);
  }
  const addEdge = (a, b) => {
    const base = positions.length / 3;
    [front[a], front[b], back[a], back[b]].forEach((p) => positions.push(p.x, p.y, p.z));
    [uv[a], uv[b], uv[a], uv[b]].forEach((q) => uvs.push(q[0], q[1]));
    [uv[a], uv[b], uv[a], uv[b]].forEach((q) => clothUvs.push(q[0], q[1]));
    sideIndices.push(base, base + 1, base + 2, base + 1, base + 3, base + 2);
  };
  for (let x = 0; x < cols; x++) {
    addEdge(x, x + 1);                                             // header
    addEdge(rows * (cols + 1) + x + 1, rows * (cols + 1) + x);   // weighted hem
  }
  for (let y = 0; y < rows; y++) {
    addEdge((y + 1) * (cols + 1), y * (cols + 1));
    addEdge(y * (cols + 1) + cols, (y + 1) * (cols + 1) + cols);
  }

  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  g.setAttribute('aCurtainUV', new THREE.Float32BufferAttribute(clothUvs, 2));
  g.setIndex([...frontIndices, ...backIndices, ...sideIndices]);
  g.addGroup(0, frontIndices.length, 0);
  g.addGroup(frontIndices.length, backIndices.length, 1);
  g.addGroup(frontIndices.length + backIndices.length, sideIndices.length, 0);
  g.computeVertexNormals(); g.computeBoundingBox(); g.computeBoundingSphere();
  return g;
}

function velvetTexture() {
  const S = 512, c = document.createElement('canvas'); c.width = c.height = S;
  const g = c.getContext('2d'), r = rng(6208);
  g.fillStyle = '#808080'; g.fillRect(0, 0, S, S);
  // Fine directional nap breaks up broad highlights without reading as a printed pattern.
  for (let i = 0; i < 9500; i++) {
    const v = 112 + Math.floor(r() * 33), a = 0.025 + r() * 0.09;
    g.strokeStyle = `rgba(${v},${v},${v},${a})`; g.lineWidth = 0.25 + r() * 0.8;
    const x = r() * S, y = r() * S, h = 3 + r() * 42;
    g.beginPath(); g.moveTo(x, y); g.lineTo(x + (r() - 0.5) * 1.8, y + h); g.stroke();
  }
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.NoColorSpace;
  t.wrapS = t.wrapT = THREE.RepeatWrapping; t.repeat.set(2.5, 1.6); t.anisotropy = 8;
  return t;
}

function velvetMaterial(color, sheenColor, map, phase) {
  const time = { value: 0 }, motion = { value: 0.12 }, offset = { value: phase }, opacity = { value: 1 };
  const material = new THREE.MeshPhysicalMaterial({
    color, roughness: 0.8, metalness: 0.025, sheen: 0.92, sheenRoughness: 0.58,
    sheenColor, clearcoat: 0.08, clearcoatRoughness: 0.78,
    bumpMap: map, bumpScale: 0.014, side: THREE.DoubleSide, transparent: true, depthWrite: true,
  });
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uCurtainTime = time; shader.uniforms.uCurtainMotion = motion;
    shader.uniforms.uCurtainPhase = offset; shader.uniforms.uCurtainOpacity = opacity;
    shader.vertexShader = shader.vertexShader.replace('#include <common>', `#include <common>
      uniform float uCurtainTime; uniform float uCurtainMotion; uniform float uCurtainPhase;
      attribute vec2 aCurtainUV;`);
    shader.vertexShader = shader.vertexShader.replace('#include <beginnormal_vertex>', `#include <beginnormal_vertex>
      float curtainPhaseANormal = uCurtainTime*0.72 + aCurtainUV.x*5.4 + aCurtainUV.y*2.6 + uCurtainPhase;
      float curtainPhaseBNormal = uCurtainTime*0.43 - aCurtainUV.x*2.7 + aCurtainUV.y*4.1 + uCurtainPhase*1.7;
      float curtainMaskNormal = sin(aCurtainUV.y*3.14159265);
      // A 10-by-10 amplitude sweep selected these waves within displacement and acceleration bounds.
      float curtainBaseNormal = 0.100*sin(curtainPhaseANormal) + 0.026*sin(curtainPhaseBNormal);
      float curtainDu = curtainMaskNormal*(0.54*cos(curtainPhaseANormal) - 0.0702*cos(curtainPhaseBNormal));
      float curtainDv = 3.14159265*cos(aCurtainUV.y*3.14159265)*curtainBaseNormal
        + curtainMaskNormal*(0.26*cos(curtainPhaseANormal) + 0.1066*cos(curtainPhaseBNormal));
      float curtainFace = sign(objectNormal.z);
      objectNormal.xy += curtainFace*uCurtainMotion*vec2(-curtainDu/4.8, -curtainDv/5.95);`);
    shader.vertexShader = shader.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
      float curtainPhaseA = uCurtainTime*0.72 + aCurtainUV.x*5.4 + aCurtainUV.y*2.6 + uCurtainPhase;
      float curtainPhaseB = uCurtainTime*0.43 - aCurtainUV.x*2.7 + aCurtainUV.y*4.1 + uCurtainPhase*1.7;
      float curtainMask = sin(aCurtainUV.y*3.14159265);
      transformed.z += uCurtainMotion*curtainMask*(0.100*sin(curtainPhaseA) + 0.026*sin(curtainPhaseB));
      transformed.x += uCurtainMotion*0.012*(cos(curtainPhaseA) - 0.35*sin(curtainPhaseB))*curtainMask;`);
    shader.fragmentShader = shader.fragmentShader.replace('#include <common>', `#include <common>
      uniform float uCurtainOpacity;`);
    shader.fragmentShader = shader.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
      diffuseColor.a *= uCurtainOpacity;`);
  };
  material.customProgramCacheKey = () => 'roleplay-volumetric-velvet-v2';
  return { material, time, motion, opacity };
}

function curtainDepthMaterial({ time, motion, offset }) {
  const material = new THREE.MeshDepthMaterial({ depthPacking: THREE.RGBADepthPacking, side: THREE.DoubleSide });
  material.onBeforeCompile = (shader) => {
    shader.uniforms.uCurtainTime = time; shader.uniforms.uCurtainMotion = motion; shader.uniforms.uCurtainPhase = offset;
    shader.vertexShader = shader.vertexShader.replace('#include <common>', `#include <common>
      uniform float uCurtainTime; uniform float uCurtainMotion; uniform float uCurtainPhase;
      attribute vec2 aCurtainUV;`);
    shader.vertexShader = shader.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
      float curtainPhaseA = uCurtainTime*0.72 + aCurtainUV.x*5.4 + aCurtainUV.y*2.6 + uCurtainPhase;
      float curtainPhaseB = uCurtainTime*0.43 - aCurtainUV.x*2.7 + aCurtainUV.y*4.1 + uCurtainPhase*1.7;
      float curtainMask = sin(aCurtainUV.y*3.14159265);
      transformed.z += uCurtainMotion*curtainMask*(0.100*sin(curtainPhaseA) + 0.026*sin(curtainPhaseB));
      transformed.x += uCurtainMotion*0.012*(cos(curtainPhaseA) - 0.35*sin(curtainPhaseB))*curtainMask;`);
  };
  material.customProgramCacheKey = () => 'roleplay-curtain-depth-v1';
  return material;
}

function archCurve(radius, baseY, rise, z) {
  const points = [];
  for (let i = 0; i <= 64; i++) {
    const u = i / 64;
    points.push(new THREE.Vector3((u * 2 - 1) * radius, baseY + rise * Math.pow(Math.sin(Math.PI * u), 0.82), z));
  }
  return new THREE.CatmullRomCurve3(points);
}

// ---------------------------------------------------------------------------------- section
export default class Roleplay extends Section {
  static id = 'roleplay';
  static title = 'Role Play';

  constructor(ctx) {
    super(ctx);
    this.steps = 3;
    this.post = { toneMap: 0, bloom: 0, bloomThreshold: 0.8, bloomRadius: 0.6, vignette: 0, grain: 0.03 };
    this.camera.fov = FOV; this.camera.near = 0.1; this.camera.far = 200; this.camera.updateProjectionMatrix();
    this.sfx = new Sfx(ctx.audio, 'roleplay', 2.9);   // level-matched to the show (about -22 dB RMS)
    this.stepT = 0; this.lastT = 0; this.hold = -1; this.mode = 'shatter'; this.leaving = false; this.leaveT0 = 0;
    this.angle = 0; this.omega = 0; this.titleFit = 1; this.Hv = 6; this.Wv = 10; this.RV = 2;
    // scratch, so a frame allocates nothing
    this._m = new THREE.Matrix4(); this._s = new THREE.Vector3();
    this._q = new THREE.Quaternion(); this._qa = new THREE.Quaternion(); this._qb = new THREE.Quaternion();
    this._v = new THREE.Vector3(); this._w = new THREE.Vector3(); this._top = new THREE.Vector3();
    this._cam = new THREE.Vector3(); this._look = new THREE.Vector3();
    this.cam0 = new THREE.Vector3(); this.look0 = new THREE.Vector3(); this.curLook = new THREE.Vector3();
    this.spotTop = new THREE.Vector3(0, 7.2, STAGE_Z + 1.2);
    this.spotAim = new THREE.Vector3(0, FLOOR, STAGE_Z + 0.6);
    this.spotDir = this.spotAim.clone().sub(this.spotTop).normalize();
  }

  async load() {
    await Promise.all([
      document.fonts.load('400 80px "Anton"'), document.fonts.load('900 100px "Playfair Display"'),
      document.fonts.load('italic 400 60px "Cormorant Garamond"'), document.fonts.load('700 40px "Space Mono"'),
      document.fonts.load('400 40px "Space Mono"'), document.fonts.load('italic 400 60px "Playfair Display"'),
    ]).catch(() => {});
    const rp = this.ctx.content.roleplay;
    this.labelTexts = rp.labels;
    this.atlas = buildAtlas(rp.labels);
    this.build(rp);
  }

  build(rp) {
    const S = this.scene;
    this.backMat = new THREE.ShaderMaterial({ vertexShader: QUAD_VS, fragmentShader: BACK_FS, depthTest: false, depthWrite: false,
      uniforms: { uBg: { value: lin('#0b0907') }, uGlowCol: { value: lin('#2b1e10') }, uGlow: { value: 0 }, uAspect: { value: 1.78 },
        uGlowPos: { value: new THREE.Vector2(0.5, 0.62) } } });
    const back = screenQuad(this.backMat); back.renderOrder = -10; S.add(back);

    // the stage floor
    this.floorMat = new THREE.ShaderMaterial({ vertexShader: WORLD_VS, fragmentShader: FLOOR_FS,
      uniforms: { uWood: { value: lin('#3a2817') }, uSpotCol: { value: lin('#ffd59a') }, uFog: { value: lin('#0b0907') },
        uCam: { value: new THREE.Vector3() }, uPool: { value: new THREE.Vector2(0, STAGE_Z + 0.6) }, uPoolR: { value: 2.7 },
        uI: { value: 0 }, uLight: { value: 1 } } });
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(44, 30), this.floorMat);
    floor.rotation.x = -Math.PI / 2; floor.position.set(0, FLOOR, -8); S.add(floor);

    this.buildTheatre(S);
    this.shadowFloor = new THREE.Mesh(new THREE.PlaneGeometry(44, 30), new THREE.ShadowMaterial({ color: '#12080c', opacity: 0.28 }));
    this.shadowFloor.rotation.x = -Math.PI / 2; this.shadowFloor.position.set(0, FLOOR + 0.003, -8);
    this.shadowFloor.receiveShadow = true; this.shadowFloor.renderOrder = 2; S.add(this.shadowFloor);
    this.stageMaterials.push({ mat: this.shadowFloor.material, opacity: 0.28 });

    // the lamp's beam and the dust in it
    const len = this.spotTop.distanceTo(this.spotAim);
    this.coneMat = new THREE.ShaderMaterial({ vertexShader: CONE_VS, fragmentShader: CONE_FS, transparent: true,
      blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide,
      uniforms: { uCol: { value: lin('#ffd59a').multiplyScalar(0.075) }, uCam: { value: new THREE.Vector3() }, uI: { value: 0 }, uLen: { value: len } } });
    const cone = new THREE.Mesh(new THREE.ConeGeometry(2.4, len, 64, 1, true), this.coneMat);
    cone.position.copy(this.spotTop).add(this.spotAim).multiplyScalar(0.5);
    cone.quaternion.setFromUnitVectors(AY, this.spotTop.clone().sub(this.spotAim).normalize());
    S.add(cone);
    const r = rng(41), nd = 520, seeds = new Float32Array(nd * 3);
    for (let i = 0; i < nd * 3; i++) seeds[i] = r();
    const dg = new THREE.BufferGeometry();
    dg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(nd * 3), 3));
    dg.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 3));
    this.dustMat = new THREE.ShaderMaterial({ vertexShader: DUST_VS, fragmentShader: DUST_FS, transparent: true,
      blending: THREE.AdditiveBlending, depthWrite: false,
      uniforms: { uTime: { value: 0 }, uPx: { value: 2 }, uLen: { value: len }, uTop: { value: this.spotTop }, uAxis: { value: this.spotDir },
        uCol: { value: lin('#ffe2b8').multiplyScalar(0.8) }, uI: { value: 0 } } });
    const dust = new THREE.Points(dg, this.dustMat); dust.frustumCulled = false; S.add(dust);

    // the title, standing at the back of the stage
    const textMat = (tex, a, b) => new THREE.ShaderMaterial({ vertexShader: MESH_VS, fragmentShader: TEXT_FS, transparent: true, depthWrite: false,
      uniforms: { tText: { value: tex }, uColA: { value: lin(a) }, uColB: { value: lin(b) }, uVis: { value: 0 }, uLit: { value: 0 }, uWipe: { value: 1 } } });
    const plane = (info, h, a, b, y) => {
      const w = Math.min(h * info.aspect, 7.2); const hh = w / info.aspect;
      const m = new THREE.Mesh(new THREE.PlaneGeometry(w, hh), textMat(info.tex, a, b));
      m.position.y = y; m.renderOrder = 5; this.titleG.add(m); return m;
    };
    this.titleG = new THREE.Group(); this.titleG.position.set(0, 0.45, STAGE_Z); S.add(this.titleG);
    this.tMain = plane(textTexture(rp.title, { font: '900 220px "Playfair Display"', color: '#fff', pad: 30, lineHeight: 1.1 }), 2.1, '#f6ecd6', '#c79f63', 0);
    this.tKick = plane(textTexture('CLASS 8I PRESENTS', { font: '700 64px "Space Mono"', color: '#fff', pad: 16, letterSpacing: 18 }), 0.56, '#c79f63', '#c79f63', 1.32);
    this.tTag = plane(textTexture('Who wrote your role?', { font: 'italic 400 120px "Cormorant Garamond"', color: '#fff', pad: 20 }), 0.8, '#efe5cf', '#e3cd97', -1.3);
    this.tSub = plane(textTexture(rp.subtitle.toUpperCase(), { font: '700 60px "Space Mono"', color: '#fff', pad: 16, letterSpacing: 14 }), 0.76, '#e9c48a', '#e9c48a', -2.05);

    // the labels: one instanced mesh, every tile a label
    this.standIn = null;
    this.labelMat = new THREE.ShaderMaterial({ vertexShader: LABEL_VS, fragmentShader: LABEL_FS, side: THREE.DoubleSide,
      uniforms: { tFrame: { value: null }, tAtlas: { value: this.atlas }, uFrameOn: { value: 1 }, uDecode: { value: 1 }, uT: { value: 0 },
        uLight: { value: 1 }, uSpotI: { value: 0 }, uTilePx: { value: new THREE.Vector2(320, 180) },
        uKeyDir: { value: new THREE.Vector3(-0.35, 0.5, 1) }, uKeyCol: { value: new THREE.Vector3(0.66, 0.6, 0.52) },
        uAmb: { value: new THREE.Vector3(0.26, 0.24, 0.22) }, uSpotPos: { value: this.spotTop }, uSpotDir: { value: this.spotDir },
        uSpotCol: { value: lin('#ffd59a') }, uCam: { value: new THREE.Vector3() },
        uP0: { value: lin('#efe5cf') }, uP1: { value: lin('#cdae80') }, uP2: { value: lin('#f2ede3') }, uP3: { value: lin('#e3cd97') },
        uInk: { value: lin('#17120d') }, uCrack: { value: lin('#c79f63').multiplyScalar(1.6) } } });
    const geo = new THREE.PlaneGeometry(1, 1, 10, 1);
    this.aTile = new Float32Array(N * 4); this.aInfo = new Float32Array(N * 4); this.aDyn = new Float32Array(N * 2);
    geo.setAttribute('aTile', new THREE.InstancedBufferAttribute(this.aTile, 4));
    geo.setAttribute('aInfo', new THREE.InstancedBufferAttribute(this.aInfo, 4));
    this.dynAttr = new THREE.InstancedBufferAttribute(this.aDyn, 2); this.dynAttr.setUsage(THREE.DynamicDrawUsage);
    geo.setAttribute('aDyn', this.dynAttr);
    this.labels = new THREE.InstancedMesh(geo, this.labelMat, N);
    this.labels.instanceMatrix.setUsage(THREE.DynamicDrawUsage); this.labels.frustumCulled = false;
    S.add(this.labels);

    // per-label data, allocated once
    const rr = rng(8);
    this.items = [];
    let ringI = 0, ringJ = 0;
    for (let i = 0; i < N; i++) {
      const c = i % COLS, row = Math.floor(i / COLS);
      const it = {
        c, row, s1: rr(), s2: rr(), s3: rr(), s4: rr(), dir: 1, inner: 0, start: 0, openDelay: 0, snapT: 0,
        tileP: new THREE.Vector3(), hangP: new THREE.Vector3(), openP: new THREE.Vector3(), floorP: new THREE.Vector3(),
        p0: new THREE.Vector3(), q0: new THREE.Quaternion(),
        pos: new THREE.Vector3(), quat: new THREE.Quaternion(), hole: new THREE.Vector3(),
        floorQ: new THREE.Quaternion(), hangQ: new THREE.Quaternion(),
        ringR: RINGS[ringI].r, ringA: (ringJ / RINGS[ringI].n) * Math.PI * 2 + ringI * 0.4, ringN: RINGS[ringI].n,
      };
      ringJ++; if (ringJ >= RINGS[ringI].n) { ringI++; ringJ = 0; }
      const cell = (i * 5) % this.labelTexts.length;
      const tint = Math.floor(rr() * 4) % 4;
      this.aInfo.set([cell, tint, it.s3, 0], i * 4);
      this.items.push(it);
    }
    // strings: one segment per label, from its hole up to the hole of the label above (or the flies)
    this.strPos = new Float32Array(N * 6);
    const sg = new THREE.BufferGeometry();
    this.strAttr = new THREE.BufferAttribute(this.strPos, 3); this.strAttr.setUsage(THREE.DynamicDrawUsage);
    sg.setAttribute('position', this.strAttr);
    this.strMat = new THREE.LineBasicMaterial({ color: 0xe9dcc0, transparent: true, opacity: 0.85, depthWrite: false });
    this.strings = new THREE.LineSegments(sg, this.strMat); this.strings.frustumCulled = false; S.add(this.strings);

    // the blank tag (atlas cell 15 is a tag with nothing written on it)
    const bg = new THREE.PlaneGeometry(1, 1, 10, 1);
    bg.setAttribute('aTile', new THREE.InstancedBufferAttribute(new Float32Array(4), 4));
    bg.setAttribute('aInfo', new THREE.InstancedBufferAttribute(new Float32Array([15, 2, 0.61, 0]), 4));
    bg.setAttribute('aDyn', new THREE.InstancedBufferAttribute(new Float32Array(2), 2));
    this.blank = new THREE.InstancedMesh(bg, this.labelMat, 1); this.blank.frustumCulled = false; this.blank.visible = false; S.add(this.blank);
    const bs = new THREE.BufferGeometry(); bs.setAttribute('position', new THREE.BufferAttribute(new Float32Array(6), 3));
    this.blankStr = new THREE.LineSegments(bs, this.strMat); this.blankStr.frustumCulled = false; this.blankStr.visible = false; S.add(this.blankStr);

    // the record the band takes over
    this.discMat = new THREE.ShaderMaterial({ vertexShader: MESH_VS, fragmentShader: DISC_FS, transparent: true, depthWrite: false,
      uniforms: { tLabel: { value: vinylLabel() }, uAngle: { value: 0 }, uOpacity: { value: 0 }, uLabelK: { value: 0 },
        uLabelR: { value: LABEL_FRAC }, uBg: { value: lin('#0b0907') } } });
    this.disc = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.discMat);
    this.disc.renderOrder = 2; this.disc.visible = false; S.add(this.disc);

    // the record turns edge-on and its rim becomes one warm-gold string: the band plucks it
    this.strMat2 = new THREE.ShaderMaterial({ vertexShader: MESH_VS, fragmentShader: GOLD_FS, transparent: true, depthWrite: false, depthTest: false,
      blending: THREE.AdditiveBlending,
      uniforms: { uCol: { value: lin('#e9c48a') }, uOp: { value: 0 }, uAmp: { value: 0 }, uPhase: { value: 0 }, uPx: { value: 0.006 }, uH: { value: 0.4 } } });
    this.gold = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), this.strMat2);
    this.gold.renderOrder = 6; this.gold.visible = false; this.gold.frustumCulled = false; S.add(this.gold);
  }

  /** A small, physical stage frame gives the label scene the feeling of a live performance. */
  buildTheatre(S) {
    this.stageSet = new THREE.Group(); this.stageSet.position.z = STAGE_Z + 0.65; S.add(this.stageSet);
    const set = this.stageSet;
    const brass = new THREE.MeshBasicMaterial({ color: '#947247', toneMapped: false, transparent: true, depthWrite: false });
    const gilt = new THREE.MeshBasicMaterial({ color: '#d2ad71', toneMapped: false, transparent: true, depthWrite: false });
    const dimGilt = new THREE.MeshBasicMaterial({ color: '#795b38', transparent: true, opacity: 0.68, toneMapped: false });
    this.stageMaterials = [
      { mat: brass, opacity: 0.92 }, { mat: gilt, opacity: 0.9 }, { mat: dimGilt, opacity: 0.6 },
    ];
    const bar = (w, h, d, x, y, z, mat) => {
      const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), mat); m.position.set(x, y, z); m.renderOrder = -1; set.add(m); return m;
    };

    // Tall fluted pilasters, broad bases and a layered arch make a compact proscenium.
    for (const side of [-1, 1]) {
      const x = side * 4.65;
      bar(0.26, 3.42, 0.24, x, -1.42, 0.12, brass);
      bar(0.045, 3.18, 0.04, x - side * 0.075, -1.4, 0.26, gilt);
      bar(0.5, 0.25, 0.34, x, -2.9, 0.12, gilt);
      bar(0.37, 0.16, 0.3, x, 0.35, 0.12, gilt);
      bar(0.32, 0.075, 0.28, x, 0.49, 0.12, brass);
    }
    [
      { r: 4.86, y: 0.42, h: 2.88, tube: 0.105, mat: brass, z: 0.12 },
      { r: 4.64, y: 0.38, h: 2.75, tube: 0.028, mat: gilt, z: 0.24 },
      { r: 4.43, y: 0.34, h: 2.61, tube: 0.018, mat: dimGilt, z: 0.25 },
    ].forEach(({ r, y, h, tube, mat, z }) => {
      const m = new THREE.Mesh(new THREE.TubeGeometry(archCurve(r, y, h, z), 96, tube, 10, false), mat);
      m.renderOrder = -1; set.add(m);
    });

    // The track, carriers and fabric-specific lights give the drapes a real stage rig.
    const trackMat = new THREE.MeshStandardMaterial({ color: '#9b7848', metalness: 0.76, roughness: 0.28, transparent: true });
    this.stageMaterials.push({ mat: trackMat, opacity: 1 });
    const track = new THREE.Mesh(new THREE.CylinderGeometry(0.055, 0.055, 10.15, 24), trackMat);
    track.rotation.z = Math.PI / 2; track.position.set(0, 3.28, 0.32); track.renderOrder = -1; set.add(track);
    for (const side of [-1, 1]) {
      const finial = new THREE.Mesh(new THREE.SphereGeometry(0.13, 18, 12), trackMat);
      finial.position.set(side * 5.14, 3.28, 0.32); finial.renderOrder = -1; set.add(finial);
      const bracket = new THREE.Mesh(new THREE.CylinderGeometry(0.022, 0.022, 0.28, 10), gilt);
      bracket.position.set(side * 4.73, 3.08, 0.25); bracket.rotation.z = side * -0.45; bracket.renderOrder = -1; set.add(bracket);
    }
    this.fabricKey = new THREE.SpotLight(0xffd3a1, 28, 18, 0.72, 0.8, 2);
    this.fabricKey.position.set(0, 5.2, STAGE_Z + 1.15);
    this.fabricKey.target.position.set(0, -0.1, STAGE_Z - 0.2);
    this.fabricKey.castShadow = true;
    this.fabricKey.shadow.mapSize.set(1024, 1024);
    this.fabricKey.shadow.camera.near = 0.2; this.fabricKey.shadow.camera.far = 20;
    this.fabricKey.shadow.bias = -0.00012; this.fabricKey.shadow.normalBias = 0.018; this.fabricKey.shadow.radius = 3;
    S.add(this.fabricKey, this.fabricKey.target);
    this.fabricRim = new THREE.PointLight(0x8d3d68, 3.4, 12, 2);
    this.fabricRim.position.set(-4.4, 1.1, STAGE_Z + 0.4); S.add(this.fabricRim);
    this.fabricRimRight = new THREE.PointLight(0x6f304d, 2.0, 12, 2);
    this.fabricRimRight.position.set(4.4, 0.7, STAGE_Z + 0.4); S.add(this.fabricRimRight);
    this.fabricFill = new THREE.PointLight(0xffd9bf, 20, 17, 2);
    this.fabricFill.position.set(0, 1.6, STAGE_Z + 4.0); S.add(this.fabricFill);

    // Small warm marquee bulbs trace the arch and the front edge of the stage.
    const bulbPoints = [];
    const top = archCurve(4.64, 0.38, 2.75, 0.31);
    for (let i = 0; i < 29; i++) bulbPoints.push(top.getPoint(i / 28));
    for (let i = 0; i < 15; i++) bulbPoints.push(new THREE.Vector3(-3.25 + i * 0.465, -2.78, 0.34));
    this.bulbMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.1, 1.36, 0.62), transparent: true, opacity: 0.45, toneMapped: false });
    this.bulbs = new THREE.InstancedMesh(new THREE.SphereGeometry(0.037, 8, 6), this.bulbMat, bulbPoints.length);
    const dummy = new THREE.Object3D();
    bulbPoints.forEach((p, i) => { dummy.position.copy(p); dummy.scale.setScalar(i < 29 ? 0.84 : 1); dummy.updateMatrix(); this.bulbs.setMatrixAt(i, dummy.matrix); });
    this.bulbs.renderOrder = -1; set.add(this.bulbs);

    // Velvet gets a subtle directional nap, a contrasting lining, and shader-driven cloth motion.
    const napMap = velvetTexture(), panelGeo = curtainGeometry();
    this.curtainMaterials = []; this.curtainUniforms = [];
    this.curtainWings = [-1, 1].map((side) => {
      const wing = new THREE.Group(); wing.scale.x = side;
      const outer = velvetMaterial('#4d0c1d', '#ad3f5c', napMap, side * 0.8);
      // Both skins share their wind phase so the thin shell cannot shear apart as it billows.
      const lining = velvetMaterial('#32101b', '#743146', napMap, side * 0.8);
      this.curtainMaterials.push(outer.material, lining.material);
      this.curtainUniforms.push(outer, lining);
      const panel = new THREE.Mesh(panelGeo, [outer.material, lining.material]); panel.renderOrder = -2; panel.castShadow = true; panel.receiveShadow = true; wing.add(panel);
      panel.customDepthMaterial = curtainDepthMaterial(outer);

      // A weighted, stitched hem follows every fold instead of reading as a straight card edge.
      const hemPoints = [];
      for (let i = 0; i <= 48; i++) {
        const u = i / 48, p = curtainPoint(u, 0, 4.8, 5.95);
        hemPoints.push(new THREE.Vector3(p.x, -3.035 + 0.035 * Math.sin(u * Math.PI * 4), p.z + 0.11));
      }
      const hemMat = new THREE.MeshStandardMaterial({ color: '#642139', roughness: 0.64, metalness: 0.08, transparent: true });
      this.stageMaterials.push({ mat: hemMat, opacity: 1 });
      const hem = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(hemPoints), 96, 0.028, 10, false), hemMat);
      hem.renderOrder = -1; wing.add(hem);

      // Individual brass gliders connect the header to the overhead track.
      const gliderMat = new THREE.MeshStandardMaterial({ color: '#9d7642', metalness: 0.72, roughness: 0.3, transparent: true });
      this.stageMaterials.push({ mat: gliderMat, opacity: 1 });
      const tabMat = new THREE.MeshStandardMaterial({ color: '#6b2036', roughness: 0.84, transparent: true });
      this.stageMaterials.push({ mat: tabMat, opacity: 1 });
      const gliders = new THREE.Group(); wing.add(gliders);
      const tabs = new THREE.InstancedMesh(new THREE.BoxGeometry(0.072, 1, 0.028), tabMat, 15);
      const tabDummy = new THREE.Object3D();
      for (let i = 0; i < 15; i++) {
        const x = 0.08 + (4.62 * i) / 14;
        const ring = new THREE.Mesh(new THREE.TorusGeometry(0.047, 0.012, 8, 16), gliderMat);
        ring.position.set(x, 3.23, 0.33); gliders.add(ring);
        const drop = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 0.15, 8), gliderMat);
        drop.position.set(x, 3.105, 0.32); gliders.add(drop);
        const top = curtainPoint(x / 4.8, 1, 4.8, 5.95);
        const start = new THREE.Vector3(top.x, top.y + 0.01, top.z + 0.025);
        const end = new THREE.Vector3(x, 3.03, 0.32);
        const link = end.clone().sub(start), length = link.length();
        tabDummy.position.copy(start).add(end).multiplyScalar(0.5);
        tabDummy.quaternion.setFromUnitVectors(AY, link.normalize());
        tabDummy.scale.set(1, length, 1); tabDummy.updateMatrix();
        tabs.setMatrixAt(i, tabDummy.matrix);
      }
      tabs.instanceMatrix.needsUpdate = true; tabs.renderOrder = -1; gliders.add(tabs);
      set.add(wing); return { side, wing };
    });

    // Corded tiebacks become visible as the curtains gather into the wings.
    this.tiebackMat = new THREE.MeshBasicMaterial({ color: '#dfbd7c', transparent: true, opacity: 0, toneMapped: false });
    this.tiebacks = new THREE.Group(); this.tiebacks.renderOrder = -1; set.add(this.tiebacks);
    this.tiebackRoots = [];
    for (const side of [-1, 1]) {
      const root = new THREE.Group(); this.tiebacks.add(root);
      const ring = new THREE.Mesh(new THREE.TorusGeometry(0.19, 0.025, 8, 32), this.tiebackMat);
      ring.position.set(0, 0, 0.08); ring.rotation.x = Math.PI / 2; ring.scale.set(0.82, 1.15, 1); root.add(ring);
      const strapShape = new THREE.Shape();
      strapShape.moveTo(-0.16, -0.055); strapShape.quadraticCurveTo(-0.19, 0, -0.16, 0.055);
      strapShape.lineTo(0.16, 0.055); strapShape.quadraticCurveTo(0.19, 0, 0.16, -0.055); strapShape.closePath();
      const strapGeo = new THREE.ExtrudeGeometry(strapShape, { depth: 0.045, bevelEnabled: true, bevelSegments: 2, steps: 1, bevelSize: 0.012, bevelThickness: 0.012 });
      const strap = new THREE.Mesh(strapGeo, this.tiebackMat); strap.position.set(0, 0, 0.24); root.add(strap);
      const knot = new THREE.Mesh(new THREE.SphereGeometry(0.052, 14, 10), this.tiebackMat);
      knot.position.set(0, 0, 0.31); root.add(knot);
      for (let i = 0; i < 5; i++) {
        const x = (i - 2) * 0.018;
        const strand = new THREE.CatmullRomCurve3([
          new THREE.Vector3(x * 0.4, -0.03, 0.25), new THREE.Vector3(x, -0.24, 0.27),
          new THREE.Vector3(x * 1.5, -0.4 - (i % 2) * 0.035, 0.25),
        ]);
        root.add(new THREE.Mesh(new THREE.TubeGeometry(strand, 18, 0.009, 6, false), this.tiebackMat));
      }
      this.tiebackRoots.push({ side, root });
    }
  }

  updateTheatre(open, visibility, lamp, t, openingSpeed = 0) {
    const fitX = this.stageSet.scale.x;
    const inner = Math.min(3.35, this.Wv * 0.46) / fitX;
    this.curtainWings.forEach(({ side, wing }) => {
      const localOpen = clamp(open + side * 0.018 * Math.sin(Math.PI * open));
      const gather = lerp(1, 0.4, localOpen);
      wing.position.x = side * inner * localOpen;
      wing.scale.set(side * gather, 1 + 0.003 * Math.sin(t * 1.2 + side) * localOpen, 1);
      wing.rotation.y = side * (0.035 * localOpen + 0.042 * openingSpeed
        + 0.01 * Math.sin(t * 0.9 + side) * (1 - localOpen));
    });
    const motion = 0.1 + 0.55 * 4 * open * (1 - open);
    this.curtainUniforms.forEach(({ time, motion: m, opacity }) => {
      time.value = t; m.value = motion; opacity.value = visibility;
    });
    this.tiebackRoots.forEach(({ side, root }) => {
      root.position.set(side * (inner * open + 0.96 * lerp(1, 0.4, open)), -0.57, 0.2);
      root.scale.setScalar(0.76 + 0.24 * open);
    });
    this.tiebackMat.opacity = open * (0.42 + 0.5 * lamp) * visibility;
    this.bulbMat.opacity = (0.12 + 0.62 * lamp) * visibility;
    this.stageMaterials.forEach(({ mat, opacity }) => { mat.opacity = opacity * visibility; });
    this.fabricKey.intensity = (3 + 26 * lamp) * visibility;
    this.fabricRim.intensity = (0.35 + 3.2 * lamp) * visibility;
    this.fabricRimRight.intensity = (0.2 + 1.8 * lamp) * visibility;
    this.fabricFill.intensity = (5 + 18 * lamp) * visibility;
  }

  // ------------------------------------------------------------------------------ layout
  layout() {
    const tan = Math.tan(THREE.MathUtils.degToRad(FOV / 2));
    const Hv = (this.Hv = 2 * DZ * tan), Wv = (this.Wv = Hv * this.camera.aspect);
    this.RV = (VINYL_FRAC / 2) * Hv;
    const tw = Wv / COLS, th = Hv / ROWS;
    this.LH = Math.min((0.98 * tw) / LABEL_ASPECT, 0.85 * th); this.LW = this.LH * LABEL_ASPECT;
    this.tileW = tw; this.tileH = th;
    // Keep the proscenium and gathered wings inside the frame on portrait displays too.
    if (this.stageSet) this.stageSet.scale.x = clamp(Wv / 10.0, 0.34, 1);
    this.labelMat.uniforms.uTilePx.value.set(this.ctx.size.w / COLS, this.ctx.size.h / ROWS);
    for (let i = 0; i < N; i++) {
      const it = this.items[i], { c, row } = it;
      it.tileP.set(-Wv / 2 + (c + 0.5) * tw, Hv / 2 - (row + 0.5) * th, 0);
      this.aTile.set([c / COLS, 1 - (row + 1) / ROWS, (c + 1) / COLS, 1 - row / ROWS], i * 4);
      it.hangP.set(it.tileP.x + (it.s1 - 0.5) * 0.18 * tw, Hv / 2 - (row + 0.62) * (Hv - 0.25) / ROWS + (it.s2 - 0.5) * 0.12, [0.9, -0.15, -1.2][(c + row * 2) % 3] + (it.s4 - 0.5) * 0.3);
      it.hangQ.setFromAxisAngle(AY, Math.PI).multiply(this._qa.setFromAxisAngle(AZ, (it.s2 - 0.5) * 0.09));
      const left = c < COLS / 2, k = left ? c : COLS - 1 - c;   // k = 0 outermost
      it.dir = left ? -1 : 1; it.inner = 2 - k;
      it.openP.set(it.dir * (Wv / 2 - 0.55 - k * 0.5), it.hangP.y, it.hangP.z - 0.3 - k * 0.15);
      it.floorP.set(clamp(it.openP.x * 0.78 + (it.s3 - 0.5) * 1.4, -Wv * 0.48, Wv * 0.48), FLOOR + 0.004 + i * 0.0007,
        STAGE_Z - 2.0 + it.s1 * 1.5);
      if (Math.abs(it.floorP.x) < 2.3) it.floorP.x = it.dir * (2.3 + it.s2 * 0.6);   // keep the title's pool clear
      it.floorQ.setFromAxisAngle(AY, Math.PI + (it.s4 - 0.5) * 1.6).multiply(this._qa.setFromAxisAngle(AX, Math.PI / 2));
      const d = Math.hypot((c - 2.5) / 2.5, (row - 2.5) / 2.5) / Math.SQRT2;   // 0 centre .. 1 corner
      this.aInfo[i * 4 + 3] = 0.05 + d * 0.3;                                   // when its crack lights
      it.start = 0.4 + d * 0.75 + it.s2 * 0.12;
      it.openDelay = 0.1 + it.inner * 0.16 + row * 0.04 + it.s1 * 0.08;
      it.snapT = 0.2 + SNAP_ORDER.indexOf(c) * 0.32;
    }
    this.labels.geometry.attributes.aTile.needsUpdate = true;
    this.labels.geometry.attributes.aInfo.needsUpdate = true;
    this.dustMat.uniforms.uPx.value = Math.max(1.5, this.ctx.size.h / 540) * 1.6;
    const designedFit = clamp(0.67 + 0.194 * (Wv - 8.4), 0.67, 1);
    const titleWidth = this.tMain?.geometry.parameters.width || 7.2;
    this.titleFit = clamp(Math.min(designedFit, 0.92 * Wv / titleWidth), 0.36, 1);
  }

  // ------------------------------------------------------------------------------ lifecycle
  enter(from) {
    const shadowMap = this.ctx.renderer.shadowMap;
    this.previousShadowState = { enabled: shadowMap.enabled, type: shadowMap.type, autoUpdate: shadowMap.autoUpdate };
    shadowMap.enabled = true; shadowMap.type = THREE.PCFSoftShadowMap; shadowMap.autoUpdate = true; shadowMap.needsUpdate = true;
    let tex = from && from.tex;
    this.mode = tex ? 'shatter' : 'drop';
    if (!tex && this.isShot()) {
      if (!this.standIn) this.standIn = standInFrame(this.ctx.size.w, this.ctx.size.h);
      tex = this.standIn; this.mode = 'shatter';
    }
    this.labelMat.uniforms.tFrame.value = tex || this.atlas;
    this.labelMat.uniforms.uDecode.value = tex && from && tex === from.tex ? 0 : needsDecode(tex);   // from.tex is linear light
    this.labelMat.uniforms.uFrameOn.value = this.mode === 'shatter' ? 1 : 0;
    this.step = 0; this.stepT = 0; this.lastT = 0; this.leaving = false; this.hold = -1;
    this.disc.visible = false; this.labels.visible = true; this.strings.visible = true;
    this.angle = 0; this.omega = 0;
    this.sfx.open(0.15);
    if (this.isShot() && this.shotStep() > 0) this.stepT = -1000;
    this.resize(this.ctx.size.w, this.ctx.size.h);
  }

  setStep(i, instant = false) {
    if (this.isShot() && i === this.shotStep()) instant = false;
    const prevStep = this.step, prevT = this.time - this.stepT;
    this.step = i;
    this.stepT = instant ? this.time - 1000 : this.time;
    this.lastT = instant ? 1000 : 0;
    // clicked before the step has finished? let it finish first, then start the next one
    this.hold = -1; this.ffDur = 0;
    if (!instant && !this.isShot() && i === prevStep + 1 && prevT >= 0 && prevT < this.settle(prevStep)) {
      // ...but fast: the rest of it plays sped up, so a click always lands within a second
      const rest = this.settle(prevStep) - prevT;
      this.holdDur = Math.min(rest, 0.9); this.holdA = prevT;
      this.stepT = this.time + this.holdDur; this.hold = prevStep; this.lastT = prevT;
    }
  }

  /** A click before the last step's payoff is on screen finishes it (fast) instead of leaving. */
  hurry() {
    if (this.isShot() || this.leaving || this.step !== this.steps - 1) return false;
    let T = this.time - this.stepT;
    if (this.hold >= 0) { this.hold = -1; this.lastT = 0; T = 0; }   // still finishing the step before
    if (this.ffDur > 0) T = this.ffT(this.time);
    const end = this.settle(this.step);
    if (T >= end - 0.3) return false;
    this.ffA = Math.max(T, 0); this.ffT0 = this.time; this.ffDur = Math.min(end - this.ffA, 0.9);
    return true;
  }
  ffT(t) { const u = (t - this.ffT0) / this.ffDur; return u < 1 ? this.ffA + (this.settle(this.step) - this.ffA) * Math.max(u, 0) : this.settle(this.step) + (t - this.ffT0 - this.ffDur); }

  async leave() {
    for (const it of this.items) { it.p0.copy(it.pos); it.q0.copy(it.quat); }
    this.look0.copy(this.curLook);
    this.leaving = true; this.leaveT0 = this.time;
    this.sfx.whoosh(0, 1.2, 0.08); this.sfx.crackle(0.7, 2.5, 0.05);
    await this.ctx.anim(LEAVE + 0.05, () => {});
    const U = this.strMat2.uniforms;
    return { string: { y: 0.5, color: '#e9c48a', amplitude: U.uAmp.value / this.Hv, phase: U.uPhase.value % (Math.PI * 2) } };
  }

  exit() {
    this.sfx.close(1.2);
    if (this.previousShadowState) {
      const shadowMap = this.ctx.renderer.shadowMap;
      Object.assign(shadowMap, this.previousShadowState); shadowMap.needsUpdate = true;
      this.previousShadowState = null;
    }
  }

  resize(w, h) {
    this.camera.aspect = w / h; this.camera.updateProjectionMatrix();
    if (this.backMat) this.backMat.uniforms.uAspect.value = w / h;
    if (this.items) this.layout();
  }

  isShot() { return import.meta.env.DEV && /[?&]shot\b/.test(location.search); }
  /** The ?step= of a shot, only when the shot is of this section (?s= names another one: -1). */
  shotStep() {
    const q = new URLSearchParams(location.search), sid = q.get('s');
    if (sid && sid !== this.constructor.id) return -1;
    return +(q.get('step') || 0);
  }
  hit(T, at) { return this.lastT < at && T >= at && T - at < 0.25; }

  /** A tungsten lamp striking: two stutters, then on, warming up. */
  lamp(T, at) {
    if (T < at) return 0;
    const x = T - at;
    if (x < 0.08) return 0.7; if (x < 0.16) return 0.05; if (x < 0.22) return 0.85; if (x < 0.38) return 0.12;
    return 0.75 + 0.25 * smooth(seg(x, 0.38, 1.2));
  }

  // ------------------------------------------------------------------------------ frame
  /** Seconds step i needs to come to rest. */
  settle(i) { return i === 0 ? 3.3 : i === 1 ? 3.5 : 4; }

  update(t, dt) {
    let s = this.step, T = t - this.stepT;
    if (this.hold >= 0) {
      if (T < 0) { s = this.hold; T = this.holdA + (this.settle(s) - this.holdA) * (1 + T / this.holdDur); } else { this.hold = -1; this.lastT = -1; }
    }
    if (this.ffDur > 0 && this.hold < 0) T = this.ffT(t);
    const U = this.labelMat.uniforms;
    const L = this.leaving ? t - this.leaveT0 : -1;
    U.uT.value = s === 0 ? T : 100;
    U.uFrameOn.value = s === 0 && this.mode === 'shatter' && L < 0 ? 1 : 0;
    this.dustMat.uniforms.uTime.value = t;

    // defaults are the settled states of earlier steps
    const cam = this._cam.set(0, 0, DZ), look = this._look.set(0, 0, 0);
    let lamp = s >= 1 ? 1 : 0, light = 1, vig = 0.32, bloom = 0.5;
    let main = s >= 1 ? 1 : 0, kick = s >= 1 ? 1 : 0, tag = s >= 1 ? 1 : 0, sub = s >= 2 ? 1 : 0, titleLift = s >= 2 ? 1 : 0;
    let drift = 1, blank = s >= 2 ? 1 : 0;

    if (s === 0) {
      vig = 0.32 * seg(T, 0.3, 2.4); bloom = 0.5 * seg(T, 0.2, 1.6);
      drift = seg(T, 1.4, 3.4);
      if (this.hit(T, 0.06)) { this.sfx.crack(0, 0.22); this.sfx.crack(0.18, 0.14); }
      if (this.hit(T, 0.45)) { for (let i = 0; i < 12; i++) this.sfx.paper(i * 0.07, 0.05, 0.16); this.sfx.whoosh(0, 1.3, 0.06); }
      if (this.hit(T, 2.1)) { for (let i = 0; i < 6; i++) this.sfx.pluck(i * 0.09, 520 + i * 70, 0.035); }
    } else if (s === 1) {
      lamp = this.lamp(T, 0.95);
      kick = seg(T, 1.5, 2.4); tag = seg(T, 2.5, 3.4);
      const e = ease.glide(seg(T, 0, 4));
      cam.set(0, lerp(0, 0.55, e), lerp(DZ, 8.9, e)); look.set(0, lerp(0, -0.25, e), lerp(0, STAGE_Z, e));
      light = lerp(1, 0.78, e);
      if (this.hit(T, 0.1)) { this.sfx.whoosh(0, 1.6, 0.07); }
      if (this.hit(T, 0.95)) { this.sfx.hum(0, 2.5, 0.045); this.sfx.thump(0, 0.25); }
      if (this.hit(T, 1.5)) { this.sfx.swell(0, 0.06, 5, 196); }
    } else {
      const e = ease.glide(seg(T, 0, 3.5));
      cam.set(0, lerp(0.55, 0.9, e), lerp(8.9, 9.3, e)); look.set(0, -0.25, STAGE_Z);
      light = 0.78; titleLift = ease.glide(seg(T, 1.2, 3.2)); sub = smooth(seg(T, 2.2, 3.2)); kick = 1 - smooth(seg(T, 1.4, 2.2));
      lamp = lerp(1, 0.75, seg(T, 0.5, 3)) * (1 + 0.06 * Math.sin(T * 0.7) * seg(T, 3, 6));
      const creep = seg(T, 3.5, 6) * (1 - Math.cos(T * 0.105)) * 0.5;   // a 60 s push in and back while the scene plays
      cam.z -= creep * 0.35; cam.y -= creep * 0.06;
      blank = ease.silk(seg(T, 3.6, 6.2));
      for (let c = 0; c < COLS; c++) {
        const at = 0.2 + SNAP_ORDER.indexOf(c) * 0.32;
        if (this.hit(T, at)) { this.sfx.pluck(0, 640 + c * 55, 0.07); this.sfx.paper(0.35, 0.04, 0.5); }
      }
      if (this.hit(T, 2.0)) { this.sfx.thump(0, 0.12); }
    }

    // ---- leaving: the labels spiral into a record, which turns edge-on and leaves one gold string
    let discOp = 0, labelK = 0, fadeAll = 0, tilt = 0, goldK = 0, goldOp = 0;
    if (L >= 0) {
      fadeAll = smooth(seg(L, 0, 0.5));
      discOp = smooth(seg(L, 0.35, 0.65)); labelK = ease.silk(seg(L, 0.4, 0.75));
      tilt = smoother(seg(L, 0.72, 1.18));
      goldK = smoother(seg(L, 0.92, 1.38)); goldOp = smooth(seg(L, 0.9, 1.15));
      const e = ease.glide(seg(L, 0, 0.85));
      cam.lerpVectors(this.cam0, this._v.set(0, 0, DZ), e); look.lerpVectors(this.look0, this._w.set(0, 0, 0), e);
      drift *= 1 - e;
      this.omega = (RPM / 60) * Math.PI * 2 * smooth(seg(L, 0.2, 0.8));
      vig *= 1 - smooth(seg(L, 0.5, 1.2)); bloom *= 1 - smooth(seg(L, 0.5, 1.2));
    } else {
      this.cam0.copy(cam); this.omega = 0; this.angle = 0;
    }
    this.angle += this.omega * (dt || 0);

    // ---- labels
    this.updateLabels(s, T, t, L);
    this.updateBlank(t, blank, L);

    // ---- stage
    const vis = 1 - fadeAll;
    const curtainProgress = seg(T, 0.25, 2.9);
    const curtainOpen = s === 1 ? curtainEase(curtainProgress) : s >= 2 ? 1 : 0;
    // The moving wing turns slightly with its instantaneous draw speed, then settles at rest.
    const curtainSpeed = s === 1
      ? 30 * curtainProgress * curtainProgress * (1 - curtainProgress) * (1 - curtainProgress) / 2.65
      : 0;
    this.updateTheatre(curtainOpen, vis, lamp, t, curtainSpeed);
    U.uSpotI.value = lamp * vis; U.uLight.value = light;
    this.floorMat.uniforms.uI.value = lamp * vis; this.floorMat.uniforms.uLight.value = vis;
    this.coneMat.uniforms.uI.value = lamp * vis; this.dustMat.uniforms.uI.value = lamp * vis;
    this.backMat.uniforms.uGlow.value = lamp * vis;
    this.setText(this.tMain, vis, main, lamp, 1);
    this.setText(this.tKick, vis, kick, Math.max(lamp, 0.6), kick);
    this.setText(this.tTag, vis, tag, lamp, tag);
    this.setText(this.tSub, vis, sub, Math.max(lamp, 0.8), sub);
    this.titleG.position.y = lerp(0.45, 1.75, titleLift);
    this.titleG.scale.setScalar(lerp(1, 0.74, titleLift) * this.titleFit);

    // ---- the record
    this.disc.visible = discOp > 0.001 && tilt < 0.999;
    this.disc.scale.set(this.RV, this.RV, 1);
    this.disc.rotation.x = tilt * Math.PI * 0.5;          // top edge falls away until the record is a line
    // ---- the string: grows out of the edge-on record to full width, still humming
    this.gold.visible = goldOp > 0.001;
    if (this.gold.visible) {
      const G = this.strMat2.uniforms, px = this.Hv / this.ctx.size.h, half = lerp(this.RV, this.Wv * 0.56, goldK);
      this.gold.scale.set(half * 2, 0.4, 1); this.gold.position.set(0, 0, 0.05);
      G.uOp.value = goldOp; G.uPx.value = px * 1.15; G.uH.value = 0.4;
      G.uAmp.value = px * (1.5 + 4 * Math.exp(-Math.max(0, L - 1.0) * 3.5)) * goldK;
      G.uPhase.value = t * Math.PI * 2 * 7.5;
    }
    this.discMat.uniforms.uOpacity.value = discOp; this.discMat.uniforms.uLabelK.value = labelK;
    this.discMat.uniforms.uAngle.value = this.angle;
    this.post.vignette = vig; this.post.bloom = bloom;

    // ---- camera
    cam.x += Math.sin(t * 0.19) * 0.05 * drift; cam.y += Math.sin(t * 0.15 + 1.1) * 0.035 * drift;
    this.camera.position.copy(cam); this.camera.lookAt(look); this.curLook.copy(look);
    U.uCam.value.copy(cam); this.floorMat.uniforms.uCam.value.copy(cam); this.coneMat.uniforms.uCam.value.copy(cam);
    this.lastT = T;
  }

  setText(mesh, vis, v, lit, wipe) { const u = mesh.material.uniforms; u.uVis.value = v * vis; u.uLit.value = lit; u.uWipe.value = wipe; }

  /** One unwritten tag swings in from the wing on a long string, below the words, and hangs in the light.
   *  Its string runs off stage right at a shallow angle, so nothing ever crosses the title. */
  updateBlank(t, k, L) {
    const p = this._v, q = this._q, m = this._m;
    const gone = L >= 0 ? ease.glide(seg(L, 0, 0.6)) : 0;
    const restY = -2.25, wingX = this.Wv / 2 + 2.5, wingY = -1.7, z = STAGE_Z + 0.9;
    // a pendulum from the wing: travels in along the string's arc, dipping a little as it passes
    const x = lerp(this.Wv / 2 + 1.4, 0, k);
    const sag = Math.sin(Math.PI * k) * 0.18;
    p.set(x, lerp(lerp(restY, wingY, clamp(x / wingX)), restY, k) - sag, z);
    p.y = lerp(p.y, 0, gone); p.z = lerp(p.z, 0.04, gone);
    const swing = (1 - k) * 0.35 + Math.sin(t * 0.6) * 0.04 * k;
    q.setFromAxisAngle(AY, Math.PI + Math.sin(t * 0.45) * 0.3 * (1 - gone)).multiply(this._qa.setFromAxisAngle(AZ, swing * (1 - gone)));
    const sc = (k > 0.001 ? 1.25 : 0.0001) * (1 - gone) + 0.0001;
    m.compose(p, q, this._s.set(this.LW * sc, this.LH * sc, 1));
    this.blank.setMatrixAt(0, m); this.blank.instanceMatrix.needsUpdate = true;
    this.blank.visible = k > 0.001 && gone < 0.999;
    this._w.set(0, 0.3, 0.002).applyMatrix4(m);
    const B = this.blankStr.geometry.attributes.position;
    B.setXYZ(0, wingX, wingY + 0.25, z); B.setXYZ(1, this._w.x, this._w.y, this._w.z); B.needsUpdate = true;
    this.blankStr.visible = this.blank.visible && L < 0;
  }

  updateLabels(s, T, t, L) {
    const m = this._m, qa = this._qa, qb = this._qb, sc = this._s;
    const LW = this.LW, LH = this.LH;
    let anyVisible = false;
    for (let i = 0; i < N; i++) {
      const it = this.items[i], p = it.pos, q = it.quat;
      let sx = LW, sy = LH, bend = 0, black = 0;
      // the hanging sway (on the show clock, so it never stops breathing)
      const swayA = Math.sin(t * 0.9 + it.s1 * 6.28) * 0.07, swayZ = Math.sin(t * 1.3 + it.s2 * 6.28) * 0.025;

      if (s === 0) {
        if (this.mode === 'shatter') {
          const k = seg(T, it.start, it.start + FLIP), e = smoother(k);
          p.lerpVectors(it.tileP, it.hangP, e); p.z += Math.sin(Math.PI * k) * 1.4;
          q.setFromAxisAngle(AY, Math.PI * e).multiply(qa.setFromAxisAngle(AX, Math.sin(Math.PI * k) * (it.s3 - 0.5) * 0.7));
          const w = smooth(seg(T, it.start + FLIP * 0.8, it.start + FLIP + 1.2));
          q.multiply(qa.setFromAxisAngle(AZ, (it.s2 - 0.5) * 0.09 * e)).multiply(qb.setFromAxisAngle(AY, swayA * w)).multiply(qa.setFromAxisAngle(AZ, swayZ * w));
          const g = k <= 0 ? 1.002 : 1;
          sx = lerp(this.tileW * g, LW, e); sy = lerp(this.tileH * g, LH, e);
          bend = Math.sin(Math.PI * k) * 0.45;
        } else {
          const st = 0.15 + it.row * 0.1 + it.c * 0.04 + it.s1 * 0.2, k = seg(T, st, st + 1.3);
          p.copy(it.hangP); p.y += (1 - ease.land(k)) * this.Hv;
          q.copy(it.hangQ).multiply(qa.setFromAxisAngle(AZ, Math.sin(k * 9) * (1 - k) * 0.25 + swayZ)).multiply(qb.setFromAxisAngle(AY, swayA));
        }
      } else if (s === 1) {
        const k = seg(T, it.openDelay, it.openDelay + 1.7), e = ease.glide(k);
        p.lerpVectors(it.hangP, it.openP, e);
        const sw = 1 - e * 0.6;
        q.setFromAxisAngle(AY, Math.PI + it.dir * 0.8 * e).multiply(qa.setFromAxisAngle(AZ, (it.s2 - 0.5) * 0.09 + Math.sin(Math.PI * k) * 0.12 * it.dir))
          .multiply(qb.setFromAxisAngle(AY, swayA * sw)).multiply(qa.setFromAxisAngle(AZ, swayZ * sw));
        bend = Math.sin(Math.PI * k) * 0.2 * it.dir;
      } else {
        const st = it.snapT + (ROWS - 1 - it.row) * 0.035 + it.s3 * 0.06, k = seg(T, st, st + 1.15);
        const jolt = T > it.snapT && T < st ? 0.04 : 0;
        p.x = lerp(it.openP.x, it.floorP.x, smooth(k)) + Math.sin(k * Math.PI * 3 + it.s1 * 6) * 0.25 * (1 - k) * Math.min(k * 4, 1);
        p.y = lerp(it.openP.y + jolt, it.floorP.y, k * k);
        p.z = lerp(it.openP.z, it.floorP.z, smooth(k));
        qa.setFromAxisAngle(AY, Math.PI + it.dir * 0.8).multiply(qb.setFromAxisAngle(AZ, (it.s2 - 0.5) * 0.09));
        if (k <= 0) qa.multiply(qb.setFromAxisAngle(AY, swayA * 0.4)).multiply(this._q.setFromAxisAngle(AZ, swayZ * 0.4));
        q.slerpQuaternions(qa, it.floorQ, smoother(k));
        q.multiply(qb.setFromAxisAngle(AZ, Math.sin(k * Math.PI * 2 + it.s4 * 6) * 0.6 * (1 - k) * Math.min(k * 3, 1)));
        bend = Math.sin(Math.PI * k) * 0.35 * (it.s4 - 0.5) * 2;
      }

      if (L >= 0) {
        // spiral into a ring on the record, rotating with it, turning gloss black
        const k = seg(L, 0.02 + it.inner * 0.03 + it.s1 * 0.08, 0.62 + it.s2 * 0.08), e = ease.glide(k);
        const a = it.ringA + this.angle + (1 - e) * 1.6, rr = it.ringR * this.RV;
        this._v.set(Math.cos(a) * rr, Math.sin(a) * rr, 0.02 + i * 0.0003);
        p.set(lerp(it.p0.x, this._v.x, e), lerp(it.p0.y, this._v.y, e), lerp(it.p0.z, this._v.z, e) + Math.sin(Math.PI * k) * 0.8);
        qa.setFromAxisAngle(AZ, a + Math.PI / 2).multiply(qb.setFromAxisAngle(AY, Math.PI));
        q.slerpQuaternions(it.q0, qa, smoother(k));
        const tw = (Math.PI * 2 * rr / it.ringN) * 1.05;
        sx = lerp(LW, tw, e); sy = lerp(LH, (tw / LABEL_ASPECT) * 0.85, e);
        black = smooth(seg(L, 0.3, 0.62));
        bend = Math.sin(Math.PI * k) * 0.3;
        if (L > 0.74) sx = sy = 0.0001;
      }

      m.compose(p, q, sc.set(sx, sy, 1));
      this.labels.setMatrixAt(i, m);
      this.aDyn[i * 2] = black; this.aDyn[i * 2 + 1] = bend;
      if (sx > 0.001) anyVisible = true;
      it.hole.set(0, 0.3, 0.002).applyMatrix4(m);     // where its string is tied
    }
    this.labels.visible = anyVisible;
    this.labels.instanceMatrix.needsUpdate = true; this.dynAttr.needsUpdate = true;
    this.updateStrings(s, T, L);
  }

  updateStrings(s, T, L) {
    const P = this.strPos, top = this.Hv / 2 + 2;
    for (let i = 0; i < N; i++) {
      const it = this.items[i], lo = it.hole;
      const up = it.row === 0 ? this._top.set(lo.x, top, lo.z) : this.items[i - COLS].hole;
      let k = 1;                                    // how much of the string is there (1 = all)
      if (s === 0 && this.mode === 'shatter') k = smooth(seg(T, 2.1 + it.row * 0.1 + it.c * 0.03, 2.6 + it.row * 0.1 + it.c * 0.03));
      if (s === 2) k = 1 - ease.expoOut(seg(T, it.snapT, it.snapT + 0.3));
      if (L >= 0) k = 0;
      // the string grows down from its upper end; when cut it whips back up to it
      P[i * 6] = up.x; P[i * 6 + 1] = up.y; P[i * 6 + 2] = up.z;
      P[i * 6 + 3] = lerp(up.x, lo.x, k); P[i * 6 + 4] = lerp(up.y, lo.y, k); P[i * 6 + 5] = lerp(up.z, lo.z, k);
    }
    this.strAttr.needsUpdate = true;
    this.strings.visible = L < 0;
  }
}

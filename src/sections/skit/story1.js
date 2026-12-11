// SKIT 1, told as its own story: "Ghar Ki Soch" (Kartik's script, Today / Present): equality begins at home.
//
// It keeps the skit's past | present seam and its two entries (the torn page, the band's star) from index.js,
// and adds the play itself:
//   * a house drawn in light (two floors, five rooms, one per character), half old type, half new, cut by the seam
//   * each room's window glows with its character's object: Papa's pan, Mummy's briefcase, Dadaji's knife,
//     Rahul's chef hat, Priya's cricket bat
//   * the cast across the bottom, one card each
//   * the old thinking on the past side is struck out and rewritten on the present side, one line at a time,
//     each tied to the character who proves it wrong in the play
//   * the finale: the seam sweeps, every window lights, "Equality begins at home" (the play's closing line).
// Steps: 0 title (the house draws itself behind it), 1 the house and its family, 2 old thinking / at home today
//        (cycles on its own until the next click), 3 equality begins at home.
import * as THREE from 'three';
import { clamp, lerp, smooth, smoother, invLerp, ease, rng } from '../../core/util.js';
import './story1.css';

export const STORY = {
  kicker: 'Skit 1',
  hero: 'Ghar Ki Soch',
  name: 'Equality begins at home',
  // rooms: [x0, y0, x1, y1] in house units (the house is 9 wide, the walls 4.4 high, the roof to 6.2)
  cast: [
    { id: 'dadaji', name: 'Dadaji', role: 'Helps cook', icon: 'carrot', room: [1.5, -2.2, 4.5, 0] },
    { id: 'papa', name: 'Papa', role: 'Cooks tonight', icon: 'pan', room: [-4.5, -2.2, -1.5, 0] },
    { id: 'mummy', name: 'Mummy', role: 'Leads at work', icon: 'case', room: [-1.5, -2.2, 1.5, 0] },
    { id: 'rahul', name: 'Rahul', role: 'Future chef', icon: 'chef', room: [-4.5, 0, 0, 2.2] },
    { id: 'priya', name: 'Priya', role: 'Future engineer', icon: 'rocket', room: [0, 0, 4.5, 2.2] },
  ],
  oldLabel: 'Old thinking',
  newLabel: 'At home today',
  flips: [
    { who: 'papa', old: "Housework is women's work", now: 'Housework is family work' },
    { who: 'mummy', old: "A woman's place is at home", now: 'Mummy leads the big meeting' },
    { who: 'rahul', old: "Boys don't cook", now: 'Chef Rahul' },
    { who: 'priya', old: 'Maths is for boys', now: 'First rank in Maths' },
    { who: 'priya', old: "Girls don't play cricket", now: 'Priya opens the batting' },
    { who: 'dadaji', old: 'Too old to change', now: 'Learning never stops' },
  ],
  finale: ['Equality', 'begins at home'],
};
const FLIP = 4.4;          // seconds per old -> new line in step 2

// 24x24 stroke icons (also drawn into the windows)
export const ICONS = {
  pan: 'M3 12a6 6 0 1 0 12 0a6 6 0 1 0 -12 0 M15 12h7 M7 10.5h3',
  case: 'M3 8h18v11H3z M9 8V5h6v3 M3 13h18 M11 13v2h2v-2',
  carrot: 'M4 20C6 14 10.5 9.5 15 8.5C15.5 13 10.5 17.5 4 20Z M8.5 15.5l2 1 M11 12.5l1.8 1 M15 8.5l1.5-5 M15 8.5l5.5-1 M15 8.5l4-4',
  chef: 'M7 14h10v6H7z M7 14c-3 0-4-3-2.5-5c1-1.4 2.6-1.4 3.4-.8c.4-2.2 2-3.2 4.1-3.2s3.7 1 4.1 3.2c.8-.6 2.4-.6 3.4.8c1.5 2 .5 5-2.5 5 M7 17h10',
  rocket: 'M12 2c3 2.2 4.8 6 4 11l-4 3-4-3c-.8-5 1-8.8 4-11z M12 9m-1.6 0a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0 -3.2 0 M8 13l-3 2.2V19l3.6-1.8 M16 13l3 2.2V19l-3.6-1.8 M10.5 19.5L12 22l1.5-2.5',
};
const svg = (d) => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"><path d="${d}"/></svg>`;

const COMMON = /* glsl */`
uniform float uSeam, uT; uniform vec2 uView; uniform vec3 uA, uB, uC;
float side(){ float sx = gl_FragCoord.x/uView.x; return smoothstep(uSeam - 0.002, uSeam + 0.002, sx); }
vec3 sepia(float k){ return mix(vec3(0.16, 0.09, 0.04), vec3(0.98, 0.84, 0.6), k); }
vec3 now(float x){ x = fract(x); return x < 0.5 ? mix(uA, uB, x*2.0) : mix(uB, uC, (x - 0.5)*2.0); }
`;
// the house's lines: thick quads, drawn on in order (aK), half sepia ink, half present light
const LINE_VS = /* glsl */`
attribute float aK; attribute float aDim; varying float vK; varying float vDim;
void main(){ vK = aK; vDim = aDim; gl_Position = projectionMatrix*modelViewMatrix*vec4(position, 1.0); }`;
const LINE_FS = /* glsl */`
${COMMON}
uniform float uDraw, uOp; varying float vK; varying float vDim;
void main(){
  if (vK > uDraw) discard;
  float s = side();
  float head = exp(-(uDraw - vK)*60.0)*step(uDraw, 0.999);        // the running tip of the pen is hot
  vec3 past = sepia(0.95)*0.95;
  vec3 pres = mix(now(gl_FragCoord.y/uView.y*0.7 + uT*0.04), vec3(1.0), 0.45)*0.95;
  vec3 col = mix(past, pres, s)*vDim + vec3(1.0, 0.85, 0.6)*head*1.5;
  gl_FragColor = vec4(col*uOp, 1.0);
}`;
// a window: warm lamplight with the character's object standing in it as a silhouette
const WIN_VS = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position, 1.0); }';
const WIN_FS = /* glsl */`
${COMMON}
uniform sampler2D tIcon; uniform float uLit, uHi, uOp; varying vec2 vUv;
void main(){
  float s = side();
  vec2 c = vUv - 0.5;
  float glow = 1.0 - smoothstep(0.1, 0.75, length(c*vec2(0.9, 1.2)));
  vec3 lamp = mix(vec3(1.0, 0.72, 0.38), mix(vec3(1.0, 0.9, 0.75), now(vUv.y*0.4 + uT*0.03), 0.35), s);
  float ic = texture2D(tIcon, vUv).r;
  float blind = 0.86 + 0.14*smoothstep(0.2, 0.5, abs(fract(vUv.y*9.0) - 0.5));      // soft blinds in the glass
  float flick = 0.97 + 0.03*sin(uT*7.3 + vUv.x*3.0)*sin(uT*3.1);
  vec3 col = lamp*(0.22 + 0.55*glow)*uLit*(1.0 + uHi*0.9)*blind*flick;
  col = mix(col, col*0.12, ic*uLit);                                   // the object stands against the light
  col += vec3(1.0)*uHi*glow*0.25;
  float edge = smoothstep(0.0, 0.04, vUv.x)*smoothstep(1.0, 0.96, vUv.x)*smoothstep(0.0, 0.04, vUv.y)*smoothstep(1.0, 0.96, vUv.y);
  gl_FragColor = vec4(col*edge*uOp, 1.0);
}`;
const HALO_FS = /* glsl */`
${COMMON}
uniform float uLit, uHi, uOp; varying vec2 vUv;
void main(){
  float s = side(); vec2 c = vUv - 0.5;
  float g = exp(-dot(c, c)*14.0);
  vec3 lamp = mix(vec3(1.0, 0.62, 0.28), now(0.3 + uT*0.03), s*0.6);
  gl_FragColor = vec4(lamp*g*(0.12*uLit + 0.5*uHi)*uOp, 1.0);
}`;
// dust motes in the light, drifting up
const MOTE_VS = /* glsl */`
attribute float aR; uniform float uT, uPx; varying float vA;
void main(){
  vec3 p = position; p.y = mod(p.y + uT*(0.12 + aR*0.25) + 6.0, 12.0) - 6.0; p.x += sin(uT*0.3 + aR*20.0)*0.3;
  vec4 mv = modelViewMatrix*vec4(p, 1.0); gl_Position = projectionMatrix*mv;
  gl_PointSize = uPx*(1.0 + aR*2.0)/(-mv.z)*6.0; vA = 0.35 + 0.65*aR;
}`;
const MOTE_FS = /* glsl */`
${COMMON}
uniform float uOp; varying float vA;
void main(){ vec2 c = gl_PointCoord - 0.5; float d = exp(-dot(c, c)*18.0); float s = side();
  vec3 col = mix(vec3(1.0, 0.78, 0.48), now(gl_FragCoord.y/uView.y + uT*0.05), s);
  gl_FragColor = vec4(col*d*vA*uOp*0.5, 1.0); }`;

// the floor in front of the house: a faint tiled courtyard, with the light from each lit window spilling across it
const FLOOR_FS = /* glsl */`
${COMMON}
uniform float uOp; uniform vec3 uPoolLo; uniform vec2 uPoolHi; varying vec2 vUv;
float pool(vec2 p, float x, float w, float len){ vec2 d = vec2((p.x - x)/(w + p.y*0.18), p.y/len); return exp(-d.x*d.x*2.2)*exp(-max(d.y, 0.0)*1.6)*smoothstep(-0.05, 0.25, p.y); }
void main(){
  float s = side();
  vec2 p = vec2((vUv.x - 0.5)*18.0, vUv.y*7.0);          // x across, y = distance out from the front wall
  vec2 g = abs(fract(vec2(p.x*0.5, p.y*0.7)) - 0.5);
  float tile = (1.0 - smoothstep(0.0, 0.035, min(g.x, g.y)))*0.07;
  float fade = smoothstep(7.0, 1.5, p.y)*smoothstep(9.0, 5.0, abs(p.x));
  float lo = pool(p, -3.0, 0.9, 2.6)*uPoolLo.x + pool(p, 0.0, 0.9, 2.6)*uPoolLo.y + pool(p, 3.0, 0.9, 2.6)*uPoolLo.z;
  float hi = pool(p, -2.25, 1.6, 1.6)*uPoolHi.x + pool(p, 2.25, 1.6, 1.6)*uPoolHi.y;
  float light = lo + hi*0.45;
  vec3 warm = mix(vec3(1.0, 0.66, 0.32), mix(vec3(1.0, 0.86, 0.66), now(0.25 + p.x*0.02 + uT*0.03), 0.5), s);
  vec3 ink = mix(sepia(0.55), mix(uA, uB, 0.5)*0.6, s);
  vec3 col = ink*tile*(0.35 + light*1.6) + warm*light*0.6;
  gl_FragColor = vec4(col*fade*uOp, 1.0);
}`;
// slow rays of light from behind the roof: faint while the family is up, a full dawn at the finale
const BURST_FS = /* glsl */`
${COMMON}
uniform float uOp; varying vec2 vUv;
void main(){
  float s = side();
  vec2 c = (vUv - vec2(0.5, 0.42))*vec2(2.0, 1.25);
  float r = length(c), a = atan(c.y, c.x);
  float rays = pow(0.5 + 0.5*sin(a*18.0 + uT*0.05), 6.0)*0.7 + pow(0.5 + 0.5*sin(a*7.0 - uT*0.03 + 1.3), 4.0)*0.5;
  float fall = exp(-r*2.2);
  float core = exp(-r*r*9.0);
  vec3 dawn = mix(vec3(1.0, 0.72, 0.4), mix(vec3(1.0, 0.84, 0.6), vec3(0.62, 0.85, 1.0), 0.45), s);
  vec3 col = dawn*(rays*fall*0.32 + core*0.35);
  gl_FragColor = vec4(col*uOp*smoothstep(1.4, 0.6, r), 1.0);
}`;

function iconTexture(d) {
  const c = document.createElement('canvas'); c.width = c.height = 256; const g = c.getContext('2d');
  g.fillStyle = '#000'; g.fillRect(0, 0, 256, 256);
  g.save(); g.translate(48, 40); g.scale(160 / 24, 160 / 24);
  g.strokeStyle = '#fff'; g.lineWidth = 2.2; g.lineCap = 'round'; g.lineJoin = 'round';
  g.stroke(new Path2D(d)); g.restore();
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.NoColorSpace; return t;
}

/** Thick line segments as quads, with a draw order (aK, 0..1) and a brightness (aDim). */
function lineGeometry(segs, w = 0.06) {
  const pos = [], k = [], dim = [], idx = []; const n = segs.length;
  const quad = (a, b, nx, ny, ex, ey, k0, k1, d) => {
    const o = pos.length / 3;
    pos.push(a[0] - ex + nx, a[1] - ey + ny, a[2], a[0] - ex - nx, a[1] - ey - ny, a[2], b[0] + ex + nx, b[1] + ey + ny, b[2], b[0] + ex - nx, b[1] + ey - ny, b[2]);
    k.push(k0, k0, k1, k1); dim.push(d, d, d, d);
    idx.push(o, o + 1, o + 2, o + 1, o + 3, o + 2);
  };
  segs.forEach(([a, b, d = 1], i) => {
    const dx = b[0] - a[0], dy = b[1] - a[1]; const L = Math.hypot(dx, dy);
    const k0 = i / n, k1 = (i + 1) / n, h = w * 0.5;
    if (L < 1e-6) { quad(a, b, h, 0, 0, 0, k0, k1, d); quad(a, b, 0, h, 0, 0, k0, k1, d); return; }   // a depth edge: a cross of two ribbons
    // extend each end by half a width so corners close
    quad(a, b, (-dy / L) * h, (dx / L) * h, (dx / L) * h, (dy / L) * h, k0, k1, d);
  });
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setAttribute('aK', new THREE.Float32BufferAttribute(k, 1));
  g.setAttribute('aDim', new THREE.Float32BufferAttribute(dim, 1));
  g.setIndex(idx); return g;
}

export function storySkit(Base) {
  return class Skit1 extends Base {
    constructor(ctx) {
      super(ctx);
      this.cfg = { ...this.cfg, hero: STORY.hero, name: STORY.name, pairs: STORY.flips.map((f) => [f.old, f.now]) };
      this.steps = 4;
      this.stepT = 0;
    }

    async load() {
      await Promise.all([super.load(), document.fonts.load('900 100px "Playfair Display"'), document.fonts.load('400 100px Anton'),
        document.fonts.load('500 40px Inter'), document.fonts.load('700 30px "Space Mono"')]);
      this.rows.forEach((r) => { r.m.visible = false; });     // the old stream of phrases read as noise on a projector
      this.buildHouse();
      this.buildMotes();
      this.buildDom();
    }

    buildHouse() {
      const U = this.U;
      const g = new THREE.Group(); g.position.set(0, -0.15, -5); this.house = g; this.scene.add(g);
      const D = -1.6;                               // depth of the back wall
      const F = (x, y) => [x, y, 0], B = (x, y) => [x, y, D];
      const segs = [];
      const outline = [[-4.5, -2.2], [4.5, -2.2], [4.5, 2.2], [0, 4.2], [-4.5, 2.2]];
      // the ground first, then the walls, the roof, the floors and rooms, then depth
      const pathF = (pts, d = 1, close = true) => { for (let i = 0; i < pts.length - (close ? 0 : 1); i++) segs.push([F(...pts[i]), F(...pts[(i + 1) % pts.length]), d]); };
      segs.push([F(-6.2, -2.2), F(6.2, -2.2), 0.6]);
      pathF([[4.5, -2.2], [4.5, 2.2], [0, 4.2], [-4.5, 2.2], [-4.5, -2.2]], 1, false);
      segs.push([F(-5.1, 1.95), F(0, 4.55), 1], [F(0, 4.55), F(5.1, 1.95), 1]);      // the roof's eaves
      segs.push([F(2.4, 3.3), F(2.4, 4.5), 0.9], [F(2.4, 4.5), F(3.3, 4.5), 0.9], [F(3.3, 4.5), F(3.3, 2.85), 0.9]);   // chimney
      segs.push([F(-4.5, 0), F(4.5, 0), 0.9]);                                          // the floor between storeys
      segs.push([F(-1.5, -2.2), F(-1.5, 0), 0.8], [F(1.5, -2.2), F(1.5, 0), 0.8], [F(0, 0), F(0, 2.2), 0.8]);
      // the back wall and the edges that give it depth
      for (let i = 0; i < outline.length; i++) segs.push([B(...outline[i]), B(...outline[(i + 1) % outline.length]), 0.35]);
      for (const p of outline) segs.push([F(...p), B(...p), 0.45]);
      this.houseU = { ...U, uDraw: { value: 0 }, uOp: { value: 0 } };
      const lines = new THREE.Mesh(lineGeometry(segs, 0.07), new THREE.ShaderMaterial({ uniforms: this.houseU, vertexShader: LINE_VS, fragmentShader: LINE_FS,
        transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide }));
      lines.renderOrder = 2; g.add(lines);
      // windows: one per room, one per character
      this.windows = {};
      for (const c of STORY.cast) {
        const [x0, y0, x1, y1] = c.room; const w = (x1 - x0) * 0.62, h = (y1 - y0) * 0.64;
        const u = { ...U, tIcon: { value: iconTexture(ICONS[c.icon]) }, uLit: { value: 0 }, uHi: { value: 0 }, uOp: { value: 1 } };
        const m = new THREE.Mesh(new THREE.PlaneGeometry(h * 1.0 * (w / h > 1.6 ? 1 : 1), h), new THREE.ShaderMaterial({ uniforms: u, vertexShader: WIN_VS, fragmentShader: WIN_FS,
          transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending }));
        m.scale.set(w / h, 1, 1);
        m.position.set((x0 + x1) / 2, (y0 + y1) / 2 + 0.05, -0.02); m.renderOrder = 1; g.add(m);
        // the icon is square: keep it square inside a wide window by cropping the uv
        const ar = w / h; if (ar > 1) { const uv = m.geometry.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setX(i, 0.5 + (uv.getX(i) - 0.5) * ar); uv.needsUpdate = true;
          u.tIcon.value.wrapS = THREE.ClampToEdgeWrapping; }
        const hu = { ...U, uLit: u.uLit, uHi: u.uHi, uOp: u.uOp };
        const halo = new THREE.Mesh(new THREE.PlaneGeometry(w * 2.4, h * 2.6), new THREE.ShaderMaterial({ uniforms: hu, vertexShader: WIN_VS, fragmentShader: HALO_FS,
          transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending }));
        halo.position.copy(m.position); halo.position.z = -0.05; halo.renderOrder = 0; g.add(halo);
        this.windows[c.id] = u;
      }
      // the window frames: a cross in each, drawn with the walls
      const frames = [];
      for (const c of STORY.cast) {
        const [x0, y0, x1, y1] = c.room; const cx = (x0 + x1) / 2, cy = (y0 + y1) / 2 + 0.05; const w = (x1 - x0) * 0.62 / 2, h = (y1 - y0) * 0.64 / 2;
        frames.push([F(cx - w, cy - h), F(cx + w, cy - h), 0.7], [F(cx + w, cy - h), F(cx + w, cy + h), 0.7], [F(cx + w, cy + h), F(cx - w, cy + h), 0.7], [F(cx - w, cy + h), F(cx - w, cy - h), 0.7]);
      }
      this.frameU = { ...U, uDraw: { value: 0 }, uOp: { value: 0 } };
      const fr = new THREE.Mesh(lineGeometry(frames, 0.045), new THREE.ShaderMaterial({ uniforms: this.frameU, vertexShader: LINE_VS, fragmentShader: LINE_FS,
        transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending }));
      fr.position.z = 0.01; fr.renderOrder = 3; g.add(fr);

      // the courtyard floor, lit by the windows
      this.floorU = { ...U, uOp: { value: 0 }, uPoolLo: { value: new THREE.Vector3() }, uPoolHi: { value: new THREE.Vector2() } };
      const floor = new THREE.Mesh(new THREE.PlaneGeometry(18, 7), new THREE.ShaderMaterial({ uniforms: this.floorU, vertexShader: WIN_VS, fragmentShader: FLOOR_FS,
        transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide }));
      // uv.y = 0 at the front wall, 1 out towards the audience
      floor.rotation.x = Math.PI / 2; floor.position.set(0, -2.2, 3.5); floor.renderOrder = -1; g.add(floor);
      // the dawn behind the roof
      this.burstU = { ...U, uOp: { value: 0 } };
      const burst = new THREE.Mesh(new THREE.PlaneGeometry(30, 18), new THREE.ShaderMaterial({ uniforms: this.burstU, vertexShader: WIN_VS, fragmentShader: BURST_FS,
        transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending }));
      burst.position.set(0, 3.0, -3.5); burst.renderOrder = -3; g.add(burst);
    }

    buildMotes() {
      const N = 420, r = rng(11), pos = new Float32Array(N * 3), ar = new Float32Array(N);
      for (let i = 0; i < N; i++) { pos[i * 3] = (r() - 0.5) * 22; pos[i * 3 + 1] = (r() - 0.5) * 12; pos[i * 3 + 2] = -2 - r() * 14; ar[i] = r(); }
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(pos, 3)); g.setAttribute('aR', new THREE.BufferAttribute(ar, 1));
      this.moteU = { ...this.U, uOp: { value: 0 }, uPx: { value: 1 } };
      const p = new THREE.Points(g, new THREE.ShaderMaterial({ uniforms: this.moteU, vertexShader: MOTE_VS, fragmentShader: MOTE_FS, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
      p.frustumCulled = false; p.renderOrder = -2; this.scene.add(p);
    }

    buildDom() {
      const el = document.createElement('div'); el.className = 's1';
      el.innerHTML = `
        <div class="s1-head"><span class="s1-k">${STORY.kicker}</span><span class="s1-t">${STORY.hero}</span></div>
        <div class="s1-flip">
          <div class="s1-old"><span class="s1-lab">${STORY.oldLabel}</span><span class="s1-lw"><span class="s1-line"></span><i class="s1-strike"></i></span></div>
          <div class="s1-new"><span class="s1-lab">${STORY.newLabel}</span><span class="s1-line"></span></div>
        </div>
        <div class="s1-final"><span class="s1-f1">${STORY.finale[0]}</span><span class="s1-f2">${STORY.finale[1]}</span></div>
        <div class="s1-cast">${STORY.cast.map((c) => `
          <div class="s1-card" data-id="${c.id}"><span class="s1-ic">${svg(ICONS[c.icon])}</span>
            <span class="s1-txt"><b>${c.name}</b><em>${c.role}</em></span></div>`).join('')}</div>`;
      this.el.appendChild(el); this.dom = el;
      this.$ = (s) => el.querySelector(s);
      this.cards = Object.fromEntries([...el.querySelectorAll('.s1-card')].map((n) => [n.dataset.id, n]));
      this.flipIdx = -1;
      this.domFade = 1;
    }

    enter(from) {
      super.enter(from);
      this.stepT = 0; this.flipIdx = -1; this.domFade = 1; this.lastBeat = -1;
      this.U.uSeam.value = -1;
    }

    setStep(i, instant = false) {
      this.step = i;
      if (instant) { this.endSeam(); this.t0 = this.time - 10; this.stepT = this.time - 10; this.sweepT = i >= 3 ? this.time - 10 : Infinity; return; }
      this.stepT = this.time; this.lastBeat = -1;
      if (i >= 3) { this.sweepT = this.time; if (this.sound) { this.cine.riser(0, 0.9); this.cine.impact(0.95, 1); this.cine.shimmer(1.0, 196, 4, 0.05); } }
      else if (this.sound) { this.cine.whoosh(0, 0.8, -0.4, 0.4, 0.3); if (i === 1) this.cine.shimmer(0.3, 196, 3, 0.04); }
    }
    hurry() {
      if (this.step === 0) return super.hurry();
      if (this.step === 1 && this.time - this.stepT < 1.4) { this.stepT = this.time - 3; return true; }
      return false;
    }

    update(t, dt) {
      super.update(t, dt);
      const U = this.U, et = t - this.t0, st = t - this.stepT, step = this.step;
      const sw = this.sweepT < Infinity ? ease.glide(invLerp(0, 1.1, t - this.sweepT)) : 0;
      // where the seam sits: it opens at the centre, rests at the right edge while the title and the family are up
      // (so every word reads whole), comes back to the middle for old | new, and sweeps off left at the finale.
      const open = smoother(invLerp(0.15, 0.9, et));
      let seam = 0.5;
      if (step <= 1) seam = lerp(0.5, 1.06, ease.glide(invLerp(1.2, 2.6, et)));      // fully off the right edge, so no line shows there
      else if (step === 2) seam = lerp(1.06, 0.5, ease.glide(invLerp(0, 0.9, st))) + Math.sin(t * 0.35) * 0.01;
      else seam = lerp(0.5, -0.01, sw);
      U.uSeam.value = open < 0.01 ? -1 : seam;
      // the past background goes down to a dark print so the house and the words carry the light
      this.bgU.uOn.value *= lerp(1, 0.4, smooth(invLerp(1.0, 3.0, et)));

      // the WebGL title: big in step 0, gone once the house takes the screen (the header keeps the name)
      const titleOut = step >= 1 ? smooth(invLerp(0, 0.7, st)) : 0;
      for (const h of [this.hero, this.sub]) {
        h.u.uOp.value *= 1 - titleOut;
        h.m.position.y = h.y + titleOut * 1.2;
      }
      // the house: draws itself behind the title, then comes forward and lights up
      const draw = ease.silk(invLerp(0.9, 3.4, et));
      this.houseU.uDraw.value = draw * 1.001;
      this.frameU.uDraw.value = ease.silk(invLerp(2.6, 3.8, et)) * 1.001;
      const houseOp = step === 0 ? 0.24 : step === 1 ? lerp(0.24, 1, smooth(invLerp(0, 1, st))) : step === 2 ? lerp(1, 0.38, smooth(invLerp(0, 0.8, st))) : lerp(0.38, 1, smooth(invLerp(0, 1.2, st)));
      this.houseU.uOp.value = houseOp; this.frameU.uOp.value = houseOp;
      const hz = step === 0 ? -6.5 : step === 2 ? -7 : -5;
      this.house.position.z = damp(this.house.position.z, hz, 2.2, dt);
      this.house.rotation.y = Math.sin(t * 0.15) * 0.08;
      this.house.position.y = damp(this.house.position.y, step === 0 ? -0.6 : 0.15, 2.2, dt);
      this.moteU.uOp.value = smooth(invLerp(0.6, 2.5, et)) * (step >= 1 ? 1 : 0.6);
      this.moteU.uPx.value = this.ctx.size.h * (this.ctx.show.pixelRatio || 1) / 1080;

      // the flip cycle (step 2): which line, and how far into it
      const fi = step === 2 ? Math.floor(Math.max(0, st - 0.6) / FLIP) % STORY.flips.length : -1;
      const ft = step === 2 ? (Math.max(0, st - 0.6) % FLIP) : 0;
      const flip = fi >= 0 ? STORY.flips[fi] : null;
      if (fi !== this.flipIdx) {
        this.flipIdx = fi;
        if (flip) { this.$('.s1-old .s1-line').textContent = flip.old; this.$('.s1-new .s1-line').textContent = flip.now; }
      }
      const strike = flip ? ease.silk(invLerp(1.2, 1.7, ft)) : 0;
      const rewrite = flip ? ease.silk(invLerp(1.65, 2.3, ft)) : 0;
      const flipOut = flip ? smooth(invLerp(FLIP - 0.45, FLIP, ft)) : 1;
      const flipIn = flip ? smooth(invLerp(0, 0.5, ft)) : 0;
      if (flip && this.sound) {
        const beat = Math.floor(Math.max(0, st - 0.6) / FLIP);
        if (beat !== this.lastBeat && ft > 1.65) { this.lastBeat = beat; this.cine.tick(0, 2200, 0.05); this.cine.impact(0, 0.25); }
      }

      // windows: dark until the family arrives, each one lights with its card; in step 2 the room of the line on screen flares
      STORY.cast.forEach((c, i) => {
        const w = this.windows[c.id];
        const lit = step === 0 ? 0 : step === 1 ? smooth(invLerp(0.5 + i * 0.32, 0.9 + i * 0.32, st)) : 1;
        const hi = step === 2 && flip && flip.who === c.id ? rewrite * (1 - flipOut) : step >= 3 ? 0.35 + 0.15 * Math.sin(t * 1.6 + i) : 0;
        w.uLit.value = damp(w.uLit.value, lit * (step === 2 ? 0.75 : 1), 8, dt);
        w.uHi.value = damp(w.uHi.value, hi, 6, dt);
      });

      // the floor glows under the lit rooms; the dawn rises behind the roof
      const L = (id) => this.windows[id].uLit.value * (1 + this.windows[id].uHi.value * 1.5);
      this.floorU.uPoolLo.value.set(L('papa'), L('mummy'), L('dadaji'));
      this.floorU.uPoolHi.value.set(L('rahul'), L('priya'));
      this.floorU.uOp.value = smooth(invLerp(2.0, 3.6, et)) * (step === 0 ? 0.4 : step === 2 ? 0.55 : 1);
      const burstT = step === 0 ? 0 : step === 1 ? 0.2 * smooth(invLerp(1.5, 3.5, st)) : step === 2 ? 0.06 : 0.2 + 0.6 * ease.silk(invLerp(0.6, 2.4, st));
      this.burstU.uOp.value = damp(this.burstU.uOp.value, burstT, 2.5, dt);

      // DOM
      const D = this.dom.style, fade = this.domFade;
      const vis = (sel, a, y = 0, s = 1) => { const n = this.$(sel); n.style.opacity = (a * fade).toFixed(3); n.style.transform = `translate3d(0, ${y.toFixed(2)}vh, 0) scale(${s.toFixed(3)})`; };
      vis('.s1-head', step >= 1 ? smooth(invLerp(0.3, 1.0, st)) * (step === 3 ? 1 - smooth(invLerp(0, 0.6, st)) * 0.4 : 1) : 0, step >= 1 ? (1 - ease.silk(invLerp(0.3, 1.1, st))) * -2 : -2);
      // cards: rise in one by one in step 1, stay; the one in the current line lifts
      STORY.cast.forEach((c, i) => {
        const n = this.cards[c.id];
        const k = step === 0 ? 0 : step === 1 ? ease.silk(invLerp(0.45 + i * 0.32, 1.25 + i * 0.32, st)) : 1;
        const on = step === 2 && flip && flip.who === c.id ? rewrite * (1 - flipOut) : step >= 3 ? 1 : 0;
        n.style.opacity = (k * fade * (step === 2 ? 0.55 + 0.45 * on : 1)).toFixed(3);
        n.style.transform = `translate3d(0, ${((1 - k) * 6 - on * 1.6).toFixed(2)}vh, 0)`;
        n.classList.toggle('on', on > 0.5);
      });
      const fl = step === 2 ? flipIn * (1 - flipOut) * smooth(invLerp(0.4, 0.9, st)) : 0;
      vis('.s1-old', fl, (1 - flipIn) * 2);
      this.$('.s1-strike').style.transform = `scaleX(${strike.toFixed(3)})`;
      this.$('.s1-old .s1-line').style.opacity = (1 - strike * 0.45).toFixed(3);
      vis('.s1-new', fl * rewrite, (1 - rewrite) * 2.5, 0.96 + 0.04 * rewrite);
      const fin = step >= 3 ? ease.silk(invLerp(0.9, 2.0, st)) : 0;
      vis('.s1-final', fin, (1 - fin) * 3, 0.94 + 0.06 * fin);
    }

    async leave() {
      // words off first (the capture only sees WebGL), then the present's bright beat from index.js
      await this.ctx.anim(0.4, (k) => { this.domFade = 1 - k; }, ease.silk);
      return super.leave();
    }
    exit() { super.exit(); this.domFade = 1; }
  };
}

const damp = (cur, target, k, dt) => lerp(cur, target, 1 - Math.exp(-k * dt));

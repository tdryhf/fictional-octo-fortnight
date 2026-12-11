// THE BAND (rebuilt Dec 2026, second pass).
//
// A dark concert stage. "THE BAND" rises letter by letter across the top under "CLASS 8I PRESENTS";
// then, one at a time, each piece of gear rides up out of the stage on its lift as its spotlight
// snaps on: the drum kit on its riser, the guitar, the bass, the two amp stacks, and last the vocal
// mic, front and centre. A caption names each (DRUMS above the kit, the rest on the floor in front). The play deck sits bottom-right.
//
// Steps: 0  the stage builds itself (above), the play deck appears once everything has landed
//        1  THE DROP: the track starts (if it is not already playing), the spots settle into two
//           colours (warm bronze and pale blue) with the drum kit as the hero, soft sweep beams fire
//           from behind the LED wall, the wall runs a quiet two-colour spectrum, and
//           the gear plays along: the kick drum's port and rings thump on every kick,
//           cymbals swing, strings shimmer, speaker cones pump, the mic grille glows with the vocal.
//           With no file the visuals run on a simulated groove so rehearsals still look right.
// Entry: the previous slide's last frame bursts outward as shards (the same seam as the dance).
// Leave: the spots go out one by one in reverse, the title sinks, the stage fades to black.
//
// Haze: dust motes drift through the spots and take each beam's colour, only inside the beams.
//
// Light is kept inside the grade on purpose: the bloom threshold is high and nothing flashes the
// whole frame to white. Song file: see src/sections/_shared/track.js. P = play/pause.
import * as THREE from 'three';
import { Section } from '../../core/section.js';
import { clamp, lerp, smooth, ease } from '../../core/util.js';
import { Shatter } from '../_shared/shatter.js';
import { Vortex, GoldString } from '../_shared/exits.js';
import { TrackDeck } from '../_shared/track.js';
import { Cine } from '../_shared/cine.js';
import { makeDrums, makeGuitar, makeMic, makeAmp } from './stage.js';
import './band.css';

const SHOT = typeof location !== 'undefined' && new URLSearchParams(location.search).has('shot');
const POST = { bloom: 0.7, bloomThreshold: 0.8, bloomRadius: 0.55, saturation: 1.08, vignette: 0.5, grain: 0.03, exposure: 1, toneMap: 1 };
const LETTER_H = 2.5, TITLE_Y = 10.0, TITLE_Z = -7.5;
const CAM = new THREE.Vector3(0, 3.7, 17.5), LOOK = new THREE.Vector3(0, 4.4, -3);
const N_SWEEP = 6;

const VS = /* glsl */`varying vec2 vUv; varying vec3 vW; void main(){ vUv = uv; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`;

// a title letter: R = fill, G = outline. Revealed by a soft wipe from the bottom, then a sheen passes.
const TITLE_FS = /* glsl */`
uniform sampler2D tL; uniform float uOpacity, uReveal, uSheen, uLine, uBeat, uPad, uX0, uX1;
uniform vec3 uTop, uBot, uLineCol;
varying vec2 vUv;
void main(){
  vec2 s = texture2D(tL, vUv).rg;
  float g = clamp((vUv.y - uPad) / (1.0 - 2.0 * uPad), 0.0, 1.0);
  float mask = 1.0 - smoothstep(uReveal * 1.25 - 0.25, uReveal * 1.25, g);
  float a = max(s.r, s.g) * uOpacity * mask; if (a < 0.003) discard;
  float gx = mix(uX0, uX1, vUv.x);
  vec3 fill = mix(uBot, uTop, smoothstep(0.0, 1.0, g));
  float sd = (gx * 0.85 + g * 0.25 - uSheen) * 6.0; float sheen = exp(-sd * sd);
  vec3 col = fill * s.r * (0.72 + 0.12 * sheen) + uLineCol * s.g * (0.7 * uLine + 0.2 * uBeat);   // under the bloom threshold: crisp
  gl_FragColor = vec4(col, a);
}`;

// stage floor: dark lacquer with a faint board grid, pools of light under the spots, an LED lip at the front
const FLOOR_FS = /* glsl */`
uniform vec4 uPool[7]; uniform vec3 uPoolCol[7]; uniform float uLight, uLip, uT, uBeat;
varying vec2 vUv; varying vec3 vW;
void main(){
  vec2 p = vW.xz;
  float board = smoothstep(0.0, 0.04, fract(p.x / 1.2)) * (1.0 - smoothstep(0.96, 1.0, fract(p.x / 1.2)));
  vec3 col = vec3(0.018, 0.014, 0.016) * (0.75 + 0.25 * board);
  for (int i = 0; i < 7; i++) {
    vec2 d = (p - uPool[i].xy) / vec2(uPool[i].z, uPool[i].z * 0.8);
    col += uPoolCol[i] * uPool[i].w * exp(-dot(d, d) * 1.6) * 0.42;
  }
  float stage = 1.0 - smoothstep(3.15, 3.25, p.y);                         // the stage ends at z = 3.2
  float ld = (p.y - 3.2) * 9.0; float lip = exp(-ld * ld) * (1.0 - smoothstep(9.0 * uLip - 0.6, 9.0 * uLip + 0.2, abs(p.x))) * uLip;
  col = col * mix(0.25, 1.0, stage) + vec3(1.0, 0.42, 0.22) * lip * (0.9 + 0.6 * uBeat);
  gl_FragColor = vec4(col * uLight, 1.0);
}`;

// LED wall behind the band: a dot-pitch screen. Embers drift before the drop; after it, the spectrum.
const WALL_FS = /* glsl */`
uniform sampler2D tBars; uniform float uOn, uLight, uT, uDrop, uHue;
varying vec2 vUv;
float h(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); }
vec3 pal(float x){ x = fract(x); return 0.5 + 0.5 * cos(6.2831 * (x + vec3(0.0, 0.33, 0.67))); }
void main(){
  vec2 grid = vec2(96.0, 36.0);
  vec2 c = floor(vUv * grid), f = fract(vUv * grid);
  float dot_ = 1.0 - smoothstep(0.25, 0.42, length(f - 0.5));
  float x = (c.x + 0.5) / grid.x, y = (c.y + 0.5) / grid.y;
  float b = texture2D(tBars, vec2(0.01 + abs(x - 0.5) * 1.8, 0.5)).r;
  float lit = step(y, b * 0.62) * uDrop;
  vec3 ember = vec3(0.9, 0.22, 0.12) * (0.05 + 0.05 * sin(uT * 0.7 + x * 9.0 + y * 4.0)) * (1.0 - smoothstep(0.0, 0.8, y));
  float tw = step(0.985, h(c + floor(uT * 3.0))) * 0.25;
  vec3 hot = mix(vec3(0.91, 0.77, 0.54), vec3(0.62, 0.85, 1.0), smoothstep(0.15, 0.85, y + 0.15 * sin(uHue * 6.2831 + x * 3.0)));
  vec3 col = (ember + hot * lit * (0.09 + 0.1 * y) + vec3(1.0, 0.6, 0.4) * tw * 0.12) * dot_ * uOn;
  col *= (1.0 - smoothstep(0.7, 1.0, vUv.y)) * smoothstep(0.0, 0.05, vUv.y);
  gl_FragColor = vec4(col * uLight, 1.0);
}`;

const BEAM_VS = /* glsl */`uniform float uLen; varying float vH; varying vec3 vN, vV;
void main(){ vH = -position.y / uLen; vec4 w = modelMatrix * vec4(position, 1.0); vN = normalize(mat3(modelMatrix) * normal); vV = normalize(cameraPosition - w.xyz); gl_Position = projectionMatrix * viewMatrix * w; }`;
const BEAM_FS = /* glsl */`uniform vec3 uCol; uniform float uI; varying float vH; varying vec3 vN, vV;
void main(){ float f = abs(dot(normalize(vN), normalize(vV))); float a = f * f * pow(clamp(1.0 - vH, 0.0, 1.0), 1.3) * smoothstep(0.0, 0.05, vH) * uI; gl_FragColor = vec4(uCol * a, 1.0); }`;

// haze: dust motes drifting through the rig's spots. Each mote lights only inside a beam, in that
// beam's colour, so the light reads as real volume without adding anything to the dark.
const N_MOTE = 2400;
const MOTE_VS = /* glsl */`
attribute vec4 aSeed; uniform float uT, uPx; uniform vec3 uLamp[6], uDir[6], uCol[6]; uniform float uLen[6], uRad[6];
varying vec3 vC;
void main(){
  vec3 p = aSeed.xyz;
  p.y = mod(p.y + uT * (0.05 + 0.08 * aSeed.w), 14.0);
  p.x += sin(uT * 0.23 + aSeed.w * 40.0) * 0.25; p.z += cos(uT * 0.19 + aSeed.w * 23.0) * 0.2;
  vec3 c = vec3(0.0);
  for (int i = 0; i < 6; i++) {
    vec3 v = p - uLamp[i]; float s = dot(v, uDir[i]);
    float rr = length(v - uDir[i] * s), cr = uRad[i] * clamp(s / uLen[i], 0.0, 1.0);
    float w = (1.0 - smoothstep(cr * 0.55, cr, rr)) * step(0.5, s) * step(s, uLen[i]);
    c += uCol[i] * w;
  }
  vC = c * (0.45 + 0.9 * fract(aSeed.w * 91.7)) * (0.75 + 0.25 * sin(uT * 1.7 + aSeed.w * 60.0));
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_PointSize = clamp(uPx * 34.0 / -mv.z, 1.0, 5.0 * uPx);
  gl_Position = projectionMatrix * mv;
}`;
const MOTE_FS = /* glsl */`varying vec3 vC;
void main(){ float d = length(gl_PointCoord - 0.5); float a = 1.0 - smoothstep(0.1, 0.5, d); gl_FragColor = vec4(vC * a, 1.0); }`;

// the gear: where it stands, its spot, its caption and when it rises (seconds after the title)
const RIG = [
  { key: 'drums',  label: 'Drums',  at: 0.0,  pos: [0, 0.7, -4.6],   rotY: 0,     spot: '#ffe6cc', drop: '#e9c48a', r: 2.8, aim: 1.6 },
  { key: 'guitar', label: 'Guitar', at: 0.45, pos: [-5.6, 0, -0.4],  rotY: 0.42,  spot: '#e6f4ff', drop: '#9fd8ff', r: 1.6, aim: 1.4 },
  { key: 'bass',   label: 'Bass',   at: 0.9,  pos: [5.6, 0, -0.4],   rotY: -0.42, spot: '#f6e6ff', drop: '#9fd8ff', r: 1.6, aim: 1.6 },
  { key: 'ampL',   label: null,     at: 1.3,  pos: [-4.4, 0, -4.2],  rotY: 0.18,  spot: '#ffd9b8', drop: '#e9c48a', r: 1.3, aim: 1.6 },
  { key: 'ampR',   label: null,     at: 1.3,  pos: [4.4, 0, -4.2],   rotY: -0.18, spot: '#ffd9b8', drop: '#e9c48a', r: 1.3, aim: 1.6 },
  { key: 'vocals', label: 'Vocals', at: 1.75, pos: [0, 0, 1.4],      rotY: 0,     spot: '#fff2d6', drop: '#e9c48a', r: 1.4, aim: 1.4 },
];
const RISE = 1.15, SPOT_LEAD = 0.18;

export default class Band extends Section {
  static id = 'band';
  static title = 'The Band';

  constructor(ctx) {
    super(ctx);
    this.steps = 2;
    this.post = { ...POST };
    this.camera = new THREE.PerspectiveCamera(40, ctx.size.aspect, 0.1, 300);
    this.camera.position.copy(CAM);
    this.scene.add(this.camera);
    this.scene.background = new THREE.Color(0x030204);
    this.scene.fog = new THREE.FogExp2(0x030204, 0.012);
    this.dropT = Infinity; this.leaving = false; this.out = 0; this.hue = 0; this.kick = 0; this.punch = 0;
    this._v = new THREE.Vector3(); this._q = new THREE.Quaternion(); this._up = new THREE.Vector3(0, -1, 0);
  }

  /* ------------------------------------------------------------------ build */
  async load() {
    const S = this.scene, c = this.ctx.content.band || {};

    // spectrum texture (LED wall)
    this.barData = new Uint8Array(96 * 4);
    this.barTex = new THREE.DataTexture(this.barData, 96, 1, THREE.RGBAFormat);
    this.barTex.magFilter = this.barTex.minFilter = THREE.LinearFilter; this.barTex.needsUpdate = true;

    // floor
    this.floorU = { uPool: { value: RIG.map(() => new THREE.Vector4(0, 0, 1, 0)) }, uPoolCol: { value: RIG.map(() => new THREE.Color()) },
      uLight: { value: 1 }, uLip: { value: 0 }, uT: { value: 0 }, uBeat: { value: 0 } };
    this.floorU.uPool.value.push(new THREE.Vector4(0, 0, 1, 0)); this.floorU.uPoolCol.value.push(new THREE.Color());
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(80, 60), new THREE.ShaderMaterial({ uniforms: this.floorU, vertexShader: VS, fragmentShader: FLOOR_FS }));
    floor.rotation.x = -Math.PI / 2; S.add(floor);

    // drum riser with a lit edge
    const riserMat = new THREE.MeshBasicMaterial({ color: 0x0b0809 });
    const riser = new THREE.Mesh(new THREE.BoxGeometry(6.4, 0.7, 3.6), riserMat); riser.position.set(0, 0.35, -4.8); S.add(riser);
    this.riserEdgeU = { uCol: { value: new THREE.Color('#ff5a32') }, uI: { value: 0 } };
    const edgeMat = new THREE.ShaderMaterial({ uniforms: this.riserEdgeU, vertexShader: 'void main(){ gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: 'uniform vec3 uCol; uniform float uI; void main(){ gl_FragColor = vec4(uCol * uI, 1.0); }' });
    const edge = new THREE.Mesh(new THREE.BoxGeometry(6.4, 0.035, 0.035), edgeMat); edge.position.set(0, 0.7, -3.0); S.add(edge);

    // LED wall
    this.wallU = { tBars: { value: this.barTex }, uOn: { value: 0 }, uLight: { value: 1 }, uT: { value: 0 }, uDrop: { value: 0 }, uHue: { value: 0 } };
    const wall = new THREE.Mesh(new THREE.PlaneGeometry(36, 13.5), new THREE.ShaderMaterial({ uniforms: this.wallU, vertexShader: VS, fragmentShader: WALL_FS }));
    wall.position.set(0, 6.75, -10); S.add(wall);

    // the gear
    const build = { drums: () => makeDrums(), vocals: () => makeMic(), ampL: () => makeAmp(), ampR: () => makeAmp(),
      guitar: () => makeGuitar({ body: '#8c0f24', rim: '#36d6ff', accent: '#36d6ff' }),
      bass: () => makeGuitar({ bass: true, body: '#1b2a6e', rim: '#d06cff', accent: '#d06cff', strings: '#f3e6ff' }) };
    this.rig = RIG.map((r) => {
      const kit = build[r.key]();
      const holder = new THREE.Group(); holder.add(kit.group);
      holder.position.set(...r.pos); holder.rotation.y = r.rotY;
      S.add(holder);
      // its spotlight, from the rig above the stage
      const lamp = new THREE.Vector3(r.pos[0] * 0.8, 17, r.pos[2] + 3.5), tgt = new THREE.Vector3(r.pos[0], r.pos[1] + r.aim * 0.2, r.pos[2]);
      const len = lamp.distanceTo(tgt) + 1.5;
      const geo = new THREE.ConeGeometry(r.r, len, 40, 1, true); geo.translate(0, -len / 2, 0);
      const u = { uCol: { value: new THREE.Color(r.spot) }, uI: { value: 0 }, uLen: { value: len } };
      const beam = new THREE.Mesh(geo, new THREE.ShaderMaterial({ uniforms: u, vertexShader: BEAM_VS, fragmentShader: BEAM_FS, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
      beam.position.copy(lamp); beam.quaternion.setFromUnitVectors(this._up, tgt.clone().sub(lamp).normalize()); beam.frustumCulled = false; S.add(beam);
      return { ...r, kit, holder, beam, beamU: u, spotCol: new THREE.Color(r.spot), dropCol: new THREE.Color(r.drop), on: 0, landed: false, lit: false, wob: 0 };
    });
    this.byKey = Object.fromEntries(this.rig.map((r) => [r.key, r]));

    // haze motes in the spots
    const seeds = new Float32Array(N_MOTE * 4);
    for (let i = 0; i < N_MOTE; i++) seeds.set([(Math.random() - 0.5) * 18, Math.random() * 14, -6.5 + Math.random() * 10, Math.random()], i * 4);
    const mg = new THREE.BufferGeometry();
    mg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(N_MOTE * 3), 3));
    mg.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 4));
    const V = () => new THREE.Vector3();
    this.moteU = { uT: { value: 0 }, uPx: { value: 1 }, uLamp: { value: RIG.map(V) }, uDir: { value: RIG.map(V) }, uCol: { value: RIG.map(V) },
      uLen: { value: RIG.map(() => 1) }, uRad: { value: RIG.map(() => 1) } };
    this.motes = new THREE.Points(mg, new THREE.ShaderMaterial({ uniforms: this.moteU, vertexShader: MOTE_VS, fragmentShader: MOTE_FS,
      transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
    this.motes.frustumCulled = false; this.motes.renderOrder = 4; S.add(this.motes);

    // sweep beams from behind the wall (the drop)
    this.sweeps = [];
    for (let i = 0; i < N_SWEEP; i++) {
      const len = 34, geo = new THREE.ConeGeometry(1.6, len, 32, 1, true); geo.translate(0, -len / 2, 0);
      const u = { uCol: { value: new THREE.Color() }, uI: { value: 0 }, uLen: { value: len } };
      const m = new THREE.Mesh(geo, new THREE.ShaderMaterial({ uniforms: u, vertexShader: BEAM_VS, fragmentShader: BEAM_FS, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
      m.position.set((i - (N_SWEEP - 1) / 2) * 5.4, 13.8, -9.5); m.rotation.order = 'YXZ'; m.frustumCulled = false; S.add(m);
      this.sweeps.push({ m, u, ph: i * 1.1 });
    }

    // the title
    await document.fonts.load('400 200px Anton');
    this.word = new THREE.Group(); S.add(this.word);
    const hero = (Array.isArray(c.hero) ? c.hero.join(' ') : c.hero) || 'THE BAND';
    this.letters = [...hero.toUpperCase()].map((ch) => (ch.trim() ? this.makeLetter(ch) : { space: true, w: LETTER_H * 0.32, home: new THREE.Vector3() }));
    this.layout();

    // DOM: the kicker above the title and the captions under the gear
    this.kicker = document.createElement('div'); this.kicker.className = 'bd-kicker';
    this.kicker.textContent = c.kicker || 'Class 8I presents';
    this.el.appendChild(this.kicker);
    for (const r of this.rig) {
      if (!r.label) continue;
      const lab = (c.labels && c.labels[r.key]) || r.label;
      r.labEl = document.createElement('div'); r.labEl.className = 'bd-lab';
      r.labEl.innerHTML = `<i></i><span></span>`; r.labEl.querySelector('span').textContent = lab;
      this.el.appendChild(r.labEl);
    }

    this.shatter = new Shatter(this.camera);
    this.vortex = new Vortex(this.camera);
    this.goldString = new GoldString(this.camera);        // seam 5: Skit 1 hands over a gold string; we pluck it         // the exit: the stage is sucked into one star
    this.cine = new Cine(this.ctx.audio, 'band-fx', { wet: 0.36 });
    this.deck = new TrackDeck(this.ctx, this.el, { bus: 'band', sources: c.track || ['media/band/track.mp3'], bpm: c.bpm || 101, theme: 'band' });
    if (!SHOT) await this.deck.load();
  }

  makeLetter(ch) {
    const size = 520, pad = 50;
    const cv = document.createElement('canvas'), g = cv.getContext('2d');
    g.font = `400 ${size}px Anton`;
    const m = g.measureText(ch);
    const asc = m.actualBoundingBoxAscent, desc = m.actualBoundingBoxDescent;
    cv.width = Math.ceil(m.actualBoundingBoxLeft + m.actualBoundingBoxRight) + pad * 2; cv.height = Math.ceil(asc + desc) + pad * 2;
    g.fillStyle = '#000'; g.fillRect(0, 0, cv.width, cv.height);
    g.font = `400 ${size}px Anton`; g.textBaseline = 'alphabetic'; g.globalCompositeOperation = 'lighter';
    g.fillStyle = '#f00'; g.fillText(ch, pad + m.actualBoundingBoxLeft, pad + asc);
    g.strokeStyle = '#0f0'; g.lineWidth = 8; g.lineJoin = 'round'; g.strokeText(ch, pad + m.actualBoundingBoxLeft, pad + asc);
    const tex = new THREE.CanvasTexture(cv); tex.anisotropy = 4;
    const u = { tL: { value: tex }, uOpacity: { value: 0 }, uReveal: { value: 0 }, uSheen: { value: -1 }, uLine: { value: 0.9 }, uBeat: { value: 0 },
      uPad: { value: pad / cv.height }, uX0: { value: 0 }, uX1: { value: 1 },
      uTop: { value: new THREE.Color(0.95, 0.88, 0.76) }, uBot: { value: new THREE.Color(0.78, 0.2, 0.12) }, uLineCol: { value: new THREE.Color(1.0, 0.55, 0.3) } };
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.ShaderMaterial({ uniforms: u, vertexShader: VS, fragmentShader: TITLE_FS, transparent: true, depthWrite: false }));
    mesh.renderOrder = 5;
    const H = LETTER_H * cv.height / (asc + desc);
    mesh.scale.set(H * cv.width / cv.height, H, 1);
    this.word.add(mesh);
    return { mesh, u, w: LETTER_H * (cv.width - pad * 2) / (asc + desc), home: new THREE.Vector3() };
  }

  /** Centre the title and keep it inside the frame on any aspect ratio. */
  layout() {
    const gap = LETTER_H * 0.08;
    const total = this.letters.reduce((a, l) => a + l.w, 0) + gap * (this.letters.length - 1);
    const dist = this.camera.position.z - TITLE_Z;
    const viewW = 2 * dist * Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2)) * this.camera.aspect;
    const k = Math.min(1, (viewW * 0.8) / total);
    this.word.scale.setScalar(k);
    let x = -total / 2;
    for (const l of this.letters) {
      l.home.set(x + l.w / 2, 0, 0); x += l.w + gap;
      if (l.u) { l.u.uX0.value = (l.home.x - l.w / 2 + total / 2) / total; l.u.uX1.value = (l.home.x + l.w / 2 + total / 2) / total; }
    }
    this.word.position.set(0, TITLE_Y, TITLE_Z);
    this.titleK = k;
    // guitar and bass step in on narrower screens (4:3) so the corner deck never covers them
    const wide = clamp((this.camera.aspect - 1.33) / 0.45);
    for (const r of this.rig || []) {
      r.x = r.pos[0];
      if (r.key === 'guitar' || r.key === 'bass') r.x = Math.sign(r.pos[0]) * lerp(4.25, 5.6, wide);
      r.holder.position.x = r.x; r.beam.position.x = r.pos[0] * 0.8 + (r.x - r.pos[0]);
    }
  }

  get sound() { return !SHOT && this.ctx.audio.ac.state === 'running'; }

  /* ------------------------------------------------------------------ enter */
  enter(from) {
    this.el.style.display = '';
    this.el.classList.remove('bd-out', 'bd-kick');
    this.leaving = false; this.out = 0; this.dropT = Infinity; this.kick = 0; this.punch = 0; this.beatSeen = this.deck.beatCount; this.hue = 0;
    this.ctx.audio.bus('band-fx').gain.value = 1;
    this.vortex.release(); this.goldString.release();
    const plucked = !!(from && from.tex && from.state && from.state.string) && this.goldString.open(this.ctx.renderer, from.tex);
    const had = !plucked && this.shatter.start(this.ctx.renderer, from && from.tex, { mode: 'explode', origin: [0.5, 0.45], dur: 1.2 });
    this.t0 = plucked ? 1.0 : had ? 0.5 : 0.15;          // the title starts rising
    this.gearT = this.t0 + 0.9;                           // the first spot snaps on
    for (const r of this.rig) { r.landed = false; r.lit = false; r.on = 0; r.wob = 0; r.labEl?.classList.remove('on'); }
    Object.assign(this.post, POST, { toneMap: had ? 0 : 1, vignette: had ? 0 : POST.vignette, grain: had ? 0 : POST.grain });
    this.deck.show(false); this.deckShown = false;
    this.kicker.classList.remove('on');
    if (this.sound) { this.cine.whoosh(0, 1.0, 0.8, -0.6, 0.35); this.padStop?.(0.3); this.padStop = this.cine.pad([82.4, 123.5, 164.8, 196], 0.03, 800); }
    // the band's song starts with the slide (11 Dec) and fades out in leave() as the stage swirls into Skit 2
    if (this.sound && !this.deck.playing) this.deck.play();
  }

  /* ------------------------------------------------------------------ steps */
  setStep(i, instant = false) {
    this.step = i;
    if (instant) { this.settle(); if (i >= 1) this.dropT = this.time - 4; return; }
    if (i >= 1) this.drop();
  }
  /** Jump the entry to its settled state. */
  settle() {
    this.shatter.finish(); this.goldString.release(); Object.assign(this.post, POST);
    const back = this.time - 8;
    this.t0 = Math.min(this.t0, back); this.gearT = Math.min(this.gearT, back + 0.9);
    for (const r of this.rig) { r.landed = true; r.lit = true; }
    this.deckShown = true; this.deck.show(true);
  }
  hurry() {
    if (this.step === 0 && this.time < this.gearT + 1.75 + RISE) { this.settle(); return true; }
    return false;
  }
  drop() {
    if (this.time < this.gearT + 1.75 + RISE) this.settle();
    this.dropT = this.time; this.punch = 1;
    if (this.sound) { this.cine.impact(0, 1.2); this.padStop?.(1.5); this.padStop = null; }
    if (!this.deck.playing) this.deck.play();
  }

  /* ------------------------------------------------------------------ frame */
  update(t, dt) {
    this.shatter.update(dt); this.goldString.update(dt);
    const D = this.deck; D.update(t, dt);
    const idle = D.playing ? 0 : 1;
    for (let b = 0; b < 96; b++) this.barData[b * 4] = Math.min(255, (D.bars[b] + idle * (0.08 + 0.04 * Math.sin(t * 1.1 + b * 0.3))) * 255);
    this.barTex.needsUpdate = true;
    if (D.beatCount !== this.beatSeen) { this.beatSeen = D.beatCount; if (D.playing && !this.leaving) { this.kick = 1; this.onBeat(D.beatCount); } }
    this.kick *= Math.exp(-dt * 7); this.punch *= Math.exp(-dt * 2.5);
    const drop = this.dropT < Infinity ? smooth((t - this.dropT) / 0.8) : 0;
    const live = drop * (D.playing ? 1 : 0.4);
    this.hue += dt * (0.01 + 0.03 * D.level);
    const L = 1 - this.out;                                  // master light (the exit takes it down)

    // the grade comes in as the shards clear
    if (this.post.toneMap < 1 && t < 1.3) { const k = smooth(t / 1.3); this.post.toneMap = k; this.post.vignette = POST.vignette * k; this.post.grain = POST.grain * k; }
    else if (this.post.toneMap < 1) Object.assign(this.post, POST);
    this.post.bloom = POST.bloom + 0.06 * this.kick * live + 0.1 * this.punch;

    // ---- house: wall and floor lip come up softly under the title ----
    const house = smooth((t - this.t0) / 1.8) * L;
    const W = this.wallU; W.uT.value = t; W.uOn.value = house; W.uDrop.value = live; W.uHue.value = this.hue; W.uLight.value = 1;
    const F = this.floorU; F.uT.value = t; F.uLight.value = 1; F.uBeat.value = this.kick * live;
    F.uLip.value = ease.silk((t - this.t0 - 0.2) / 1.6) * L;
    this.riserEdgeU.uI.value = (0.25 + 0.9 * smooth((t - this.gearT + 0.1) / 0.5)) * L * (1 + 0.8 * this.kick * live);

    // ---- title: letters rise through a soft wipe, one after another, then a sheen passes ----
    const n = this.letters.length;
    let li = 0;
    for (const l of this.letters) {
      if (l.space) { li++; continue; }
      const at = this.t0 + li * 0.075, k = clamp((t - at) / 1.0), e = ease.glide(k), es = ease.silk(k);
      const m = l.mesh;
      const bob = D.playing ? Math.pow(Math.max(0, Math.sin((t * (D.bpm || 101) / 60 - li * 0.1) * Math.PI)), 8) * 0.12 * live : 0;
      m.position.set(l.home.x, lerp(-1.6, 0, es) + bob - this.out * (2 + li * 0.15), lerp(1.2, 0, e));
      const U = l.u;
      U.uOpacity.value = smooth(k * 2.5) * L;
      U.uReveal.value = es;
      U.uSheen.value = lerp(-0.4, 1.5, clamp((t - this.t0 - 1.0) / 1.6)) + (drop > 0 ? (((t - this.dropT) * 0.4) % 2.2) - 0.35 : 0) * (t > this.t0 + 2.6 ? 1 : 0);
      U.uLine.value = 0.6 + 0.4 * live;
      U.uBeat.value = this.kick * live;
      li++;
    }
    void n;

    // ---- the gear: each spot snaps on, then its piece rides up on its lift ----
    for (const r of this.rig) {
      const st = this.gearT + r.at;
      if (!r.lit && t >= st) { r.lit = true; if (this.sound && !this.leaving) { this.cine.tick(0, 140 + r.at * 60, 0.1); this.cine.impact(0, 0.3); } }
      const spot = smooth((t - st) / 0.25);
      const rise = ease.glide((t - st - SPOT_LEAD) / RISE);
      if (!r.landed && rise >= 1) r.landed = true;
      r.holder.position.y = r.pos[1] - 5.2 * (1 - rise);
      r.labEl?.classList.toggle('on', rise > 0.85 && !this.leaving);

      // spot colour: warm white for the reveal, the instrument's own colour after the drop
      const bu = r.beamU;
      bu.uCol.value.copy(r.spotCol).lerp(r.dropCol, live * 0.8);
      const hero = r.key === 'drums' ? 1 : 1 - 0.4 * live;   // after the drop the kit is the hero, the rest step back
      bu.uI.value = spot * L * (0.26 + 0.12 * live + 0.22 * this.kick * live) * hero;
      // light on the instrument itself
      const K = r.kit;
      K.U.uSpot.value = spot * L * (0.9 + 0.3 * this.kick * live);
      K.U.uLight.value = L * smooth((t - st) / 0.35);
      K.U.uRim.value = 1.0 + 0.8 * live + 0.6 * this.kick * live;
      // floor pool
      const i = this.rig.indexOf(r);
      F.uPool.value[i].set(r.x, r.pos[2] + 0.4, r.r * 1.5, spot * L * (0.9 + 0.5 * this.kick * live));
      F.uPoolCol.value[i].copy(bu.uCol.value);
    }
    this.animateGear(t, dt, live);

    // ---- haze: each mote takes the colour of the spot it drifts through ----
    const M = this.moteU; M.uT.value = t; M.uPx.value = this.ctx.renderer.getPixelRatio() * this.ctx.size.h / 1080;
    this.rig.forEach((r, i) => {
      M.uLamp.value[i].copy(r.beam.position);
      M.uDir.value[i].set(0, -1, 0).applyQuaternion(r.beam.quaternion);
      M.uLen.value[i] = r.beamU.uLen.value; M.uRad.value[i] = r.r;
      const c = r.beamU.uCol.value, k = r.beamU.uI.value * 1.2;
      M.uCol.value[i].set(c.r * k, c.g * k, c.b * k);
    });

    // ---- sweep beams (the drop) ----
    this.sweeps.forEach((s, i) => {
      const sw = Math.sin(t * 0.9 + s.ph) * 0.55;
      s.m.rotation.set(-0.55 - Math.sin(t * 0.6 + s.ph) * 0.18, 0, sw + (i - (N_SWEEP - 1) / 2) * 0.06);
      s.u.uI.value = live * L * (0.07 + 0.1 * this.kick * ((i + this.beatSeen) % 2));
      s.u.uCol.value.set(i % 2 ? '#9fd8ff' : '#e9c48a');
    });

    // ---- DOM: kicker over the title, captions under the gear ----
    const cam = this.camera; cam.updateMatrixWorld();
    this.kicker.classList.toggle('on', t > this.t0 + 0.25 && !this.leaving);
    this.placeDom(this.kicker, 0, TITLE_Y + LETTER_H * 0.5 * this.titleK + 0.95, TITLE_Z);
    // DRUMS sits above the kit (clear of the riser and the mic stand); the others sit on the floor in front
    for (const r of this.rig) if (r.labEl) {
      if (r.key === 'drums') this.placeDom(r.labEl, r.x, 4.75, r.pos[2]);
      else this.placeDom(r.labEl, r.x, 0.02, r.pos[2] + 0.85);
    }
    this.el.classList.toggle('bd-live', live > 0.5);
    if (t > this.gearT + 1.75 + RISE + 0.2 && !this.deckShown && !this.leaving) { this.deckShown = true; this.deck.show(true); }

    // ---- camera: a slow drift, a push on the drop, a nudge on each kick ----
    const az = Math.sin(t * 0.09) * 0.05;
    const intro = 1 - ease.glide((t - this.t0) / 3.2);
    cam.position.set(Math.sin(az) * CAM.z, CAM.y + Math.sin(t * 0.21) * 0.12 + intro * 0.6, Math.cos(az) * CAM.z + intro * 2.5 - this.punch * 1.2 - drop * 0.6);
    cam.lookAt(LOOK.x, LOOK.y + intro * 0.3, LOOK.z);
    const fov = 40 - 0.8 * this.kick * live;
    if (Math.abs(cam.fov - fov) > 1e-3) { cam.fov = fov; cam.updateProjectionMatrix(); }
  }

  /** Per-beat choreography for the gear. */
  onBeat(n) {
    const d = this.byKey.drums;
    if (n % 4 === 0) this.byKey.drums.kit.crashWob = 1;
    d.kit.rideWob = 0.5;
    if (n % 2 === 1) d.kit.hatWob = 0.6;
  }

  animateGear(t, dt, live) {
    const D = this.deck, k = this.kick * live;
    // drums
    const dk = this.byKey.drums.kit;
    dk.pulse('kick', 1 + 1.4 * k);
    dk.pulse('skin', 0.25 * live * (D.mid + 0.6 * k));
    dk.pulse('hoop', 0.9 + 0.8 * k);
    dk.kick.scale.setScalar(1 + 0.025 * k);
    for (const w of ['crashWob', 'rideWob', 'hatWob']) dk[w] = (dk[w] || 0) * Math.exp(-dt * 3.2);
    dk.crash.rotation.set(0.42 + Math.sin(t * 17) * 0.12 * dk.crashWob, 0, Math.sin(t * 13) * 0.1 * dk.crashWob);
    dk.ride.rotation.set(0.36 + Math.sin(t * 15) * 0.06 * dk.rideWob, 0, 0);
    dk.hat.position.y = 1.97 + 0.05 * dk.hatWob;
    dk.pulse('crash', 0.25 + 1.6 * dk.crashWob * live);
    dk.pulse('ride', 0.25 + 1.0 * dk.rideWob * live);
    dk.pulse('hat', 0.25 + 1.0 * dk.hatWob * live);
    // guitar + bass: strings shimmer with the mids / lows, the body sways gently with the groove
    const sw = D.playing ? Math.sin(t * (D.bpm || 101) / 60 * Math.PI) : 0;
    for (const [key, band, amt] of [['guitar', D.mid, 3.2], ['bass', D.low, 2.6]]) {
      const K = this.byKey[key].kit;
      K.pulse('str', 1 + amt * band * live + 0.3 * Math.sin(t * 40) * live * band);
      K.pulse('pick', 0.8 + 1.2 * band * live);
      K.inst.rotation.z = sw * 0.015 * live * (key === 'bass' ? -1 : 1);
    }
    // amps pump with the lows
    for (const key of ['ampL', 'ampR']) this.byKey[key].kit.pulse('cone', 1 + 3 * (D.low * live + k * 0.6));
    // vocal mic
    this.byKey.vocals.kit.pulse('grille', 1 + 2.4 * D.mid * live);
  }

  placeDom(el, x, y, z) {
    this._v.set(x, y, z).project(this.camera);
    el.style.transform = `translate(-50%, -50%) translate(${((this._v.x + 1) / 2 * 100).toFixed(2)}vw, ${((1 - this._v.y) / 2 * 100).toFixed(2)}vh)`;
  }

  /* ------------------------------------------------------------------ exit */
  async leave() {
    this.leaving = true;
    this.deck.show(false); this.deckShown = false;
    this.el.classList.add('bd-out');
    this.deck.stop(1.2);
    if (this.sound) { this.cine.whoosh(0, 1.1, -0.6, 0.8, 0.35); this.padStop?.(0.8); this.padStop = null; }
    // no dim to black: the whole stage swirls down a funnel into one hot star (Skit 2 takes that star)
    await this.vortex.play(this, { dur: 1.2, color: '#e9c48a' });
    return { point: [0.5, 0.5], color: '#e9c48a' };
  }

  exit() {
    this.goldString.release();
    this.deck.stop(0.6); this.deck.show(false); this.deckShown = false;
    this.padStop?.(0.6); this.padStop = null;
    if (this.sound) this.ctx.audio.fade('band-fx', 0, 0.8);
    this.el.style.display = 'none';
    this.leaving = false; this.out = 0; this.vortex.release();
    Object.assign(this.post, POST);
    this.camera.fov = 40; this.camera.updateProjectionMatrix();
  }

  resize(w, h) { super.resize(w, h); if (this.letters) this.layout(); this.shatter?.fit(); }
}

// DANCE. One dance, one word. "DANCE" stands huge across the top of the frame, each letter its own
// slab of light that slams in from behind the audience; the music's spectrum runs inside the letters
// (bass in the middle, treble at the ends) and across an LED floor below, where five dancers move as
// one, beat for beat. The track button sits bottom-right; the music lives at public/media/dance/.
//
// Steps: 0 the word lands, the floor wakes, the dancers hold their first pose
//        1 drop: the track starts (if it is not already playing) and the whole rig goes full
// Entry: the previous slide's last frame bursts outward as shards. Exit: the letters lift away and
// the dancers' light points are handed to Thank You as its lanterns.
import * as THREE from 'three';
import { Section } from '../../core/section.js';
import { clamp, lerp, smooth, ease } from '../../core/util.js';
import { makeDancer, LOOKS } from './dancer.js';
import { Shatter } from '../_shared/shatter.js';
import { Embers } from '../_shared/exits.js';
import { TrackDeck } from '../_shared/track.js';
import { Cine } from '../_shared/cine.js';
import './dance.css';

const SHOT = typeof location !== 'undefined' && new URLSearchParams(location.search).has('shot');
const POST = { bloom: 0.5, bloomThreshold: 0.82, bloomRadius: 0.55, saturation: 1.14, vignette: 0.45, grain: 0.03, exposure: 1, toneMap: 1 };
const LETTER_H = 5.6;           // world height of the word
const WORD_Z = -7, WORD_Y = 9.6;
const FORMATION = [[-5.4, -3.6], [-2.7, -1.4], [0, 0.6], [2.7, -1.4], [5.4, -3.6]];
const RIMS = ['#ff3df0', '#ff7a3d', '#ffe14d', '#3dffe0', '#8a5cff'];
const N_SPARK = 900, N_BEAM = 4;   // calmer rig: the word and the dancers are the show, not the haze

const PAL = /* glsl */`
vec3 pal(float x){ x = fract(x);
  vec3 a = vec3(1.0, 0.24, 0.94), b = vec3(1.0, 0.48, 0.24), c = vec3(1.0, 0.88, 0.3), d = vec3(0.24, 1.0, 0.88), e = vec3(0.54, 0.36, 1.0);
  float s = x * 5.0;
  return s < 1.0 ? mix(a, b, s) : s < 2.0 ? mix(b, c, s - 1.0) : s < 3.0 ? mix(c, d, s - 2.0) : s < 4.0 ? mix(d, e, s - 3.0) : mix(e, a, s - 4.0); }`;

const VS = /* glsl */`varying vec2 vUv; varying vec3 vW; void main(){ vUv = uv; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }`;

// a letter: R = fill, G = outline. Inside the fill an equaliser of LED slats rises with the music.
const LETTER_FS = /* glsl */`
uniform sampler2D tL, tBars; uniform float uX0, uX1, uT, uHue, uBeat, uOn, uOpacity, uPad, uGlow;
varying vec2 vUv; ${PAL}
void main(){
  vec2 s = texture2D(tL, vUv).rg;
  float a = max(s.r, s.g) * uOpacity; if (a < 0.003) discard;
  float gx = mix(uX0, uX1, vUv.x), bi = abs(gx - 0.5) * 1.9;
  float bar = texture2D(tBars, vec2(0.01 + bi * 0.9, 0.5)).r * 1.25 * uOn;
  float g = (vUv.y - uPad) / (1.0 - 2.0 * uPad);
  float lit = smoothstep(bar + 0.015, bar - 0.015, g);
  float slat = smoothstep(0.18, 0.3, fract(vUv.y * 38.0)) * smoothstep(0.98, 0.86, fract(vUv.y * 38.0));
  // one material: warm brass that lifts to cream where the equaliser lights it, and one rose rim light
  vec3 brass = mix(vec3(0.62, 0.42, 0.22), vec3(0.98, 0.86, 0.66), smoothstep(0.0, 1.0, g));
  vec3 cream = vec3(1.0, 0.93, 0.8), rim = vec3(1.0, 0.36, 0.42);
  vec3 col = brass * s.r * (0.42 + 0.08 * uGlow) + cream * s.r * 0.5 * lit * slat;
  col += cream * s.r * smoothstep(0.018, 0.0, abs(g - bar)) * uOn * 0.4;   // the peak line
  col += rim * s.g * (0.5 + 0.3 * uBeat + 0.25 * uGlow);
  gl_FragColor = vec4(col, a);
}`;

// LED floor: tiles light outward from the centre as far as the spectrum reaches; each beat sends a ring.
const FLOOR_FS = /* glsl */`
uniform sampler2D tBars; uniform float uT, uHue, uOn, uRing, uLight; uniform vec2 uFeet[5];
varying vec2 vUv; varying vec3 vW; ${PAL}
float h(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 43758.5); }
void main(){
  vec2 p = vW.xz - vec2(0.0, -1.0);
  vec2 c = floor(p / 0.9), f = fract(p / 0.9);
  float r = length((c + 0.5) * 0.9);
  float bi = clamp(r / 16.0, 0.0, 1.0);
  float bar = texture2D(tBars, vec2(0.01 + bi * 0.9, 0.5)).r * 1.3;
  float tile = smoothstep(0.0, 0.07, f.x) * smoothstep(1.0, 0.93, f.x) * smoothstep(0.0, 0.07, f.y) * smoothstep(1.0, 0.93, f.y);
  float lit = step(bi, bar) * uOn;
  float ring = exp(-pow((r - uRing * 15.0) * 0.7, 2.0)) * exp(-uRing * 2.2);
  float twinkle = step(0.93, h(c + floor(uT * 4.0))) * 0.35 * uOn;
  float ang = atan(p.y, p.x) / 6.2831;
  vec3 hot = pal(r * 0.035 + ang * 0.5 + uHue);
  hot = mix(vec3(dot(hot, vec3(0.3, 0.59, 0.11))) * vec3(1.0, 0.9, 0.78), hot, 0.22);   // low saturation, warm
  float near = 0.0;
  for (int i = 0; i < 5; i++) { vec2 q = vW.xz - uFeet[i]; near += exp(-dot(q, q) * 0.11); }
  near = clamp(near, 0.0, 1.0);
  float k = (0.03 + (lit * 0.3 + ring * 0.35 + twinkle * 0.2) * near) * tile;
  vec3 col = hot * k * exp(-r * 0.07) + vec3(0.006, 0.004, 0.012);
  // a soft hot spot under the dancers so their feet sit on something
  col += vec3(1.0, 0.88, 0.74) * 0.11 * exp(-dot(p, p) * 0.025) * uLight;
  // soft contact shadows, so each dancer stands on the floor rather than over it
  float sh = 0.0;
  for (int i = 0; i < 5; i++) { vec2 q = (vW.xz - uFeet[i]) * vec2(1.0, 1.6); sh += exp(-dot(q, q) * 1.5); }
  col *= 1.0 - 0.7 * clamp(sh, 0.0, 1.0);
  gl_FragColor = vec4(col * uLight, 1.0);
}`;

const BEAM_VS = /* glsl */`uniform float uLen; varying float vH; varying vec3 vN, vV;
void main(){ vH = -position.y / uLen; vec4 w = modelMatrix * vec4(position, 1.0); vN = normalize(mat3(modelMatrix) * normal); vV = normalize(cameraPosition - w.xyz); gl_Position = projectionMatrix * viewMatrix * w; }`;
const BEAM_FS = /* glsl */`uniform vec3 uCol; uniform float uI; varying float vH; varying vec3 vN, vV;
void main(){ float f = abs(dot(vN, vV)); float a = pow(f, 2.2) * pow(1.0 - vH, 1.6) * smoothstep(0.0, 0.04, vH) * uI; gl_FragColor = vec4(uCol * a, 1.0); }`;

const SPARK_VS = /* glsl */`attribute vec4 aSeed; uniform float uT, uPx, uKick, uOn; varying float vA; varying float vC;
void main(){
  float life = fract(aSeed.w + uT * (0.05 + 0.08 * aSeed.z));
  vec3 p = vec3((aSeed.x - 0.5) * 34.0, life * 18.0, -14.0 + aSeed.y * 18.0);
  p.x += sin(uT * 0.7 + aSeed.y * 30.0) * 0.6;
  p.y += uKick * aSeed.z * 0.8;
  vec4 mv = modelViewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mv;
  vA = sin(life * 3.1416) * uOn * (0.25 + 0.3 * uKick); vC = aSeed.x + aSeed.y;
  gl_PointSize = uPx * (2.0 + 5.0 * aSeed.z) * (14.0 / -mv.z);
}`;
const SPARK_FS = /* glsl */`uniform float uHue; varying float vA; varying float vC; ${PAL}
void main(){ float d = length(gl_PointCoord - 0.5); float s = smoothstep(0.5, 0.0, d); gl_FragColor = vec4(vec3(1.0, 0.84, 0.62) * s * s * vA, 1.0); }`;

export default class Dance extends Section {
  static id = 'dance';
  static title = 'Dance';

  constructor(ctx) {
    super(ctx);
    this.steps = 2;
    this.post = { ...POST };
    this.camera = new THREE.PerspectiveCamera(40, ctx.size.aspect, 0.1, 300);
    this.camera.position.set(0, 3.4, 18);
    this.scene.add(this.camera);
    this.scene.background = new THREE.Color(0x020106);
    this.scene.fog = new THREE.FogExp2(0x020106, 0.018);
    this.light = 1; this.hue = 0; this.ring = 9; this.kick = 0; this.punch = 0;
    this.dropT = Infinity; this.leaving = false; this.lift = 0;
    this.clock = 0; this._v = new THREE.Vector3(); this._warm = new THREE.Color(1, 0.9, 0.78); this._rose = new THREE.Color(1, 0.55, 0.6); this._look = new THREE.Vector3();
  }

  async load() {
    const S = this.scene, c = this.ctx.content.dance || {};
    // the spectrum, shared by the word and the floor
    this.barData = new Uint8Array(96 * 4);
    this.barTex = new THREE.DataTexture(this.barData, 96, 1, THREE.RGBAFormat);
    this.barTex.magFilter = this.barTex.minFilter = THREE.LinearFilter; this.barTex.needsUpdate = true;

    // floor
    this.floorU = { tBars: { value: this.barTex }, uT: { value: 0 }, uHue: { value: 0 }, uOn: { value: 0 }, uRing: { value: 9 }, uLight: { value: 1 },
      uFeet: { value: FORMATION.map(([x, z]) => new THREE.Vector2(x, z)) } };
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(90, 90), new THREE.ShaderMaterial({ uniforms: this.floorU, vertexShader: VS, fragmentShader: FLOOR_FS }));
    floor.rotation.x = -Math.PI / 2; S.add(floor);

    // the back of the stage: a far, dark pleated drape with faint warm pools under the rig, for depth
    this.wallU = { uI: { value: 0 }, uLight: { value: 1 } };
    const wall = new THREE.Mesh(new THREE.PlaneGeometry(140, 60), new THREE.ShaderMaterial({
      uniforms: this.wallU, vertexShader: VS, depthWrite: false,
      fragmentShader: /* glsl */`uniform float uI, uLight; varying vec2 vUv; varying vec3 vW;
        void main(){
          float pleat = 0.72 + 0.28 * pow(abs(sin(vW.x * 0.9)), 1.5) + 0.06 * sin(vW.x * 3.1);
          float pools = 0.0;
          for (int i = 0; i < 4; i++) { float x = (float(i) - 1.5) * 13.0; pools += exp(-pow((vW.x - x) / 4.2, 2.0)); }
          float down = smoothstep(32.0, 4.0, vW.y);
          vec3 c = vec3(0.010, 0.008, 0.016) * pleat * down;
          c += vec3(1.0, 0.82, 0.62) * pools * pleat * down * smoothstep(0.0, 18.0, vW.y) * 0.06 * uI;
          gl_FragColor = vec4(c * uLight, 1.0); }`,
    }));
    wall.position.set(0, 20, -34); wall.renderOrder = -2; S.add(wall);

    // the dancers
    this.dancers = FORMATION.map(([x, z], i) => {
      const d = makeDancer(LOOKS[i]);
      const holder = new THREE.Group(); holder.add(d.group); holder.position.set(x, 0, z);
      holder.rotation.y = -x * 0.025;
      const U = d.uniforms;
      U.uKeyCol.value.setRGB(1, 0.93, 0.85);
      U.uRimCol.value.set(RIMS[i]); U.uRim.value = 1;
      d.bellU.uAmt.value = 0;
      S.add(holder);
      return { d, holder, rim: new THREE.Color(RIMS[i]) };
    });

    // beams from the rig above
    this.beams = [];
    for (let i = 0; i < N_BEAM; i++) {
      const len = 30, geo = new THREE.ConeGeometry(2.6, len, 36, 1, true); geo.translate(0, -len / 2, 0);
      const u = { uCol: { value: new THREE.Color(RIMS[i % RIMS.length]) }, uI: { value: 0 }, uLen: { value: len } };
      const m = new THREE.Mesh(geo, new THREE.ShaderMaterial({ uniforms: u, vertexShader: BEAM_VS, fragmentShader: BEAM_FS, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
      m.position.set((i - (N_BEAM - 1) / 2) * 7.5, 19, -9); m.frustumCulled = false; S.add(m);
      this.beams.push({ m, u, ph: i * 0.9 });
    }

    // sparks drifting up through the light
    const sg = new THREE.BufferGeometry(); const seeds = new Float32Array(N_SPARK * 4);
    let s = 7; const R = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
    for (let i = 0; i < seeds.length; i++) seeds[i] = R();
    sg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(N_SPARK * 3), 3));
    sg.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 4));
    this.sparkU = { uT: { value: 0 }, uPx: { value: 1 }, uKick: { value: 0 }, uOn: { value: 0 }, uHue: { value: 0 } };
    const sp = new THREE.Points(sg, new THREE.ShaderMaterial({ uniforms: this.sparkU, vertexShader: SPARK_VS, fragmentShader: SPARK_FS, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
    sp.frustumCulled = false; S.add(sp);

    // the word
    await document.fonts.load('400 200px Anton');
    this.word = new THREE.Group(); S.add(this.word);
    this.letters = [...(c.hero || 'DANCE')].filter((ch) => ch.trim()).map((ch) => this.makeLetter(ch));
    this.layout();

    this.shatter = new Shatter(this.camera);
    this.embers = new Embers(this.camera);         // the exit: the floor burns away into rising embers
    this.cine = new Cine(this.ctx.audio, 'dance-fx', { wet: 0.34 });
    this.deck = new TrackDeck(this.ctx, this.el, { bus: 'dance', sources: c.track || ['media/dance/track.mp3'], bpm: c.bpm || 112, theme: 'dance' });
    this.bpm = c.bpm || 112;
    if (!SHOT) await this.deck.load();
  }

  makeLetter(ch) {
    const size = 600, pad = 60;
    const cv = document.createElement('canvas'), g = cv.getContext('2d');
    g.font = `400 ${size}px Anton`;
    const m = g.measureText(ch);
    const asc = m.actualBoundingBoxAscent, desc = m.actualBoundingBoxDescent;
    cv.width = Math.ceil(m.actualBoundingBoxLeft + m.actualBoundingBoxRight) + pad * 2; cv.height = Math.ceil(asc + desc) + pad * 2;
    g.fillStyle = '#000'; g.fillRect(0, 0, cv.width, cv.height);
    g.font = `400 ${size}px Anton`; g.textBaseline = 'alphabetic';
    g.globalCompositeOperation = 'lighter';
    g.fillStyle = '#f00'; g.fillText(ch, pad + m.actualBoundingBoxLeft, pad + asc);
    g.strokeStyle = '#0f0'; g.lineWidth = 9; g.lineJoin = 'round'; g.strokeText(ch, pad + m.actualBoundingBoxLeft, pad + asc);
    const tex = new THREE.CanvasTexture(cv); tex.anisotropy = 4;
    const u = { tL: { value: tex }, tBars: { value: this.barTex }, uX0: { value: 0 }, uX1: { value: 1 }, uT: { value: 0 }, uHue: { value: 0 },
      uBeat: { value: 0 }, uOn: { value: 0 }, uOpacity: { value: 0 }, uPad: { value: pad / cv.height }, uGlow: { value: 0 } };
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.ShaderMaterial({ uniforms: u, vertexShader: VS, fragmentShader: LETTER_FS, transparent: true, depthWrite: false }));
    mesh.renderOrder = 5;
    const H = LETTER_H * cv.height / (asc + desc);
    mesh.scale.set(H * cv.width / cv.height, H, 1);
    this.word.add(mesh);
    return { mesh, u, w: LETTER_H * (cv.width - pad * 2) / (asc + desc), home: new THREE.Vector3(), seed: Math.random() };
  }

  /** Centre the word and keep it inside the frame on any aspect ratio. */
  layout() {
    const gap = LETTER_H * 0.1;
    const total = this.letters.reduce((a, l) => a + l.w, 0) + gap * (this.letters.length - 1);
    const dist = this.camera.position.z - WORD_Z;
    const viewW = 2 * dist * Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2)) * this.camera.aspect;
    const k = Math.min(1, (viewW * 0.84) / total);
    this.word.scale.setScalar(k);
    let x = -total / 2;
    for (const l of this.letters) {
      l.home.set(x + l.w / 2, 0, 0); x += l.w + gap;
      l.u.uX0.value = (l.home.x - l.w / 2 + total / 2) / total; l.u.uX1.value = (l.home.x + l.w / 2 + total / 2) / total;
    }
    this.word.position.set(0, WORD_Y - (1 - k) * 1.4, WORD_Z);
  }

  get sound() { return !SHOT && this.ctx.audio.ac.state === 'running'; }

  enter(from) {
    this.el.style.display = '';
    this.el.classList.remove('dn-out');
    this.leaving = false; this.lift = 0; this.light = 1; this.dropT = Infinity; this.clock = 0; this.ring = 9; this.countT = null;
    this.ctx.audio.bus('dance-fx').gain.value = 1;
    this.embers.release();
    const had = this.shatter.start(this.ctx.renderer, from && from.tex, { mode: 'explode', origin: [0.5, 0.42], dur: 1.3 });
    this.t0 = had ? 0.55 : 0.15;      // the first letter lands this long after enter
    this.landed = 0;
    Object.assign(this.post, POST, { toneMap: had ? 0 : 1, vignette: had ? 0 : POST.vignette, grain: had ? 0 : POST.grain });
    this.deck.show(false);
    if (this.sound) { this.cine.whoosh(0, 1.0, 0.8, -0.6, 0.4); this.padStop?.(0.3); this.padStop = this.cine.pad([110, 164.8, 220, 277.2], 0.03, 900); }
    this.deckAt = this.time + 2.2;   // the player fades in only once the entry has landed
  }

  setStep(i, instant = false) {
    this.step = i;
    if (instant) { this.settle(); if (i >= 1) this.dropT = this.time - 4; return; }
    if (i >= 1) this.drop();
  }
  settle() {
    this.shatter.finish(); Object.assign(this.post, POST);
    this.t0 = Math.min(this.t0, this.time - 4); this.landed = this.letters.length; this.deck.show(true); this.deckAt = null;
  }
  hurry() {
    if (this.countT != null) { this.fire(); return true; }   // a click during the count-in goes straight to the drop
    if (this.step === 0 && this.time < this.t0 + 0.16 * this.letters.length + 0.8) { this.settle(); return true; }
    return false;
  }
  drop() {
    if (this.time < this.t0 + 1) this.settle();
    if (this.countT != null) return;
    // the count-in: four claps on the beat, "5, 6, 7, 8", the floor and the dancers marking each one,
    // then the track comes in on the next downbeat
    if (this.sound && !this.deck.playing) {
      this.countT = this.time; this.countN = 0;   // each clap fires from update(), so a skip leaves none behind
      return;
    }
    this.fire();
  }
  fire() {
    this.countT = null;
    this.dropT = this.time; this.ring = 0; this.punch = 1;
    if (this.sound) { this.cine.impact(0, 1.4); this.padStop?.(1.5); this.padStop = null; }
    if (!this.deck.playing) this.deck.play();
  }

  update(t, dt) {
    this.shatter.update(dt);
    if (this.deckAt != null && this.time >= this.deckAt && !this.leaving) { this.deckAt = null; this.deck.show(true); }
    const D = this.deck; D.update(t, dt);
    // the spectrum texture (also breathes a little when nothing plays, so the word is never dead)
    const idle = D.playing ? 0 : 1;
    for (let b = 0; b < 96; b++) this.barData[b * 4] = Math.min(255, (D.bars[b] + idle * (0.12 + 0.06 * Math.sin(t * 1.3 + b * 0.25))) * 255);
    this.barTex.needsUpdate = true;

    // beat clock for the choreography: follows the track when one plays, else a steady count
    if (this.countT != null) {
      const c = (this.time - this.countT) * this.bpm / 60;
      if (c >= 4) this.fire();
      else if (Math.floor(c) >= this.countN) {
        const k = this.countN = Math.floor(c) + 1;
        this.cine.clap(0, k === 4 ? 0.62 : 0.5, [-0.25, 0.25, -0.12, 0.12][k - 1]);
        this.ring = 0; this.kick = 0.7;
      }
    }
    if (D.playing || this.countT != null) this.clock += dt * this.bpm / 60;
    const beatN = Math.floor(this.clock) + 1, bp = (D.playing || this.countT != null) ? this.clock % 1 : 1;
    const beatHit = D.playing ? Math.pow(1 - (this.clock % 1), 5) : 0;
    if (D.beatCount !== this.beatSeen) { this.beatSeen = D.beatCount; if (D.playing) { this.ring = 0; this.kick = 1; } }
    this.ring += dt; this.kick *= Math.exp(-dt * 5); this.punch *= Math.exp(-dt * 3);
    this.onAmt = lerp(this.onAmt ?? 0, D.playing ? 1 : 0.35, 1 - Math.exp(-dt * 3));
    this.hue += dt * (0.02 + 0.06 * D.level);

    // grade comes in as the shards clear
    if (t < 1.4 && this.post.toneMap < 1) { const k = smooth(t / 1.4); this.post.toneMap = k; this.post.vignette = POST.vignette * k; this.post.grain = POST.grain * k; }
    else if (t >= 1.4 && this.post.toneMap < 1) Object.assign(this.post, POST);
    this.post.bloom = POST.bloom + 0.12 * this.kick * this.onAmt + 0.15 * this.punch;

    // ---- the word: each letter slams in from behind the camera, then rides the beat ----
    const n = this.letters.length;
    this.letters.forEach((l, i) => {
      const at = this.t0 + i * 0.16, k = clamp((t - at) / 0.55);
      if (k >= 1 && i >= this.landed) { this.landed = i + 1; if (this.sound) { this.cine.impact(0, 0.45 + (i === n - 1 ? 0.5 : 0)); this.cine.tick(0, 90 + i * 22, 0.12); } }
      const e = ease.land(k);
      const m = l.mesh;
      const wave = D.playing ? Math.pow(Math.max(0, Math.sin((this.clock - i * 0.12) * Math.PI)), 6) : 0;
      m.position.set(l.home.x, l.home.y + wave * 0.5 + this.lift * (6 + i * 1.5), lerp(26 - WORD_Z, 0, e) - this.lift * (4 + i));
      m.rotation.set(lerp(-1.2, 0, e) + this.lift * 0.4, 0, lerp((i - n / 2) * 0.3, 0, e) + Math.sin(t * 0.6 + i) * 0.015);
      const U = l.u;
      U.uOpacity.value = clamp(k * 3) * (1 - this.lift);
      U.uOn.value = this.onAmt; U.uBeat.value = Math.max(this.kick, wave * 0.6); U.uHue.value = this.hue; U.uT.value = t;
      U.uGlow.value = Math.exp(-Math.max(0, t - at - 0.5) * 3) * (k >= 1 ? 1 : 0);
    });

    // ---- floor, beams, sparks ----
    const F = this.floorU; F.uT.value = t; F.uHue.value = this.hue; F.uOn.value = Math.max(this.onAmt, clamp((t - this.t0 - 0.6) / 1.2) * 0.35);
    F.uRing.value = this.ring; F.uLight.value = this.light;
    const beamOn = clamp((t - this.t0 - 0.9) / 1.5) * this.light;
    this.wallU.uI.value = beamOn * (0.6 + 0.4 * this.onAmt); this.wallU.uLight.value = this.light;
    this.beams.forEach((b, i) => {
      const sw = D.playing ? Math.sin(this.clock * Math.PI * 0.5 + b.ph) : Math.sin(t * 0.4 + b.ph) * 0.5;
      b.m.rotation.set(-0.32, 0, sw * 0.42 + (i - (N_BEAM - 1) / 2) * 0.05);
      b.u.uI.value = beamOn * (0.07 + 0.07 * this.onAmt + 0.07 * this.kick * ((i + beatN) % 2));
      b.u.uCol.value.copy((i + Math.floor(this.clock / 2)) % 2 ? this._rose : this._warm);
    });
    const SU = this.sparkU; SU.uT.value = t; SU.uKick.value = this.kick; SU.uOn.value = beamOn * (0.2 + 0.3 * this.onAmt); SU.uHue.value = this.hue;
    SU.uPx.value = this.ctx.renderer.getPixelRatio() * this.ctx.size.h / 1080;

    // ---- the dancers, all on the same count ----
    const rise = ease.glide((t - this.t0 - 0.3) / 1.6);
    for (const { d, rim } of this.dancers) {
      d.pose(2, 0, beatN, bp, 0, (1 - rise) * 2.4);
      const U = d.uniforms;
      U.uClipY.value = rise < 0.999 ? 0.01 : -10;
      U.uLight.value = this.light; U.uRim.value = 0.9 + 0.35 * beatHit * this.onAmt;
      U.uRimCol.value.copy(rim);
    }

    // ---- camera: a slow drift, a punch on the drop and a nudge on each beat ----
    const cam = this.camera;
    const az = Math.sin(t * 0.11) * 0.06;
    cam.position.set(Math.sin(az) * 18, 3.4 + Math.sin(t * 0.23) * 0.15, Math.cos(az) * 18 - this.punch * 1.5);
    this._look.set(0, 5.2, 0); cam.lookAt(this._look);
    const fov = 40 - 1.2 * this.kick * this.onAmt - 3 * this.punch;
    if (Math.abs(cam.fov - fov) > 1e-3) { cam.fov = fov; cam.updateProjectionMatrix(); }
  }

  async leave() {
    this.leaving = true;
    this.deck.show(false);
    this.el.classList.add('dn-out');
    this.deck.stop(1.2);
    if (this.sound) { this.cine.whoosh(0, 1.1, -0.6, 0.8, 0.4); this.padStop?.(0.8); this.padStop = null; }
    // hand the lights over: each dancer's head and hands, then the brightest floor rings
    const spots = [], cam = this.camera; cam.updateMatrixWorld();
    for (const { d } of this.dancers) {
      d.group.updateMatrixWorld(true);
      d.group.traverse((o) => { if (spots.length < 40 && o.isMesh && o.parent === d.group && Math.random() < 0.25) { o.getWorldPosition(this._v).project(cam); if (Math.abs(this._v.x) < 1.1 && Math.abs(this._v.y) < 1.1) spots.push({ x: this._v.x, y: this._v.y, a: 0.9 }); } });
    }
    for (let i = 0; spots.length < 24 && i < 40; i++) {
      const a = i * 2.39996, r = 2 + 9 * Math.sqrt((i + 0.5) / 40);
      this._v.set(Math.cos(a) * r, 0.05, Math.sin(a) * r * 0.6 - 1).project(cam);
      if (Math.abs(this._v.x) < 1.1 && Math.abs(this._v.y) < 1.1) spots.push({ x: this._v.x, y: this._v.y, a: 0.7 });
    }
    // no dim to black: the picture burns away from the floor up and every burnt bit rises as an ember;
    // the Thank You lifts its lanterns out of those embers
    await this.embers.play(this, { dur: 1.7, edge: 0 });
    return { spots };
  }

  exit() {
    this.countT = null;
    this.deck.stop(0.6); this.deck.show(false);
    this.padStop?.(0.6); this.padStop = null;
    if (this.sound) this.ctx.audio.fade('dance-fx', 0, 0.8);
    this.el.style.display = 'none';
    this.leaving = false; this.lift = 0; this.light = 1; this.embers.release();
    Object.assign(this.post, POST);
    this.camera.fov = 40; this.camera.updateProjectionMatrix();
  }

  resize(w, h) { this.w = w; this.h = h; super.resize(w, h); if (this.letters) this.layout(); this.shatter?.fit(); }
}

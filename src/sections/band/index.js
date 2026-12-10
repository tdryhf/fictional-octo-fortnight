// THE BAND: SUPERNOVA STAGE (rebuilt from scratch, Dec 2026)
//
// No names, no instrument list, no intro card: the slide is pure spectacle plus one control,
// the play button for the band's backing track.
//
// Entry (seam in, works from ANY previous section):
//   0.0 s  the previous slide's last frame shatters into ~1000 glass shards that swirl into the
//          centre and crush down to a single white-hot point (a riser builds under it)
//   1.5 s  the singularity breathes
//   2.0 s  IGNITION: the star goes supernova. Shock rings (chromatic), a corona of flame, god rays,
//          an accretion disk of 48 000 particles blown outward, a full-sky nebula fading up,
//          neon ribbons flowing down a tunnel and rings flying past the camera.
//   2.3 s  CLASS 8I / LIVE slams in: gradient outline first, then the fill floods out from the core
//   3.0 s  the play deck rises (button + elapsed time + timeline)
// Step 1, THE DROP: the track starts (if the file exists), a second, bigger detonation, lasers and
//   concert beams switch on, and from here every kick drum in the music fires a shock ring, kicks
//   the particles, flashes the lettering and shakes the camera. With no file the visuals run on a
//   simulated groove, so rehearsals still look right.
// Leave: everything collapses back into the core, ending on one bright point on black.
//
// Song file: see src/sections/_shared/track.js (public/media/band/track.mp3). P = play/pause.
import * as THREE from 'three';
import { Section } from '../../core/section.js';
import { clamp, lerp, smooth, smoother, ease, invLerp } from '../../core/util.js';
import { Shatter } from '../_shared/shatter.js';
import { TrackDeck } from '../_shared/track.js';
import { Cine } from '../_shared/cine.js';
import { NEBULA_FS, CORE_FS, TYPE_FS, QUAD_VS, SKY_VS, DUST_VS, DUST_FS, RIBBON_VS, RIBBON_FS, BEAM_VS, BEAM_FS } from './glsl.js';
import './band.css';

const SHOT = typeof location !== 'undefined' && new URLSearchParams(location.search).has('shot');
const CORE_Z = -40;
const IGNITE = 2.0;                 // seconds after enter
const POST = { bloom: 0.8, bloomThreshold: 0.74, bloomRadius: 0.62, saturation: 1.12, vignette: 0.42, grain: 0.03, exposure: 1, toneMap: 1 };
const N_DUST = 48000, N_RIB = 22, N_RING = 26, N_BEAM = 6, N_LASER = 28;

export default class Band extends Section {
  static id = 'band';
  static title = 'The Band';

  constructor(ctx) {
    super(ctx);
    this.steps = 2;
    this.post = { ...POST };
    this.camera = new THREE.PerspectiveCamera(45, ctx.size.aspect, 0.05, 400);
    this.camera.position.set(0, 0, 8);
    this.scene.add(this.camera);
    this.scene.background = new THREE.Color(0x000000);
    this.boomT = new THREE.Vector4(-99, -99, -99, -99); this.boomP = new THREE.Vector4(0, 0, 0, 0); this.boomI = 0;
    this.lastBoom = -99; this.lastBoomPow = 0; this.flash = 0; this.shake = 0;
    this.hue = 0; this.dropT = Infinity; this.collapse = 0; this.leaving = false;
    this._v = new THREE.Vector3(); this._m = new THREE.Matrix4(); this._q = new THREE.Quaternion(); this._s = new THREE.Vector3(); this._c = new THREE.Color();
  }

  /* ------------------------------------------------------------------ build */
  async load() {
    const S = this.scene;
    // sky
    this.skyU = { uT: { value: 0 }, uOn: { value: 0 }, uLevel: { value: 0 }, uHue: { value: 0 }, uCollapse: { value: 0 } };
    const sky = new THREE.Mesh(new THREE.SphereGeometry(200, 48, 32), new THREE.ShaderMaterial({ uniforms: this.skyU, vertexShader: SKY_VS, fragmentShader: NEBULA_FS, side: THREE.BackSide, depthWrite: false }));
    sky.renderOrder = -10; S.add(sky);

    // the star
    this.coreU = { uT: { value: 0 }, uIgn: { value: 0 }, uPre: { value: 0 }, uLevel: { value: 0 }, uBeat: { value: 0 }, uCollapse: { value: 0 }, uHue: { value: 0 }, uAspect: { value: 1 },
      uBoomT: { value: this.boomT }, uBoomP: { value: this.boomP } };
    this.core = new THREE.Mesh(new THREE.PlaneGeometry(110, 110), new THREE.ShaderMaterial({ uniforms: this.coreU, vertexShader: QUAD_VS, fragmentShader: CORE_FS,
      transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, depthTest: false }));
    this.core.position.set(0, 0, CORE_Z); this.core.renderOrder = -5; S.add(this.core);

    // dust: the accretion disk
    const dg = new THREE.BufferGeometry();
    const seeds = new Float32Array(N_DUST * 4); let s = 99; const R = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
    for (let i = 0; i < N_DUST * 4; i++) seeds[i] = R();
    dg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(N_DUST * 3), 3));
    dg.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 4));
    this.dustU = { uT: { value: 0 }, uIgn: { value: -1 }, uBoomAge: { value: 99 }, uBoomPow: { value: 0 }, uCollapse: { value: 0 }, uPx: { value: 1 }, uLevel: { value: 0 }, uHue: { value: 0 } };
    this.dust = new THREE.Points(dg, new THREE.ShaderMaterial({ uniforms: this.dustU, vertexShader: DUST_VS, fragmentShader: DUST_FS, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending }));
    this.dust.frustumCulled = false; S.add(this.dust);

    // ribbons spiralling down the tunnel
    this.ribbons = [];
    for (let i = 0; i < N_RIB; i++) {
      const a0 = (i / N_RIB) * Math.PI * 2, rad = 5 + (i % 5) * 2.4 + R() * 2, tw = (R() < 0.5 ? -1 : 1) * (0.025 + R() * 0.03);
      const pts = [];
      for (let k = 0; k <= 60; k++) { const z = 12 - k * 2.3; const a = a0 + z * tw; const r = rad + Math.sin(z * 0.11 + i) * 1.6; pts.push(new THREE.Vector3(Math.cos(a) * r, Math.sin(a) * r * 0.62, z)); }
      const curve = new THREE.CatmullRomCurve3(pts);
      const u = { uT: { value: 0 }, uI: { value: 0 }, uSeed: { value: R() }, uLevel: { value: 0 }, uHue: { value: 0 }, uSpeed: { value: 0.35 + R() * 0.6 }, uCollapse: { value: 0 } };
      const m = new THREE.Mesh(new THREE.TubeGeometry(curve, 320, 0.025 + R() * 0.05, 5, false), new THREE.ShaderMaterial({ uniforms: u, vertexShader: RIBBON_VS, fragmentShader: RIBBON_FS, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false }));
      m.frustumCulled = false; S.add(m); this.ribbons.push({ m, u });
    }

    // rings that fly past the camera
    this.rings = new THREE.InstancedMesh(new THREE.TorusGeometry(1, 0.012, 5, 160), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }), N_RING);
    this.rings.instanceColor = new THREE.InstancedBufferAttribute(new Float32Array(N_RING * 3), 3);
    this.rings.frustumCulled = false; S.add(this.rings);

    // concert beams from below the stage
    this.beams = [];
    for (let i = 0; i < N_BEAM; i++) {
      const len = 70, geo = new THREE.ConeGeometry(4.2, len, 40, 1, true); geo.translate(0, -len / 2, 0); geo.rotateX(-Math.PI / 2);
      const u = { uCol: { value: new THREE.Color() }, uI: { value: 0 } };
      const m = new THREE.Mesh(geo, new THREE.ShaderMaterial({ uniforms: u, vertexShader: BEAM_VS, fragmentShader: BEAM_FS, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
      m.position.set((i - (N_BEAM - 1) / 2) * 7, -14, -36); m.rotation.order = 'ZXY'; m.frustumCulled = false; S.add(m); this.beams.push({ m, u });
    }

    // lasers: a fan from the core
    const lp = new Float32Array(N_LASER * 6), lc = new Float32Array(N_LASER * 6);
    const lgeo = new THREE.BufferGeometry(); lgeo.setAttribute('position', new THREE.BufferAttribute(lp, 3)); lgeo.setAttribute('color', new THREE.BufferAttribute(lc, 3));
    this.lasers = new THREE.LineSegments(lgeo, new THREE.LineBasicMaterial({ vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }));
    this.lasers.frustumCulled = false; this.lasers.visible = false; S.add(this.lasers);

    // the lettering: three layers (two deep echoes in outline, the face in front)
    await document.fonts.load('400 200px Anton');
    const hero = this.ctx.content.band.hero || ['CLASS 8I', 'LIVE'];
    this.typeTex = lockup(hero);
    this.type = new THREE.Group(); this.typeLayers = [];
    for (let k = 2; k >= 0; k--) {
      const u = { tType: { value: this.typeTex }, uT: { value: 0 }, uFill: { value: 0 }, uSplit: { value: 0 }, uGlitch: { value: 0 }, uOpacity: { value: 0 }, uLayer: { value: k }, uHue: { value: 0 }, uBeat: { value: 0 } };
      const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 0.5), new THREE.ShaderMaterial({ uniforms: u, vertexShader: QUAD_VS, fragmentShader: TYPE_FS, transparent: true, depthWrite: false, depthTest: false, blending: k ? THREE.AdditiveBlending : THREE.NormalBlending, premultipliedAlpha: false }));
      m.position.z = -k * 0.55; m.renderOrder = 10 - k; this.type.add(m); this.typeLayers.push(u);
    }
    this.scene.add(this.type);

    // transitions, sound, the deck
    this.shatter = new Shatter(this.camera);
    this.cine = new Cine(this.ctx.audio, 'band-fx', { wet: 0.38 });
    const c = this.ctx.content.band;
    this.deck = new TrackDeck(this.ctx, this.el, { bus: 'band', sources: c.track || ['media/band/track.mp3'], bpm: c.bpm || 101, theme: 'band' });
    if (!SHOT) await this.deck.load();
  }

  /* ------------------------------------------------------------------ helpers */
  boom(pow, t = this.time) {
    this.boomT.setComponent(this.boomI, t); this.boomP.setComponent(this.boomI, pow); this.boomI = (this.boomI + 1) % 4;
    this.lastBoom = t; this.lastBoomPow = pow; this.flash = Math.max(this.flash, Math.min(1, pow * 0.6)); this.shake = Math.max(this.shake, pow);
  }
  get sound() { return !SHOT && this.ctx.audio.ac.state === 'running'; }

  /* ------------------------------------------------------------------ enter */
  enter(from) {
    this.el.style.display = '';
    this.leaving = false; this.collapse = 0; this.dropT = Infinity; this.ignited = false; this.typeIn = Infinity;
    this.boomT.set(-99, -99, -99, -99); this.boomP.set(0, 0, 0, 0); this.lastBoom = -99; this.flash = 0; this.shake = 0;
    this.ctx.audio.bus('band-fx').gain.value = 1;
    this.deck.show(false); this.lasers.visible = false;
    this.el.classList.remove('band-out');
    const had = this.shatter.start(this.ctx.renderer, from && from.tex, { mode: 'implode', origin: [0.5, 0.5], dur: 1.5 });
    this.ignAt = had ? IGNITE : 0.9;
    Object.assign(this.post, POST, { toneMap: had ? 0 : 1, vignette: had ? 0 : POST.vignette, grain: had ? 0 : POST.grain, bloom: had ? 0.3 : POST.bloom });
    if (this.sound) { this.cine.riser(0, this.ignAt - 0.02); this.cine.whoosh(0.1, 1.3, -0.9, 0.9, 0.35); }
    this.beatSeen = 0;
  }

  ignite() {
    this.ignited = true; this.ignT = this.time;
    this.boom(1.6);
    this.typeIn = this.time + 0.28;
    if (this.sound) {
      this.cine.impact(0, 1.3); this.cine.shimmer(0.25, 196, 5, 0.05);
      this.padStop?.(0.5); this.padStop = this.cine.pad([98, 146.8, 196, 246.9, 293.7], 0.035, 1100);
    }
    setTimeout(() => { if (!this.leaving && this.ctx.show.cur === this) this.deck.show(true); }, SHOT ? 0 : 900);
  }

  drop() {
    this.dropT = this.time;
    this.boom(2.2);
    this.lasers.visible = true;
    if (this.sound) { this.cine.impact(0, 1.6); this.cine.whoosh(0, 0.8, 0.9, -0.9, 0.5); this.padStop?.(2.5); this.padStop = null; }
    if (!this.deck.playing) this.deck.play();
  }

  /* ------------------------------------------------------------------ steps */
  setStep(i, instant = false) {
    this.step = i;
    if (instant) { this.settle(); if (i >= 1 && this.dropT === Infinity) { this.dropT = this.time - 5; this.lasers.visible = true; } return; }
    if (i >= 1) { if (!this.ignited) this.settle(); this.drop(); }
  }
  /** Jump the entry to its settled state. */
  settle() {
    this.shatter.finish();
    Object.assign(this.post, POST);
    if (!this.ignited) { this.ignited = true; this.ignT = this.time - 6; this.typeIn = this.time - 5; this.deck.show(true); }
  }
  hurry() {
    if (this.step === 0 && (!this.ignited || this.time < this.typeIn + 1.2)) { this.settle(); this.typeIn = Math.min(this.typeIn, this.time - 2); return true; }
    return false;
  }

  /* ------------------------------------------------------------------ frame */
  update(t, dt) {
    const cam = this.camera;
    this.shatter.update(dt);
    if (!this.ignited && t >= this.ignAt) this.ignite();
    const ig = this.ignited ? t - this.ignT : -1;

    // grade: the shards were drawn untouched; once they are gone the stage's grade comes up
    if (ig >= 0 && ig < 1.2) {
      const k = smooth(ig / 1.2);
      this.post.toneMap = lerp(this.post.toneMap, 1, k); this.post.vignette = POST.vignette * k; this.post.grain = POST.grain * k;
      this.post.bloom = lerp(0.3, POST.bloom, k);
    }

    // music
    this.deck.update(t, dt);
    const lvl = this.deck.level, beat = this.deck.beat;
    if (this.deck.beatCount !== this.beatSeen && this.ignited && !this.leaving) {
      this.beatSeen = this.deck.beatCount;
      const big = this.deck.beatCount % 8 === 0;
      this.boom(big ? 1.3 : 0.55);
    }
    this.hue = (t * 0.012 + (this.dropT < Infinity ? 0.15 * Math.sin(t * 0.21) : 0)) % 1;
    this.flash *= Math.exp(-dt * 5); this.shake *= Math.exp(-dt * 4.5);
    this.post.exposure = 1 + this.flash * 0.35;

    // sky + core + dust
    const on = this.ignited ? smooth(ig / 2.2) : 0;
    const col = this.collapse;
    this.skyU.uT.value = t; this.skyU.uOn.value = on; this.skyU.uLevel.value = lvl; this.skyU.uHue.value = this.hue; this.skyU.uCollapse.value = col;
    const C = this.coreU;
    C.uT.value = t; C.uIgn.value = this.ignited ? smooth(ig / 0.35) : 0; C.uLevel.value = lvl; C.uBeat.value = beat; C.uCollapse.value = col; C.uHue.value = this.hue;
    C.uPre.value = this.ignited ? Math.max(0, 1 - ig * 4) : smooth(invLerp(this.ignAt - 0.9, this.ignAt - 0.1, t)) * (0.8 + 0.2 * Math.sin(t * 20));
    if (this.leaving) C.uPre.value = smooth(invLerp(0.5, 1, col)) * 1.4;
    const D = this.dustU;
    D.uT.value = t; D.uIgn.value = ig; D.uBoomAge.value = t - this.lastBoom; D.uBoomPow.value = this.lastBoomPow; D.uCollapse.value = col; D.uLevel.value = lvl; D.uHue.value = this.hue;
    D.uPx.value = this.ctx.show.pixelRatio * (this.ctx.size.h / 1080);

    // ribbons
    const dropOn = this.dropT < Infinity ? smooth((t - this.dropT) / 0.6) : 0;
    for (const r of this.ribbons) {
      r.u.uT.value = t * (1 + dropOn * 1.5); r.u.uI.value = on * (0.7 + dropOn * 0.6); r.u.uLevel.value = lvl; r.u.uHue.value = this.hue; r.u.uCollapse.value = col;
    }

    // rings flying past (a walk through the tunnel)
    const speed = 7 + dropOn * 16 + lvl * 10;
    this.ringZ = (this.ringZ || 0) + dt * speed;
    for (let i = 0; i < N_RING; i++) {
      const z = 9 - ((i * 4.6 + this.ringZ) % (N_RING * 4.6));
      const near = smooth(invLerp(9, 2, z)), far = smooth(invLerp(-115, -60, z));
      const sc = (7.5 + Math.sin(i * 1.7) * 1.5 + beat * 1.2) * (1 - col * 0.9);
      this._q.setFromAxisAngle(this._v.set(0, 0, 1), t * 0.2 * (i % 2 ? 1 : -1) + i);
      this._m.compose(this._v.set(Math.sin(i + t * 0.3) * 0.6 * dropOn, 0, z), this._q, this._s.set(sc * 1.35, sc * 0.82, sc));
      this.rings.setMatrixAt(i, this._m);
      const v = on * (1 - near) * far * (0.9 + beat * 1.8) * (1 - col);
      this._c.setHSL((0.83 + i * 0.037 + this.hue) % 1, 1, 0.55).multiplyScalar(v * 2.2);
      this.rings.setColorAt(i, this._c);
    }
    this.rings.instanceMatrix.needsUpdate = true; this.rings.instanceColor.needsUpdate = true;

    // beams: sweep, brighter on the beat
    this.beams.forEach((b, i) => {
      const sw = Math.sin(t * (0.55 + i * 0.07) + i * 1.9) * 0.55 * (1 + dropOn * 0.6);
      b.m.rotation.set(-(Math.PI * 0.5 + 0.3) + Math.sin(t * 0.4 + i) * 0.12, 0, sw);
      b.u.uCol.value.setHSL((0.8 + i * 0.09 + this.hue) % 1, 1, 0.55);
      b.u.uI.value = (0.05 * on + dropOn * (0.25 + beat * 0.5)) * (1 - col);
    });

    // lasers: a fan from the core that opens and turns
    if (this.lasers.visible) {
      const pa = this.lasers.geometry.attributes.position.array, ca = this.lasers.geometry.attributes.color.array;
      const open = dropOn * (1 - col);
      for (let i = 0; i < N_LASER; i++) {
        const a = (i / N_LASER) * Math.PI * 2 + t * 0.35 + Math.sin(t * 0.8) * 0.3;
        const tilt = Math.sin(t * 0.5 + i * 0.4) * 0.5;
        const L = 90 * open;
        pa.set([0, 0, CORE_Z, Math.cos(a) * L, Math.sin(a) * L * 0.6 + tilt * 8, CORE_Z + 60 * open], i * 6);
        this._c.setHSL((i / N_LASER + this.hue + t * 0.05) % 1, 1, 0.55).multiplyScalar((0.6 + beat * 2.4) * open);
        ca.set([this._c.r * 3, this._c.g * 3, this._c.b * 3, 0, 0, 0], i * 6);
      }
      this.lasers.geometry.attributes.position.needsUpdate = true; this.lasers.geometry.attributes.color.needsUpdate = true;
    }

    // lettering: slam in, then live with the music
    const H = 2 * 12 * Math.tan(THREE.MathUtils.degToRad(22.5));     // visible height at the lettering's depth
    const tt = t - this.typeIn;
    const inK = tt < 0 ? 0 : 1;
    const land = ease.land(clamp(tt / 0.55));
    const sc = lerp(2.8, 1, land) * (1 - col * 0.98) * (1 + beat * 0.025);
    const w = Math.min(H * 0.98 * this.camera.aspect, H * 1.05);   // lettering width, capped for wide screens
    this.type.scale.set(w * sc, w * sc, 1);
    this.type.position.set(0, H * 0.14 * (1 - col), -4 + lerp(5, 0, land) * inK);
    this.typeLayers.forEach((u) => {
      u.uT.value = t; u.uHue.value = this.hue; u.uBeat.value = beat;
      u.uOpacity.value = inK * smooth(tt / 0.12) * (u.uLayer.value === 0 ? 1 : 0.55);
      u.uFill.value = smoother(invLerp(0.35, 1.6, tt));
      u.uSplit.value = (0.025 * Math.exp(-Math.max(0, tt) * 5) + beat * 0.006 + this.flash * 0.01) * inK;
      u.uGlitch.value = this.lastBoomPow > 1 ? Math.exp(-(t - this.lastBoom) * 7) : 0;
    });
    this.typeLayers[1] && (this.type.children[1].position.z = -0.55 - beat * 0.4);
    this.typeLayers[0] && (this.type.children[0].position.z = -1.1 - beat * 0.8);

    // camera: a slow walk forward and back along the tunnel axis, a breath of roll, a kick on every hit
    const sh = this.shake * 0.12;
    cam.position.set(Math.sin(t * 0.13) * 0.9 + (Math.random() - 0.5) * sh, Math.cos(t * 0.11) * 0.5 + (Math.random() - 0.5) * sh, 8 + Math.sin(t * 0.07) * 0.8 - dropOn * 0.6);
    cam.lookAt(Math.sin(t * 0.09) * 1.2, Math.sin(t * 0.07) * 0.5, -30);
    cam.rotateZ(Math.sin(t * 0.17) * 0.035 + dropOn * Math.sin(t * 0.5) * 0.02);
  }

  /* ------------------------------------------------------------------ exit */
  async leave() {
    this.leaving = true;
    this.deck.show(false);
    this.el.classList.add('band-out');
    this.deck.stop(1.2);
    if (this.sound) { this.cine.whoosh(0, 1.2, 0.8, -0.8, 0.45); this.cine.impact(1.15, 0.6); }
    await this.ctx.anim(1.3, (k) => { this.collapse = k; this.post.bloom = lerp(POST.bloom, 1.4, k); }, ease.expoIn);
    this.collapse = 1;
    return { point: [0.5, 0.5], color: '#ff4fd8' };
  }

  exit() {
    this.deck.stop(0.6); this.deck.show(false);
    this.padStop?.(0.8); this.padStop = null;
    if (this.sound) this.ctx.audio.fade('band-fx', 0, 0.8);
    this.el.style.display = 'none';
    this.leaving = false; this.collapse = 0;
    Object.assign(this.post, POST);
  }

  resize(w, h) { super.resize(w, h); this.shatter?.fit(); }
}

/** The hero lockup on one canvas: R = fill, G = outline. Line 1 wide and tracked, line 2 enormous. */
function lockup([l1, l2]) {
  const W = 2048, Hh = 1024, c = document.createElement('canvas'); c.width = W; c.height = Hh;
  const g = c.getContext('2d');
  g.fillStyle = '#000'; g.fillRect(0, 0, W, Hh);
  const fit = (txt, size, maxW, spacing) => { let s = size; for (;;) { g.font = `400 ${s}px Anton`; if ('letterSpacing' in g) g.letterSpacing = `${spacing * s}px`; if (g.measureText(txt).width <= maxW || s < 40) return s; s -= 8; } };
  g.textAlign = 'center'; g.textBaseline = 'alphabetic';
  const draw = (chan) => {
    g.globalCompositeOperation = 'lighter';
    const s1 = fit(l1, 210, W * 0.8, 0.22);
    g.font = `400 ${s1}px Anton`; if ('letterSpacing' in g) g.letterSpacing = `${0.22 * s1}px`;
    const y1 = Hh * 0.28;
    if (chan === 'r') { g.fillStyle = '#f00'; g.fillText(l1, W / 2 + 0.11 * s1, y1); }
    else { g.strokeStyle = '#0f0'; g.lineWidth = 5; g.strokeText(l1, W / 2 + 0.11 * s1, y1); }
    const s2 = fit(l2, 700, W * 0.94, 0.02);
    g.font = `400 ${s2}px Anton`; if ('letterSpacing' in g) g.letterSpacing = `${0.02 * s2}px`;
    const y2 = Hh * 0.93;
    if (chan === 'r') { g.fillStyle = '#f00'; g.fillText(l2, W / 2, y2); }
    else { g.strokeStyle = '#0f0'; g.lineWidth = 7; g.strokeText(l2, W / 2, y2); }
  };
  draw('r'); draw('g');
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.NoColorSpace; tex.anisotropy = 8; tex.generateMipmaps = true; tex.minFilter = THREE.LinearMipmapLinearFilter;
  return tex;
}

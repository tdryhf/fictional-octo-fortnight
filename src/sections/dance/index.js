// DANCE: THEN & NOW (task 4)
// Seam 6 in: frame 0 redraws the band's last frame in this scene (cream drumhead square-on, its bronze
// ring 0.8 of the screen high, which is this floor's rim ring); the cream beyond it draws in to the floor
// seen from above; the camera pulls up into a three-quarter view while a skirt of silk, laid out
// flat on the floor, rises into a spinning flare: a dancer drawn only in cloth.
// Steps: THEN (Kathak, bronze silk, one warm overhead light) → BRIDGE (retro Bollywood: the mirror
// ball comes down, sequins, rose-gold light) → NOW (hip-hop: daylight white, glass blue, beat rings).
// Seam 7 out: the mirror ball's light spots lift off the floor; their screen positions are handed
// to Thank You, where they become sky lanterns. Silent: the dance music is live.
import * as THREE from 'three';
import { Section } from '../../core/section.js';
import { clamp, lerp, damp, ease, invLerp } from '../../core/util.js';
import { makeSilk } from './silk.js';
import { makeDancer } from './dancer.js';
import { makeStage, FLOOR_R, SPOTS, RING_K } from './stage.js';
import { Reveal } from './fx.js';
import './dance.css';

const KEY = [new THREE.Color(1.0, 0.78, 0.52), new THREE.Color(1.0, 0.6, 0.52), new THREE.Color(0.86, 0.93, 1.0)];
const CONE = [new THREE.Color(1.0, 0.84, 0.62), new THREE.Color(1.0, 0.72, 0.62), new THREE.Color(0.85, 0.93, 1.0)];
const ERA_SPIN = [0.62, 0.95, 1.4];
const ERA_FLARE = [0.8, 0.93, 1.0];
// the dancer's body (near-black, tinted) and the light that edges it, per era
const BODY = [new THREE.Color(0.07, 0.035, 0.022), new THREE.Color(0.075, 0.03, 0.04), new THREE.Color(0.035, 0.04, 0.05)];
const RIM = [new THREE.Color(1.0, 0.78, 0.5), new THREE.Color(1.0, 0.66, 0.6), new THREE.Color(0.82, 0.92, 1.0)];
const BPM = 95;
const BG = [new THREE.Color(0x070504), new THREE.Color(0x0a0507), new THREE.Color(0x05070a)];
const TAN20 = Math.tan(THREE.MathUtils.degToRad(20));   // half the vertical fov (40)
const POST = { bloom: 0.6, bloomRadius: 0.6, bloomThreshold: 0.86, toneMap: 1, exposure: 1.05, vignette: 0.34, grain: 0.03, saturation: 1 };
// the band hands over with its grade switched off, except its saturation
const POST_IN = { bloom: 0, toneMap: 0, exposure: 1, vignette: 0, grain: 0, saturation: 0.9 };

export default class Dance extends Section {
  static id = 'dance';
  static title = 'Dance: Then & Now';

  constructor(ctx) {
    super(ctx);
    this.steps = 3;
    this.post = { ...POST };
    this.camera = new THREE.PerspectiveCamera(40, ctx.size.aspect, 0.05, 200);
    this.scene.background = BG[0].clone();
    this.scene.fog = new THREE.Fog(0x060504, 14, 30);

    this.stage = makeStage();
    this.scene.add(this.stage.group);
    this.silk = makeSilk();
    this.scene.add(this.silk.mirror, this.silk.mesh);
    this.dancer = makeDancer();
    this.scene.add(this.dancer.mirror, this.dancer.group);

    // the spots that lift off the floor on the way out (seam 7)
    const lg = new THREE.BufferGeometry();
    this.liftPos = new Float32Array(SPOTS * 3);
    this.liftA = new Float32Array(SPOTS);
    lg.setAttribute('position', new THREE.BufferAttribute(this.liftPos, 3));
    lg.setAttribute('aA', new THREE.BufferAttribute(this.liftA, 1));
    this.liftU = { uAmt: { value: 0 }, uPx: { value: 1 } };
    this.lift = new THREE.Points(lg, new THREE.ShaderMaterial({
      uniforms: this.liftU, transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending,
      vertexShader: `uniform float uPx; attribute float aA; varying float vA;
        void main(){ vec4 mv = modelViewMatrix*vec4(position,1.0); gl_Position = projectionMatrix*mv; vA = aA;
          gl_PointSize = uPx*(26.0+40.0*aA)*(8.0/-mv.z); }`,
      fragmentShader: `uniform float uAmt; varying float vA; void main(){ vec2 c=gl_PointCoord-0.5; float d=length(c);
        float a = (smoothstep(0.5,0.0,d)*0.35 + smoothstep(0.14,0.0,d)) * vA * uAmt;
        gl_FragColor = vec4(vec3(1.0,0.78,0.48)*a*1.4, 1.0); }`,
    }));
    this.lift.frustumCulled = false; this.lift.renderOrder = 5; this.lift.visible = false;
    this.scene.add(this.lift);


    this.v = { snap: 0, era: 0, spin: 0, spinSpeed: ERA_SPIN[0], flare: ERA_FLARE[0], ballY: 11, spotAmt: 0, light: 1, beatAmt: 0 };
    this.target = { era: 0, ballY: 11, spotAmt: 0 };
    this.key = KEY[0].clone(); this.cone = CONE[0].clone();
    this.entry = 99; this.leaving = false; this.spotKeep = 1;
    this._look = new THREE.Vector3(); this._v = new THREE.Vector3();
    this.w = ctx.size.w; this.h = ctx.size.h;
    this.buildDOM();
  }

  async load() {
    // a dark room with a few soft panels, so the mirror ball has something to reflect
    const r = this.ctx.renderer;
    const pm = new THREE.PMREMGenerator(r);
    const room = new THREE.Scene();
    room.add(new THREE.Mesh(new THREE.BoxGeometry(20, 20, 20), new THREE.MeshBasicMaterial({ color: 0x050403, side: THREE.BackSide })));
    const panel = (c, x, y, z, s) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(s, s * 0.6), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(3), side: THREE.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); room.add(m); };
    panel(0xffd2a0, 0, 9, 0, 6); panel(0xff9a70, -9, 2, 3, 4); panel(0x9fd8ff, 9, 1, -4, 3); panel(0xffe6c0, 2, -3, 9, 5);
    this.env = pm.fromScene(room, 0.03).texture;
    this.stage.ballMat.envMap = this.env; this.stage.ballMat.needsUpdate = true;
    pm.dispose();
  }

  buildDOM() {
    const c = this.ctx.content.dance;
    const [t1, t2] = c.title.split(':').map((s) => s.trim());
    this.el.innerHTML = `<div class="dn">
      <div class="dn-title"><div class="dn-t1">${t1}</div><div class="dn-t2">${t2}</div></div>
      ${c.parts.map((p, i) => `<div class="dn-era dn-e${i}">
        <div class="dn-style">${p.style}</div>
        <div class="dn-line">${p.line}</div></div>`).join('')}
    </div>`;
    this.root = this.el.querySelector('.dn');
    this.rTitle = new Reveal(this.el.querySelector('.dn-title'), { y: 3, blur: 10, k: 1.8 });
    this.rEra = [...this.el.querySelectorAll('.dn-era')].map((e) => new Reveal(e, { y: 2.4, blur: 8, k: 2.2 }));
  }

  showEra(i, instant) { this.rEra.forEach((r, k) => r.set(k === i, instant)); }

  enter(from) {
    this.leaving = false; this.spotKeep = 1;
    this.v.light = 1; this.liftU.uAmt.value = 0; this.lift.visible = false;
    this.root.classList.remove('out');
    this.v.spin = 0; this.v.snap = 0; this.v.era = 0; this.v.ballY = 14; this.v.spotAmt = 0;
    // seam 6: frame 0 is the band's last frame, drawn by this scene: the cream drumhead square-on,
    // its bronze ring 0.8 of the screen high. That ring is this floor's rim ring.
    const dh = (from && from.state && from.state.drumhead) || {};
    const F = this.stage.floorU;
    F.uCream.value.set(dh.cream || '#e9dfc8'); F.uBronze.value.set(dh.bronze || '#a8773a');
    this.ringDia = dh.ringDiameterOfScreenHeight || 0.8;
    // (0.9984: the band draws its ring on a 1024 canvas, which lands it about half a texel wide of 0.8 H)
    this.H0 = (FLOOR_R * RING_K) / (this.ringDia * TAN20) * 0.9984;
    Object.assign(this.post, POST, POST_IN); this.postDone = false;
    this.rTitle.set(false, true); this.showEra(-1, true);
    this.entry = 0; this.wordsAt = 6.4;
    this.setStep(0, false);
  }

  setStep(i, instant = false) {
    this.step = i;
    this.target.era = i;
    // a click while the entry is still playing brings the era's words forward, so it never feels missed
    if (!instant && i > 0 && this.entry < this.wordsAt) this.wordsAt = Math.min(this.wordsAt, this.entry + 0.6);
    // the mirror ball belongs to the retro era: it comes down for BRIDGE and goes back up for NOW
    this.target.ballY = i === 1 ? 5.0 : 14;
    this.target.spotAmt = i === 1 ? 1 : 0;
    if (instant) {
      this.entry = 99;
      Object.assign(this.v, { snap: i === 2 ? 1 : 0, era: i, ballY: this.target.ballY, spotAmt: this.target.spotAmt, spinSpeed: ERA_SPIN[i], flare: ERA_FLARE[i] });
      this.key.copy(KEY[i]); this.cone.copy(CONE[i]); this.scene.background.copy(BG[i]);
      this.dancer.uniforms.uBody.value.copy(BODY[i]); this.dancer.uniforms.uRimCol.value.copy(RIM[i]);
      this.stage.surround.visible = false;
      Object.assign(this.post, POST); this.postDone = true;
      this.rTitle.set(false, true);
      this.showEra(i, true);
      this.root.classList.toggle('now', i === 2);
    } else if (this.entry > this.wordsAt) {
      this.showEra(i, false);
      this.root.classList.toggle('now', i === 2);
    }
  }

  update(t, dt) {
    const S = this.stage, U = this.silk.uniforms, v = this.v;
    this.entry += dt;
    const e = this.entry;

    // ---- entry choreography (seam 6) ----
    const skin = 1 - ease.glide(invLerp(0.9, 3.2, e));           // calfskin → lacquered floor
    const rise = ease.glide(invLerp(0.3, 4.6, e));               // camera pulls up and tilts
    const morph = ease.silk(invLerp(1.9, 5.2, e));               // silk lifts off the floor
    const draw = ease.glide(invLerp(0.2, 1.4, e));               // the cream surround irises in to the floor's rim
    if (e < 3.2) {
      // the grade comes in with the pull-back, not with a dissolve
      const k = ease.glide(invLerp(0.3, 3.0, e));
      for (const key of Object.keys(POST_IN)) this.post[key] = lerp(POST_IN[key], POST[key], k);
    } else if (!this.postDone) { Object.assign(this.post, POST); this.postDone = true; }
    if (e < 7.5) {
      this.rTitle.set(e > 2.9 && e < this.wordsAt - 0.2);
      if (e > this.wordsAt) this.showEra(this.step, false);
    }
    this.rTitle.update(dt); this.rEra.forEach((r) => r.update(dt));

    // ---- era blend ----
    v.era = damp(v.era, this.target.era, 1.6, dt);
    v.ballY = damp(v.ballY, this.target.ballY, 1.25, dt);
    v.spotAmt = damp(v.spotAmt, this.target.spotAmt, v.ballY < 6 ? 1.4 : 0.6, dt);
    const ei = Math.round(this.target.era);
    v.spinSpeed = damp(v.spinSpeed, ERA_SPIN[ei], 1.2, dt);
    v.flare = damp(v.flare, ERA_FLARE[ei], 1.2, dt);
    const kk = 1 - Math.exp(-1.5 * dt);
    this.key.lerp(KEY[ei], kk); this.cone.lerp(CONE[ei], kk); this.scene.background.lerp(BG[ei], kk);
    const D = this.dancer.uniforms;
    D.uBody.value.lerp(BODY[ei], kk); D.uRimCol.value.lerp(RIM[ei], kk);
    // NOW: the silk snaps to the floor at a steady rate (each ribbon's own move is the hard part)
    const snapT = ei === 2 ? 1 : 0;
    v.snap = v.snap < snapT ? Math.min(snapT, v.snap + dt * 1.3) : Math.max(snapT, v.snap - dt * 0.9);
    this.scene.fog.color.copy(this.scene.background);
    v.spin += dt * v.spinSpeed * (0.35 + 0.65 * morph);

    // beat (95 BPM) only in NOW
    const nowAmt = clamp(v.era - 1);
    const bt = t * BPM / 60, beatN = Math.floor(bt), bp = bt - beatN;
    const beat = Math.pow(1 - bp, 6) * nowAmt;
    const hit = Math.pow(1 - bp, 5) * (beatN % 4 === 3 ? 1.6 : 1) * nowAmt;

    // ---- uniforms ----
    U.uTime.value = t; U.uMorph.value = morph; U.uSpin.value = v.spin; U.uFlare.value = v.flare * (0.94 + beat * 0.06);
    U.uEra.value = v.era; U.uLight.value = v.light; U.uKeyCol.value.copy(this.key);
    U.uOpacity.value = clamp(invLerp(1.8, 3.0, e));
    U.uSnap.value = v.snap; U.uBeat.value = beat;
    D.uKeyCol.value.copy(this.key); D.uLight.value = v.light;
    // the dancer rises out of the silk's waistband as the skirt lifts; its reflection fades out in NOW,
    // where the camera is too low for a floor mirror to read
    const sink = (1 - ease.glide(invLerp(2.9, 5.0, e))) * 2.0;
    D.uOpacity.value = 1; D.uClipY.value = sink > 0.01 ? 2.25 : -10; D.uMirror.value = (1 - nowAmt) * clamp(1 - sink);
    this.dancer.bellU.uTime.value = t;
    const F = S.floorU;
    F.uSkin.value = skin; F.uMottle.value = ease.glide(invLerp(0.6, 2.4, e)); F.uEra.value = v.era;
    // an iris, not a dissolve: black closes in from the frame's edges and the cream inside stays cream,
    // so the hall never passes through a flat grey (it starts just past the frame's corners, ~8.2 units)
    S.surU.uR.value = lerp(11, FLOOR_R * 1.01, draw); S.surU.uSoft.value = lerp(2.5, 0.25, draw);
    S.surU.uAmt.value = clamp(skin * 1.4);
    S.surround.visible = skin > 0.001; F.uTime.value = t; F.uLight.value = v.light; F.uBeat.value = beat;
    F.uSpotAmt.value = v.spotAmt * this.spotKeep; F.uKeyCol.value.copy(this.key);
    F.uBeatN.value = beatN; F.uBeatPh.value = bp; F.uGrid.value = v.snap * v.light;
    S.coneU.uOpacity.value = (1 - skin) * v.light * (1 - 0.45 * clamp(v.era - 1)); S.coneU.uCol.value.copy(this.cone);
    S.dustU.uTime.value = t; S.dustU.uOpacity.value = (1 - skin) * v.light;
    const px = this.ctx.renderer.getPixelRatio() * this.h / 1080;
    S.dustU.uPx.value = px; S.glintU.uPx.value = px; this.liftU.uPx.value = px; this.dancer.bellU.uPx.value = px;
    S.glintU.uTime.value = t; S.glintU.uAmt.value = clamp(v.spotAmt * 1.2) * v.light;
    S.beamU.uAmt.value = v.spotAmt * this.spotKeep * v.light * (1 - 0.5 * nowAmt);
    S.ball.position.y = v.ballY + Math.sin(t * 0.6) * 0.03;
    S.ballMesh.rotation.y = v.spin * 0.35;
    S.updateSpots(t, v.spin * 0.35, v.spotAmt * this.spotKeep);

    // ---- camera: straight down at the drumhead → three-quarter view with a slow orbit ----
    // NOW drops low, close to the floor, looking up at the dancer, and hits on the beat
    const elev = lerp(Math.PI / 2 - 0.0008, THREE.MathUtils.degToRad(lerp(15, 3.5, nowAmt)), rise);
    const dist = lerp(this.H0 || 11, lerp(11.6, 9.9, nowAmt) - hit * 0.4, rise);
    const az = 0.15 * Math.sin(t * 0.07) + rise * (0.22 + t * 0.018);
    const ty = lerp(0, lerp(1.95, 1.75, nowAmt), rise);
    this.dancer.pose(v.era, v.spin, beatN, bp, az, sink);
    const fov = 40 - 2.6 * hit;
    if (Math.abs(this.camera.fov - fov) > 1e-4) { this.camera.fov = fov; this.camera.updateProjectionMatrix(); }
    const cam = this.camera;
    cam.position.set(Math.sin(az) * Math.cos(elev) * dist, ty + Math.sin(elev) * dist, Math.cos(az) * Math.cos(elev) * dist);
    // breathing drift so the frame is never dead still
    cam.position.y += Math.sin(t * 0.21) * 0.04 * rise + hit * 0.04;
    this._look.set(0, ty, 0);
    cam.up.set(0, 1, 0);
    cam.lookAt(this._look);
    // put the dancer right of centre once the words arrive on the left
    const off = -0.27 * this.w * rise;
    if (Math.abs(off) > 0.5) cam.setViewOffset(this.w, this.h, off, 0, this.w, this.h);
    else cam.clearViewOffset();
  }

  async leave() {
    this.leaving = true;
    this.root.classList.add('out');
    this.rTitle.set(false); this.showEra(-1, false);
    // freeze where the spots are now; from NOW, use tiles of the light grid; otherwise a ring on the floor
    const sp = this.stage.spots;
    let any = 0; for (const s of sp) any += s.a;
    const fromGrid = this.v.snap > 0.5;
    for (let i = 0; i < SPOTS; i++) {
      if (fromGrid) {
        const a = i * 2.39996, r = 0.55 + 2.45 * Math.sqrt((i + 0.5) / SPOTS);
        this.liftPos[i * 3] = Math.round(Math.cos(a) * r / 0.32) * 0.32; this.liftPos[i * 3 + 2] = Math.round(Math.sin(a) * r / 0.32) * 0.32;
        this.liftA[i] = 0.85;
      } else if (any > 0.5) { this.liftPos[i * 3] = sp[i].pos.x; this.liftPos[i * 3 + 2] = sp[i].pos.z; this.liftA[i] = clamp(sp[i].a); }
      else { const a = (i / SPOTS) * Math.PI * 2; this.liftPos[i * 3] = Math.cos(a) * 2.2; this.liftPos[i * 3 + 2] = Math.sin(a) * 2.2; this.liftA[i] = 0.8; }
      this.liftPos[i * 3 + 1] = 0.02;
    }
    const base = this.liftPos.slice();
    this.lift.geometry.attributes.aA.needsUpdate = true;
    this.lift.visible = true;
    const v0 = this.v.light;
    await this.ctx.anim(1.4, (p) => {
      const q = ease.glide(p);
      this.v.light = lerp(v0, 0.16, q);
      this.spotKeep = 1 - clamp(p * 2.5);
      this.liftU.uAmt.value = clamp(p * 4);
      for (let i = 0; i < SPOTS; i++) {
        const k = ease.glide(clamp((p - 0.1 - (i % 5) * 0.04) / 0.75));
        this.liftPos[i * 3 + 1] = base[i * 3 + 1] + k * (0.9 + (i % 7) * 0.12);
        this.liftPos[i * 3] = base[i * 3] * (1 + k * 0.08);
        this.liftPos[i * 3 + 2] = base[i * 3 + 2] * (1 + k * 0.08);
      }
      this.lift.geometry.attributes.position.needsUpdate = true;
    }, ease.linear);
    // hand over the lanterns-to-be in normalised device coordinates
    const spots = [];
    for (let i = 0; i < SPOTS; i++) {
      this._v.set(this.liftPos[i * 3], this.liftPos[i * 3 + 1], this.liftPos[i * 3 + 2]).project(this.camera);
      if (Math.abs(this._v.x) < 1.2 && Math.abs(this._v.y) < 1.2) spots.push({ x: this._v.x, y: this._v.y, a: this.liftA[i] });
    }
    return { spots };
  }

  exit() {
    this.leaving = false; this.v.light = 1; this.spotKeep = 1;
    this.liftU.uAmt.value = 0; this.lift.visible = false;
    this.camera.clearViewOffset();
    this.camera.fov = 40; this.camera.updateProjectionMatrix();
    Object.assign(this.post, POST);
  }

  resize(w, h) { this.w = w; this.h = h; super.resize(w, h); }
}

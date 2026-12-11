// DANCE: one continuous group act. The band's cream drumhead becomes a circular dance floor; the
// cloth figure rises into a four-person synchronized formation. The ensemble's light spots carry
// into Thank You as lanterns. The music is performed live.
import * as THREE from 'three';
import { Section } from '../../core/section.js';
import { clamp, lerp, damp, ease, invLerp } from '../../core/util.js';
import { makeSilk } from './silk.js';
import { makeDancer } from './dancer.js';
import { makeStage, FLOOR_R, SPOTS, RING_K } from './stage.js';
import './dance.css';

const KEY = [new THREE.Color(0.9, 0.72, 1.0), new THREE.Color(1.0, 0.46, 0.78), new THREE.Color(0.56, 0.82, 1.0)];
const CONE = [new THREE.Color(0.48, 0.92, 1.0), new THREE.Color(1.0, 0.27, 0.7), new THREE.Color(0.72, 0.55, 1.0)];
const ERA_SPIN = [0.62, 0.95, 1.4];
const ERA_FLARE = [0.8, 0.93, 1.0];
const RIM = [new THREE.Color(0.2, 0.95, 1.0), new THREE.Color(1.0, 0.18, 0.68), new THREE.Color(0.56, 0.6, 1.0)];
const DANCER_TONES = ['#30e7ff', '#ff4acb', '#c7ff47', '#9180ff', '#ff9a4a'];
const SILK_PALETTES = [
  ['#0f7fa9', '#26d9ff', '#bffaff', '#5931bf'],
  ['#8d1766', '#ff43c8', '#ffd8f3', '#562bb6'],
  ['#4e7417', '#c8ff42', '#f4ffd3', '#13899c'],
  ['#3f35a3', '#8e7bff', '#d6d1ff', '#08b9d5'],
  ['#a84a18', '#ff9d42', '#fff0c2', '#e53078'],
];
const BPM = 95;
const BG = [new THREE.Color(0x15102b), new THREE.Color(0x26102b), new THREE.Color(0x101b3b)];
const TAN20 = Math.tan(THREE.MathUtils.degToRad(20));   // half the vertical fov (40)
const POST = { bloom: 0.72, bloomRadius: 0.58, bloomThreshold: 0.78, toneMap: 1, exposure: 1.08, vignette: 0.12, grain: 0.012, saturation: 1.2 };
// the band hands over with its grade switched off, except its saturation
const POST_IN = { bloom: 0, toneMap: 0, exposure: 1, vignette: 0, grain: 0, saturation: 0.9 };

function makeAurora() {
  const uniforms = { uTime: { value: 0 }, uBeat: { value: 0 } };
  const material = new THREE.ShaderMaterial({ uniforms, side: THREE.BackSide, depthWrite: false,
    vertexShader: `varying vec3 vDir; void main(){ vDir = normalize(position); gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,
    fragmentShader: `uniform float uTime, uBeat; varying vec3 vDir;
      void main(){ float h = normalize(vDir).y*0.5+0.5; float bands = sin(vDir.x*5.4 + vDir.z*2.2 + uTime*0.09 + sin(vDir.z*4.0)*0.7);
        float aur = smoothstep(-0.4,0.8,bands + h*0.5)*smoothstep(0.12,0.62,h)*(1.0-smoothstep(0.78,0.98,h));
        vec3 a = mix(vec3(0.025,0.045,0.18),vec3(0.23,0.035,0.34),smoothstep(0.0,0.75,h));
        a = mix(a,vec3(0.025,0.57,0.72),aur*0.55); a += vec3(0.24,0.025,0.28)*aur*0.42;
        a += vec3(0.025,0.035,0.12)*(1.0-h)*0.5; a *= 0.85 + 0.15*uBeat;
        gl_FragColor=vec4(a,1.0);
        #include <colorspace_fragment>
      }` });
  const dome = new THREE.Mesh(new THREE.SphereGeometry(80, 48, 32), material);
  dome.frustumCulled = false;
  return { dome, uniforms };
}

function makeOrbitRigs() {
  const group = new THREE.Group(), rigs = [];
  for (let i = 0; i < 3; i++) {
    const uniforms = { uTime: { value: 0 }, uBeat: { value: 0 }, uHue: { value: i / 3 } };
    const material = new THREE.ShaderMaterial({ uniforms, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
      vertexShader: `varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,
      fragmentShader: `uniform float uTime,uBeat,uHue; varying vec2 vUv;
        vec3 wheel(float h){ return 0.5 + 0.5*cos(6.28318*(h+vec3(0.0,0.33,0.67))); }
        void main(){ float flow=fract(vUv.x*1.8-uTime*(0.035+uHue*0.02)+uHue); vec3 c=wheel(flow+uHue);
          float filament=0.56+0.44*cos(vUv.x*75.0-uTime*5.0+uHue*7.0); float edge=0.72+0.28*sin(vUv.y*3.14159);
          gl_FragColor=vec4(c*(1.2+0.9*uBeat)*filament*edge,0.62);
          #include <colorspace_fragment>
        }` });
    const torus = new THREE.Mesh(new THREE.TorusGeometry(i === 2 ? 3.08 : 2.08 - i * 0.18, i === 2 ? 0.018 : 0.026, 8, 192), material);
    if (i === 0) { torus.position.set(0, 2.05, -1.15); torus.rotation.set(0.74, 0.1, 0.16); }
    else if (i === 1) { torus.position.set(0, 2.1, -1.1); torus.rotation.set(-0.82, 0.34, -0.14); }
    else { torus.rotation.x = -Math.PI / 2; torus.position.y = 0.035; }
    torus.renderOrder = 3; group.add(torus); rigs.push({ mesh: torus, uniforms, base: torus.rotation.clone() });
  }
  return { group, rigs };
}

function makeBeatRail(count = 72) {
  const geometry = new THREE.BoxGeometry(1, 1, 1);
  const material = new THREE.MeshBasicMaterial({ color: 0xffffff, vertexColors: true, toneMapped: false });
  const bars = new THREE.InstancedMesh(geometry, material, count);
  bars.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
  bars.frustumCulled = false; bars.renderOrder = 4;
  const dummy = new THREE.Object3D(), color = new THREE.Color();
  for (let i = 0; i < count; i++) {
    const a = i / count * Math.PI * 2, hue = i / count;
    dummy.position.set(Math.cos(a) * 3.56, 0.12, Math.sin(a) * 3.56);
    dummy.scale.set(0.07, 0.16, 0.045); dummy.rotation.y = -a;
    dummy.updateMatrix(); bars.setMatrixAt(i, dummy.matrix);
    color.setHSL(hue, 0.9, 0.56); bars.setColorAt(i, color);
  }
  if (bars.instanceColor) bars.instanceColor.needsUpdate = true;
  const update = (t, beat, beatN, phase, amount) => {
    for (let i = 0; i < count; i++) {
      const a = i / count * Math.PI * 2, wave = 0.5 + 0.5 * Math.sin(a * 5.0 - t * 1.6 + Math.sin(a * 3.0 + t) * 0.6);
      const kick = Math.pow(Math.max(0, 1 - phase), 4) * (i % 9 === beatN % 9 ? 1.6 : 0.3);
      const h = (0.12 + wave * 0.3 + kick * 0.46) * amount;
      dummy.position.set(Math.cos(a) * 3.56, 0.015 + h * 0.5, Math.sin(a) * 3.56);
      dummy.scale.set(0.062, Math.max(0.02, h), 0.048); dummy.rotation.set(0, -a, 0); dummy.updateMatrix(); bars.setMatrixAt(i, dummy.matrix);
    }
    bars.instanceMatrix.needsUpdate = true;
  };
  return { bars, update };
}

export default class Dance extends Section {
  static id = 'dance';
  static title = 'Dance';

  constructor(ctx) {
    super(ctx);
    this.steps = 1;
    this.post = { ...POST };
    this.camera = new THREE.PerspectiveCamera(40, ctx.size.aspect, 0.05, 200);
    this.scene.background = BG[0].clone();
    this.scene.fog = new THREE.Fog(0x15102b, 18, 42);

    this.stage = makeStage();
    this.scene.add(this.stage.group);
    this.aurora = makeAurora(); this.scene.add(this.aurora.dome); this.aurora.dome.visible = false;
    this.orbit = makeOrbitRigs(); this.scene.add(this.orbit.group); this.orbit.group.visible = false;
    this.rail = makeBeatRail(); this.scene.add(this.rail.bars); this.rail.bars.visible = false;
    this.dancer = makeDancer();
    this.dancers = [this.dancer, makeDancer(), makeDancer(), makeDancer(), makeDancer()];
    this.silks = this.dancers.map(() => makeSilk());
    this.silk = this.silks[0];
    this.ensemble = new THREE.Group();
    const formation = [[0, 0, 0], [-1.86, 0, -0.92], [1.86, 0, -0.92], [-1.28, 0, -2.42], [1.28, 0, -2.42]];
    const scales = [0.68, 0.58, 0.58, 0.54, 0.54];
    this.dancers.forEach((d, i) => {
      const pivot = new THREE.Group(); pivot.position.set(...formation[i]);
      pivot.scale.setScalar(scales[i]); pivot.rotation.y = [0, -0.28, 0.28, -0.55, 0.55][i];
      const silk = this.silks[i];
      silk.uniforms.uOpacity.value = 0;
      for (const key of ['uPalA', 'uPalB', 'uPalC']) {
        silk.uniforms[key].value.forEach((c, j) => c.set(SILK_PALETTES[i][(j + (key === 'uPalA' ? 0 : key === 'uPalB' ? 1 : 2)) % 4]));
      }
      d.uniforms.uBody.value.set(DANCER_TONES[i]);
      d.uniforms.uRimCol.value.set(RIM[i % RIM.length]);
      pivot.add(d.mirror, d.group, silk.mirror, silk.mesh); this.ensemble.add(pivot);
    });
    this.scene.add(this.ensemble);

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
    // Saturated light panels give the suspended mirror ball distinct cyan, orchid and amber facets.
    const r = this.ctx.renderer;
    const pm = new THREE.PMREMGenerator(r);
    const room = new THREE.Scene();
    room.add(new THREE.Mesh(new THREE.BoxGeometry(20, 20, 20), new THREE.MeshBasicMaterial({ color: 0x17132c, side: THREE.BackSide })));
    const panel = (c, x, y, z, w, h) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ color: new THREE.Color(c).multiplyScalar(4), side: THREE.DoubleSide })); m.position.set(x, y, z); m.lookAt(0, 0, 0); room.add(m); };
    panel(0x26eaff, 0, 8, 1, 7, 2.6); panel(0xff38c8, -8, 2, 3, 5, 2.2); panel(0x7457ff, 8, 1, -4, 4.5, 2.8); panel(0xffa63b, 2, -4, 8, 6, 2.4);
    panel(0xb6ff55, -4, 7, -7, 4.2, 2); panel(0x44aaff, 6, 6, 6, 5.5, 2.2);
    this.env = pm.fromScene(room, 0.03).texture;
    this.stage.ballMat.envMap = this.env; this.stage.ballMat.needsUpdate = true;
    pm.dispose();
  }

  buildDOM() {
    const c = this.ctx.content.dance;
    this.el.innerHTML = `<div class="dn">
      <div class="dn-title"><div class="dn-word">${c.title}</div><div class="dn-sub">Move in your own way.</div></div>
    </div>`;
    this.root = this.el.querySelector('.dn');
    this.title = this.el.querySelector('.dn-title');
  }

  enter(from) {
    this.leaving = false; this.spotKeep = 1;
    this.v.light = 1; this.liftU.uAmt.value = 0; this.lift.visible = false;
    this.root.classList.remove('out');
    this.title.classList.remove('is-visible');
    this.orbit.group.visible = false; this.rail.bars.visible = false; this.aurora.dome.visible = false;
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
    this.entry = 0; this.wordsAt = 6.4;
    this.setStep(0, false);
  }

  setStep(i, instant = false) {
    this.step = i;
    this.target.era = 2;
    // a click while the entry is still playing brings the era's words forward, so it never feels missed
    if (!instant && i > 0 && this.entry < this.wordsAt) this.wordsAt = Math.min(this.wordsAt, this.entry + 0.6);
    // the mirror ball belongs to the retro era: it comes down for BRIDGE and goes back up for NOW
    this.target.ballY = 7.35;
    this.target.spotAmt = 0.88;
    if (instant) {
      this.entry = 99;
      Object.assign(this.v, { snap: i === 2 ? 1 : 0, era: i, ballY: this.target.ballY, spotAmt: this.target.spotAmt, spinSpeed: ERA_SPIN[i], flare: ERA_FLARE[i] });
      this.key.copy(KEY[i]); this.cone.copy(CONE[i]); this.scene.background.copy(BG[i]);
      this.dancers.forEach((d, n) => { d.uniforms.uBody.value.set(DANCER_TONES[n]); d.uniforms.uRimCol.value.copy(RIM[n % RIM.length]); });
      this.stage.surround.visible = false;
      Object.assign(this.post, POST); this.postDone = true;
      this.title.classList.add('is-visible');
      this.root.classList.add('now');
    } else if (this.entry > this.wordsAt) this.root.classList.add('now');
  }

  update(t, dt) {
    const S = this.stage, v = this.v;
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
    if (e > 2.9 && !this.title.classList.contains('is-visible')) this.title.classList.add('is-visible');
    if (e < 7.5) this.root.classList.add('now');

    // ---- era blend ----
    v.era = damp(v.era, this.target.era, 1.6, dt);
    v.ballY = damp(v.ballY, this.target.ballY, 1.25, dt);
    v.spotAmt = damp(v.spotAmt, this.target.spotAmt, v.ballY < 6 ? 1.4 : 0.6, dt);
    const ei = Math.round(this.target.era);
    v.spinSpeed = damp(v.spinSpeed, ERA_SPIN[ei], 1.2, dt);
    v.flare = damp(v.flare, ERA_FLARE[ei], 1.2, dt);
    const kk = 1 - Math.exp(-1.5 * dt);
    this.key.lerp(KEY[ei], kk); this.cone.lerp(CONE[ei], kk); this.scene.background.lerp(BG[ei], kk);
    this.dancers.forEach((d, i) => d.uniforms.uRimCol.value.lerp(RIM[(i + ei) % RIM.length], kk));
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
    this.silks.forEach((silk, i) => {
      const U = silk.uniforms;
      U.uTime.value = t; U.uMorph.value = ease.silk(invLerp(1.9 + i * 0.035, 5.2 + i * 0.035, e));
      U.uSpin.value = v.spin + i * 0.18; U.uFlare.value = v.flare * (0.94 + beat * 0.06);
      U.uEra.value = v.era; U.uLight.value = v.light; U.uKeyCol.value.copy(this.key);
      U.uOpacity.value = clamp(invLerp(1.8 + i * 0.045, 3.0 + i * 0.045, e));
      U.uSnap.value = v.snap; U.uBeat.value = beat;
    });
    for (const d of this.dancers) { d.uniforms.uKeyCol.value.copy(this.key); d.uniforms.uLight.value = v.light; }
    // the dancer rises out of the silk's waistband as the skirt lifts; its reflection fades out in NOW,
    // where the camera is too low for a floor mirror to read
    const sink = (1 - ease.glide(invLerp(2.9, 5.0, e))) * 2.0;
    for (const d of this.dancers) {
      d.uniforms.uOpacity.value = 1; d.uniforms.uClipY.value = sink > 0.01 ? 2.25 : -10; d.uniforms.uMirror.value = (1 - nowAmt) * clamp(1 - sink);
      d.bellU.uTime.value = t;
    }
    const F = S.floorU;
    F.uSkin.value = skin; F.uMottle.value = ease.glide(invLerp(0.6, 2.4, e)); F.uEra.value = v.era;
    // an iris, not a dissolve: black closes in from the frame's edges and the cream inside stays cream,
    // so the hall never passes through a flat grey (it starts just past the frame's corners, ~8.2 units)
    S.surU.uR.value = lerp(11, FLOOR_R * 1.01, draw); S.surU.uSoft.value = lerp(2.5, 0.25, draw);
    S.surU.uAmt.value = clamp(skin * 1.4);
    S.surround.visible = skin > 0.001; F.uTime.value = t; F.uLight.value = v.light; F.uBeat.value = beat;
    F.uSpotAmt.value = v.spotAmt * this.spotKeep; F.uKeyCol.value.copy(this.key);
    F.uBeatN.value = beatN; F.uBeatPh.value = bp; F.uGrid.value = v.snap * v.light;
    S.coneU.uOpacity.value = (1 - skin) * v.light * (1 - 0.18 * clamp(v.era - 1)); S.coneU.uCol.value.copy(this.cone);
    S.dustU.uTime.value = t; S.dustU.uOpacity.value = (1 - skin) * v.light;
    this.aurora.uniforms.uTime.value = t; this.aurora.uniforms.uBeat.value = beat;
    this.aurora.dome.visible = rise > 0.12;
    this.orbit.group.visible = rise > 0.8;
    this.rail.bars.visible = rise > 0.9;
    this.orbit.rigs.forEach((rig, i) => {
      rig.uniforms.uTime.value = t; rig.uniforms.uBeat.value = beat;
      rig.mesh.rotation.y = rig.base.y + t * (i === 1 ? -0.025 : 0.018) * (0.35 + 0.65 * nowAmt);
      rig.mesh.rotation.z = rig.base.z + Math.sin(t * 0.18 + i) * 0.035;
    });
    this.rail.update(t, beat, beatN, bp, clamp(invLerp(2.8, 4.8, e)) * (0.65 + 0.35 * nowAmt));
    const px = this.ctx.renderer.getPixelRatio() * this.h / 1080;
    S.dustU.uPx.value = px; S.glintU.uPx.value = px; this.liftU.uPx.value = px;
    this.dancers.forEach((d) => { d.bellU.uPx.value = px; });
    S.glintU.uTime.value = t; S.glintU.uAmt.value = clamp(v.spotAmt * 1.2) * v.light;
    S.beamU.uAmt.value = v.spotAmt * this.spotKeep * v.light * (1 - 0.5 * nowAmt);
    S.ball.position.y = v.ballY + Math.sin(t * 0.6) * 0.03;
    S.ballMesh.rotation.y = v.spin * 0.35;
    S.updateSpots(t, v.spin * 0.35, v.spotAmt * this.spotKeep);

    // ---- camera: straight down at the drumhead → three-quarter view with a slow orbit ----
    // NOW drops low, close to the floor, looking up at the dancer, and hits on the beat
    const elev = lerp(Math.PI / 2 - 0.0008, THREE.MathUtils.degToRad(lerp(17, 10, nowAmt)), rise);
    const dist = lerp(this.H0 || 11, lerp(10.1, 8.7, nowAmt) - hit * 0.46, rise);
    const az = 0.15 * Math.sin(t * 0.07) + rise * (0.22 + t * 0.018);
    const ty = lerp(0, lerp(2.05, 2.0, nowAmt), rise);
    this.dancers.forEach((d, i) => d.pose(v.era, v.spin + i * 0.14, beatN, bp, az + (i - 2) * 0.12, sink));
    const fov = 39 - 2.4 * hit;
    if (Math.abs(this.camera.fov - fov) > 1e-4) { this.camera.fov = fov; this.camera.updateProjectionMatrix(); }
    const cam = this.camera;
    cam.position.set(Math.sin(az) * Math.cos(elev) * dist, ty + Math.sin(elev) * dist, Math.cos(az) * Math.cos(elev) * dist);
    // breathing drift so the frame is never dead still
    cam.position.y += Math.sin(t * 0.21) * 0.04 * rise + hit * 0.04;
    this._look.set(0, ty, 0);
    cam.up.set(0, 1, 0);
    cam.lookAt(this._look);
    // Keep the whole synchronized formation centered beneath the centered title.
    cam.clearViewOffset();
  }

  async leave() {
    this.leaving = true;
    this.root.classList.add('out');
    this.title.classList.remove('is-visible');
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

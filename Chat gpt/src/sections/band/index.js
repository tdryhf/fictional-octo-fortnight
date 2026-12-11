// The Band: meet four open instrument roles on one continuous corridor-to-stage move. Each
// mould is stamped OPEN TO ALL; its fragments become a light thread that braids into the finale.
// The final wall reads MAKE YOUR OWN WAY and opens onto a radiant nebula.
// Entry: plucks roleplay's last frame (one warm-gold string) and pulls back from it.
// Exit: dives into the kick drum until its plain cream head fills the screen (dance takes it).
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { Section } from '../../core/section.js';
import { clamp, lerp, invLerp, smooth, smoother, ease, screenQuad } from '../../core/util.js';
import { buildGuitar, buildKeyboard, buildMic, buildDrums } from './instruments.js';
import { buildMould } from './mould.js';
import { buildThread } from './threads.js';
import { Music, BEAT, BAR } from './music.js';
import { canvasTex } from './materials.js';
import './band.css';

const ROLE_NAMES = { guitar: 'GUITAR', keys: 'KEYS', mic: 'VOCALS', drums: 'DRUMS' };
/** Split a phrase into the two stamped lines that balance best: "Music is just a hobby" -> MUSIC IS / JUST A HOBBY */
function stampLines(text) {
  const w = String(text).toUpperCase().trim().split(/\s+/);
  if (w.length < 2) return [w.join(' ')];
  let best = null;
  for (let i = 1; i < w.length; i++) {
    const a = w.slice(0, i).join(' '), b = w.slice(i).join(' ');
    const score = Math.max(a.length, b.length);
    if (!best || score < best.score) best = { score, lines: [a, b] };
  }
  return best.lines;
}

const STAGE = new THREE.Vector3(0, 0, -40);
const STAGE_TOP = 0.18;
const WALL_Z = -45.5;
const HALO = { c: new THREE.Vector3(0, 3.6, -40), r: 2.7 };
const DAY = new THREE.Color('#5a54a0');
const NIGHT = new THREE.Color('#202b56');
const HEAD_CREAM = '#e9dfc8', HEAD_BRONZE = '#a8773a';

const V = (x, y, z) => new THREE.Vector3(x, y, z);
const LINEUP = [
  { key: 'guitar', build: buildGuitar, layer: 'guitar', pos: V(0, 0, 0), slot: V(2.0, STAGE_TOP, -40.1), slotYaw: -0.42,
    cam: V(0.36, 0.98, 1.85), look: V(-0.36, 0.62, 0), style: 0, width: 0.016, color: '#f0cf96', lane: [1.7, 0.9] },
  { key: 'keys', build: buildKeyboard, layer: 'keys', pos: V(-1.2, 0, -9), slot: V(-2.15, STAGE_TOP, -40.5), slotYaw: 0.45,
    cam: V(0.45, 1.42, 1.6), look: V(-0.4, 0.85, 0), style: 1, width: 0.022, color: '#e9c48a', lane: [-1.9, 2.4] },
  { key: 'mic', build: buildMic, layer: 'choir', pos: V(1.0, 0, -18), slot: V(-0.95, STAGE_TOP, -38.7), slotYaw: 0.15,
    cam: V(0.62, 1.46, 1.55), look: V(-0.5, 1.2, 0), style: 2, width: 0.085, color: '#eec98c', lane: [2.3, 2.9] },
  { key: 'drums', build: buildDrums, layer: 'drums', pos: V(-0.5, 0, -27), slot: V(0.15, STAGE_TOP, -41.3), slotYaw: 0,
    cam: V(0.45, 1.55, 3.0), look: V(-0.4, 0.72, 0), style: 3, width: 0.045, color: '#e2b878', lane: [-1.4, 0.55] },
];
const SHOT = typeof location !== 'undefined' && new URLSearchParams(location.search).has('shot');

// finale timeline (seconds after the finale starts)
const F = { crane: 4.0, land: 5.9, crack0: 4.4, crack1: 6.2, burst: 6.3, day0: 6.35, day1: 7.9, title: 7.6, tag: 8.6, fade: 14 };

export default class Band extends Section {
  static id = 'band';
  static title = 'The Band';

  constructor(ctx) {
    super(ctx);
    this.leaveFade = 1;
    this.steps = 5;
    this.post = { bloom: 0.6, bloomThreshold: 0.78, bloomRadius: 0.6, saturation: 1.04, vignette: 0.12, grain: 0.035, exposure: 1, toneMap: 1 };
    this.camera.near = 0.02; this.camera.far = 140; this.camera.updateProjectionMatrix();
    this.items = [];
    this.p = 0; this.pv = 0; this.pTarget = 0; this.peek = 0; this.wheelAcc = 0; this.wheelCool = 0;
    this.finaleT = Infinity; this.entryT = -100; this.leaving = false;
  }

  /* ------------------------------------------------------------------ build */
  async load() {
    const { renderer } = this.ctx;
    const scene = this.scene;
    scene.background = NIGHT.clone();
    scene.fog = new THREE.FogExp2(NIGHT.clone(), 0.032);
    const aurora = makeAuroraDome();
    aurora.position.set(0, 1.5, -20);
    scene.add(aurora);
    this.auroraMat = aurora.material;
    const pm = new THREE.PMREMGenerator(renderer);
    // reflections only where they read (metal and clear-coat); plaster, wood and heads light from
    // the hemi and spots, which keeps the expensive environment lookups off most of the screen
    this.envTex = pm.fromScene(new RoomEnvironment(), 0.04).texture;
    pm.dispose();

    this.hemi = new THREE.HemisphereLight('#b9eaff', '#32245f', 0.32);
    scene.add(this.hemi);

    // floor: dark lacquered boards with a little roughness variation so the spots pool softly. Its faint
    // sheen is a cheap emissive grain rather than a room reflection (the reflection cost a third of the frame)
    const rough = canvasTex(256, 256, (g, W, H) => {
      g.fillStyle = '#9a9a9a'; g.fillRect(0, 0, W, H);
      for (let i = 0; i < 2200; i++) { const v = 110 + Math.random() * 120 | 0; g.fillStyle = `rgb(${v},${v},${v})`; g.fillRect(Math.random() * W, Math.random() * H, 2 + Math.random() * 18, 1 + Math.random() * 2); }
    }, { srgb: false, repeat: true });
    rough.repeat.set(10, 24);
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(40, 90), (this.floorMat = new THREE.MeshStandardMaterial({ color: '#342e60', roughness: 0.62, roughnessMap: rough, metalness: 0.08, emissive: '#254dcd', emissiveMap: rough, emissiveIntensity: 0.16 })));
    floor.rotation.x = -Math.PI / 2; floor.position.set(0, 0, -22);
    scene.add(floor);
    this.neonRig = buildNeonRunway(scene);

    const blobTex = canvasTex(128, 128, (g, W) => {
      const r = g.createRadialGradient(W / 2, W / 2, 0, W / 2, W / 2, W / 2);
      r.addColorStop(0, 'rgba(0,0,0,0.85)'); r.addColorStop(0.55, 'rgba(0,0,0,0.35)'); r.addColorStop(1, 'rgba(0,0,0,0)');
      g.fillStyle = r; g.fillRect(0, 0, W, W);
    });
    const blobMat = new THREE.MeshBasicMaterial({ map: blobTex, transparent: true, depthWrite: false, toneMapped: false });

    // stage
    const stage = new THREE.Group();
    const disc = new THREE.Mesh(new THREE.CylinderGeometry(4.2, 4.3, STAGE_TOP, 112), new THREE.MeshStandardMaterial({ color: '#211d48', roughness: 0.32, metalness: 0.24, emissive: '#17145b', emissiveIntensity: 0.22 }));
    disc.position.y = STAGE_TOP / 2;
    const edge = new THREE.Mesh(new THREE.TorusGeometry(4.24, 0.022, 10, 192), new THREE.MeshStandardMaterial({ color: '#a877d9', roughness: 0.26, metalness: 0.84, emissive: '#cd49ff', emissiveIntensity: 0 }));
    edge.rotation.x = Math.PI / 2; edge.position.y = STAGE_TOP;
    stage.add(disc, edge);
    // Two spectral rails turn the stage rim into a dimensional light instrument.
    this.stageRails = [
      { mesh: new THREE.Mesh(new THREE.TorusGeometry(3.48, .018, 10, 224), new THREE.MeshBasicMaterial({ color:'#55edff', transparent:true, opacity:.52, blending:THREE.AdditiveBlending, depthWrite:false, toneMapped:false })) },
      { mesh: new THREE.Mesh(new THREE.TorusGeometry(4.02, .014, 10, 224), new THREE.MeshBasicMaterial({ color:'#fb54d8', transparent:true, opacity:.42, blending:THREE.AdditiveBlending, depthWrite:false, toneMapped:false })) },
      { mesh: new THREE.Mesh(new THREE.TorusGeometry(4.68, .011, 8, 224), new THREE.MeshBasicMaterial({ color:'#9d78ff', transparent:true, opacity:.32, blending:THREE.AdditiveBlending, depthWrite:false, toneMapped:false })) },
      { mesh: new THREE.Mesh(new THREE.TorusGeometry(5.12, .009, 8, 224), new THREE.MeshBasicMaterial({ color:'#55caff', transparent:true, opacity:.24, blending:THREE.AdditiveBlending, depthWrite:false, toneMapped:false })) },
    ];
    this.stageRails.forEach(({mesh},i)=>{ mesh.rotation.x=Math.PI/2; mesh.position.y=STAGE_TOP+.014+i*.008; stage.add(mesh); });
    stage.position.copy(STAGE);
    this.stageEdge = edge;
    scene.add(stage);

    // the instruments, each sealed in its mould, each with its own light and thread
    LINEUP.forEach((d, i) => {
      const inst = d.build();
      const holder = new THREE.Group();
      holder.position.copy(d.pos);
      const yaw = Math.atan2(d.cam.x, d.cam.z) * 0.6;
      holder.rotation.y = yaw;
      const lift = new THREE.Group(); // the floating bob lives here
      holder.add(lift);
      lift.add(inst.group);
      // mould around the instrument bounds
      const b = inst.bounds.clone();
      const pad = d.key === 'drums' ? 0.08 : 0.06;
      const padX = d.key === 'mic' ? 0.16 : pad;
      const min = b.min.clone().addScalar(-pad); const max = b.max.clone().addScalar(pad);
      min.x = b.min.x - padX; max.x = b.max.x + padX;
      min.y = Math.max(0, b.min.y - 0.01);
      if (d.key === 'guitar') max.z = 0.82;  // deep: the entry camera starts inside it
      const W = max.x - min.x, H = max.y - min.y;
      const mould = buildMould({
      min, max, thick: 0.05, density: d.key === 'drums' ? 22 : 34, seed: 11 + i * 7, stamp: stampLines('OPEN TO ALL'),
        power: d.key === 'drums' ? 1.4 : 1,
        stampRect: [0, H * 0.12, Math.min(W * 0.92, H * 1.5), Math.min(W * 0.92, H * 1.5) * 0.5],
      });
      lift.add(mould.group);
      mould.set(0, 0);
      const blob = new THREE.Mesh(new THREE.PlaneGeometry(W * 1.6, (max.z - min.z) * 1.6 + 0.3), blobMat);
      blob.rotation.x = -Math.PI / 2; blob.position.y = 0.004;
      holder.add(blob);

      // key light from above-front, plus a faint visible beam. The rig only marks where the light
      // hangs; two pooled SpotLights are handed to whichever rigs matter this frame (see lights()).
      const spot = new THREE.Object3D(); spot.target = new THREE.Object3D(); spot.intensity = 0;
      const focusY = inst.focus.y;
      spot.position.set(0.6, 4.2, 1.6);
      spot.target.position.set(0, focusY * 0.6, 0);
      holder.add(spot, spot.target);
      const beam = beamCone(spot.position, spot.target.position, 0.36);
      holder.add(beam.mesh);

      scene.add(holder);

      const member = (this.ctx.content.band?.members || []).find((m) => m.instrument === d.key) || {};
      this.items.push({
        d, i, inst, holder, lift, mould, spot, beam, blob, member,
        baseYaw: yaw, broken: false, armT: -100, breakAt: Infinity, dropped: false, level: 0,
        light: 0, preview: 0,
      });
    });


    // threads: each leaves its instrument, runs down its lane and braids into the halo
    this.items.forEach((it) => {
      const curve = threadCurve(it, this.items.length);
      const th = buildThread(curve, { style: it.d.style, width: it.d.width, color: it.d.color });
      th.mat.uniforms.uFogFar.value = 26;
      this.scene.add(th.mesh);
      it.thread = th; it.head = 0;
    });


    // the back wall: one big mould, stamped, that breaks to daylight
    // two key lights shared by the four rigs (every SpotLight costs every lit pixel, so keep few)
    this.pool = [0, 1].map(() => {
      const l = new THREE.SpotLight('#ffd2a0', 0, 9, 0.36, 0.75, 1.6);
      scene.add(l, l.target); return l;
    });
    this.wall = buildMould({
      min: V(-10, 0, WALL_Z - 0.2), max: V(10, 9, WALL_Z), thick: 0.22, density: 1.6, seed: 91, stamp: stampLines('MAKE YOUR OWN WAY'),
      color: '#687cb9',
      faces: ['front'], power: 4.5, bigStamp: true, focus: [0, -0.8], stampRect: [0, 0.35, 13, 4.6],
    });
    this.wall.mesh.material.emissive.set('#253c98');
    this.wall.mesh.material.emissiveIntensity = 0.34;
    this.wall.uniforms.uGravity.value = 3.2;
    this.wall.set(0, 0);
    scene.add(this.wall.group);
    this.wall.group.visible = false;
    // the wall's wash light is the second pool light, handed over at the start of the finale


    // A layered supernova opens beyond the back wall as its mould fractures.
    const skyMat = new THREE.ShaderMaterial({
      uniforms: { uDay: { value: 0 }, uTime: { value: 0 } }, fog: false, depthWrite: false,
      vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
      fragmentShader: `uniform float uDay, uTime; varying vec2 vUv;
        void main(){ vec2 p=(vUv-vec2(.5,.42))*vec2(1.9,1.15); float r=length(p); float a=atan(p.y,p.x);
          float core=exp(-r*r*10.); float mantle=exp(-r*1.7); float filament=pow(max(0.,cos(a*13.+r*18.-uTime*.16)),18.)*exp(-r*1.35);
          float wave=.5+.5*sin(a*5.-r*9.+uTime*.12);
          vec3 deep=mix(vec3(.035,.07,.27),vec3(.12,.04,.29),1.-smoothstep(0.,.8,r));
          vec3 plasma=mix(vec3(.16,.68,1.),vec3(1.,.18,.57),wave);
          vec3 c=deep+plasma*mantle*.24+vec3(1.,.24,.31)*core*.78+vec3(.14,.72,1.)*filament*.2;
          c+=vec3(.035,.32,.9)*exp(-pow((r-.58)*3.1,2.))*.2;
          c+=vec3(.98,.66,.84)*exp(-pow((r-.46)*13.,2.))*.035;
          vec3 prelude=mix(c*0.62+vec3(.018,.028,.09),c,uDay);
          gl_FragColor=vec4(prelude,1.); }`,
    });
    const sky = new THREE.Mesh(new THREE.PlaneGeometry(90, 45), skyMat);
    sky.position.set(0, 12, WALL_Z - 9);
    scene.add(sky);
    this.skyMat = skyMat;

    // shafts of daylight through the breach
    this.shafts = new THREE.Group();
    const shaftMat = new THREE.ShaderMaterial({
      uniforms: { uI: { value: 0 } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false,
      vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }',
      fragmentShader: `uniform float uI; varying vec2 vUv;
        void main(){ float a = smoothstep(0.0,0.35,vUv.x)*smoothstep(1.0,0.65,vUv.x)*pow(vUv.y,1.4);
          gl_FragColor = vec4(vec3(1.0,0.9,0.74)*a*uI*0.16, 1.0); }`,
    });
    for (let k = 0; k < 5; k++) {
      const m = new THREE.Mesh(new THREE.PlaneGeometry(1.4 + k * 0.35, 16), shaftMat);
      m.position.set(-4 + k * 2.1, 3.2, WALL_Z + 6.5);
      m.rotation.set(-1.25, 0, (k - 2) * 0.07);
      this.shafts.add(m);
    }
    this.shaftMat = shaftMat;
    scene.add(this.shafts);

    // dust motes drifting in the dark
    this.motes = motes(1400);
    scene.add(this.motes);

    // the incoming frame from roleplay, laid over the first half-second
    this.fromMat = new THREE.ShaderMaterial({
      uniforms: { tPrev: { value: null }, uMix: { value: 0 } }, depthTest: false, depthWrite: false, transparent: true, fog: false,
      vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }',
      fragmentShader: `uniform sampler2D tPrev; uniform float uMix; varying vec2 vUv;
        void main(){ gl_FragColor = vec4(texture2D(tPrev, vUv).rgb, uMix); }  // from.tex is linear light`,
    });
    this.fromQuad = screenQuad(this.fromMat);
    this.fromQuad.renderOrder = 999; this.fromQuad.visible = false;
    scene.add(this.fromQuad);

    // a light that only exists for the macro shot of the string

    // the plain drumhead the exit lands on: cream, one thin bronze ring, nothing else
    const drums = this.items[3];
    const headTex = canvasTex(1024, 1024, (g, S) => {
      g.fillStyle = HEAD_CREAM; g.fillRect(0, 0, S, S);
      g.strokeStyle = HEAD_BRONZE; g.lineWidth = S * 0.006;
      g.beginPath(); g.arc(S / 2, S / 2, S * 0.5 * 0.38, 0, Math.PI * 2); g.stroke();
    });
    this.plainMat = new THREE.MeshBasicMaterial({ map: headTex, transparent: true, opacity: 0, fog: false, toneMapped: false, depthWrite: false });
    this.plain = new THREE.Mesh(new THREE.CircleGeometry(0.281, 96), this.plainMat);
    this.plain.position.set(0, 0.29, 0.234);
    this.plain.visible = false;
    drums.inst.group.add(this.plain);
    // a cream collar past the head's edge that only fades in for the last instants of the dive,
    // so the shell's rim never flashes at the frame edges before the head fills the screen
    this.collarMat = new THREE.MeshBasicMaterial({ color: HEAD_CREAM, transparent: true, opacity: 0, fog: false, toneMapped: false, depthWrite: false });
    this.collar = new THREE.Mesh(new THREE.RingGeometry(0.279, 0.5, 96, 1), this.collarMat);
    this.collar.position.set(0, 0.29, 0.27); this.collar.renderOrder = 2;
    this.collar.visible = false;
    drums.inst.group.add(this.collar);
    this.kickCenter = V(0, 0.29, 0.234);

    // DOM
    const c = this.ctx.content.band || {};
    const layer = document.createElement('div');
    layer.className = 'band-layer';
    const cards = this.items.map((it, i) => `
      <div class="band-card" data-i="${i}">
        <div class="band-role-label">OPEN ROLE</div>
        <div class="role">${esc(ROLE_NAMES[it.d.key])}</div>
        <button class="band-pick" type="button" data-role="${esc(it.d.key)}" aria-pressed="false">Choose this sound</button>
      </div>`).join('');
    layer.innerHTML = `${cards}
      <div class="band-title"><div class="band-name">${esc(c.title || 'MAKE THE BAND')}</div></div>
      <div class="band-tag">${esc(c.tagline || 'Choose a sound. Make it yours.')}</div>
      <div class="band-choices" aria-label="Choose an open band role">${this.items.map((it) => `<button type="button" data-role="${esc(it.d.key)}" aria-pressed="false">${esc(ROLE_NAMES[it.d.key])}</button>`).join('')}</div>
      ${c.youtubeUrl ? `<a class="band-track" href="${esc(c.youtubeUrl)}" target="_blank" rel="noopener noreferrer">OPEN THE TRACK</a>` : ''}
      <div class="band-hint">Scroll to meet the band</div>`;
    this.el.appendChild(layer);
    this.layer = layer;
    this.cardEls = [...layer.querySelectorAll('.band-card')];
    this.titleEl = layer.querySelector('.band-title');
    this.tagEl = layer.querySelector('.band-tag');
    this.hintEl = layer.querySelector('.band-hint');
    this.choiceEls = [...layer.querySelectorAll('.band-choices button, .band-pick')];
    this.trackEl = layer.querySelector('.band-track');
    this.selectedRole = '';
    this.choiceClick = (event) => {
      const button = event.target.closest('button[data-role]');
      if (!button) return;
      event.preventDefault(); event.stopPropagation();
      this.selectedRole = button.dataset.role;
      this.choiceEls.forEach((el) => {
        const selected = el.dataset.role === this.selectedRole;
        el.classList.toggle('selected', selected);
        el.setAttribute('aria-pressed', String(selected));
      });
    };
    layer.addEventListener('pointerdown', (event) => { if (event.target.closest('button, a')) event.stopPropagation(); });
    layer.addEventListener('keydown', (event) => { if ((event.key === ' ' || event.key === 'Enter') && event.target.closest('button, a')) event.stopPropagation(); });
    layer.addEventListener('click', this.choiceClick);

    // music
    this.music = new Music(this.ctx.audio, 'band');
    this.envMats = new Set();
    scene.traverse((o) => {
      if (!o.isMesh) return;
      for (const m of Array.isArray(o.material) ? o.material : [o.material]) {
        if (m.isMeshStandardMaterial && (m.metalness >= 0.5 || m.clearcoat > 0 || m.userData.env)) { m.envMap = this.envTex; m.envMapIntensity = 0.32; m.needsUpdate = true; this.envMats.add(m); }
      }
    });
    await this.music.load();
    const route = { guitar: 0, keys: 1, choir: 2, drums: 3 };
    this.music.on((e) => {
      const k = route[e.layer];
      if (k !== undefined) { this.items[k].inst.onNote(e); this.items[k].level = Math.max(this.items[k].level, e.vel ?? 0.8); }
      if (e.layer === 'bass' || (e.layer === 'drums' && e.pad === 'kick')) this.kickPulse = this.time;
    });
    this.kickPulse = -100;

    // camera path through the stations
    this.camCurve = new THREE.CatmullRomCurve3(this.items.map((it) => it.d.pos.clone().add(it.d.cam)), false, 'centripetal');
    this.lookCurve = new THREE.CatmullRomCurve3(this.items.map((it) => it.d.pos.clone().add(it.d.look)), false, 'centripetal');
    this._v = new THREE.Vector3(); this._l = new THREE.Vector3(); this._m = new THREE.Matrix4();
  }

  get live() { return !SHOT && this.ctx.audio.ac.state === 'running'; }

  /* ------------------------------------------------------------------ enter */
  enter(from) {
    this.el.style.display = '';
    this.layer.classList.remove('fade-all');
    this.leaving = false;
    this.ctx.audio.bus('band').gain.value = 1;
    this.time = this.time || 0;
    const t = this.time;
    this.resetAll();
    this.step = 0; this.p = this.pv = this.pTarget = 0;
    this.entryT = t;

    // incoming frame
    const tex = from && from.tex;
    this.fromQuad.visible = !!tex;
    this.fromMat.uniforms.tPrev.value = tex || null;
    this.fromMat.uniforms.uMix.value = tex ? 1 : 0;
    Object.assign(this.post, { toneMap: tex ? 0 : 1, vignette: tex ? 0 : 0.12, grain: tex ? 0 : 0.035, bloom: 0.6 });

    // the pluck, the burst, and the transport (beat 0 is the pluck)
    const pluck = t + 0.02;
    this.music.start(pluck);
    this.music.layers.guitar = pluck + BAR;
    this.music.hit('pluck', pluck, this.live, t);
    const g = this.items[0];
    g.armT = t; g.breakAt = t + 0.4; g.broken = true;
  }

  resetAll() {
    for (const it of this.items) {
      it.broken = false; it.breakAt = Infinity; it.armT = -100; it.dropped = false; it.level = 0; it.light = 0; it.preview = 0; it.head = 0;
      it.mould.set(0, 0);
      it.holder.position.copy(it.d.pos); it.holder.rotation.y = it.baseYaw;
    }
    for (const k in this.music.layers) this.music.layers[k] = -1;
    this.music.setOld(1, 0.01);
    this.finaleT = Infinity; this.dayV = 0;
    this.wall.set(0, 0); this.wall.group.visible = false;
    this.plain.visible = false; this.plainMat.opacity = 0; this.leaveFade = 1;
    this.collar.visible = false; this.collarMat.opacity = 0;
    this.cardEls.forEach((e) => e.classList.remove('on'));
    this.choiceEls.forEach((e) => { e.classList.remove('selected'); e.setAttribute('aria-pressed', 'false'); });
    this.selectedRole = '';
    this.titleEl.classList.remove('on'); this.tagEl.classList.remove('on'); this.hintEl.classList.remove('on');
    this.layer.querySelector('.band-choices')?.classList.remove('on');
  }

  /* ------------------------------------------------------------------ steps */
  setStep(i, instant = false) {
    this.step = i;
    const t = this.time;
    if (instant) {
      if (!this.music.started) this.music.start(t);
      this.entryT = Math.min(this.entryT, t - 10);
      this.fromQuad.visible = false;
      Object.assign(this.post, { toneMap: 1, vignette: 0.12, grain: 0.035 });
      this.p = this.pTarget = Math.min(i, 3); this.pv = 0;
      this.items.forEach((it, k) => {
        const on = k <= Math.min(i, 3);
        it.broken = on; it.breakAt = on ? t - 10 : Infinity; it.armT = on ? t - 11 : -100; it.dropped = on && k === 3;
        this.music.layers[it.d.layer] = on ? (k === 0 ? t : this.music.nextBeat(t)) : -1;
        it.head = on ? 1 : 0;
        if (on) it.mould.set(1, 0); else it.mould.set(0, 0);
      });
      this.music.setOld(i >= 3 ? 0 : 1, 0.01);
      if (i >= 4) { this.finaleT = t - 20; this.music.endAt = Infinity; }
      else {
        this.finaleT = Infinity; this.wall.set(0, 0);
        this.items.forEach((it) => { it.holder.position.copy(it.d.pos); it.holder.rotation.y = it.baseYaw; });
        this.titleEl.classList.remove('on'); this.tagEl.classList.remove('on');
      }
      return;
    }
    if (i >= 4) this.startFinale(t);
    else this.pTarget = i;
  }

  startFinale(t) {
    this.pTarget = 3;
    // make sure everyone is playing, even if the presenter clicked through fast
    this.items.forEach((it, k) => { if (!it.broken) this.arm(it, t); });
    this.finaleT = t;
    this.finaleFrom = { pos: this.camera.position.clone(), q: this.camera.quaternion.clone() };
    this.music.hit('crash', t + F.burst, this.live, t);
    this.music.endAt = this.music.nextBar(t + F.burst) + 2 * BAR;
  }

  /** Hand the two pooled key lights to the rigs that matter: on the walk, the brightest rigs ahead of
   *  the camera; in the finale, one becomes a wide stage key while the other lets the drums' light go. */
  lights(finale, ft) {
    const cam = this.camera.position;
    const ranked = this.items.map((it) => {
      const front = it.holder.position.z < cam.z + 1.2 ? 1 : 0.04;
      const d2 = it.holder.position.distanceToSquared(cam);
      return { it, score: it.spot.intensity * front / (1 + 0.02 * d2) };
    }).sort((a, b) => b.score - a.score);
    const put = (l, rig, intensity) => {
      rig.updateMatrixWorld(); rig.target.updateMatrixWorld();
      rig.getWorldPosition(l.position); rig.target.getWorldPosition(l.target.position);
      l.color.set('#ffd2a0'); l.angle = 0.36; l.penumbra = 0.75; l.distance = 9; l.decay = 1.6; l.intensity = intensity;
    };
    if (!finale) {
      put(this.pool[0], ranked[0].it.spot, ranked[0].it.spot.intensity);
      put(this.pool[1], ranked[1].it.spot, ranked[1].it.spot.intensity);
      return;
    }
    const [key, fade] = this.pool;
    key.position.set(0, 7.4, -33.6); key.target.position.set(0, 0.6, -40);
    key.angle = 0.5; key.penumbra = 0.7; key.distance = 26; key.decay = 1.6;
    key.intensity = 92 * smooth(invLerp(0.2, 2.6, ft));
    // the second light lets go of the drums quickly, then becomes the wash that finds the wall
    // as the crane reveals it (one light fewer for every lit pixel than a separate wash light)
    if (ft < 0.4) {
      const drums = this.items[3];
      put(fade, drums.spot, drums.spot.intensity * (1 - smooth(invLerp(0, 0.4, ft))));
      return;
    }
    const wallOn = smooth(invLerp(0.4, 2.6, ft));
    fade.color.set('#ffd9b0');
    fade.position.set(0, 6.5, -33); fade.target.position.set(0, 4.2, WALL_Z);
    fade.angle = 0.62; fade.penumbra = 0.9; fade.distance = 30; fade.decay = 1.3;
    fade.intensity = 90 * wallOn * (1 - smooth(invLerp(F.burst, F.burst + 0.6, ft)));
  }

  arm(it, t, lead = 0.5, walk = false) {
    it.broken = true; it.armT = t;
    // every mould bursts on the next beat after the camera arrives, so a click never waits on a bar line
    it.breakAt = this.music.nextBeat(t + lead);
    this.music.layers[it.d.layer] = it.breakAt;
    // the drop gets its own crash, wherever in the bar it lands
    if (walk && it.d.key === 'drums') this.music.hit('crash', it.breakAt, this.live, t);
  }

  wheel(dy) {
    if (this.leaving || this.step >= 4) return false;
    this.peek = clamp(this.peek + dy * 0.0009, -0.22, 0.22);
    this.wheelAcc += dy;
    if (this.wheelCool <= 0 && Math.abs(this.wheelAcc) > 160) {
      const dir = Math.sign(this.wheelAcc); this.wheelAcc = 0; this.wheelCool = 0.9;
      if (dir > 0) this.ctx.show.next(); else this.ctx.show.prev();
    }
    return true;
  }

  /* ------------------------------------------------------------------ frame */
  update(t, dt) {
    const music = this.music;
    music.update(t, this.live);
    this.wheelCool -= dt;
    this.wheelAcc *= Math.exp(-dt * 2.5);
    this.peek *= Math.exp(-dt * 2.2);

    // travel: a soft spring between stations
    const w = 2.3;
    this.pv += (w * w * (this.pTarget - this.p) - 2 * w * this.pv) * dt;
    this.p += this.pv * dt;

    const et = t - this.entryT;
    const ft = t - this.finaleT;
    const finale = ft >= 0;

    // entry fades
    if (this.fromQuad.visible) {
      this.fromMat.uniforms.uMix.value = 1 - smooth(invLerp(0.1, 0.45, et));
      if (et > 0.6) this.fromQuad.visible = false;
    }
    if (et < 2.5 && !this.leaving) {
      const k = smooth(invLerp(0.45, 1.6, et));
      this.post.toneMap = Math.max(this.post.toneMap, k);
      this.post.vignette = Math.max(this.post.vignette, 0.12 * k);
      this.post.grain = Math.max(this.post.grain, 0.04 * k);
    }

    // moulds: crack on arming, burst on the beat
    this.items.forEach((it, k) => {
      // arm on the leg towards it, so the cracks spread while you travel and it bursts as you arrive
      if (!it.broken && k > 0 && !finale && this.pTarget >= k && this.p >= k - 1) this.arm(it, t, 0.45 + clamp(k - this.p) * 1.0, true);
      const crack = it.breakAt < Infinity ? smooth(invLerp(it.armT, it.breakAt, t)) * (t < it.breakAt ? 1 : 0) : 0;
      const b = it.breakAt < Infinity ? clamp((t - it.breakAt) / 1.45) : 0;
      if (b < 1 || it.mould.uniforms.uBreak.value < 1) it.mould.set(b, crack, k === 0 && et < 3 ? 0 : 0.45);
      if (k === 3 && !it.dropped && t >= it.breakAt) { it.dropped = true; music.setOld(0, 0.06); this.dropT = t; }
      // light: dim preview while sealed, full once open
      const open = it.breakAt < Infinity ? smooth(invLerp(it.breakAt - 0.1, it.breakAt + 1.2, t)) : 0;
      const pre = smooth(invLerp(1.2, 3.5, et)) * 0.28;
      // a mould you haven't reached stays in the dark, so each myth only shows beside its own instrument
      const dist = this.camera.position.distanceTo(it.holder.position);
      const near = finale || it.broken ? 1 : smooth(invLerp(8.5, 4.5, dist));
      it.mould.uniforms.uDim.value = lerp(0.18, 1, near);
      it.light = Math.max(pre * near, open) * (k === 0 ? smooth(invLerp(0.6, 2.0, et)) : 1);
      it.spot.intensity = 26 * it.light * (1 + 0.25 * crack);
      it.beam.mat.uniforms.uI.value = it.light;
      it.beam.mesh.visible = it.light > 0.003; // an unlit cone still costs its whole screen area
      it.level *= Math.exp(-dt * 3.0);
      it.inst.update(t);
      // threads grow ahead of the camera once the instrument plays
      const playing = t >= it.breakAt + 0.25;
      let headTarget = 0;
      if (playing) {
        const camZ = this.camera.position.z;
        headTarget = finale ? 1 : Math.max(0.06, it.thread.uAtZ(camZ - 14));
      }
      it.head += (headTarget - it.head) * (1 - Math.exp(-dt * (finale ? 0.9 : 1.4)));
      const u = it.thread.mat.uniforms;
      u.uHead.value = it.head; u.uTime.value = t; u.uLevel.value = it.level;
      u.uOpacity.value = smooth(invLerp(it.breakAt + 0.2, it.breakAt + 1.2, t)) * this.leaveFade;
      it.thread.mesh.visible = u.uOpacity.value > 0.002;
      // float
      if (!finale) {
        it.lift.position.y = 0.05 + Math.sin(t * 0.7 + k * 1.7) * 0.025;
        it.lift.rotation.z = Math.sin(t * 0.45 + k) * 0.012;
      }
    });

    this.lights(finale, ft);

    // finale: everyone floats to the stage, the threads braid, the wall breaks
    let day = 0;
    if (finale) {
      this.items.forEach((it, k) => {
        const u = ease.glide(invLerp(0.7 + 0.32 * k, 3.6 + 0.32 * k, ft));
        it.holder.position.lerpVectors(it.d.pos, it.d.slot, u);
        it.holder.position.y += Math.sin(Math.PI * u) * 1.1;
        it.holder.rotation.y = lerp(it.baseYaw, it.d.slotYaw, u);
        const land = ease.land(invLerp(3.2 + 0.32 * k, 4.0 + 0.32 * k, ft));
        it.lift.position.y = lerp(0.05 + Math.sin(t * 0.7 + k * 1.7) * 0.025, 0, land);
        it.lift.scale.setScalar(1 + 0.28 * u);
        it.lift.rotation.z *= 1 - land;
      });
      const crack = smooth(invLerp(F.crack0, F.crack1, ft));
      const burst = clamp((ft - F.burst) / 2.1);
      this.wall.set(burst, burst > 0 ? 0 : crack);
      day = smooth(invLerp(F.day0, F.day1, ft));
      this.stageEdge.material.emissiveIntensity = 1.4 * smooth(invLerp(3.5, 5.5, ft));
      this.titleEl.classList.toggle('on', ft > F.title && !this.leaving);
      this.tagEl.classList.toggle('on', ft > F.tag && !this.leaving);
      this.layer.querySelector('.band-choices')?.classList.toggle('on', ft > F.tag + 0.8 && !this.leaving);
      if (ft > F.fade && !this.fadedBus) { this.fadedBus = true; if (this.live) this.ctx.audio.fade('band', 0, 3); }
    } else {
      this.stageEdge.material.emissiveIntensity = 0;
      this.fadedBus = false;
    }
    this.dayV = day;
    this.scene.background.copy(NIGHT).lerp(DAY, day);
    this.scene.fog.color.copy(NIGHT).lerp(DAY, day);
    this.scene.fog.density = lerp(0.032, 0.012, day);
    const amb = smooth(invLerp(0.5, 2.2, et));
    this.hemi.intensity = lerp(0.2, 0.85, day) * amb; // a touch more fill for the plaster, which no longer reflects the room
    const envI = lerp(0.32, 0.42, day) * amb;
    this.floorMat.emissiveIntensity = lerp(0.72, 0.32, day) * amb;
    for (const m of this.envMats) m.envMapIntensity = envI;
    this.skyMat.uniforms.uDay.value = day; this.skyMat.uniforms.uTime.value = t;
    this.auroraMat.uniforms.uTime.value = t;
    this.auroraMat.uniforms.uMood.value = day;
    this.neonRig.materials.forEach((mat) => { mat.uniforms.uTime.value = t; mat.uniforms.uMood.value = day; });
    this.shaftMat.uniforms.uI.value = day * (1 - 0.85 * smooth(invLerp(9, 14, ft)));
    this.stageRails.forEach(({mesh},i)=>{
      mesh.rotation.y=(i ? -1 : 1)*t*(0.06+i*.035);
      mesh.material.opacity=(i ? .2 : .3)+.12*Math.sin(t*1.5+i*.8);
    });
    // the wall stays a shadow until the crane reveals it
    const wallOn = finale ? smooth(invLerp(0.4, 2.6, ft)) : 0;
    this.wall.group.visible = finale;
    this.wall.uniforms.uDim.value = lerp(0.38, 1, wallOn);
    if (!this.leaving && et > 2.5) {
      this.post.exposure = lerp(1, 0.9, day);
      this.post.bloom = lerp(0.6, 0.16, day);
      this.post.vignette = lerp(0.12, 0.05, day);
    }
    this.motes.material.uniforms.uTime.value = t;
    this.motes.material.uniforms.uI.value = (1 - day * 0.6) * this.leaveFade;


    // cards
    const settled = Math.abs(this.p - Math.round(this.p)) < 0.1;
    this.cardEls.forEach((el, k) => {
      const it = this.items[k];
      const on = !finale && !this.leaving && settled && Math.round(this.p) === k && t > it.breakAt + 0.7 && et > 3.2;
      el.classList.toggle('on', on);
    });
    this.hintEl.classList.toggle('on', !finale && !this.leaving && this.step === 0 && et > 5.5 && this.p < 0.15);

    if (!this.leaving) this.updateCamera(t, et, ft);
  }

  myth() { return 'OPEN TO ALL'; }

  /** A point on the high-E string over the body, the body's normal, and the across-strings axis. */
  entryAnchor() {
    const g = this.items[0];
    g.holder.updateMatrixWorld(true);
    const s = g.inst.strings[5].mesh;
    const L = s.geometry.parameters.height;
    const sp = s.localToWorld(new THREE.Vector3(0, -L / 2 + 0.17, 0));
    const bq = g.inst.body.getWorldQuaternion(new THREE.Quaternion());
    const n = new THREE.Vector3(0, 0, 1).applyQuaternion(bq);
    const dir = new THREE.Vector3(0, 1, 0).applyQuaternion(s.getWorldQuaternion(new THREE.Quaternion()));
    // "up" across the strings, so the string itself reads exactly horizontal
    const xr = new THREE.Vector3().crossVectors(n, dir).normalize();
    return { sp, n, xr };
  }

  stationPose(p, out) {
    const u = clamp(p / 3);
    this.camCurve.getPoint(u, out.pos);
    this.lookCurve.getPoint(u, out.look);
    // a gentle sway between stations, never at them
    const f = p - Math.floor(p);
    const sway = Math.sin(Math.PI * f) * (p < 3 ? 1 : 0);
    out.pos.x += sway * 0.35; out.pos.y += sway * 0.22;
    return out;
  }

  updateCamera(t, et, ft) {
    const cam = this.camera;
    const pose = this.stationPose(clamp(this.p + this.peek, 0, 3), { pos: new THREE.Vector3(), look: new THREE.Vector3() });
    // breathing handheld drift
    pose.pos.x += Math.sin(t * 0.31) * 0.03; pose.pos.y += Math.sin(t * 0.43 + 1) * 0.02;
    // drum drop: a tiny push in
    const dropK = this.dropT ? Math.exp(-Math.max(0, t - this.dropT) * 3) * (t >= this.dropT ? 1 : 0) : 0;
    if (dropK > 0) { const dir = this._l.copy(pose.look).sub(pose.pos).normalize(); pose.pos.addScaledVector(dir, 0.14 * dropK); }

    let pos = pose.pos, look = pose.look, up = this._v.set(0, 1, 0);
    let q = null;
    if (ft >= 0) {
      // crane up and over, then come down in front of the stage
      const H = V(3.2, 8.5, -19), Hl = V(0, 0.5, -36);
      const S = V(0, 1.85, -32.6), Sl = V(0, 2.05, -40.7);
      const a = ease.glide(invLerp(0, F.crane, ft));
      const b = ease.glide(invLerp(F.crane - 0.4, F.land, ft));
      const p1 = new THREE.Vector3().lerpVectors(pos, H, a), l1 = new THREE.Vector3().lerpVectors(look, Hl, a);
      pos = p1.lerp(S, b); look = l1.lerp(Sl, b);
      pos.x += Math.sin(t * 0.25) * 0.05 * b; pos.y += Math.sin(t * 0.33) * 0.03 * b;
      // the burst shakes the room a little
      const sh = Math.exp(-Math.max(0, ft - F.burst) * 2.2) * (ft >= F.burst ? 1 : 0);
      pos.x += Math.sin(t * 41) * 0.02 * sh; pos.y += Math.sin(t * 37 + 1) * 0.02 * sh;
    }
    this._m.lookAt(pos, look, up);
    const qs = new THREE.Quaternion().setFromRotationMatrix(this._m);

    if (et < 4.2 && ft < 0) {
      // entry: start in macro on the high-E string, rolled so it is horizontal, then pull back
      const { sp, n, xr } = this.entryAnchor();
      const mp = sp.clone().addScaledVector(n, 0.085);
      const mm = new THREE.Matrix4().lookAt(mp, sp, xr);
      const mq = new THREE.Quaternion().setFromRotationMatrix(mm);
      const k = ease.glide(invLerp(0.5, 3.9, et));
      // pull straight back first, then swing to the station
      const back = sp.clone().addScaledVector(n, lerp(0.085, 1.5, smoother(invLerp(0.45, 2.4, et))));
      cam.position.copy(back).lerp(pos, smoother(invLerp(1.2, 3.9, et)));
      q = mq.clone().slerp(qs, k);
      cam.quaternion.copy(q);
    } else {
      cam.position.copy(pos);
      cam.quaternion.copy(qs);
    }
  }

  /* ------------------------------------------------------------------ exit */
  async leave() {
    this.leaving = true;
    this.layer.classList.add('fade-all');
    const drums = this.items[3];
    if (drums.breakAt === Infinity || this.time < drums.breakAt + 1.45) { drums.breakAt = this.time - 2; drums.mould.set(1, 0); }
    // threads and motes clear off the wall before the dive
    await this.ctx.anim(0.3, (k) => { this.leaveFade = 1 - k; });
    this.leaveFade = 0;
    const cam = this.camera;
    drums.inst.group.updateWorldMatrix(true, false);
    const c = drums.inst.group.localToWorld(this.kickCenter.clone());
    const nq = drums.inst.group.getWorldQuaternion(new THREE.Quaternion());
    const n = new THREE.Vector3(0, 0, 1).applyQuaternion(nq);
    const p1 = c.clone().addScaledVector(n, 0.366);
    const m = new THREE.Matrix4().lookAt(p1, c, new THREE.Vector3(0, 1, 0).applyQuaternion(nq));
    const q1 = new THREE.Quaternion().setFromRotationMatrix(m);
    const p0 = cam.position.clone(), q0 = cam.quaternion.clone();
    const post0 = { ...this.post };
    this.plain.visible = true; this.collar.visible = true;
    await this.ctx.anim(1.2, (k) => {
      // ride in on an arc so the head grows square-on rather than sliding in sideways
      const a = smoother(k);
      cam.position.lerpVectors(p0, p1, a);
      const lift = Math.sin(Math.PI * a) * 0.25; cam.position.y += lift * (1 - a);
      cam.quaternion.slerpQuaternions(q0, q1, smoother(Math.min(1, k * 1.15)));
      this.plainMat.opacity = smooth(invLerp(0.5, 0.85, k));
      this.collarMat.opacity = smooth(invLerp(0.72, 0.9, k));
      this.post.vignette = lerp(post0.vignette, 0, smooth(invLerp(0.4, 1, k)));
      this.post.grain = lerp(post0.grain, 0, smooth(invLerp(0.4, 1, k)));
      this.post.bloom = lerp(post0.bloom, 0, smooth(invLerp(0.5, 1, k)));
      this.post.toneMap = lerp(post0.toneMap, 0, smooth(invLerp(0.55, 1, k)));
      this.post.exposure = lerp(post0.exposure, 1, k);
    }, ease.glide);
    cam.position.copy(p1); cam.quaternion.copy(q1);
    return { drumhead: { ringDiameterOfScreenHeight: 0.8, cream: HEAD_CREAM, bronze: HEAD_BRONZE } };
  }

  exit() {
    if (this.live) this.ctx.audio.fade('band', 0, 0.8);
    this.music.stop();
    this.music.endAt = 0;
    this.el.style.display = 'none';
    this.leaving = false;
    Object.assign(this.post, { bloom: 0.6, vignette: 0.12, grain: 0.035, toneMap: 1, exposure: 1 });
  }
}

/* ---------------------------------------------------------------- helpers */
function esc(s) { return String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c])); }

/** A visible cone of light from `from` to `to` (holder-local). */
function beamCone(from, to, angle) {
  const len = from.distanceTo(to) * 1.05;
  const geo = new THREE.ConeGeometry(Math.tan(angle) * len, len, 48, 1, true);
  geo.translate(0, -len / 2, 0); geo.rotateX(-Math.PI / 2);
  const mat = new THREE.ShaderMaterial({
    uniforms: { uI: { value: 0 } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false,
    vertexShader: `varying float vAlong; varying vec3 vN; varying vec3 vV;
      void main(){ vAlong = 1.0 - uv.y; vec4 wp = modelMatrix*vec4(position,1.); vN = normalize(mat3(modelMatrix)*normal); vV = normalize(cameraPosition-wp.xyz);
        gl_Position = projectionMatrix*viewMatrix*wp; }`,
    fragmentShader: `uniform float uI; varying float vAlong; varying vec3 vN; varying vec3 vV;
      void main(){ float e = pow(abs(dot(vN, vV)), 1.6);
        float a = pow(1.0 - vAlong, 0.7) * smoothstep(0.0, 0.08, vAlong) * smoothstep(1.0, 0.7, vAlong);
        gl_FragColor = vec4(vec3(1.0,0.82,0.6) * a * e * uI * 0.045, 1.0); }`,
  });
  const mesh = new THREE.Mesh(geo, mat);
  mesh.position.copy(from); mesh.lookAt(to);
  mesh.frustumCulled = false;
  return { mesh, mat };
}

/** The path a thread takes: out of its instrument, along its own lane, into the halo. */
function threadCurve(it, n) {
  const d = it.d;
  const start = d.pos.clone().add(V(0, it.inst.focus.y + 0.05, 0.05));
  const pts = [start, start.clone().add(V(0, 0.25, -0.6))];
  const [laneX, laneY] = d.lane;
  for (let z = d.pos.z - 2.5; z > -33; z -= 3) {
    const k = (d.pos.z - z);
    pts.push(V(laneX + Math.sin(k * 0.35 + it.i) * 0.45, laneY + Math.sin(k * 0.27 + it.i * 2) * 0.35, z));
  }
  // rise into the halo and wind round it, braided with the others
  const a0 = Math.atan2(pts[pts.length - 1].z - HALO.c.z, pts[pts.length - 1].x - HALO.c.x);
  const turns = 1.35;
  for (let s = 0; s <= 40; s++) {
    const f = s / 40;
    const a = a0 + f * Math.PI * 2 * turns;
    const br = Math.sin(a * 5 + (it.i * Math.PI * 2) / n);
    const r = HALO.r + br * 0.11 + (1 - smooth(f * 3)) * 1.2;
    const y = HALO.c.y + Math.cos(a * 5 + (it.i * Math.PI * 2) / n) * 0.11 - (1 - smooth(f * 3)) * 0.6;
    pts.push(V(HALO.c.x + Math.cos(a) * r, y, HALO.c.z + Math.sin(a) * r));
  }
  return new THREE.CatmullRomCurve3(pts, false, 'centripetal');
}

/** Slow dust in the dark, brighter where light would catch it. */
function motes(count) {
  const r = Math.random; const pos = new Float32Array(count * 3); const seed = new Float32Array(count);
  let s = 7; const rnd = () => { s = (s * 16807) % 2147483647; return s / 2147483647; };
  for (let i = 0; i < count; i++) { pos.set([(rnd() - 0.5) * 9, rnd() * 4.5, 3 - rnd() * 50], i * 3); seed[i] = rnd(); }
  void r;
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  geo.setAttribute('aSeed', new THREE.BufferAttribute(seed, 1));
  const mat = new THREE.ShaderMaterial({
    uniforms: { uTime: { value: 0 }, uI: { value: 1 } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false,
    vertexShader: `attribute float aSeed; uniform float uTime; varying float vA;
      void main(){ vec3 p = position; float t = uTime * (0.04 + aSeed * 0.05);
        p.x += sin(t * 3.0 + aSeed * 40.0) * 0.25; p.y += mod(t + aSeed * 4.5, 4.5) - aSeed * 4.5 * 0.0; p.y = mod(p.y, 4.5);
        p.z += cos(t * 2.0 + aSeed * 20.0) * 0.2;
        vec4 mv = modelViewMatrix * vec4(p, 1.0); gl_Position = projectionMatrix * mv;
        float d = -mv.z; vA = smoothstep(0.3, 1.5, d) * (1.0 - smoothstep(8.0, 22.0, d)) * (0.35 + 0.65 * fract(aSeed * 13.7));
        gl_PointSize = clamp((0.8 + aSeed * 1.6) * 9.0 / d, 1.0, 7.0); }`,
    fragmentShader: `uniform float uI; varying float vA;
      void main(){ vec2 q = gl_PointCoord - 0.5; float a = smoothstep(0.5, 0.0, length(q));
        gl_FragColor = vec4(vec3(1.0, 0.86, 0.66) * a * vA * uI * 0.5, 1.0); }`,
  });
  const pts = new THREE.Points(geo, mat);
  pts.frustumCulled = false;
  return pts;
}

/** A saturated, low-frequency aurora keeps the room deep and dimensional without falling to black. */
function makeAuroraDome() {
  const material = new THREE.ShaderMaterial({
    uniforms: { uTime: { value: 0 }, uMood: { value: 0 } }, side: THREE.BackSide,
    depthWrite: false, fog: false, toneMapped: false,
    vertexShader: `varying vec3 vDir;
      void main(){ vDir=normalize(position); gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,
    fragmentShader: `uniform float uTime, uMood; varying vec3 vDir;
      void main(){
        vec3 d=normalize(vDir); float h=d.y; float az=atan(d.z,d.x);
        float upper=smoothstep(-0.2,0.85,h);
        vec3 low=mix(vec3(.11,.10,.34),vec3(.16,.12,.43),.5+.5*sin(az*1.7+uTime*.045));
        vec3 high=mix(vec3(.055,.15,.37),vec3(.12,.12,.43),.5+.5*sin(az*1.1-uTime*.035));
        vec3 c=mix(low,high,upper);
        float horizon=exp(-pow((h-.025)*3.5,2.0));
        float hue=.5+.5*sin(az*1.35+uTime*.08);
        vec3 horizonColor=mix(vec3(.055,.48,.82),vec3(.78,.13,.58),hue);
        c=mix(c,horizonColor,horizon*.46);
        float ridge=.15+.055*sin(az*3.0+uTime*.12)+.025*sin(az*8.0-uTime*.08);
        float aurora=exp(-pow((h-ridge)*13.0,2.0));
        float grain=.55+.45*sin(az*18.0+h*42.0-uTime*1.45);
        c+=mix(vec3(.04,.72,1.0),vec3(.94,.12,.72),.5+.5*sin(az*4.0-uTime*.16))*aurora*(.18+.32*grain);
        float lowerRibbon=exp(-pow((h+ .24+.035*sin(az*5.0+uTime*.12))*8.0,2.0));
        c+=vec3(.34,.14,.88)*lowerRibbon*.22;
        c=mix(c,c+vec3(.11,.045,.15),uMood*.52);
        gl_FragColor=vec4(c,1.0);
      }`,
  });
  const dome = new THREE.Mesh(new THREE.SphereGeometry(64, 64, 40), material);
  dome.frustumCulled = false;
  return dome;
}

/** Flowing spectral arches and floor light make the walk feel like a continuous music venue. */
function buildNeonRunway(scene) {
  const materials = [];
  const palette = [
    ['#43eaff', '#f64bcf'], ['#8a69ff', '#3edfff'],
    ['#ff56cc', '#ffc764'], ['#54dcff', '#aa6eff'],
  ];
  const archZ = [-5, -15, -25, -45];
  archZ.forEach((z, index) => {
    const points = [
      V(-4.25, .05, z), V(-4.55, 1.55, z), V(-3.95, 3.15, z),
      V(-2.65, 4.05, z), V(-1.0, 4.42, z), V(1.0, 4.42, z),
      V(2.65, 4.05, z), V(3.95, 3.15, z), V(4.55, 1.55, z), V(4.25, .05, z),
    ];
    const curve = new THREE.CatmullRomCurve3(points, false, 'centripetal');
    const [a, b] = palette[index];
    const haloMat = neonFlowMaterial(a, b, index * .63, .3);
    const coreMat = neonFlowMaterial(b, a, index * .63 + .8, .78);
    materials.push(haloMat, coreMat);
    const halo = new THREE.Mesh(new THREE.TubeGeometry(curve, 144, .135, 8, false), haloMat);
    const core = new THREE.Mesh(new THREE.TubeGeometry(curve, 144, .022, 8, false), coreMat);
    halo.frustumCulled = core.frustumCulled = false;
    scene.add(halo, core);
  });

  const washMat = new THREE.ShaderMaterial({
    uniforms: { uTime: { value: 0 }, uMood: { value: 0 } }, transparent: true,
    depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, toneMapped: false,
    vertexShader: `varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,
    fragmentShader: `uniform float uTime,uMood; varying vec2 vUv;
      void main(){
        vec2 uv=vUv; float drift=sin(uv.y*13.0-uTime*.32)*.018;
        float cyanLane=exp(-pow((uv.x-(.22+drift))*42.0,2.0));
        float roseLane=exp(-pow((uv.x-(.78-drift))*42.0,2.0));
        float centerLane=exp(-pow((uv.x-(.5+.025*sin(uv.y*9.0-uTime*.25)))*25.0,2.0));
        float nearPool=exp(-pow((uv.y-.28)*2.2,2.0));
        float stagePool=exp(-pow((uv.y-.71)*3.1,2.0));
        float wave=.5+.5*sin(uv.y*7.0+sin(uv.x*5.0+uTime*.08)*1.2-uTime*.14);
        vec3 color=mix(vec3(.04,.23,.76),vec3(.62,.08,.51),wave);
        vec3 lanes=mix(vec3(.02,.72,1.0),vec3(1.0,.12,.68),smoothstep(.2,.8,uv.x));
        float ribbons=cyanLane*.64+roseLane*.64+centerLane*.48;
        float energy=.21+nearPool*.2+stagePool*.22+ribbons*(.66+.24*sin(uTime*1.8+uv.y*27.0));
        color=mix(color,lanes,.68);
        color=mix(color,vec3(.56,.19,1.0),uMood*.25);
        gl_FragColor=vec4(color,clamp(energy*.72,0.0,.68));
      }`,
  });
  const floorGlow = new THREE.Mesh(new THREE.PlaneGeometry(40, 90), washMat);
  floorGlow.rotation.x = -Math.PI / 2;
  floorGlow.position.set(0, .018, -22);
  floorGlow.renderOrder = 1;
  scene.add(floorGlow);
  materials.push(washMat);
  return { materials };
}

function neonFlowMaterial(colorA, colorB, phase, gain) {
  return new THREE.ShaderMaterial({
    uniforms: {
      uTime: { value: 0 }, uMood: { value: 0 }, uPhase: { value: phase }, uGain: { value: gain },
      uA: { value: new THREE.Color(colorA) }, uB: { value: new THREE.Color(colorB) },
    }, transparent: true, depthWrite: false, side: THREE.DoubleSide,
    blending: THREE.AdditiveBlending, toneMapped: false,
    vertexShader: `varying float vFlow; void main(){ vFlow=uv.y; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,
    fragmentShader: `uniform float uTime,uMood,uPhase,uGain; uniform vec3 uA,uB; varying float vFlow;
      void main(){
        float head=fract(vFlow*.76+uTime*.052+uPhase*.12);
        float pulse=pow(max(0.0,sin(vFlow*6.28318*2.0-uTime*1.5+uPhase)),10.0);
        vec3 color=mix(uA,uB,smoothstep(.0,1.0,head));
        color=mix(color,vec3(.88,.9,1.0),pulse*.68);
        float gain=uGain*(.7+.3*sin(vFlow*26.0-uTime*2.1+uPhase)+pulse*.8);
        gain*=1.0+uMood*.18;
        gl_FragColor=vec4(color*gain,gain);
      }`,
  });
}

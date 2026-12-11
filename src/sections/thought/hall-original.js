// THOUGHT OF THE DAY: "THE ORIGINAL" (rebuilt Dec 2026 as a real 3D scene).
//
// A vast, cold hall under rows of strip lights. Concrete floor, fog, real light and shadow, a studio
// environment for reflections. The paragraph is not text on a background: the hall ACTS it, one
// sentence per click, while the sentence itself reads as a clean caption at the foot of the screen
// (DOM type: razor-sharp on a projector, never bloomed).
//
//   step 0  THOUGHT / OF THE DAY: giant extruded letters stand up off the floor one by one, casting
//           real shadows. Far behind them one figure stands alone in the dark.
//   then one step per sentence of content.thought.paragraph. The beats, in order:
//     ORIGINAL  the title falls flat and sinks; a warm spotlight snaps on: the lone figure is gold
//     COPIES    a photocopier's light sheet sweeps the hall; behind it hundreds of identical grey
//               figures are printed up out of the floor, row after row; the camera cranes up to find
//               the one gold figure in a sea of grey
//     WORN      the copies of copies wear away: the further back, the paler, until they erode at the
//               edges like a worn-out photocopy
//     LINES     every copy stands on an outline traced on the floor, glowing; the gold one looks down
//   (any number of sentences works: the first is ORIGINAL, the last LINES, the middle COPIES/WORN)
//   last    the gold figure walks out of its place toward us; around it the copies topple backwards
//           in a wave and crumble to dust; "DON'T DIE A COPY." rises in gold metal.
// Seam in: the prayer's dawn glow becomes an iris of warm light that opens onto the hall.
// Text lives in src/content.js -> thought.
import * as THREE from 'three';
import { Section } from '../../core/section.js';
import { clamp, lerp, smooth, smoother, ease, invLerp, rng } from '../../core/util.js';
import { Cine } from '../_shared/cine.js';
import { Aperture } from '../_shared/exits.js';
import { envMap, fitFov, letters, mannequin, bakeMannequin, INV_ACES } from '../_shared/stage3d.js';
import './hall.css';

const SHOT = typeof location !== 'undefined' && new URLSearchParams(location.search).has('shot');
const G = { cols: 19, rows: 14, dx: 1.3, dz: 1.6, z0: 1.6 };
const HERO = { c: 9, r: 3 };
const HERO_Z = G.z0 - HERO.r * G.dz;           // -3.2
const SWEEP_DUR = 3.2, SWEEP_Z0 = 4, SWEEP_Z1 = -22;
const FOG = new THREE.Color(0x0b0e13);
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);

// Camera shots: where the camera rests for each beat.
const SHOTS = {
  intro:    { pos: V3(0, 6.5, 19), look: V3(0, 1.0, 0) },
  title:    { pos: V3(0, 2.05, 10.6), look: V3(0, 1.3, 0), dur: 3.2 },
  original: { pos: V3(2.3, 1.55, 1.3), look: V3(0, 1.25, HERO_Z), dur: 2.6 },
  copies:   { pos: V3(0, 11, 8.5), look: V3(0, 0, -6), dur: 4.6 },
  worn:     { pos: V3(-8.6, 1.8, 0.8), look: V3(2.5, 1.0, -10), dur: 3.4 },
  worn2:    { pos: V3(8.2, 3.2, -1), look: V3(-2.5, 0.8, -12), dur: 3.4 },
  lines:    { pos: V3(3.6, 7.6, 3.2), look: V3(0, 0, -4.6), dur: 3.0 },
  finale:   { pos: V3(0, 1.7, 9.4), look: V3(0, 2.05, -2), dur: 3.6 },
};

const NOISE = /* glsl */`
float h31(vec3 p){ p = fract(p*0.3183099 + 0.1); p *= 17.0; return fract(p.x*p.y*p.z*(p.x + p.y + p.z)); }
float vnoise(vec3 x){ vec3 i = floor(x), f = fract(x); f = f*f*(3.0 - 2.0*f);
  return mix(mix(mix(h31(i), h31(i + vec3(1,0,0)), f.x), mix(h31(i + vec3(0,1,0)), h31(i + vec3(1,1,0)), f.x), f.y),
             mix(mix(h31(i + vec3(0,0,1)), h31(i + vec3(1,0,1)), f.x), mix(h31(i + vec3(0,1,1)), h31(i + vec3(1,1,1)), f.x), f.y), f.z); }`;

/** Split a paragraph into sentences (keeps the punctuation). */
function sentences(p) {
  const out = (p.match(/[^.!?]+[.!?]+["')\]]*|[^.!?]+$/g) || [p]).map((s) => s.trim()).filter(Boolean);
  return out.length ? out : [p];
}
function beatKinds(n) {
  return Array.from({ length: n }, (_, k) => {
    if (k === 0) return 'original';
    if (n >= 3 && k === n - 1) return 'lines';
    if (k === 1) return 'copies';
    return k % 2 === 0 ? 'worn' : 'worn2';
  });
}
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

export default class Thought extends Section {
  static id = 'thought';
  static title = 'Thought of the Day';

  constructor(ctx) {
    super(ctx);
    const c = ctx.content.thought;
    this.lines = sentences(c.paragraph);
    this.kinds = beatKinds(this.lines.length);
    this.steps = this.lines.length + 2;
    this.post = { bloom: 0.42, bloomThreshold: 1.05, bloomRadius: 0.62, toneMap: 1, exposure: 1.05, vignette: 0.38, grain: 0.028, saturation: 1.0 };
    this.camera = new THREE.PerspectiveCamera(40, ctx.size.aspect, 0.1, 120);
    this.scene.add(this.camera);
    this.scene.background = FOG.clone();
    this.scene.fog = new THREE.FogExp2(FOG, 0.052);
    this.el.innerHTML = `<div class="hall"><div class="hall-cap"><span class="hall-kicker">${esc(c.title || 'Thought of the Day')}</span><p class="hall-line"></p></div><div class="hall-credit"></div></div>`;
    this.root = this.el.querySelector('.hall');
    this.capBox = this.el.querySelector('.hall-cap');
    this.capEl = this.el.querySelector('.hall-line');
    this.creditEl = this.el.querySelector('.hall-credit');
    this.creditEl.textContent = c.author || '';
    this.camPos = SHOTS.title.pos.clone(); this.camLook = SHOTS.title.look.clone();
    this.uT = { value: 0 }; this.uWear = { value: 0 }; this.uLanes = { value: 0 }; this.uScanZ = { value: 99 }; this.uScanOn = { value: 0 };
    this.time = 0;
    this.resetState();
    this.shot(SHOTS.title, true);
  }

  async load() {
    const r = this.ctx.renderer;
    r.shadowMap.enabled = true; r.shadowMap.type = THREE.PCFSoftShadowMap;
    const S = this.scene;
    S.environment = envMap(r); S.environmentIntensity = 0.32;

    // ---- light
    S.add(new THREE.HemisphereLight(0x9fb2c8, 0x0c0e12, 0.55));
    const key = this.key = new THREE.DirectionalLight(0xcad6e6, 1.35);
    key.position.set(-7, 14, 7); key.target.position.set(0, 0, -6); S.add(key, key.target);
    key.castShadow = true; key.shadow.mapSize.set(2048, 2048); key.shadow.bias = -0.0004; key.shadow.normalBias = 0.03;
    Object.assign(key.shadow.camera, { left: -15, right: 15, top: 15, bottom: -15, near: 1, far: 45 });
    key.shadow.camera.updateProjectionMatrix();
    const fill = this.fill = new THREE.DirectionalLight(0xe8eef8, 0.9); fill.position.set(2, 3, 14); S.add(fill);
    const spot = this.spot = new THREE.SpotLight(0xffc06a, 0, 0, 0.23, 0.55, 1.1);
    spot.position.set(0.7, 8.2, HERO_Z + 1.6); spot.target.position.set(0, 0.6, HERO_Z); S.add(spot, spot.target);
    spot.castShadow = true; spot.shadow.mapSize.set(1024, 1024); spot.shadow.bias = -0.0005;
    this.glow = new THREE.PointLight(0xffb35c, 0, 7, 1.6); S.add(this.glow);

    // ---- floor: dark satin concrete, with traced outlines and the copier's scan line drawn into it
    const floorMat = new THREE.MeshStandardMaterial({ color: 0x1a1d22, roughness: 0.42, metalness: 0.0 });
    const f2 = (x) => x.toFixed(3);
    floorMat.onBeforeCompile = (sh) => {
      Object.assign(sh.uniforms, { uLanes: this.uLanes, uScanZ: this.uScanZ, uScanOn: this.uScanOn, uT: this.uT });
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vW;')
        .replace('#include <project_vertex>', '#include <project_vertex>\nvW = (modelMatrix*vec4(transformed, 1.0)).xyz;');
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>
        varying vec3 vW; uniform float uLanes, uScanZ, uScanOn, uT;
        float boxLine(vec2 p, vec2 b, float w){ vec2 d = abs(p) - b; float s = length(max(d, 0.0)) + min(max(d.x, d.y), 0.0); return smoothstep(w, 0.0, abs(s)); }`)
        .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
        {
          float inside = step(abs(vW.x), ${f2(G.dx * 9.5)})*step(vW.z, ${f2(G.z0 + 0.8)})*step(${f2(G.z0 - (G.rows - 1) * G.dz - 0.8)}, vW.z);
          vec2 cell = vec2((fract(vW.x/${f2(G.dx)} + 0.5) - 0.5)*${f2(G.dx)}, (fract((vW.z - ${f2(G.z0)})/${f2(G.dz)} + 0.5) - 0.5)*${f2(G.dz)});
          float lane = smoothstep(0.018, 0.0, abs(cell.x))*0.35;
          float mark = boxLine(cell, vec2(0.36, 0.3), 0.022);
          float run = 0.75 + 0.25*sin(vW.z*1.4 + uT*3.0);
          totalEmissiveRadiance += vec3(0.45, 0.78, 1.0)*(lane + mark)*inside*uLanes*1.8*run;
          float sd = vW.z - uScanZ;
          totalEmissiveRadiance += vec3(0.55, 0.85, 1.0)*(exp(-abs(sd)*9.0)*2.2 + exp(-max(sd, 0.0)*0.9)*0.06*step(0.0, sd))*uScanOn*step(abs(vW.x), 16.0);
        }`);
    };
    floorMat.customProgramCacheKey = () => 'hall-floor';
    const floor = new THREE.Mesh(new THREE.PlaneGeometry(120, 120), floorMat);
    floor.rotation.x = -Math.PI / 2; floor.receiveShadow = true; S.add(floor);

    // ---- strip lights overhead (they read as the hall's light; they are what blooms, never the type)
    const strip = new THREE.InstancedMesh(new THREE.BoxGeometry(0.07, 0.035, 2.6), new THREE.MeshBasicMaterial({ color: new THREE.Color(2.6, 2.75, 3.0) }), 7 * 10);
    const m4 = new THREE.Matrix4(); let n = 0;
    for (let i = 0; i < 7; i++) for (let k = 0; k < 10; k++) { m4.makeTranslation((i - 3) * 3.4, 7.6, 6 - k * 3.6); strip.setMatrixAt(n++, m4); }
    S.add(strip);

    // ---- the original: an articulated mannequin that turns gold
    this.goldMat = new THREE.MeshStandardMaterial({ color: 0x8a8f96, metalness: 0.15, roughness: 0.55, emissive: 0xff9a2e, emissiveIntensity: 0 });
    this.goldCol = new THREE.Color(0xe3ae4c); this.greyCol = new THREE.Color(0x7d828a);
    const H = mannequin(this.goldMat); this.hero = H.group; this.J = H.j;
    this.hero.position.set(0, 0, HERO_Z); S.add(this.hero);

    // ---- the copies: one baked figure, instanced; they wear away and crumble in the shader
    const copyGeo = bakeMannequin(mannequin(new THREE.MeshBasicMaterial()).group);
    const pos = []; const rr = rng(11);
    for (let r = 0; r < G.rows; r++) for (let c = 0; c < G.cols; c++) {
      if (r === HERO.r && c === HERO.c) continue;
      const x = (c - HERO.c) * G.dx, z = G.z0 - r * G.dz;
      const dz = z - HERO_Z, d = Math.hypot(x, dz);
      let fx = x / (d || 1), fz = dz / (d || 1);
      if (Math.abs(x) < 0.1) { fx = rr() < 0.5 ? -1 : 1; fz = 0; }
      pos.push({ x, z, r, c, d, fx, fz, wear: clamp(0.12 + (r / (G.rows - 1)) * 0.95 + Math.abs(c - HERO.c) * 0.012 + rr() * 0.08), jit: rr(), puffed: false });
    }
    this.copies = pos; const N = pos.length;
    const aWear = new THREE.InstancedBufferAttribute(new Float32Array(N), 1);
    this.aDis = new THREE.InstancedBufferAttribute(new Float32Array(N), 1); this.aDis.setUsage(THREE.DynamicDrawUsage);
    pos.forEach((p, i) => { aWear.array[i] = p.wear; });
    copyGeo.setAttribute('aWear', aWear); copyGeo.setAttribute('aDis', this.aDis);
    const copyMat = new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 0.82, metalness: 0 });
    copyMat.onBeforeCompile = (sh) => {
      Object.assign(sh.uniforms, { uWear: this.uWear });
      sh.vertexShader = sh.vertexShader.replace('#include <common>', '#include <common>\nattribute float aWear; attribute float aDis; uniform float uWear; varying float vWear; varying vec3 vWP;')
        .replace('#include <project_vertex>', `#include <project_vertex>
          vec4 wp4 = vec4(transformed, 1.0);
          #ifdef USE_INSTANCING
            wp4 = instanceMatrix*wp4;
          #endif
          vWP = (modelMatrix*wp4).xyz; vWear = max(aWear*uWear, aDis);`);
      sh.fragmentShader = sh.fragmentShader.replace('#include <common>', `#include <common>\nvarying float vWear; varying vec3 vWP;\n${NOISE}`)
        .replace('#include <color_fragment>', `#include <color_fragment>
          float wn = vnoise(vWP*6.0)*0.62 + vnoise(vWP*17.0)*0.38;
          float cut = vWear*1.08 - 0.06;
          if (vWear > 0.002 && wn < cut) discard;
          diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.74, 0.76, 0.79), clamp(vWear*1.15, 0.0, 0.88));`)
        .replace('#include <emissivemap_fragment>', `#include <emissivemap_fragment>
          totalEmissiveRadiance += vec3(0.5, 0.82, 1.0)*smoothstep(0.07, 0.0, wn - cut)*step(0.002, vWear)*1.6;`);
    };
    copyMat.customProgramCacheKey = () => 'hall-copy';
    this.crowd = new THREE.InstancedMesh(copyGeo, copyMat, N);
    this.crowd.castShadow = true; this.crowd.receiveShadow = true; this.crowd.frustumCulled = false;
    this.crowd.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    const col = new THREE.Color();
    pos.forEach((p, i) => { col.setScalar(0.5); this.crowd.setColorAt(i, col); this.crowd.setMatrixAt(i, new THREE.Matrix4().makeTranslation(p.x, 0, p.z)); });
    this.crowd.instanceColor.setUsage(THREE.DynamicDrawUsage);
    S.add(this.crowd);

    // ---- the copier's light sheet
    const sheetMat = new THREE.ShaderMaterial({
      uniforms: { uOn: this.uScanOn }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false,
      vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position, 1.0); }',
      fragmentShader: `uniform float uOn; varying vec2 vUv;
        void main(){ float y = vUv.y; float edge = smoothstep(0.0, 0.12, vUv.x)*smoothstep(1.0, 0.88, vUv.x);
          vec3 c = vec3(0.55, 0.85, 1.0)*(exp(-y*5.0)*0.45 + exp(-y*60.0)*2.4) + vec3(1.0)*exp(-y*220.0)*3.5;
          gl_FragColor = vec4(c*edge*uOn, 1.0); }`,
    });
    this.sheet = new THREE.Mesh(new THREE.PlaneGeometry(32, 7), sheetMat);
    this.sheet.geometry.translate(0, 3.5, 0); this.sheet.visible = false; S.add(this.sheet);

    // ---- a soft visible cone under the spotlight
    const h = 8.6, rad = Math.tan(0.23) * h;
    const coneGeo = new THREE.ConeGeometry(rad, h, 48, 1, true); coneGeo.translate(0, -h / 2, 0);
    this.coneU = { uOn: { value: 0 } };
    this.cone = new THREE.Mesh(coneGeo, new THREE.ShaderMaterial({
      uniforms: this.coneU, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide, fog: false,
      vertexShader: `varying float vH; varying vec3 vN, vV; void main(){ vH = -position.y/${h.toFixed(2)};
        vec4 mv = modelViewMatrix*vec4(position, 1.0); vN = normalize(normalMatrix*normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix*mv; }`,
      fragmentShader: `uniform float uOn; varying float vH; varying vec3 vN, vV;
        void main(){ float f = pow(abs(dot(vN, vV)), 2.0); float a = f*smoothstep(0.0, 0.08, vH)*(1.0 - vH*0.55)*smoothstep(1.0, 0.85, vH);
          gl_FragColor = vec4(vec3(1.0, 0.72, 0.38)*a*0.16*uOn, 1.0); }`,
    }));
    S.add(this.cone);

    // ---- air: slow motes, and dust that puffs off falling copies
    this.uPx = { value: 800 };
    this.motesU = { uT: this.uT, uWarm: { value: 0 }, uPx: this.uPx };
    const MN = 900, mp = new Float32Array(MN * 3), ms = new Float32Array(MN);
    for (let i = 0; i < MN; i++) { mp[i * 3] = (rr() - 0.5) * 22; mp[i * 3 + 1] = rr() * 7; mp[i * 3 + 2] = 4 - rr() * 22; ms[i] = rr(); }
    const mg = new THREE.BufferGeometry(); mg.setAttribute('position', new THREE.BufferAttribute(mp, 3)); mg.setAttribute('aS', new THREE.BufferAttribute(ms, 1));
    const motes = new THREE.Points(mg, new THREE.ShaderMaterial({
      uniforms: this.motesU, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false,
      vertexShader: `uniform float uT, uPx; attribute float aS; varying float vA; varying float vWarm;
        void main(){ vec3 p = position; p.y = mod(p.y + uT*(0.05 + aS*0.08), 7.0); p.x += sin(uT*0.3 + aS*20.0)*0.3;
          vec4 mv = modelViewMatrix*vec4(p, 1.0); gl_PointSize = max(1.5, (0.018 + aS*0.03)*uPx/max(0.5, -mv.z));
          vWarm = exp(-length(p.xz - vec2(0.0, ${HERO_Z.toFixed(2)}))*0.7);
          vA = smoothstep(32.0, 4.0, -mv.z)*(0.35 + 0.65*aS); gl_Position = projectionMatrix*mv; }`,
      fragmentShader: `uniform float uWarm; varying float vA; varying float vWarm;
        void main(){ float d = length(gl_PointCoord - 0.5); float a = smoothstep(0.5, 0.0, d)*vA;
          vec3 c = mix(vec3(0.55, 0.65, 0.8)*0.22, vec3(1.0, 0.75, 0.4)*0.9, vWarm*uWarm);
          gl_FragColor = vec4(c*a, 1.0); }`,
    }));
    motes.frustumCulled = false; S.add(motes);

    const DN = 2048; this.dustN = DN; this.dustI = 0;
    const dO = new Float32Array(DN * 3), dV = new Float32Array(DN * 4);
    for (let i = 0; i < DN; i++) { dO[i * 3 + 1] = -50; dV[i * 4 + 3] = -99; }
    const dg = new THREE.BufferGeometry();
    dg.setAttribute('position', new THREE.BufferAttribute(dO, 3)); dg.setAttribute('aV', new THREE.BufferAttribute(dV, 4));
    this.dustGeo = dg;
    const dust = new THREE.Points(dg, new THREE.ShaderMaterial({
      uniforms: { uT: this.uT, uPx: this.uPx }, transparent: true, depthWrite: false, fog: false,
      vertexShader: `uniform float uT, uPx; attribute vec4 aV; varying float vA;
        void main(){ float age = uT - aV.w; vec3 p = position + aV.xyz*(1.0 - exp(-age*1.6))*1.2 + vec3(0.0, age*0.18, 0.0);
          vec4 mv = modelViewMatrix*vec4(p, 1.0); gl_PointSize = (0.22 + age*0.35)*uPx/max(0.5, -mv.z);
          vA = step(0.0, age)*smoothstep(0.0, 0.15, age)*(1.0 - smoothstep(0.6, 2.6, age))*0.5; gl_Position = projectionMatrix*mv; }`,
      fragmentShader: `varying float vA; void main(){ float d = length(gl_PointCoord - 0.5); float a = smoothstep(0.5, 0.05, d)*vA;
          gl_FragColor = vec4(vec3(0.62, 0.66, 0.72), a); }`,
    }));
    dust.frustumCulled = false; S.add(dust);

    // ---- type: real extruded letters
    const face = new THREE.MeshStandardMaterial({ color: 0xe6e9ed, roughness: 0.36, metalness: 0.05 });
    const side = new THREE.MeshStandardMaterial({ color: 0x5d636c, roughness: 0.4, metalness: 0.6 });
    const words = (this.ctx.content.thought.title || 'Thought of the Day').toUpperCase().split(' ');
    const t1 = letters(words[0], { size: 1.42, depth: 0.34, tracking: 0.04, materials: [face, side] });
    const t2 = letters(words.slice(1).join(' '), { size: 0.5, depth: 0.16, tracking: 0.32, materials: [face, side] });
    t1.group.position.set(0, 0, 2.4); t2.group.position.set(0, 0, 4.4);
    const fitW = (L, w) => { if (L.width > w) L.group.scale.setScalar(w / L.width); };
    fitW(t1, 9.6); t2.group.scale.setScalar(Math.min(1.4, (t1.width * t1.group.scale.x) / t2.width));
    S.add(t1.group, t2.group);
    this.titleL = [...t1.items.map((it, k) => ({ ...it, d: k * 0.085 })), ...t2.items.map((it, k) => ({ ...it, d: 0.5 + k * 0.05 }))];
    this.titleGroups = [t1.group, t2.group];

    const goldFace = new THREE.MeshStandardMaterial({ color: 0xf2c15a, roughness: 0.26, metalness: 1.0, emissive: 0x6b3d05, emissiveIntensity: 0.55 });
    const goldSide = new THREE.MeshStandardMaterial({ color: 0xa8752a, roughness: 0.32, metalness: 1.0 });
    const fin = letters(this.ctx.content.thought.last.toUpperCase(), { size: 1.0, depth: 0.32, tracking: 0.03, materials: [goldFace, goldSide] });
    fitW(fin, 13.5);
    fin.group.position.set(0, 2.85, -5.6); S.add(fin.group);
    this.fin = fin; this.finL = fin.items.map((it, k) => ({ ...it, d: k * 0.055 }));
    this.finFace = goldFace;

    // ---- seam in: an iris of warm light opens out of the prayer's last frame
    this.irisU = { tPrev: { value: null }, uR: { value: 2 }, uAsp: { value: 16 / 9 }, uExp: { value: this.post.exposure } };
    this.iris = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), new THREE.ShaderMaterial({
      uniforms: this.irisU, transparent: true, depthTest: false, depthWrite: false, fog: false,
      vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
      fragmentShader: `uniform sampler2D tPrev; uniform float uR, uAsp, uExp; varying vec2 vUv; ${INV_ACES}
        void main(){ vec2 q = (vUv - 0.5)*vec2(uAsp, 1.0); float d = length(q);
          float m = smoothstep(uR - 0.02, uR + 0.1, d);
          vec3 prev = invAces(texture2D(tPrev, vUv).rgb)/uExp;
          float ring = exp(-abs(d - uR)*26.0)*step(0.001, uR);
          gl_FragColor = vec4(prev*m + vec3(3.2, 2.1, 0.9)*ring*(1.0 - smoothstep(1.0, 1.6, uR)), max(m, ring)); }`,
    }));
    this.iris.frustumCulled = false; this.iris.renderOrder = 1000; this.iris.visible = false; S.add(this.iris);
    // the seam in use: the dawn glow is cut into aperture blades that swing open past the camera
    this.aperture = new Aperture(this.camera, { invAces: true });

    this.cine = new Cine(this.ctx.audio, 'thought', { wet: 0.34 });
    this.update(0, 0);
  }
  get sound() { return !SHOT && this.ctx.audio.ac.state === 'running'; }

  resetState() {
    const I = Infinity;
    Object.assign(this, { tTitle: I, tTitleOut: I, tSpot: I, tSweep: I, tWear: I, tLanes: I, tFinale: I, tLook: I, stepT: 0, irisT: I });
  }

  // ---------------------------------------------------------------- steps
  enter(from) {
    this.el.style.display = ''; this.root.classList.remove('out');
    this.ctx.audio.bus('thought').gain.value = 1;
    this.resetState();
    this.setCaption(null, true); this.creditEl.classList.remove('on');
    const had = !!(from && from.tex);
    this.iris.visible = false;
    if (had) this.aperture.start(this.ctx.renderer, from.tex, { delay: 0.1, flare: 0.35, open: 1.5 });
    else this.aperture.release();
    this.tTitle = had ? 0.9 : 0.35;
    this.shot(SHOTS.intro, true); this.shot(SHOTS.title, false);
    if (this.sound) {
      this.cine.whoosh(0.1, 1.6, -0.3, 0.3, 0.3);
      this.padStop?.(0.3); this.padStop = this.cine.pad([110, 164.8, 220, 277.2], 0.026, 900);
      this.titleL.forEach((L, i) => { if (i % 2 === 0) this.cine.tick(this.tTitle + L.d + 0.35, 1800 + i * 40, 0.025); });
      this.cine.impact(this.tTitle + 0.95, 0.45);
    }
  }

  /** Move the camera to a shot. `cut` = jump there; otherwise glide from wherever it is now. */
  shot(S, cut, delay = 0) {
    this.sh = { p0: cut ? S.pos.clone() : this.camPos.clone(), l0: cut ? S.look.clone() : this.camLook.clone(), p1: S.pos, l1: S.look, t0: this.time + delay, dur: S.dur || 3 };
    if (cut) { this.camPos.copy(S.pos); this.camLook.copy(S.look); }
  }

  setStep(i, instant = false) {
    this.step = i;
    const t = this.time, past = t - 30;
    const line = i >= 1 && i <= this.lines.length ? this.lines[i - 1] : null;
    if (instant) {
      this.resetState(); this.iris.visible = false; this.aperture.release();
      this.tTitle = past;
      for (let k = 1; k <= i; k++) this.apply(k, past, false);
      this.dustReset();
      this.shot(this.shotFor(i), true);
      this.setCaption(line, true);
      this.creditEl.classList.toggle('on', i === this.steps - 1);
      return;
    }
    this.stepT = t;
    this.apply(i, t, true);
    this.shot(this.shotFor(i), false, i === this.steps - 1 ? 0.1 : 0);
    this.setCaption(line, false);
  }
  shotFor(i) {
    if (i === 0) return SHOTS.title;
    if (i === this.steps - 1) return SHOTS.finale;
    return SHOTS[this.kinds[i - 1]];
  }
  /** Start the beat of step i at time t. */
  apply(i, t, sound) {
    const snd = sound && this.sound;
    if (i === this.steps - 1) {
      if (this.tSpot === Infinity) this.tSpot = t - 30;
      if (this.tTitleOut === Infinity) this.tTitleOut = t - 30;
      if (this.tSweep === Infinity) this.tSweep = t - 30;
      this.tFinale = t;
      if (snd) { this.cine.riser(0, 1.3); this.cine.impact(1.35, 1.0); this.cine.shimmer(2.2, 220, 5, 0.05); this.cine.whoosh(0.3, 2.0, 0.5, -0.5, 0.25); }
      return;
    }
    const kind = this.kinds[i - 1];
    if (kind === 'original') {
      this.tTitleOut = t; this.tSpot = t + 0.75;
      if (snd) { this.cine.whoosh(0, 1.1, 0.2, -0.2, 0.25); this.cine.impact(0.75, 0.55); this.cine.shimmer(0.9, 196, 4, 0.04); }
    } else if (kind === 'copies') {
      this.tSweep = t + 0.35;
      if (snd) {
        this.cine.impact(0.4, 0.4);
        for (let r = 0; r < G.rows; r++) this.cine.tick(0.35 + ((SWEEP_Z0 - (G.z0 - r * G.dz)) / (SWEEP_Z0 - SWEEP_Z1)) * SWEEP_DUR, 1300 - r * 30, 0.04);
      }
    } else if (kind === 'worn' || kind === 'worn2') {
      if (this.tSweep === Infinity) this.tSweep = t - 30;
      if (this.tWear === Infinity) this.tWear = t + 0.3;
      if (snd) this.cine.whoosh(0, 2.4, -0.6, 0.6, 0.22);
    } else if (kind === 'lines') {
      if (this.tSweep === Infinity) this.tSweep = t - 30;
      this.tLanes = t + 0.4; this.tLook = t + 0.9;
      if (snd) { this.cine.tick(0.4, 2400, 0.04); this.cine.shimmer(0.5, 164.8, 3, 0.035); }
    }
  }
  hurry() {
    const busy = this.step === 0 ? this.tTitle + 1.6 - this.stepT : this.step === this.steps - 1 ? 4.0 : 0.9;
    if (this.time - this.stepT < busy) { this.setStep(this.step, true); return true; }
    return false;
  }

  setCaption(text, instant) {
    const box = this.capBox, el = this.capEl;
    clearTimeout(this._capT);
    if (!text) { box.classList.remove('on'); return; }
    const html = text.split(/\s+/).map((w, k) => `<span style="transition-delay:${instant ? 0 : (0.2 + k * 0.045).toFixed(3)}s">${esc(w)}</span>`).join(' ');
    if (instant) { el.innerHTML = html; box.classList.add('on'); return; }
    const swap = () => { el.innerHTML = html; void el.offsetWidth; box.classList.add('on'); };
    if (box.classList.contains('on')) { box.classList.remove('on'); this._capT = setTimeout(swap, 380); } else swap();
  }

  // ---------------------------------------------------------------- frame
  update(t, dt) {
    this.uT.value = t;
    this.uPx.value = this.ctx.size.h * this.ctx.show.pixelRatio / (2 * Math.tan(THREE.MathUtils.degToRad(this.camera.fov / 2)));

    // seam: the aperture opens
    this.aperture.update(dt, this.post.exposure);
    if (this.iris.visible) {
      const k = ease.silk(clamp((t - this.irisT) / 1.7));
      this.irisU.uR.value = t < this.irisT ? 0 : k * 1.9;
      this.irisU.uAsp.value = this.ctx.size.aspect; this.irisU.uExp.value = this.post.exposure;
      if (k >= 1) this.iris.visible = false;
    }

    // title letters stand up off the floor, then fall flat and sink when the story starts
    for (const L of this.titleL) {
      const up = ease.land(clamp((t - this.tTitle - L.d) / 0.85));
      const ot = t - this.tTitleOut - L.d * 0.5;
      const dn = smoother(clamp(ot / 0.7));
      L.mesh.rotation.x = -Math.PI / 2 * (1 - up) + Math.PI / 2 * dn;
      L.mesh.position.y = -smooth(invLerp(0.6, 1.4, ot)) * 1.2;
      L.mesh.visible = up > 0.001 && ot < 1.5;
    }
    this.titleGroups.forEach((g) => { g.visible = t < this.tTitleOut + 2.5; });

    // the original: grey until the spotlight finds it, then gold
    const sp = smooth(clamp((t - this.tSpot) / 0.35));
    this.spot.intensity = sp * 130;
    this.coneU.uOn.value = sp; this.motesU.uWarm.value = sp; this.cone.visible = sp > 0.001;
    this.goldMat.color.copy(this.greyCol).lerp(this.goldCol, sp);
    this.goldMat.metalness = lerp(0.15, 1.0, sp); this.goldMat.roughness = lerp(0.55, 0.3, sp);
    const fz = t - this.tFinale;
    this.goldMat.emissiveIntensity = sp * 0.06 + smooth(invLerp(0.2, 2.5, fz)) * 0.22;

    // hero: breathing idle, a look down at the lines, a walk out in the finale
    const J = this.J;
    const br = Math.sin(t * 1.6);
    J.chest.rotation.x = br * 0.012; J.chest.scale.setScalar(1 + br * 0.006);
    const look = smooth(clamp((t - this.tLook) / 0.9)) * (1 - smooth(clamp(fz / 0.6)));
    J.head.rotation.x = look * 0.42 - smooth(invLerp(3.4, 4.4, fz)) * 0.12;
    J.head.rotation.y = Math.sin(t * 0.4) * 0.05 * (1 - look);
    const walk = clamp((fz - 0.6) / 3.3);
    const zz = lerp(HERO_Z, 1.3, ease.glide(walk));
    this.hero.position.z = zz;
    const ph = (zz - HERO_Z) / 0.36 * Math.PI;       // one stride per 0.72 units
    const amp = fz > 0.6 && walk < 1 ? Math.min(1, Math.min(walk, 1 - walk) * 8) : 0;
    for (const s of [-1, 1]) {
      const L = s < 0 ? 'L' : 'R', o = s < 0 ? 0 : Math.PI, w = Math.sin(ph + o);
      J['hip' + L].rotation.x = -w * 0.45 * amp;
      J['kn' + L].rotation.x = Math.max(0, Math.sin(ph + o + 1.2)) * 0.75 * amp;
      J['sh' + L].rotation.x = w * 0.4 * amp;
      J['el' + L].rotation.x = -0.25 * amp - 0.05;
    }
    J.hips.position.y = 0.95 - Math.abs(Math.sin(ph)) * 0.035 * amp;
    this.spot.target.position.set(0, 0.6, zz); this.spot.position.z = zz + 1.6;
    this.cone.position.copy(this.spot.position);
    this.cone.quaternion.setFromUnitVectors(V3(0, -1, 0), this.spot.target.position.clone().sub(this.spot.position).normalize());
    this.glow.position.set(0, 1.4, zz + 0.6); this.glow.intensity = smooth(invLerp(0.5, 2.5, fz)) * 6;

    // the copier sweep, the copies printed up out of the floor
    const sw = (t - this.tSweep) / SWEEP_DUR;
    const scanZ = lerp(SWEEP_Z0, SWEEP_Z1, clamp(sw));
    const scanOn = sw > -0.05 && sw < 1.08 ? smooth(invLerp(-0.05, 0.05, sw)) * (1 - smooth(invLerp(0.95, 1.08, sw))) : 0;
    this.uScanZ.value = scanZ; this.uScanOn.value = scanOn;
    this.sheet.position.z = scanZ; this.sheet.visible = scanOn > 0.001;
    this.uWear.value = smoother(clamp((t - this.tWear) / 2.6));
    this.uLanes.value = smooth(clamp((t - this.tLanes) / 1.2)) * (1 - smooth(clamp((fz - 0.4) / 1.5)));

    const m4 = this._m4 || (this._m4 = new THREE.Matrix4()), q = this._q || (this._q = new THREE.Quaternion());
    const ax = this._ax || (this._ax = new THREE.Vector3()), P = this._P || (this._P = new THREE.Vector3()), Sc = this._S || (this._S = new THREE.Vector3());
    const col = this._c || (this._c = new THREE.Color());
    let any = false, spawn = false;
    this.copies.forEach((p, i) => {
      const a = t - (this.tSweep + ((SWEEP_Z0 - p.z) / (SWEEP_Z0 - SWEEP_Z1)) * SWEEP_DUR);
      const up = a <= 0 ? 0 : ease.land(clamp(a / 0.42));
      const f = t - (this.tFinale + 0.35 + p.d * 0.075 + p.jit * 0.15);
      let ang = 0, sink = 0, dis = 0;
      if (f > 0) {
        const k = clamp(f / 0.95); ang = k * k * (Math.PI / 2 - 0.06);
        if (k >= 1) ang += Math.sin(Math.min(1, (f - 0.95) / 0.25) * Math.PI) * 0.06;
        dis = smooth(invLerp(0.55, 1.9, f)); sink = smooth(invLerp(1.2, 2.4, f)) * 0.4;
        if (!p.puffed && f > 0.85 && f < 2) { p.puffed = true; this.puff(p); spawn = true; }
      } else p.puffed = false;
      this.aDis.array[i] = dis;
      if (up <= 0.0005 || dis >= 0.999) { m4.makeScale(0, 0, 0); this.crowd.setMatrixAt(i, m4); return; }
      any = true;
      ax.set(p.fz, 0, -p.fx);                       // fall away from the original
      q.setFromAxisAngle(ax, ang);
      P.set(p.x, -sink, p.z); Sc.set(1, Math.max(0.001, up), 1);
      m4.compose(P, q, Sc); this.crowd.setMatrixAt(i, m4);
      const flash = a > 0 ? Math.exp(-a * 5) : 0;
      col.setRGB(0.5 + flash * 0.9, 0.52 + flash * 1.2, 0.55 + flash * 1.5); this.crowd.setColorAt(i, col);
    });
    this.crowd.visible = any;
    this.crowd.instanceMatrix.needsUpdate = true; this.crowd.instanceColor.needsUpdate = true; this.aDis.needsUpdate = true;
    if (spawn) { this.dustGeo.attributes.position.needsUpdate = true; this.dustGeo.attributes.aV.needsUpdate = true; }

    // the closing line rises in gold
    for (const L of this.finL) {
      const k = ease.land(clamp((fz - 1.3 - L.d) / 1.0));
      L.mesh.visible = k > 0.001;
      L.mesh.position.y = lerp(-3.6, 0, k);
      L.mesh.rotation.x = (1 - k) * 0.9; L.mesh.rotation.y = (1 - k) * (L.x * 0.08);
    }
    this.fin.group.visible = fz > 1.2;
    this.finFace.emissiveIntensity = 0.45 + 0.1 * Math.sin(t * 1.3);
    if (fz > 2.6 && fz < 1e6 && !this.creditEl.classList.contains('on')) this.creditEl.classList.add('on');

    // the hall's light cools as the copies wear away, warms when the original walks out
    this.key.intensity = lerp(1.35, 0.95, this.uWear.value) * (1 - smooth(invLerp(0.4, 2, fz)) * 0.35);
    this.fill.intensity = 0.9 * (1 - smooth(clamp((t - this.tTitleOut) / 1.0)) * 0.55) + smooth(invLerp(1, 3, fz)) * 0.5;

    // camera: glide between shots, always drifting a little
    const s = this.sh, k = ease.glide(clamp((t - s.t0) / s.dur));
    this.camPos.lerpVectors(s.p0, s.p1, k); this.camLook.lerpVectors(s.l0, s.l1, k);
    const cam = this.camera;
    cam.position.set(this.camPos.x + Math.sin(t * 0.17) * 0.22, this.camPos.y + Math.sin(t * 0.13) * 0.1, this.camPos.z + Math.cos(t * 0.11) * 0.18);
    cam.lookAt(this.camLook);
    cam.updateMatrixWorld();
    if (this.creditEl.classList.contains('on')) this.placeCredit();
  }

  /** Puff a ring of dust off a copy as it lands. */
  puff(p) {
    const P = this.dustGeo.attributes.position.array, V = this.dustGeo.attributes.aV.array;
    for (let k = 0; k < 7; k++) {
      const i = this.dustI; this.dustI = (this.dustI + 1) % this.dustN;
      const along = 0.3 + k * 0.24, a = (k * 2.39996 + p.jit * 6.28);
      P[i * 3] = p.x + p.fx * along; P[i * 3 + 1] = 0.12; P[i * 3 + 2] = p.z + p.fz * along;
      V[i * 4] = Math.cos(a) * 0.5; V[i * 4 + 1] = 0.15 + p.jit * 0.3; V[i * 4 + 2] = Math.sin(a) * 0.5; V[i * 4 + 3] = this.time + k * 0.012;
    }
  }
  dustReset() {
    const V = this.dustGeo.attributes.aV.array; for (let i = 3; i < V.length; i += 4) V[i] = -99;
    this.dustGeo.attributes.aV.needsUpdate = true;
    this.copies.forEach((p) => { p.puffed = true; });     // a jump lands on settled dust, not a fresh puff
  }

  /** Keep the credit tucked under the gold line, wherever the camera has put it. */
  placeCredit() {
    const v = this._v || (this._v = new THREE.Vector3());
    v.set(0, this.fin.group.position.y - 0.38, this.fin.group.position.z).project(this.camera);
    this.creditEl.style.top = ((1 - (v.y * 0.5 + 0.5)) * 100).toFixed(2) + '%';
  }

  async leave() {
    this.root.classList.add('out');
    if (this.sound) this.cine.whoosh(0, 0.9, -0.5, 0.5, 0.3);
    const p0 = this.camPos.clone(), l0 = this.camLook.clone();
    await this.ctx.anim(0.8, (k) => {
      const p = p0.clone().add(V3(0, k * 0.3, -k * 1.4));
      this.sh = { p0: p, l0, p1: p, l1: l0, t0: 0, dur: 1 };
    }, ease.silk);
    return null;
  }
  exit() {
    this.padStop?.(1); this.padStop = null; clearTimeout(this._capT);
    if (this.sound) this.ctx.audio.fade('thought', 0, 1);
    this.el.style.display = 'none';
  }
  resize(w, h) { fitFov(this.camera, w / h); }
}

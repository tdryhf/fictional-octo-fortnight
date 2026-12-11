// NATIONAL ANTHEM: lanterns gather into the Ashoka Chakra, the cloth unfurls on its mast,
// then settles against a locally bundled, sourced midday field panorama.
import * as THREE from 'three';
import { RGBELoader } from 'three/addons/loaders/RGBELoader.js';
import { Section } from '../../core/section.js';
import { ease, invLerp, screenQuad } from '../../core/util.js';
import { makeFlag, makeGoldChakra } from './flag.js';
import { Reveal, FROM_FRAG } from '../dance/fx.js';
import './anthem.css';

// settled: exact colours. During the entry the gold chakra may bloom; it is gone before the flag is still.
const POST = { bloom: 0, bloomRadius: 0.5, bloomThreshold: 0.8, toneMap: 0, exposure: 1, vignette: 0.16, grain: 0.01, saturation: 1 };
const ENTRY_BLOOM = 0.55;

export default class Anthem extends Section {
  static id = 'anthem';
  static title = 'National Anthem';

  constructor(ctx) {
    super(ctx);
    this.steps = 2;
    this.post = { ...POST };
    this.aspect = ctx.size.aspect;
    this.camera = new THREE.PerspectiveCamera(36, this.aspect, 0.05, 100);
    this.camera.position.set(0, 0, 6); this.camera.lookAt(0, 0, 0);

    this.buildOutdoor();
    const H = 1.15;
    this.flagX = 0.84; this.flagY = 0.72;
    this.flag = makeFlag();
    this.flag.mesh.scale.set(H, H, 1);
    this.flag.mesh.position.set(this.flagX, this.flagY, -0.46);
    this.scene.add(this.flag.mesh);

    const r = H * 0.925 / 6;
    this.gold = makeGoldChakra();
    this.gold.mesh.scale.set(r, r, 1);
    this.gold.mesh.position.set(0, 0, 0.5);
    this.goldStart = new THREE.Vector3(0,0,.5);
    this.goldTarget = new THREE.Vector3(this.flagX,this.flagY,-.28);
    this.scene.add(this.gold.mesh);

    this.fromMat = new THREE.ShaderMaterial({
      uniforms: { tPrev: { value: null }, uMix: { value: 0 } },
      vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
      fragmentShader: FROM_FRAG, transparent: true, depthTest: false, depthWrite: false,
    });
    this.fromQuad = screenQuad(this.fromMat); this.fromQuad.renderOrder = 99; this.fromQuad.visible = false;
    this.scene.add(this.fromQuad);

    this.entry = 99; this._wordsDue = -1;
    this.buildDOM();
  }

  async load() {
    // Sourced midday panorama for the landscape, with its matching HDRI lighting the 3D fittings.
    // Both assets are local so the anthem still runs offline after the site is built.
    const [photo, hdr] = await Promise.all([
      new THREE.TextureLoader().loadAsync('/media/anthem/noon_grass_4k.jpg'),
      new RGBELoader().loadAsync('/media/anthem/noon_grass_2k.hdr'),
    ]);
    photo.mapping = THREE.EquirectangularReflectionMapping;
    photo.colorSpace = THREE.SRGBColorSpace;
    photo.anisotropy = this.ctx.renderer.capabilities.getMaxAnisotropy();
    this.scene.background = photo;
    this.scene.backgroundRotation.y = Math.PI;
    const pmrem = new THREE.PMREMGenerator(this.ctx.renderer);
    this.scene.environment = pmrem.fromEquirectangular(hdr).texture;
    this.scene.environmentIntensity = 0.72;
    pmrem.dispose();
    hdr.dispose();
  }

  buildOutdoor() {
    const scene = this.scene;
    scene.background = new THREE.Color('#b9d8e4'); // fallback while the local panorama loads
    scene.add(new THREE.HemisphereLight('#fff7e7', '#627450', 1.05));
    const sun = new THREE.DirectionalLight('#fff1d1', 1.6); sun.position.set(-4, 7, 5); scene.add(sun);
    const fill = new THREE.DirectionalLight('#d6eaff', 0.55); fill.position.set(5, 2, 2); scene.add(fill);

    // A full-height brushed-metal mast, finial, visible halyard and weighted stone base.
    const poleMat = new THREE.MeshStandardMaterial({ color: '#d0d4d0', metalness: .72, roughness: .24 });
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(.06, .085, 3.5, 32), poleMat); pole.position.set(0, -.08, -.5); scene.add(pole);
    const finial = new THREE.Mesh(new THREE.SphereGeometry(.095,24,16), new THREE.MeshStandardMaterial({ color:'#e4c27b', metalness:.64, roughness:.24 }));
    finial.position.set(0,1.72,-.5); scene.add(finial);
    const foot = new THREE.Mesh(new THREE.CylinderGeometry(.34,.43,.2,48), new THREE.MeshStandardMaterial({ color:'#d5d2c5', roughness:.82 }));
    foot.position.set(0,-1.71,-.48); scene.add(foot);
    const halyard = new THREE.Mesh(new THREE.CylinderGeometry(.012,.012,1.55,8), new THREE.MeshStandardMaterial({ color:'#ddd6bf', roughness:.8 }));
    halyard.position.set(.035,.89,-.49); scene.add(halyard);

    const shadow = new THREE.Mesh(new THREE.CircleGeometry(.52,48), new THREE.MeshBasicMaterial({ color:'#162317', transparent:true, opacity:.22, depthWrite:false }));
    shadow.rotation.x = -Math.PI/2; shadow.scale.set(1,.5,1); shadow.position.set(0,-1.605,-.48); scene.add(shadow);
  }

  buildDOM() {
    const c = this.ctx.content.anthem;
    this.el.innerHTML = `<div class="an">
      <div class="an-call">${c.call}</div>
      <div class="an-title"><span class="an-en">${c.title}</span><span class="an-hi" lang="hi">${c.titleHi}</span></div>
    </div>`;
    this.root = this.el.querySelector('.an');
    this.rCall = new Reveal(this.el.querySelector('.an-call'), { y: 1.6, blur: 6, k: 1.5 });
    this.rTitle = new Reveal(this.el.querySelector('.an-title'), { y: 1.2, blur: 6, k: 1.3 });
  }

  enter(from) {
    this.root.classList.remove('out');
    this.hasFrom = !!(from && from.raw);
    this.fromQuad.visible = this.hasFrom;
    this.fromMat.uniforms.tPrev.value = this.hasFrom ? from.raw : null;
    this.fromMat.uniforms.uMix.value = this.hasFrom ? 1 : 0;
    this.rCall.set(false, true); this.rTitle.set(false, true);
    this._wordsDue = -1;
    this.entry = 0; this.wordsAt = 5.2;
    this.camera.position.set(0,0,6); this.camera.lookAt(0,0,0);
    this.gold.mesh.position.copy(this.goldStart); this.gold.mesh.visible = true;
    this.gold.uniforms.uGrow.value=0; this.gold.uniforms.uRim.value=0; this.gold.uniforms.uHub.value=0;
    this.gold.uniforms.uAlpha.value=1; this.gold.uniforms.uGlow.value=1;
    this.flag.uniforms.uUnfurl.value=0; this.flag.uniforms.uWave.value=0; this.flag.uniforms.uChakra.value=0;
    this.setStep(0, false);
  }

  setStep(i, instant = false) {
    this.step = i;
    if (instant) { this.entry = 99; this.fromQuad.visible = false; this._wordsDue = i; }
    // the words wait until the flag is still, unless the presenter has already clicked on
    if (!instant && i > 0 && this.entry < this.wordsAt) this.wordsAt = Math.min(this.wordsAt, this.entry + 0.6);
    if (instant || this.entry > this.wordsAt) { this.rCall.set(i === 0, instant); this.rTitle.set(i === 1, instant); }
  }

  update(t, dt) {
    this.entry += dt;
    const e = this.entry;
    const G = this.gold.uniforms, F = this.flag.uniforms;
    const goldFlight=ease.glide(invLerp(2.1,3.7,e));
    this.gold.mesh.position.lerpVectors(this.goldStart,this.goldTarget,goldFlight);
    this.camera.position.z=6-.62*ease.glide(invLerp(.3,5.0,e));
    this.camera.position.x=.16*ease.glide(invLerp(.3,5.0,e));
    this.camera.lookAt(.16*ease.glide(invLerp(.3,5.0,e)),.02,0);

    // 0.25–1.4  the gathered lanterns give way to the daylight field
    if (this.fromQuad.visible) {
      const m = 1 - ease.silk(invLerp(0.25, 1.4, e));
      this.fromMat.uniforms.uMix.value = m;
      if (m <= 0.001) this.fromQuad.visible = false;
    }
    // 0.2–2.1  the lantern points stretch into spokes; 1.0–2.5 the rim sweeps in; the hub opens
    G.uGrow.value = ease.glide(invLerp(0.2, 2.1, e));
    G.uRim.value = ease.glide(invLerp(1.0, 2.5, e));
    G.uHub.value = ease.land(invLerp(1.5, 2.4, e));
    G.uTime.value = t;
    // 2.0–4.0  the tricolour unfurls from the hoist, waving; the wave dies away by 5.0
    F.uUnfurl.value = ease.glide(invLerp(2.0, 4.0, e));
    F.uWave.value = invLerp(1.8, 2.4, e) * (1 - ease.glide(invLerp(3.6, 5.0, e)));
    // the cloth's clock stops with the wave, so the settled flag is perfectly still
    if (F.uWave.value > 0) F.uTime.value = t;
    // 2.7–3.7  as the cloth reaches the middle, the gold chakra settles onto it and becomes navy
    const land = ease.glide(invLerp(2.7, 3.7, e));
    F.uChakra.value = land;
    G.uAlpha.value = 1 - land;
    G.uGlow.value = 1 - ease.glide(invLerp(2.2, 3.4, e));
    this.gold.mesh.visible = G.uAlpha.value > 0.001;
    // the glow belongs to the gold alone: it is gone before the white band is bright
    this.post.bloom = ENTRY_BLOOM * (1 - ease.glide(invLerp(1.9, 2.6, e)));
    if (e > this.wordsAt && this._wordsDue !== this.step) {
      this._wordsDue = this.step;
      this.rCall.set(this.step === 0); this.rTitle.set(this.step === 1);
    }
    this.rCall.update(dt); this.rTitle.update(dt);
  }

  async leave() {
    this.root.classList.add('out');
    this.rCall.set(false); this.rTitle.set(false);
    await this.ctx.anim(1.0, () => {}, ease.linear);
    return null;
  }

  exit() { this._wordsDue = -1; Object.assign(this.post, POST); }

  resize(w, h) {
    this.aspect = w / h;
    this.camera.aspect = this.aspect; this.camera.updateProjectionMatrix();
  }
}

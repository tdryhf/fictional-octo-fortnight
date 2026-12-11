// NATIONAL ANTHEM (task 4)
// Seam 8 in: the twenty-four lanterns that Thank You gathered into a ring each stretch into a spoke
// of the Ashoka Chakra, in gold; the rim and hub draw in; the tricolour unfurls behind from the hoist;
// the chakra settles onto the cloth and becomes navy. Then only a slow, gentle wave stays in the cloth.
// The anthem itself is sung live, so this section is silent: no shimmer, no effects. Flag colours and proportions follow the
// Flag Code of India, and the post grade is neutral (no tone mapping, no bloom) so the colours are exact.
// Steps: 0 "Please stand for the National Anthem" → 1 the anthem's name, quietly, under the flag.
import * as THREE from 'three';
import { Section } from '../../core/section.js';
import { ease, invLerp, lerp, screenQuad } from '../../core/util.js';
import { FLAG, chakraNDC, GATHER } from './layout.js';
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
    // screen-space camera: 1 unit = half the screen height, so the layout matches anthem/layout.js
    this.aspect = ctx.size.aspect;
    this.camera = new THREE.OrthographicCamera(-this.aspect, this.aspect, 1, -1, -10, 10);

    // a deep, warm-dark backdrop with a soft pool of light behind the flag. Seam 8: it starts as the
    // thank you sky's deep navy (about #060713) and warms over the first two seconds, as the spokes form
    // Graphic layers, all still once the flag is still: 24 faint gold rays from behind the flag (an echo of
    // the chakra's spokes), two hairline rings, and a soft shadow that lifts the cloth off the wall.
    this.bgU = { uAspect: { value: this.aspect }, uCy: { value: FLAG.cy * 2 }, uAmt: { value: 1 }, uWarm: { value: 1 },
      uRays: { value: 1 }, uShadow: { value: 1 } };
    const bg = screenQuad(new THREE.ShaderMaterial({
      uniforms: this.bgU, depthWrite: false, depthTest: false,
      vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
      fragmentShader: `uniform float uAspect, uCy, uAmt, uWarm, uRays, uShadow; varying vec2 vUv;
        float box(vec2 q, vec2 b){ vec2 d = abs(q) - b; return length(max(d, 0.0)) + min(max(d.x, d.y), 0.0); }
        void main(){ vec2 p = (vUv - 0.5) * 2.0; p.x *= uAspect; p.y -= uCy;
          float d = length(p * vec2(0.62, 1.0));
          vec3 navy = vec3(0.0019, 0.0022, 0.0068);
          vec3 c = mix(navy, vec3(0.0075, 0.0062, 0.0055), uWarm) + vec3(0.03, 0.024, 0.02) * exp(-d*d*1.6) * uAmt * uWarm;
          // rays: 24, soft-edged, strongest just outside the flag and gone well before the screen edge
          float r = length(p), a = atan(p.y, p.x);
          float ray = pow(abs(cos(a * 12.0)), 18.0);
          float fall = smoothstep(0.55, 0.95, r) * exp(-r * 1.25);
          vec3 gold = vec3(1.0, 0.74, 0.40);
          c += gold * ray * fall * 0.022 * uRays;
          // two hairline rings, a whisper of the chakra's rim
          float ring = exp(-pow((r - 1.08) / 0.0035, 2.0)) * 0.55 + exp(-pow((r - 1.30) / 0.0025, 2.0)) * 0.35;
          c += gold * ring * 0.016 * uRays * smoothstep(1.8, 0.9, abs(p.x));
          // the flag's soft shadow, offset down and right, growing with the cloth as it unfurls
          float w = 0.75 * uShadow;
          float sd = box(p - vec2(-0.75 + w + 0.035, -0.05), vec2(w, 0.5));
          c *= 1.0 - 0.55 * uShadow * (1.0 - smoothstep(-0.02, 0.16, sd));
          gl_FragColor = vec4(c, 1.0); }`,
    }));
    bg.renderOrder = -10;
    this.scene.add(bg);

    const H = FLAG.h * 2;            // flag height in NDC units
    this.flag = makeFlag();
    this.flag.mesh.scale.set(H, H, 1);
    this.flag.mesh.position.set(0, FLAG.cy * 2, 0);
    this.scene.add(this.flag.mesh);

    const { r } = chakraNDC();
    this.gold = makeGoldChakra();
    this.gold.mesh.scale.set(r * GATHER, r * GATHER, 1); this.chakraR = r;
    this.gold.mesh.position.set(0, FLAG.cy * 2, 0.5);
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
    this.entry = 0; this.waveT = 0; this.wordsAt = 1.5;   // the call comes early, so the hall stands as the flag forms
    this.setStep(0, false);
  }

  setStep(i, instant = false) {
    this.step = i;
    if (instant) { this.entry = 99; this.fromQuad.visible = false; this._wordsDue = i; }
    // the words come in at 1.5 s (sooner if the presenter has already clicked on)
    if (!instant && i > 0 && this.entry < this.wordsAt) this.wordsAt = Math.min(this.wordsAt, this.entry + 0.6);
    if (instant || this.entry > this.wordsAt) { this.rCall.set(i === 0, instant); this.rTitle.set(i === 1, instant); }
  }

  update(t, dt) {
    this.entry += dt;
    const e = this.entry;
    const G = this.gold.uniforms, F = this.flag.uniforms;

    // 0.25–1.4  the old frame (night sky, the ring of lanterns) gives way to the backdrop
    if (this.fromQuad.visible) {
      const m = 1 - ease.silk(invLerp(0.25, 1.4, e));
      this.fromMat.uniforms.uMix.value = m;
      if (m <= 0.001) this.fromQuad.visible = false;
    }
    // 0.2–2.1  the lantern points stretch into spokes; 1.0–2.5 the rim sweeps in; the hub opens
    G.uGrow.value = ease.glide(invLerp(0.2, 2.1, e));
    this.bgU.uWarm.value = this.hasFrom ? ease.glide(invLerp(0.3, 2.2, e)) : 1;
    G.uRim.value = ease.glide(invLerp(1.0, 2.5, e));
    G.uHub.value = ease.land(invLerp(1.5, 2.4, e));
    G.uTime.value = t;
    // 2.0–4.0  the tricolour unfurls from the hoist, waving; the wave dies away by 5.0
    F.uUnfurl.value = ease.glide(invLerp(2.0, 4.0, e));
    this.bgU.uShadow.value = F.uUnfurl.value;
    this.bgU.uRays.value = ease.glide(invLerp(2.4, 4.8, e));
    // the unfurling wave settles to a slow, gentle one that keeps going
    F.uWave.value = invLerp(1.8, 2.4, e) * (1 - 0.8 * ease.glide(invLerp(3.6, 5.0, e)));
    F.uTime.value = this.waveT = (this.waveT || 0) + dt * lerp(1, 0.45, ease.glide(invLerp(3.6, 5.0, e)));
    // 2.7–3.7  as the cloth reaches the middle, the gold chakra settles onto it and becomes navy
    // the big gold chakra the lanterns formed comes down to the cloth's size as the flag arrives
    const shrink = ease.glide(invLerp(2.2, 3.6, e)), gs = this.chakraR * lerp(GATHER, 1, shrink);
    this.gold.mesh.scale.set(gs, gs, 1);
    const land = ease.glide(invLerp(2.9, 3.8, e));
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
    this.camera.left = -this.aspect; this.camera.right = this.aspect; this.camera.updateProjectionMatrix();
    this.bgU.uAspect.value = this.aspect;
  }
}

// THANK YOU (task 4)
// Seam 7 in: the dance's mirror-ball spots, already lifting off the floor, become paper sky
// lanterns; the dark stage opens into a lake at dusk, and hundreds more lanterns are lit and rise.
// "Thank You" is set in the sky itself, so lanterns drift in front of it and behind it, and the lake
// holds its reflection. Steps: 0 Thank You + Presented by Class 8I → 1 the closing line.
// Seam 8 out: twenty-four lanterns glide into the spokes of the Ashoka Chakra (see anthem/layout.js);
// the rest fade and the sky goes to night. Silent.
import * as THREE from 'three';
import { Section } from '../../core/section.js';
import { clamp, lerp, damp, ease, invLerp, screenQuad, textTexture } from '../../core/util.js';
import { makeLanterns, makeSky, lanternPos, COUNT, HERO, CAM_H } from './lanterns.js';
import { chakraNDC, GATHER } from '../anthem/layout.js';
import { FROM_FRAG } from '../dance/fx.js';
import { Reveal } from '../dance/fx.js';
import './thanks.css';

const POST = { bloom: 0.7, bloomRadius: 0.7, bloomThreshold: 0.72, toneMap: 1, exposure: 1.0, vignette: 0.3, grain: 0.03 };
const TITLE_Z = -17;

const TEXT_VERT = 'varying vec2 vUv; void main(){ vUv = uv; vec3 p = position; gl_Position = projectionMatrix*modelViewMatrix*vec4(p,1.0); }';
const TEXT_FRAG = /* glsl */`
  uniform sampler2D tMap; uniform float uReveal, uOut, uTime, uFlip, uAlpha, uDepth;
  varying vec2 vUv;
  float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
  void main(){
    vec2 uv = vUv;
    if (uFlip < 0.0) uv.x += sin(uv.y*60.0 + uTime*1.6)*0.003;
    float a = texture2D(tMap, uv).a;
    // a soft wipe from left to right, like light running along the words
    float w = uReveal*1.35 - 0.2;
    float m = smoothstep(w, w - 0.22, uv.x);
    float shimmer = exp(-pow((uv.x - (fract(uTime*0.07)*2.2 - 0.6))*5.0, 2.0));
    vec3 gold = mix(vec3(1.0, 0.78, 0.46), vec3(1.0, 0.95, 0.84), smoothstep(0.25, 0.85, uv.y));
    vec3 c = gold * (1.15 + 0.6*shimmer);
    float alpha = a * m * (1.0 - uOut) * uAlpha;
    if (uDepth > 0.5) { if (alpha < 0.5) discard; gl_FragColor = vec4(0.0); return; }
    if (uFlip < 0.0) { c *= vec3(0.75, 0.62, 0.55); alpha *= 0.26 * smoothstep(0.0, 0.6, uv.y); }
    gl_FragColor = vec4(c * alpha, alpha);
  }`;

export default class Thanks extends Section {
  static id = 'thanks';
  static title = 'Thank You';

  constructor(ctx) {
    super(ctx);
    const c = ctx.content.thanks;
    this.gratitude = Array.isArray(c.gratitude) && c.gratitude.length ? c.gratitude : null;
    this.steps = this.gratitude ? 3 : 2;
    this.post = { ...POST };
    this.camera = new THREE.PerspectiveCamera(40, ctx.size.aspect, 0.05, 1000);
    this.sky = makeSky(); this.scene.add(this.sky.mesh);
    this.L = makeLanterns(); this.scene.add(this.L.mirror, this.L.mesh);

    this.fromMat = new THREE.ShaderMaterial({
      uniforms: { tPrev: { value: null }, uMix: { value: 0 } },
      vertexShader: 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }',
      // from.raw holds the previous section's graded, display-referred (sRGB) pixels: decode to linear,
      // and the grade's own sRGB encode (with toneMap 0 while it shows) gives back exactly that frame
      fragmentShader: FROM_FRAG,
      transparent: true, depthTest: false, depthWrite: false,
    });
    this.fromQuad = screenQuad(this.fromMat); this.fromQuad.renderOrder = 99; this.fromQuad.visible = false;
    this.scene.add(this.fromQuad);

    this.v = { pitch: 0.105, title: 0, out: 0 };
    this.entry = 99; this.gather = 0;
    this._t = new THREE.Vector3(); this._d = new THREE.Vector3(); this._f = new THREE.Vector3(); this._look = new THREE.Vector3();
    this.w = ctx.size.w; this.h = ctx.size.h;
    this.buildDOM();
  }

  async load() {
    await Promise.all([
      document.fonts.load('italic 400 200px "Playfair Display"'),
      document.fonts.load('700 60px "Space Mono"'),
    ]).catch(() => {});
    await document.fonts.ready;
    if (!document.fonts.check('italic 400 100px "Playfair Display"')) console.warn('thanks: Playfair italic not ready');
    const c = this.ctx.content.thanks;
    const big = textTexture([c.title], { font: 'italic 400 300px "Playfair Display"', color: '#fff', pad: 40, letterSpacing: 2 });
    const small = textTexture([c.by.toUpperCase()], { font: '700 64px "Space Mono"', color: '#fff', pad: 30, letterSpacing: 26 });
    const mkPlane = (tx, worldH, flip, depthOnly = false) => {
      const mat = new THREE.ShaderMaterial({
        uniforms: { tMap: { value: tx.tex }, uReveal: { value: 0 }, uOut: { value: 0 }, uTime: { value: 0 }, uFlip: { value: flip }, uAlpha: { value: 1 }, uDepth: { value: depthOnly ? 1 : 0 } },
        vertexShader: TEXT_VERT, fragmentShader: TEXT_FRAG, transparent: !depthOnly, depthWrite: depthOnly, depthTest: true,
        colorWrite: !depthOnly,
        blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor,
      });
      const m = new THREE.Mesh(new THREE.PlaneGeometry(worldH * tx.aspect, worldH), mat);
      m.renderOrder = depthOnly ? 0 : 2;
      return m;
    };
    this.title = mkPlane(big, 3.1, 1); this.titleR = mkPlane(big, 3.1, -1);
    // the words hide the lanterns behind them: a depth-only copy that writes where the glyphs are solid
    this.titleD = mkPlane(big, 3.1, 1, true);
    this.by = mkPlane(small, 0.62, 1);
    this.titleY = 3.9; this.byY = 2.0;
    this.title.position.set(0, this.titleY, TITLE_Z); this.titleD.position.copy(this.title.position);
    this.titleR.position.set(0, -this.titleY, TITLE_Z); this.titleR.scale.y = -1;
    this.by.position.set(0, this.byY, TITLE_Z + 0.01);
    this.scene.add(this.titleD);
    this.scene.add(this.title, this.titleR, this.by);
  }

  buildDOM() {
    const c = this.ctx.content.thanks;
    const parts = c.line.split(/(?<=\.)\s+/);
    this.el.innerHTML = `<div class="th">
      <div class="th-line">${parts.map((p) => `<span>${p}</span>`).join('')}</div>
      ${this.gratitude ? `<div class="th-grat"><div class="th-kicker">With thanks to</div>${this.gratitude.map((n) => `<div class="th-name">${n}</div>`).join('')}</div>` : ''}
    </div>`;
    this.root = this.el.querySelector('.th');
    this.rLine = new Reveal(this.el.querySelector('.th-line'), { y: 2.4, blur: 10, k: 1.7 });
    const g = this.el.querySelector('.th-grat');
    this.rGrat = g ? new Reveal(g, { y: 2.4, blur: 10, k: 1.7 }) : null;
  }

  /** Put the hero lanterns where the dance's light spots were on screen. */
  placeHeroes(spots) {
    const A = this.L.A, cam = this.camera;
    cam.updateMatrixWorld(); cam.updateProjectionMatrix();
    for (let i = 0; i < HERO; i++) {
      const o = i * 4;
      const s = spots && spots[i];
      if (!s) { A.hero[o + 3] = 0; continue; }
      const depth = 8.5 + (i % 6) * 0.9;
      this.rayAt(s.x, s.y, depth, this._t);
      A.hero.set([this._t.x, this._t.y, this._t.z, 1], o);
    }
    A.aHero.needsUpdate = true;
  }

  /** World point on the ray through NDC (x, y) at `depth` in front of the camera. */
  rayAt(x, y, depth, out) {
    const cam = this.camera;
    this._d.set(x, y, 0.5).unproject(cam).sub(cam.position).normalize();
    cam.getWorldDirection(this._f);
    return out.copy(cam.position).addScaledVector(this._d, depth / this._d.dot(this._f));
  }

  enter(from) {
    const A = this.L.A;
    this.root.classList.remove('out');
    this.gather = 0; this.L.uniforms.uGather.value = 0; this.L.uniforms.uFade.value = 0; this._boxSet = false;
    this.sky.uniforms.uNight.value = 0;
    for (let i = 0; i < COUNT; i++) A.target[i * 4 + 3] = 0;
    A.aTarget.needsUpdate = true;
    this.v.out = 0; this.v.pitch = 0.105;
    this.entry = 0;
    this.placeCamera(0, 0);
    const spots = from && from.state && from.state.spots;
    this.placeHeroes(spots && spots.length ? spots : null);
    this.hasFrom = !!(from && from.raw);
    this.fromQuad.visible = this.hasFrom;
    this.fromMat.uniforms.tPrev.value = this.hasFrom ? from.raw : null;
    this.fromMat.uniforms.uMix.value = this.hasFrom ? 1 : 0;
    this.rLine.set(false, true); this.rGrat && this.rGrat.set(false, true);
    this.setStep(0, false);
  }

  setStep(i, instant = false) {
    this.step = i;
    if (instant) {
      this.entry = 99; this.fromQuad.visible = false; Object.assign(this.post, POST);
      this.v.out = i >= 1 ? 1 : 0;
    }
    // one text at a time: on a click the closing lines wait until "Thank You" has gone
    if (instant || i !== 1) { this.lineDue = null; this.rLine.set(i === 1, instant); }
    else { this.lineDue = this.entry + 0.8; this.rLine.set(false); }
    this.rGrat && this.rGrat.set(i === 2, instant);
  }

  placeCamera(t, dt) {
    const cam = this.camera;
    const ty = this.step >= 1 ? 0.2 : 0.105;
    this.v.pitch = dt ? damp(this.v.pitch, ty, 0.5, dt) : ty;
    // slow drift: a boat-slow sway, never still, never noticeable
    cam.position.set(Math.sin(t * 0.05) * 0.35, CAM_H + Math.sin(t * 0.11) * 0.04, Math.sin(t * 0.031) * 0.3);
    const p = this.v.pitch + Math.sin(t * 0.07) * 0.006;
    this._look.set(cam.position.x * 0.6 + Math.sin(t * 0.04) * 0.15, cam.position.y + Math.tan(p) * 20, cam.position.z - 20);
    cam.lookAt(this._look);
    cam.updateMatrixWorld();
  }

  update(t, dt) {
    this.entry += dt;
    const e = this.entry;
    if (!this.gathering) this.placeCamera(t, dt);
    this.sky.mesh.position.copy(this.camera.position);

    // ---- seam 7: the dance frame dissolves; dusk comes up behind the risen spots ----
    let skyAmt = ease.glide(invLerp(0.2, 3.4, e));
    if (this.fromQuad.visible) {
      const m = 1 - ease.silk(invLerp(0.1, 1.3, e));
      this.fromMat.uniforms.uMix.value = m;
      const k = 1 - m;
      this.post.toneMap = POST.toneMap * k; this.post.bloom = POST.bloom * k; this.post.vignette = POST.vignette * k;
      this.post.exposure = lerp(1, POST.exposure, k); this.post.grain = POST.grain * k;
      if (m <= 0.001) { this.fromQuad.visible = false; Object.assign(this.post, POST); }
    }
    this.sky.uniforms.uAmt.value = skyAmt;
    this.sky.uniforms.uTime.value = t;

    const U = this.L.uniforms;
    // all instanced lanterns share the same uniform objects except uFlip
    for (const m of [this.L.mesh, this.L.mirror]) {
      const u = m.material.uniforms;
      u.uTime.value = t; u.uPx.value = this.ctx.renderer.getPixelRatio() * this.h / 1080;
      u.uGather.value = this.gather; u.uFade.value = U.uFade.value; u.uHeroIn.value = ease.glide(invLerp(0.15, 1.6, this.entry));
    }

    // ---- the words in the sky ----
    if (this.title) {
      const rev = ease.silk(invLerp(2.1, 5.6, e));
      this.v.out = damp(this.v.out, this.step >= 1 ? 1 : 0, 3.2, dt);
      if (this.step >= 1 && this.v.out > 0.985) this.v.out = 1;
      const out = this.v.out;
      for (const m of [this.title, this.titleR, this.titleD, this.by]) m.visible = out < 1;
      for (const m of [this.title, this.titleR, this.titleD]) {
        const u = m.material.uniforms;
        u.uReveal.value = rev; u.uOut.value = out; u.uTime.value = t;
        u.uAlpha.value = 1 - this.gather;
      }
      const lift = ease.glide(out) * 0.9;
      this.title.position.y = this.titleY + lift; this.titleD.position.y = this.title.position.y; this.titleR.position.y = -(this.titleY + lift);
      const bu = this.by.material.uniforms;
      bu.uReveal.value = ease.silk(invLerp(4.4, 6.6, e)); bu.uOut.value = Math.max(out, 0); bu.uTime.value = t + 3; bu.uAlpha.value = 1 - this.gather;
      this.by.position.y = this.byY + lift;
    }
    if (this.lineDue != null && this.entry >= this.lineDue) { this.lineDue = null; if (this.step === 1) this.rLine.set(true); }
    this._dt = dt; if (this.title) this.clearBox();
    this.rLine.update(dt); this.rGrat && this.rGrat.update(dt);
  }

  /** Screen box around whatever words are showing: "Thank You" with the line under it on step 0, the
   *  closing lines (or the thanks list) after. Every lantern, near or far, fades while it crosses the box,
   *  so nothing glows over or through the words. The box glides between steps so no lantern pops. */
  clearBox() {
    const cam = this.camera, U = this.L.uniforms, v = (this._cb ||= new THREE.Vector3());
    let x0 = 1, y0 = 1, x1 = -1, y1 = -1;
    const dom = this.step >= 1 ? (this.step >= 2 && this.rGrat ? this.el.querySelector('.th-grat') : this.el.querySelector('.th-line')) : null;
    const host = dom && this.root.getBoundingClientRect();
    if (dom && host.width > 0) {
      const rg = (this._rg ||= document.createRange());
      for (const n of dom.children) {
        rg.selectNodeContents(n); const r = rg.getBoundingClientRect();
        if (!r.width) continue;
        x0 = Math.min(x0, ((r.left - host.left) / host.width) * 2 - 1); x1 = Math.max(x1, ((r.right - host.left) / host.width) * 2 - 1);
        y0 = Math.min(y0, 1 - ((r.bottom - host.top) / host.height) * 2); y1 = Math.max(y1, 1 - ((r.top - host.top) / host.height) * 2);
      }
    } else {
      for (const m of [this.title, this.by]) {
        const g = m.geometry.parameters, hw = g.width / 2, hh = g.height / 2;
        for (const [sx, sy] of [[-1, -1], [1, -1], [-1, 1], [1, 1]]) {
          v.set(m.position.x + sx * hw * 0.92, m.position.y + sy * hh * 0.8, m.position.z).project(cam);
          x0 = Math.min(x0, v.x); x1 = Math.max(x1, v.x); y0 = Math.min(y0, v.y); y1 = Math.max(y1, v.y);
        }
      }
    }
    if (x1 < x0) return;
    const B = U.uBox.value, k = this._boxSet ? 1 - Math.exp(-(this._dt || 0.016) * 4) : 1;
    B.set(B.x + (x0 - B.x) * k, B.y + (y0 - B.y) * k, B.z + (x1 - B.z) * k, B.w + (y1 - B.w) * k);
    this._boxSet = true;
    U.uBoxZ.value = 1e6;   // every depth
  }

  async leave() {
    // DOM first: the capture only sees WebGL
    this.root.classList.add('out');
    this.rLine.set(false); this.rGrat && this.rGrat.set(false);
    // freeze the camera so the gathered lanterns land exactly where the anthem draws its spokes
    this.gathering = true;
    const A = this.L.A, t = this.time + 1.5, cam = this.camera;
    const { cx, cy, r } = chakraNDC();
    const aspect = this.w / this.h;
    // candidates: visible, mid-distance lanterns
    const cand = [];
    const p = this._t;
    for (let i = 0; i < COUNT; i++) {
      lanternPos(A, i, this.time, p);
      const d = -(p.z - cam.position.z);
      if (d < 5 || d > 26) continue;
      const v = p.clone().project(cam);
      if (Math.abs(v.x) > 1 || Math.abs(v.y) > 1) continue;
      cand.push({ i, x: v.x, y: v.y });
    }
    const used = new Set();
    for (let k = 0; k < 24; k++) {
      const a = Math.PI / 2 - (k / 24) * Math.PI * 2;
      const tx = cx + (Math.cos(a) * r * 0.58 * GATHER) / aspect, ty = cy + Math.sin(a) * r * 0.58 * GATHER;
      let best = -1, bd = 1e9;
      for (const c of cand) { if (used.has(c.i)) continue; const dd = (c.x - tx) ** 2 + (c.y - ty) ** 2; if (dd < bd) { bd = dd; best = c.i; } }
      if (best < 0) break;
      used.add(best);
      this.rayAt(tx, ty, 9, p);
      A.target.set([p.x, p.y, p.z, 1], best * 4);
    }
    A.aTarget.needsUpdate = true;
    const n0 = this.sky.uniforms.uNight.value;
    await this.ctx.anim(1.5, (q) => {
      this.gather = ease.glide(q);
      // the lanterns become small, distinct points of light: the glow must not melt them into one blob
      this.post.bloom = POST.bloom * (1 - 0.35 * this.gather);
      this.sky.uniforms.uNight.value = lerp(n0, 1, ease.glide(clamp(q * 1.15)));
    }, ease.linear);
    return { chakra: true };
  }

  exit() {
    this.gathering = false; this.gather = 0;
    this.sky.uniforms.uNight.value = 0;
    Object.assign(this.post, POST);
  }

  resize(w, h) { this.w = w; this.h = h; super.resize(w, h); }
}

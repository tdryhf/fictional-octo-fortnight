// BACKDROPS: full-screen pictures behind a skit (kitchen, hall, classroom...).
// The pictures arrive on the morning of the show: list them in src/content.js -> backdrops.skit1 /
// skit2 and put the files in public/media/backdrops/. One click per picture. An empty list skips
// the slide entirely. Emergency: drag a picture onto the window while a backdrop slide is up.
//
// Motion: the previous slide's frame flips away tile by tile (a departures board); then, like stage
// scenery on a fly system, each picture drops in from above on two ropes with a pulley's whirr,
// swings a little and settles, while the one before is hauled up out of sight. A slow push-in
// (Ken Burns) keeps every picture alive, under a warm stage-light pool and, now and then, a soft
// light gliding across, as if a lamp moved on the rig.
// The picture is never cropped badly: it covers the screen, centred.
import * as THREE from 'three';
import { Section } from '../../core/section.js';
import { clamp, lerp, smooth, ease, invLerp } from '../../core/util.js';
import { Shatter } from '../_shared/shatter.js';
import { Cine } from '../_shared/cine.js';

const SHOT = typeof location !== 'undefined' && new URLSearchParams(location.search).has('shot');
const FS = /* glsl */`
uniform sampler2D tMap; uniform float uOp, uImgAspect, uScreenAspect, uZoom, uDim, uEdge, uT;
varying vec2 vUv;
void main(){
  vec2 uv = vUv - 0.5;
  // cover-fit
  if (uImgAspect > uScreenAspect) uv.x *= uScreenAspect/uImgAspect; else uv.y *= uImgAspect/uScreenAspect;
  uv = uv/uZoom + 0.5;
  vec3 c = texture2D(tMap, uv).rgb*(1.0 - uDim);
  // stage light: a warm pool from the rig above centre stage, the sides and floor a touch darker
  vec2 q = vUv - vec2(0.5, 0.72); float pool = exp(-(q.x*q.x*2.4 + q.y*q.y*2.0));
  c *= mix(0.84, 1.04, pool) * mix(vec3(1.0), vec3(1.04, 1.0, 0.93), pool*0.6);
  // now and then a soft light glides across, as if a lamp moved on the rig
  float s = fract(uT/17.0)*1.9 - 0.45;
  float b = (vUv.x*0.8 + vUv.y*0.35 - s)*5.0;
  c += vec3(1.0, 0.86, 0.66)*exp(-b*b)*0.045;
  vec2 e = min(vUv, 1.0 - vUv); float edge = 1.0 - smoothstep(0.0, 0.006, min(e.x, e.y));
  c += vec3(1.0, 0.95, 0.9)*edge*uEdge;
  gl_FragColor = vec4(c*uOp, uOp);
}`;
const VS = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position, 1.0); }';

export function makeBackdrop(key, title) {
  return class Backdrop extends Section {
    static id = 'backdrop-' + key;
    static title = title;
    constructor(ctx) {
      super(ctx);
      this.post = { bloom: 0, toneMap: 0, vignette: 0.12, grain: 0.02, exposure: 1, saturation: 1 };
      this.camera = new THREE.PerspectiveCamera(40, ctx.size.aspect, 0.05, 200);
      this.camera.position.set(0, 0, 10); this.scene.add(this.camera);
      this.scene.background = new THREE.Color(0);
      this.cards = []; this.cur = 0; this.changeT = -99; this.prev = -1;
      this.active = false;
      addEventListener('dragover', (e) => { if (this.active) e.preventDefault(); });
      addEventListener('drop', (e) => {
        if (!this.active) return; e.preventDefault();
        const files = [...(e.dataTransfer?.files || [])].filter((f) => /^image\//.test(f.type));
        files.forEach((f) => this.addImage(URL.createObjectURL(f)).then(() => { this.steps = Math.max(1, this.cards.length); }));
      });
    }
    async load() {
      const list = (this.ctx.content.backdrops && this.ctx.content.backdrops[key]) || [];
      for (const src of list) await this.addImage(src).catch(() => console.warn('backdrop missing', src));
      this.steps = Math.max(1, this.cards.length);
      if (!this.cards.length) this.failed = true;          // nothing to show: the show skips this slide
      this.shatter = new Shatter(this.camera, { cols: 24, rows: 14 });
      this.cine = new Cine(this.ctx.audio, this.constructor.id, { wet: 0.25 });
    }
    addImage(src) {
      return new Promise((res, rej) => {
        new THREE.TextureLoader().load(src, (tex) => {
          tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8;
          const u = { tMap: { value: tex }, uOp: { value: 0 }, uImgAspect: { value: tex.image.width / tex.image.height }, uScreenAspect: { value: 16 / 9 }, uZoom: { value: 1 }, uDim: { value: 0 }, uEdge: { value: 0 }, uT: { value: 0 } };
          const m = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), new THREE.ShaderMaterial({ uniforms: u, vertexShader: VS, fragmentShader: FS, transparent: true, depthWrite: false }));
          m.visible = false; m.frustumCulled = false; this.scene.add(m);
          // two fly lines from the top edge up out of frame (children, so they move with the card)
          const rope = new THREE.MeshBasicMaterial({ color: 0x8a8378, transparent: true, opacity: 0, depthWrite: false });
          for (const x of [-0.3, 0.3]) {
            const l = new THREE.Mesh(new THREE.PlaneGeometry(0.0025, 1.4), rope);
            l.position.set(x, 0.5 + 0.7, -0.001); l.frustumCulled = false; l.renderOrder = 3; m.add(l);
          }
          this.cards.push({ m, u, rope }); this.failed = false; res();
        }, undefined, rej);
      });
    }
    get sound() { return !SHOT && this.ctx.audio.ac.state === 'running'; }
    enter(from) {
      this.active = true; this.el.style.display = '';
      this.ctx.audio.bus(this.constructor.id).gain.value = 1;
      this.cur = 0; this.prev = -1; this.changeT = this.time;
      const had = this.shatter.start(this.ctx.renderer, from && from.tex, { mode: 'peel', origin: [0.5, 0.5], dur: 1.5 });
      this.inDelay = had ? 0.35 : 0;
      if (this.sound) { this.cine.whoosh(0, 1.2, -0.5, 0.5, 0.35); this.cine.pulley?.(this.inDelay, 1.1, 0.28, false); }
    }
    setStep(i, instant = false) {
      this.step = i;
      const n = clamp(i, 0, this.cards.length - 1);
      if (instant) { this.prev = -1; this.cur = n; this.changeT = this.time - 5; this.inDelay = 0; this.shatter.finish(); return; }
      this.prev = this.cur; this.cur = n; this.changeT = this.time; this.inDelay = 0;
      if (this.sound) { this.cine.pulley?.(0, 1.3, 0.28, true); this.cine.pulley?.(0.25, 1.1, 0.24, false); this.cine.impact(1.25, 0.22); }
    }
    hurry() { if (this.time - this.changeT < 1.6) { this.changeT = this.time - 3; this.shatter.finish(); return true; } return false; }
    update(t, dt) {
      this.shatter.update(dt);
      const D = 10, H = 2 * D * Math.tan(THREE.MathUtils.degToRad(20)), W = H * this.camera.aspect;
      const since = t - this.changeT;
      const kd = clamp((since - this.inDelay - (this.prev >= 0 ? 0.25 : 0)) / 1.6);   // the new drop
      const ku = ease.silk(clamp(since / 1.3));                                        // the old one hauled up
      const fall = 1 - Math.pow(1 - kd, 3);                                            // fast, then braking
      this.cards.forEach((c, i) => {
        const on = i === this.cur, was = i === this.prev;
        c.m.visible = on || (was && ku < 1);
        c.u.uScreenAspect.value = this.camera.aspect; c.u.uT.value = since;
        c.m.scale.set(W * 1.002, H * 1.002, 1);
        if (on) {
          // drops from above on its lines, swings a touch and settles; the lines fly out once it is down
          const swing = Math.sin(kd * 11) * Math.pow(1 - kd, 2);
          c.m.position.set(0, H * 1.12 * (1 - fall) - swing * 0.05, 0);
          c.m.rotation.set(0, 0, swing * 0.02);
          c.u.uOp.value = 1; c.u.uEdge.value = 0; c.u.uDim.value = (1 - kd) * 0.25;
          c.rope.opacity = 0.85 * (1 - smooth(invLerp(0.85, 1, kd)));
          c.u.uZoom.value = 1.0 + 0.04 * smooth(invLerp(0, 30, since));   // slow push-in
          c.m.renderOrder = 2;
        } else if (was) {
          c.m.position.set(0, H * 1.15 * ku, -0.02); c.m.rotation.set(0, 0, 0);
          c.u.uOp.value = 1; c.u.uDim.value = ku * 0.5; c.u.uEdge.value = 0; c.rope.opacity = 0.85 * (1 - ku);
          c.m.renderOrder = 1;
        }
      });
      this.camera.position.set(Math.sin(t * 0.1) * 0.05, Math.cos(t * 0.08) * 0.03, 10);
      this.camera.lookAt(0, 0, 0);
    }
    async leave() {
      await this.ctx.anim(0.5, (k) => { this.post.exposure = 1 - k * 0.15; });
      return null;
    }
    exit() { this.active = false; this.post.exposure = 1; this.el.style.display = 'none'; }
    resize(w, h) { super.resize(w, h); this.shatter?.fit(); }
  };
}

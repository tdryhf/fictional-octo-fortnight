// 1 · Title: the shadow-play loop, untouched, full screen with its own soundtrack.
// Four children on a stage; their wall shadows are the old stereotypes until a blade of light sweeps
// across and turns them into glass versions of who they really are, then back. 12 s, seamless.
// Its leave() tells the film where to cut the stage open: on the loop's own blade if it's on screen.
import * as THREE from 'three';
import { Section } from '../../core/section.js';
import { ease } from '../../core/util.js';
import { Plate, SHOT, cover, fsQuad, VERT_FS, busUp } from './lib.js';
import { bladeAt } from './blade.js';

const FPS = 30, FRAMES = 360;

export default class Title extends Section {
  static id = 'title';
  static title = 'Title';

  constructor(ctx) {
    super(ctx);
    this.steps = 1;
    this.post = { bloom: 0, toneMap: 0, vignette: 0, grain: 0.012 };
    this.plate = new Plate(ctx, 'media/title/title-shadow.mp4', 'title', { loop: true });
    this.mat = new THREE.ShaderMaterial({
      uniforms: { tVid: { value: this.plate.tex }, uCover: { value: new THREE.Vector4(1, 1, 0, 0) }, uScale: { value: 1 }, uLift: { value: 1 } },
      vertexShader: VERT_FS,
      fragmentShader: /* glsl */`
        uniform sampler2D tVid; uniform vec4 uCover; uniform float uScale, uLift; varying vec2 vUv;
        vec3 lin(vec3 c){ return mix(c / 12.92, pow((c + .055) / 1.055, vec3(2.4)), step(.04045, c)); }
        void main(){
          vec2 uv = (vUv - .5) / uScale + .5;
          uv = uv * uCover.xy + uCover.zw;
          gl_FragColor = vec4(lin(texture2D(tVid, uv).rgb) * uLift, 1.);
        }`,
      depthTest: false, depthWrite: false,
    });
    this.scene.add(fsQuad(this.mat));
  }

  async load() { await this.plate.ready; }

  resize(w, h) { super.resize(w, h); cover(this.plate.aspect, w / h, this.mat.uniforms.uCover.value); }

  enter(from) {
    busUp(this.ctx, 'title');
    this.resize(this.ctx.size.w, this.ctx.size.h);
    const u = this.mat.uniforms;
    this.plate.play(0);
    if (!this._shown) {
      // first appearance after the start screen: rise out of black and settle
      u.uLift.value = 0;
      this.ctx.anim(1.8, (p) => { u.uLift.value = p; }, ease.silk);
      this.ctx.anim(3.2, (p) => { u.uScale.value = 1.035 - 0.035 * p; }, ease.glide);
    } else { u.uLift.value = 1; u.uScale.value = 1; }
    this._shown = true;
  }

  update(t) { this.plate.seek(t); }
  shotSync() { return this.plate.settle(); }

  /** Video-uv x to screen-uv x, through the cover fit and the settle zoom. */
  toScreenX(x) {
    const c = this.mat.uniforms.uCover.value, s = this.mat.uniforms.uScale.value;
    return ((x - c.z) / c.x - 0.5) * s + 0.5;
  }

  /** Where the loop's blade is on screen right now (screen uv), or null. */
  bladeX() {
    const i = Math.round((this.plate.video.currentTime || 0) * FPS) % FRAMES;
    const x = bladeAt(i);
    return x === null ? null : this.toScreenX(x);
  }

  async leave() {
    // No outgoing move of our own: the film's entry cuts this very frame open.
    // If the blade is crossing the middle of the stage the cut happens on it; otherwise at the centre.
    const b = this.bladeX();
    const onBlade = b !== null && b > 0.16 && b < 0.84;
    // bladeX: where the loop's own line is in this frame (null if none), so the film can paint it out when it cuts elsewhere
    return { gateX: onBlade ? b : 0.5, onBlade, bladeX: b, videoTime: this.plate.video.currentTime };
  }

  exit() {
    this.ctx.audio.fade('title', 0, 1.4);
    const v = this.plate.video;
    if (SHOT) { v.pause(); return; }
    setTimeout(() => { if (this.ctx.show.cur !== this) v.pause(); }, 1600);
  }
}

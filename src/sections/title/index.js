// 1 · Title: the bronze letterpress loop, untouched, full screen with its own soundtrack.
// Its leave() hands the film the paper strip's exact bounds for the frame on screen.
import * as THREE from 'three';
import { Section } from '../../core/section.js';
import { ease, clamp } from '../../core/util.js';
import { Plate, SHOT, cover, fsQuad, VERT_FS, busUp } from './lib.js';
import { STRIP } from './strip.js';

export default class Title extends Section {
  static id = 'title';
  static title = 'Title';

  constructor(ctx) {
    super(ctx);
    this.steps = 1;
    this.post = { bloom: 0, toneMap: 0, vignette: 0, grain: 0.012 };
    this.plate = new Plate(ctx, 'media/title/title-loop-hq.mp4', 'title', { loop: true });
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

  /** The strip's bounds [x0, x1, y0, y1] (screen uv, y up) for the frame on screen now. */
  stripRect() {
    const i = clamp(Math.round((this.plate.video.currentTime || 0) * 30), 0, STRIP.length - 1);
    const [x0, x1, y0, y1] = STRIP[i];
    const c = this.mat.uniforms.uCover.value, s = this.mat.uniforms.uScale.value;
    const sx = (x) => ((x - c.z) / c.x - 0.5) * s + 0.5, sy = (y) => ((y - c.w) / c.y - 0.5) * s + 0.5;
    return [sx(x0), sx(x1), sy(y0), sy(y1)];
  }

  async leave() {
    // No outgoing move of our own: the film's entry tears this very frame.
    return { strip: this.stripRect(), videoTime: this.plate.video.currentTime };
  }

  exit() {
    this.ctx.audio.fade('title', 0, 1.1);
    const v = this.plate.video;
    if (SHOT) { v.pause(); return; }
    setTimeout(() => { if (this.ctx.show.cur !== this) v.pause(); }, 1300);
  }
}

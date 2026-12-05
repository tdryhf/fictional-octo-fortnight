// Small helpers shared by task 4's three sections (dance, thanks, anthem).
// DOM text is driven from update(), not CSS transitions, so screenshots stay deterministic
// and every reveal uses the same silky arrival as the WebGL.
import { damp } from '../../core/util.js';

export class Reveal {
  /** el: element to reveal. y: rise distance in vh. blur: px at hidden. k: 1/seconds. */
  constructor(el, { y = 2.2, blur = 8, k = 2.4, scale = 0 } = {}) {
    this.el = el; this.v = 0; this.t = 0; this.y = y; this.blur = blur; this.k = k; this.scale = scale;
    this.last = -1; this.apply();
  }
  set(on, instant = false) { this.t = on ? 1 : 0; if (instant) { this.v = this.t; this.apply(); } }
  update(dt) {
    if (this.v === this.t) return;
    this.v = damp(this.v, this.t, this.k * (this.t < this.v ? 1.6 : 1), dt);
    if (Math.abs(this.v - this.t) < 0.002) this.v = this.t;
    this.apply();
  }
  apply() {
    const v = this.v;
    if (Math.abs(v - this.last) < 0.0015 && v !== 0 && v !== 1) return;
    this.last = v;
    const s = this.el.style;
    // opacity eases in a touch later than the move, so words settle as they appear
    s.opacity = (v * v * (3 - 2 * v)).toFixed(3);
    s.visibility = v <= 0.001 ? 'hidden' : 'visible';
    const sc = this.scale ? ` scale(${(1 + this.scale * (1 - v)).toFixed(4)})` : '';
    s.transform = v >= 1 ? (this.scale ? 'none' : 'none') : `translate3d(0, ${((1 - v) * this.y).toFixed(3)}vh, 0)${sc}`;
    s.filter = v >= 0.995 ? 'none' : `blur(${((1 - v) * this.blur).toFixed(2)}px)`;
  }
}

/** Fragment shader for a full-screen quad showing the previous section's last frame (seams). */
export const FROM_FRAG = /* glsl */`
  uniform sampler2D tPrev; uniform float uMix; varying vec2 vUv;
  void main(){
    vec3 c = texture2D(tPrev, vUv).rgb;
    c = mix(c / 12.92, pow((c + 0.055) / 1.055, vec3(2.4)), step(0.04045, c));
    gl_FragColor = vec4(c, uMix);
  }`;

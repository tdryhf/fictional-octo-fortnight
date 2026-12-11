// Placeholder used until a section's owner lands the real one. Shows the previous frame
// dissolving into the section's name, so the hand-off path is exercised end to end.
import * as THREE from 'three';
import { Section } from '../core/section.js';
import { screenQuad } from '../core/util.js';

export function stub(id, title, steps = 1) {
  return class Stub extends Section {
    static id = id; static title = title;
    constructor(ctx) {
      super(ctx);
      this.steps = steps; this.post = { bloom: 0, toneMap: 0 };
      this.camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
      this.mat = new THREE.ShaderMaterial({
        uniforms: { tPrev: { value: null }, uMix: { value: 1 }, uHas: { value: 0 } },
        vertexShader: 'varying vec2 vUv; void main(){vUv=uv; gl_Position=vec4(position.xy,0.,1.);}',
        fragmentShader: `uniform sampler2D tPrev; uniform float uMix,uHas; varying vec2 vUv;
          void main(){ vec3 p = uHas>0.5 ? texture2D(tPrev,vUv).rgb : vec3(0.);
            vec3 bg = vec3(0.045,0.035,0.028)*(1.2-length(vUv-.5));
            gl_FragColor=vec4(mix(bg,p,uMix),1.);}`,
      });
      this.mat.toneMapped = false;
      this.scene.add(screenQuad(this.mat));
      this.el.innerHTML = `<div style="position:absolute;inset:0;display:grid;place-items:center;text-align:center">
        <div><div style="font:700 13px var(--mono);letter-spacing:.4em;color:var(--bronze)">SECTION IN PROGRESS</div>
        <div style="font:900 72px var(--serif);color:#fff3dc;margin-top:.2em">${title}</div>
        <div class="stub-step" style="font:300 18px var(--sans);color:var(--mute);margin-top:1em"></div></div></div>`;
    }
    enter(from) {
      this.mat.uniforms.uHas.value = from && from.tex ? 1 : 0;
      this.mat.uniforms.tPrev.value = from && from.tex;
      this.ctx.anim(1.2, (p) => { this.mat.uniforms.uMix.value = 1 - p; });
      this.setStep(0, true);
    }
    setStep(i) { this.step = i; this.el.querySelector('.stub-step').textContent = `step ${i + 1} of ${this.steps}`; }
  };
}

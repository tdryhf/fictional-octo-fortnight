// Post-processing chain shared by every section: render -> bloom -> grade (tone map, sRGB,
// vignette, grain, blackout). Each section sets `section.post` to tune it. Owned by the integrator.
import * as THREE from 'three';
import { EffectComposer } from 'three/examples/jsm/postprocessing/EffectComposer.js';
import { RenderPass } from 'three/examples/jsm/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { ShaderPass } from 'three/examples/jsm/postprocessing/ShaderPass.js';

export const POST_DEFAULTS = {
  bloom: 0.55,       // UnrealBloom strength (0 disables the pass)
  bloomRadius: 0.55,
  bloomThreshold: 0.82,
  exposure: 1.0,
  toneMap: 1,        // 1 = ACES filmic (3D scenes), 0 = none (video / flat colour must stay faithful)
  vignette: 0.28,
  grain: 0.035,
  saturation: 1.0,
};

const GradeShader = {
  uniforms: {
    tDiffuse: { value: null }, uExposure: { value: 1 }, uToneMap: { value: 1 }, uVignette: { value: 0.28 },
    uGrain: { value: 0.035 }, uTime: { value: 0 }, uFade: { value: 0 }, uSat: { value: 1 }, uRes: { value: new THREE.Vector2(1, 1) },
  },
  vertexShader: `varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,
  fragmentShader: /* glsl */`
    uniform sampler2D tDiffuse; uniform float uExposure,uToneMap,uVignette,uGrain,uTime,uFade,uSat; uniform vec2 uRes;
    varying vec2 vUv;
    vec3 aces(vec3 x){ // ACES fitted (Narkowicz)
      x*=0.6; return clamp((x*(2.51*x+0.03))/(x*(2.43*x+0.59)+0.14),0.,1.); }
    vec3 toSRGB(vec3 c){ return mix(c*12.92, 1.055*pow(c,vec3(1./2.4))-0.055, step(0.0031308,c)); }
    float hash(vec2 p){ p=fract(p*vec2(443.897,441.423)); p+=dot(p,p.yx+19.19); return fract((p.x+p.y)*p.x); }
    void main(){
      vec3 c = texture2D(tDiffuse, vUv).rgb * uExposure;
      c = mix(c, aces(c), uToneMap);
      float l = dot(c, vec3(0.2126,0.7152,0.0722)); c = mix(vec3(l), c, uSat);
      c = toSRGB(clamp(c,0.,1.));
      vec2 q = vUv-0.5; q.x *= uRes.x/uRes.y; float v = smoothstep(1.05, 0.25, length(q));
      c *= mix(1.0, v, uVignette);
      float g = hash(vUv*uRes + fract(uTime*7.13)*917.0) - 0.5;
      c += g * uGrain * (1.0 - l*0.5);
      c *= 1.0 - uFade;
      gl_FragColor = vec4(c, 1.0);
    }`,
};

export class Post {
  constructor(renderer) {
    this.renderer = renderer;
    const size = renderer.getSize(new THREE.Vector2());
    const rt = new THREE.WebGLRenderTarget(size.x, size.y, { type: THREE.HalfFloatType, samples: 4 });
    this.composer = new EffectComposer(renderer, rt);
    this.renderPass = new RenderPass(new THREE.Scene(), new THREE.PerspectiveCamera());
    this.bloom = new UnrealBloomPass(new THREE.Vector2(size.x / 2, size.y / 2), 0.5, 0.5, 0.85);
    this.grade = new ShaderPass(GradeShader);
    this.composer.addPass(this.renderPass); this.composer.addPass(this.bloom); this.composer.addPass(this.grade);
    this.fade = 0;      // global blackout 0..1, driven by the show (B key, start screen)
    this.noBloom = false; // set when bloom's shaders won't build on this GPU
    this.direct = false;  // set when the grade shader won't build: draw the scene straight to the screen
  }
  /** Fall back gracefully when one of our own passes can't run on this GPU (a black screen is the worst case). */
  checkBroken(broken) {
    const b = this.bloom;
    const bloomMats = [b.materialHighPassFilter, b.compositeMaterial, b.blendMaterial, b.copyMaterial, ...(b.separableBlurMaterials || [])].filter(Boolean);
    if (!this.noBloom && bloomMats.some(broken)) { this.noBloom = true; console.warn('bloom is off: its shader failed on this GPU'); }
    if (!this.direct && broken(this.grade.material)) { this.direct = true; console.warn('grading is off: its shader failed on this GPU'); }
  }
  setSize(w, h) {
    this.composer.setSize(w, h);
    this.bloom.setSize(Math.ceil(w / 2), Math.ceil(h / 2));
    this.grade.uniforms.uRes.value.set(w, h);
  }
  render(section, time) {
    const p = { ...POST_DEFAULTS, ...(section.post || {}) };
    if (this.direct) return this.renderDirect(section, p);
    this.renderPass.scene = section.scene; this.renderPass.camera = section.camera;
    this.bloom.enabled = p.bloom > 0.001 && !this.noBloom && !this.lowPower;   // lowPower: L key
    this.bloom.strength = p.bloom; this.bloom.radius = p.bloomRadius; this.bloom.threshold = p.bloomThreshold;
    const u = this.grade.uniforms;
    u.uExposure.value = p.exposure; u.uToneMap.value = p.toneMap; u.uVignette.value = p.vignette;
    u.uGrain.value = p.grain; u.uSat.value = p.saturation; u.uTime.value = time;
    u.uFade.value = Math.min(1, this.fade + (p.fade || 0));
    this.composer.render();
  }
  renderDirect(section, p) {
    const r = this.renderer;
    r.setRenderTarget(null);
    if (Math.min(1, this.fade + (p.fade || 0)) > 0.98) { r.setClearColor(0x000000, 1); r.clear(); return; }
    const tm = r.toneMapping, ex = r.toneMappingExposure;
    r.toneMapping = p.toneMap ? THREE.ACESFilmicToneMapping : THREE.NoToneMapping; r.toneMappingExposure = p.exposure;
    try { r.render(section.scene, section.camera); } finally { r.toneMapping = tm; r.toneMappingExposure = ex; }
  }
}

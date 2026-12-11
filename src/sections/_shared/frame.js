// HeldFrame: plumbing only. It holds the previous slide's last frame (from.tex) on a plane that
// exactly fills the camera's view, so frame 0 of a seam is identical to what the hall just saw.
// It does NOT animate anything: every section writes its own fragment shader and drives its own
// uniforms, so each seam is built for its page (see CONTRACT.md -> Seams).
//
//   const f = new HeldFrame(camera, MY_FS, { uK: { value: 0 } });
//   f.hold(renderer, from.tex)  -> true if there was a frame
//   each frame: f.fit(); set f.u.* ; f.release() when done.
// The plane hangs off a pivot at the BOTTOM edge of the view (f.pivot), so a section can tip the
// whole frame backwards onto a floor; with the pivot untouched it simply covers the screen.
// Uniforms always present: tPrev, uAspect, uView (drawing-buffer pixels).
// Output premultiplied colour: the frame is blended One / OneMinusSrcAlpha over the scene.
import * as THREE from 'three';

const VS = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position, 1.0); }';

export class HeldFrame {
  constructor(camera, fragmentShader, uniforms = {}, { D = 4, renderOrder = 999, segments = 1, vertexShader = VS } = {}) {
    this.camera = camera; this.D = D;
    this.u = { tPrev: { value: null }, uAspect: { value: 16 / 9 }, uView: { value: new THREE.Vector2(1920, 1080) }, ...uniforms };
    this.mat = new THREE.ShaderMaterial({ uniforms: this.u, vertexShader, fragmentShader, transparent: true, depthTest: false, depthWrite: false,
      toneMapped: false, blending: THREE.CustomBlending, blendSrc: THREE.OneFactor, blendDst: THREE.OneMinusSrcAlphaFactor, side: THREE.DoubleSide });
    const g = new THREE.PlaneGeometry(1, 1, segments, segments); g.translate(0, 0.5, 0);      // origin on the bottom edge
    this.mesh = new THREE.Mesh(g, this.mat); this.mesh.frustumCulled = false; this.mesh.renderOrder = renderOrder;
    this.pivot = new THREE.Group(); this.pivot.add(this.mesh); this.pivot.visible = false;
    camera.add(this.pivot);
    this.copy = null; this.active = false;
  }
  /** Keep our own copy: from.tex is overwritten at the next hand-off. */
  hold(renderer, tex) {
    if (!tex) { this.release(); return false; }
    const img = tex.image || {}; const w = img.width || 1920, h = img.height || 1080;
    if (!this.copy || this.copy.width !== w || this.copy.height !== h) {
      this.copy?.dispose();
      this.copy = new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, depthBuffer: false });
      this.cs = new THREE.Scene(); this.cc = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
      this.cm = new THREE.ShaderMaterial({ uniforms: { t: { value: null } }, depthTest: false, depthWrite: false,
        vertexShader: 'varying vec2 vUv; void main(){ vUv=uv; gl_Position=vec4(position.xy,0.,1.); }',
        fragmentShader: 'uniform sampler2D t; varying vec2 vUv; void main(){ gl_FragColor=texture2D(t,vUv); }' });
      const q = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), this.cm); q.frustumCulled = false; this.cs.add(q);
    }
    this.cm.uniforms.t.value = tex;
    const prev = renderer.getRenderTarget(); renderer.setRenderTarget(this.copy); renderer.render(this.cs, this.cc); renderer.setRenderTarget(prev);
    this.u.tPrev.value = this.copy.texture; this.u.uView.value.set(w, h);
    this.pivot.rotation.set(0, 0, 0); this.pivot.visible = true; this.active = true;
    this.fit();
    return true;
  }
  /** Size the plane to the camera's view at distance D (call every frame: fov and aspect move). */
  fit() {
    const c = this.camera, D = this.D;
    const h = 2 * D * Math.tan(THREE.MathUtils.degToRad(c.fov / 2)), w = h * c.aspect;
    this.pivot.position.set(0, -h / 2, -D);
    this.mesh.scale.set(w * 1.002, h * 1.002, 1);
    this.u.uAspect.value = c.aspect;
    this.w = w; this.h = h;
  }
  release() { this.pivot.visible = false; this.active = false; }
}

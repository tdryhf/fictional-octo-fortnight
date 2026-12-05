// 2 · Short film "Built Different".
// Entry seam: the title's paper strip lifts off the page, rips open from the centre (where the title's
// light crack crosses it), its two halves swing apart like shutters, and we fly through the slot
// into the film. Plays once, then holds its last frame with a slow push-in until the next click.
import * as THREE from 'three';
import { Section } from '../../core/section.js';
import { ease, clamp, smooth, invLerp, lerp } from '../../core/util.js';
import { Plate, Sfx, SHOT, url, cover, fsQuad, VERT_FS, NOISE, busUp } from '../title/lib.js';

const SEAM = { lift: [0, 0.7], tear: [0.55, 1.1], open: [0.85, 2.1], fly: [1.25, 2.85], filmAt: 0.6, end: 2.85 };
const FALLBACK_STRIP = [0.25, 0.75, 0.15, 0.24];
const FOV = 40, DIST = 1 / Math.tan(THREE.MathUtils.degToRad(FOV / 2)); // camera distance so screen height = 2 units

const TEAR_GLSL = /* glsl */`
  ${NOISE}
  uniform vec4 uRect; uniform float uTearX;
  // the rip line, in screen uv (y up): wanders around the strip's middle
  float tearY(float x){
    float h = uRect.w - uRect.z;
    float n = fbm(vec2(x * 38., 3.7)) - .5;
    float fine = vnoise(vec2(x * 420., 9.1)) - .5;
    return mix(uRect.z, uRect.w, .5) + h * (.34 * n + .05 * fine);
  }
`;

export default class Film extends Section {
  static id = 'film';
  static title = 'Short Film';

  constructor(ctx) {
    super(ctx);
    this.steps = 1;
    this.post = { bloom: 0, bloomThreshold: 1.05, bloomRadius: 0.4, toneMap: 0, vignette: 0, grain: 0.02 };
    this.plate = new Plate(ctx, 'media/film/film-hd.mp4', 'film', { loop: false });
    this.sfx = new Sfx(ctx, 'film-fx');
    this.camera = new THREE.PerspectiveCamera(FOV, ctx.size.aspect, 0.01, 50);
    this.camera.position.set(0, 0, DIST);

    const rect = new THREE.Vector4(...FALLBACK_STRIP);
    this.U = {
      tPrev: { value: null }, tFilm: { value: this.plate.tex }, tStill: { value: null },
      uRect: { value: rect }, uTearX: { value: 0.5 },
      uFilmCover: { value: new THREE.Vector4(1, 1, 0, 0) },
      uHasPrev: { value: 0 }, uDim: { value: 1 }, uBlur: { value: 0 }, uZoom: { value: 1 }, uZoomVel: { value: 0 },
      uRc: { value: new THREE.Vector2(0.5, 0.2) }, uWc: { value: new THREE.Vector2(0.5, 0.2) },
      uFilmScale: { value: 1 }, uHole: { value: 0 }, uLift: { value: 0 }, uLight: { value: 0 },
      uStill: { value: 0 }, uFade: { value: 1 }, uAsp: { value: ctx.size.aspect }, uTime: { value: 0 },
      uTear: { value: 0 }, uOpen: { value: 0 }, uCurl: { value: 0 },
    };

    // --- background: the title frame (dimmed, receding, then flown through) with the film behind the slot
    this.bgMat = new THREE.ShaderMaterial({
      uniforms: this.U, vertexShader: VERT_FS, depthTest: false, depthWrite: false,
      fragmentShader: /* glsl */`
        ${TEAR_GLSL}
        uniform sampler2D tPrev, tFilm, tStill; uniform vec4 uFilmCover;
        uniform float uHasPrev, uDim, uBlur, uZoom, uZoomVel, uFilmScale, uHole, uLift, uLight, uStill, uFade, uAsp, uTime;
        uniform vec2 uRc, uWc;
        varying vec2 vUv;
        vec3 lin(vec3 c){ return mix(c / 12.92, pow((c + .055) / 1.055, vec3(2.4)), step(.04045, c)); }
        vec3 film(vec2 p){
          vec2 q = .5 + (p - uWc) / uFilmScale;
          vec2 uv = clamp(q, .001, .999) * uFilmCover.xy + uFilmCover.zw;
          vec3 c = lin(texture2D(tFilm, uv).rgb);
          if (uStill > 0.) c = mix(c, texture2D(tStill, uv).rgb, uStill);
          return c;
        }
        vec3 prev(vec2 uv){
          vec3 c = texture2D(tPrev, uv).rgb;
          if (uBlur > 0.) {
            vec2 r = vec2(uBlur * .0035 / uAsp, uBlur * .0035);
            c = c * .2 + .1 * (texture2D(tPrev, uv + r * vec2(1, 0)).rgb + texture2D(tPrev, uv - r * vec2(1, 0)).rgb
              + texture2D(tPrev, uv + r * vec2(0, 1)).rgb + texture2D(tPrev, uv - r * vec2(0, 1)).rgb
              + texture2D(tPrev, uv + r * vec2(.7, .7)).rgb + texture2D(tPrev, uv - r * vec2(.7, .7)).rgb
              + texture2D(tPrev, uv + r * vec2(.7, -.7)).rgb + texture2D(tPrev, uv - r * vec2(.7, -.7)).rgb);
          }
          return c;
        }
        float rectSd(vec2 p, vec4 r){ // signed distance (uv units, aspect-corrected x) to a rect, <0 inside
          vec2 c = vec2(r.x + r.y, r.z + r.w) * .5, h = vec2(r.y - r.x, r.w - r.z) * .5;
          vec2 d = abs(p - c) - h; d.x *= uAsp;
          return length(max(d, 0.)) + min(max(d.x, d.y), 0.);
        }
        void main(){
          vec2 p = vUv;
          if (uHasPrev < .5) { gl_FragColor = vec4(film(p) * uFade, 1.); return; }
          // where this pixel lands on the (zoomed) title page
          vec2 b = uRc + (p - uWc) / uZoom;
          float sd = rectSd(b, uRect);
          // the slot: the strip's own footprint, ragged like the paper it was
          float edge = abs(sd) < .03 ? (fbm(b * vec2(90., 160.)) - .5) * .004 : 0.;   // only near the slot
          float inside = 1. - smoothstep(-.0015, .0015, sd + edge + .003);
          vec3 col;
          // page, with motion blur toward the slot while flying through it
          vec3 page;
          float mb = clamp(uZoomVel * .012, 0., .035);
          if (mb < .002) page = prev(b);
          else { page = vec3(0.); for (int i = 0; i < 8; i++) { float k = (float(i) + hash12(p * 731.)) / 8.; page += texture2D(tPrev, mix(b, uRc, k * mb)).rgb; } page /= 8.; }
          page *= uDim;
          // soft shadow of the lifted strip
          float sh = uLift * .62 * (1. - smoothstep(-.004, .028, rectSd(b + vec2(-.002, .013), uRect)));
          page *= 1. - sh;
          // warm light spilling out of the slot onto the page
          // only where the rip is open: a narrow band around the strip's midline
          float gap = exp(-abs(b.y - mix(uRect.z, uRect.w, .5)) * 60.) * smoothstep(.02, -.01, sd);
          float spill = uLight * uHole * (exp(-max(sd, 0.) * 70.) * .5 + gap * .4);
          page += spill * vec3(1., .78, .5) * .35;
          // what's in the slot: the film, dark at the start, with a soft inner shadow at the slot edges
          float inner = smoothstep(0., .012 * uZoom, -sd);
          vec3 f = film(p) * uHole * mix(.7, 1., inner);
          col = mix(page, f, inside);
          gl_FragColor = vec4(col * uFade, 1.);
        }`,
    });
    this.scene.add(fsQuad(this.bgMat, 0));

    // --- the two halves of the strip, real geometry so they can curl and catch light
    const geo = new THREE.PlaneGeometry(1, 1, 160, 40);
    this.halves = [1, -1].map((side) => {
      const mat = new THREE.ShaderMaterial({
        uniforms: { ...this.U, uSide: { value: side } },
        transparent: true, depthTest: false, depthWrite: false, side: THREE.DoubleSide,
        vertexShader: /* glsl */`
          ${TEAR_GLSL}
          uniform float uSide, uLift, uTear, uOpen, uCurl, uZoom, uAsp;
          uniform vec2 uRc, uWc;
          varying vec2 vUv0; varying vec3 vN; varying float vG; varying float vDepth;
          vec3 toWorld(vec2 uv){ return vec3((uv.x - .5) * 2. * uAsp, (uv.y - .5) * 2., 0.); }
          void main(){
            vec2 l = position.xy + .5;
            float h = uRect.w - uRect.z, w = uRect.y - uRect.x;
            float mx = .35 * h;
            vec2 uv = vec2(mix(uRect.x - .04 * w, uRect.y + .04 * w, l.x), mix(uRect.z - mx, uRect.w + mx, l.y));
            vUv0 = uv;
            // the rip runs out from uTearX; behind its front the halves may part
            float halfw = max(uTearX - uRect.x, uRect.y - uTearX) + .02;
            float front = uTear * halfw * 1.06;
            float g = 1. - smoothstep(front - .18 * halfw, front, abs(uv.x - uTearX));
            vG = g;
            float hinge = uSide > 0. ? uRect.w + mx : uRect.z - mx;
            float s = abs(hinge - uv.y) * 2.;                       // arc length from the hinge, world units
            float th0 = uOpen * g, k = uCurl * g + 1e-4;
            float phi = th0 + k * s;
            float dy = (sin(phi) - sin(th0)) / k, dz = (cos(th0) - cos(phi)) / k;
            vec3 P = toWorld(vec2(uv.x, hinge));
            P.y -= uSide * dy; P.z += dz;
            vN = normalize(vec3(0., uSide * sin(phi), cos(phi)));
            // lift: the strip rises off the page with a slight bow
            float xc = (uv.x - (uRect.x + uRect.y) * .5) / (w * .5);
            P.z += uLift * (.10 + .025 * (1. - xc * xc));
            P.y += uLift * .012;
            // fly-through: follow the page's zoom about the slot
            vec2 suv = vec2(P.x / (2. * uAsp) + .5, P.y * .5 + .5);
            suv = uWc + (suv - uRc) * uZoom;
            P = vec3((suv.x - .5) * 2. * uAsp, (suv.y - .5) * 2., P.z * uZoom);
            vDepth = P.z;
            gl_Position = projectionMatrix * modelViewMatrix * vec4(P, 1.);
          }`,
        fragmentShader: /* glsl */`
          ${TEAR_GLSL}
          uniform sampler2D tPrev; uniform float uSide, uLight, uFade, uTime;
          varying vec2 vUv0; varying vec3 vN; varying float vG; varying float vDepth;
          void main(){
            float h = uRect.w - uRect.z, w = uRect.y - uRect.x;
            // which side of the rip this fragment belongs to
            float d = (vUv0.y - tearY(vUv0.x)) * uSide;
            float fw = .07 * h * vG;                                 // width of the torn fibrous edge
            float hair = vnoise(vec2(vUv0.x * 2400., vUv0.y * 300.));
            if (d < -fw * .35 * hair) discard;
            // paper outline: solid in the middle, read from the frame near its ragged edges
            vec3 front = texture2D(tPrev, vUv0).rgb;
            float lum = dot(front, vec3(.2126, .7152, .0722));
            float warm = front.r - front.b;
            vec2 c = vec2((uRect.x + uRect.y) * .5, (uRect.z + uRect.w) * .5);
            vec2 q = abs(vUv0 - c) - vec2(w * .5 - .012, h * .5 - .25 * h);
            float core = step(max(q.x, q.y), 0.);
            float paper = max(core, smoothstep(.05, .14, lum) * smoothstep(.02, .08, warm));
            float a = paper;
            if (a < .02) discard;
            // fibres: the freshly torn edge is whiter and a little translucent
            float fib = (1. - smoothstep(0., fw + 1e-5, d)) * vG;
            vec3 N = normalize(gl_FrontFacing ? vN : -vN);
            vec3 L = normalize(vec3(-.35, .55, .76));
            float lam = max(dot(N, L), 0.), lam0 = .76;
            float shade = .3 + .7 * lam / lam0 + .25 * pow(max(dot(reflect(-L, N), vec3(0, 0, 1)), 0.), 18.);
            vec3 col;
            if (gl_FrontFacing) col = front * shade;
            else col = (vec3(.52, .43, .3) * .85 + front * .08) * shade;      // the back of the paper, faint print show-through
            col = mix(col, vec3(1., .95, .86) * (1.25 + .5 * uLight), fib * (.55 + .45 * hair));
            // the slot's light rims the curling paper
            col += uLight * vec3(1., .8, .55) * .35 * (1. - abs(N.z)) * vG;
            gl_FragColor = vec4(col * uFade, a * (1. - fib * .25 * hair));
          }`,
      });
      const m = new THREE.Mesh(geo, mat); m.frustumCulled = false; m.renderOrder = 2 + (side > 0 ? 0 : 1);
      this.scene.add(m);
      return m;
    });
    this.halves.forEach((m) => { m.visible = false; });

    this.still = new THREE.TextureLoader().load(url('media/film/film-last.jpg'), (t) => { t.colorSpace = THREE.SRGBColorSpace; });
    this.still.colorSpace = THREE.SRGBColorSpace;
    this.U.tStill.value = this.still;
    this.prevCopy = null;
  }

  async load() { await Promise.all([this.plate.ready, this.sfx.load({ tear: 'media/film/seam-tear.mp3' })]); }

  resize(w, h) {
    this.camera.aspect = w / h; this.camera.updateProjectionMatrix();
    this.U.uAsp.value = w / h;
    cover(this.plate.aspect, w / h, this.U.uFilmCover.value);
  }

  /** Keep our own copy of the title frame: the shared capture is reused at the next hand-off. */
  copyPrev(tex) {
    const r = this.ctx.renderer;
    const { width: w, height: h } = tex.image;
    if (!this.prevCopy || this.prevCopy.width !== w || this.prevCopy.height !== h) {
      this.prevCopy?.dispose();
      this.prevCopy = new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, depthBuffer: false });
      this.copyScene = new THREE.Scene();
      this.copyMat = new THREE.ShaderMaterial({ uniforms: { t: { value: null } }, vertexShader: VERT_FS,
        fragmentShader: 'uniform sampler2D t; varying vec2 vUv; void main(){ gl_FragColor = texture2D(t, vUv); }', depthTest: false });
      this.copyScene.add(fsQuad(this.copyMat));
    }
    this.copyMat.uniforms.t.value = tex;
    r.setRenderTarget(this.prevCopy); r.render(this.copyScene, this.camera); r.setRenderTarget(null);
    return this.prevCopy.texture;
  }

  enter(from) {
    const U = this.U;
    this.resize(this.ctx.size.w, this.ctx.size.h);
    this.seamT = null; this.endT = 0; this.ended = false; this.leaving = false;
    U.uStill.value = 0; U.uFilmScale.value = 1; U.uWc.value.set(0.5, 0.5); U.uZoom.value = 1; U.uZoomVel.value = 0;
    this.plate.video.currentTime = 0;
    this.plate.ended.then(() => { if (this.ctx.show.cur === this) this.ended = true; });
    busUp(this.ctx, 'film-fx');
    if (from && from.tex) {
      U.tPrev.value = this.copyPrev(from.tex);
      U.uHasPrev.value = 1; U.uFade.value = 1;
      const s = from.state && from.state.strip ? from.state.strip : FALLBACK_STRIP;
      U.uRect.value.set(...s);
      U.uTearX.value = 0.5;   // the title's light crack crosses the strip at the centre
      U.uRc.value.set((s[0] + s[1]) / 2, (s[2] + s[3]) / 2);
      U.uWc.value.copy(U.uRc.value);
      this.zEnd = 1.12 / (s[3] - s[2]);
      this.halves.forEach((m) => { m.visible = true; });
      this.ctx.audio.fade('film', 0, 0.02);
      this.seamT = 0;
      this.sfx.play('tear', { gain: 1 });
      this.filmStarted = false;
    } else {
      // dev jump / going back: the film from black
      U.uHasPrev.value = 0; U.uFade.value = 0;
      this.halves.forEach((m) => { m.visible = false; });
      busUp(this.ctx, 'film');
      this.plate.play(0); this.filmStarted = true; this.filmT0 = 0;
      this.ctx.anim(1.4, (p) => { U.uFade.value = p; }, ease.silk);
    }
  }

  seam(t) {
    const U = this.U, S = SEAM;
    const lift = ease.silk(invLerp(S.lift[0], S.lift[1], t));
    const tear = ease.expoOut(invLerp(S.tear[0], S.tear[1], t));
    const open = ease.glide(invLerp(S.open[0], S.open[1], t));
    const fly = invLerp(S.fly[0], S.fly[1], t);
    U.uLift.value = lift;
    U.uDim.value = lerp(1, 0.34, lift);
    U.uBlur.value = lift * (1 - smooth(fly * 3));
    U.uTear.value = tear;
    // the gap first eases open a little behind the rip, then the halves swing away like shutters
    U.uOpen.value = 0.32 * smooth(invLerp(S.tear[0], S.tear[0] + 0.35, t)) + 0.95 * open;
    U.uCurl.value = 1.5 + 16 * open;
    U.uHole.value = smooth(invLerp(S.tear[0] + 0.05, S.open[0] + 0.5, t));
    U.uLight.value = smooth(invLerp(S.tear[0], S.tear[0] + 0.3, t)) * (1 - smooth(fly));
    // fly through the slot: recede a touch, then accelerate in and land on the full frame
    const zf = ease.glide(fly);
    const zPrev = U.uZoom.value;
    const recede = 1 - 0.03 * lift;
    U.uZoom.value = fly > 0 ? lerp(recede, this.zEnd, Math.pow(zf, 1.6)) : recede;
    U.uZoomVel.value = Math.abs(U.uZoom.value - zPrev) * 30;
    U.uWc.value.set(lerp(U.uRc.value.x, 0.5, zf), lerp(U.uRc.value.y, 0.5, zf));
    const k = 0.07, fs = (z) => 1 + (z - 1) * k;
    // parallax: the film sits deeper than the page, but always fills whatever part of the slot is on screen
    const R = U.uRect.value, Z = U.uZoom.value, W = U.uWc.value, Rc = U.uRc.value;
    const cl = (v) => clamp(v, 0, 1);
    const hx0 = cl(W.x + (R.x - Rc.x) * Z), hx1 = cl(W.x + (R.y - Rc.x) * Z);
    const hy0 = cl(W.y + (R.z - Rc.y) * Z), hy1 = cl(W.y + (R.w - Rc.y) * Z);
    const need = 0.004 + 2 * Math.max(Math.abs(hx0 - W.x), Math.abs(hx1 - W.x), Math.abs(hy0 - W.y), Math.abs(hy1 - W.y));
    U.uFilmScale.value = Math.max(fs(Z) / fs(this.zEnd), need);
    this.post.bloom = 0.22 * U.uLight.value;
    // start the film behind the paper as the rip begins, its sound rising as we fly in
    if (!this.filmStarted && t >= S.filmAt) {
      this.filmStarted = true; this.filmT0 = S.filmAt;
      this.ctx.audio.fade('film', 0, 0.02); this.plate.play(0);
      this.ctx.audio.fade('film', 1, S.end - S.filmAt);
    }
    if (t >= S.end) {
      this.seamT = null; this.halves.forEach((m) => { m.visible = false; });
      U.uHasPrev.value = 0; U.uFade.value = 1; this.post.bloom = 0;
      U.uFilmScale.value = 1.012;
      this.ctx.anim(0.9, (p) => { U.uFilmScale.value = 1.012 - 0.012 * p; }, ease.land);
    }
  }

  update(t, dt) {
    const U = this.U; U.uTime.value = t;
    if (this.seamT !== null) { this.seamT += dt; this.seam(this.seamT); }
    if (this.filmStarted) this.plate.seek(t - this.filmT0);
    if (SHOT && this.filmStarted && t - this.filmT0 >= this.plate.duration - 0.05 && this.plate.duration) this.ended = true;
    if (this.ended && this.seamT === null && !this.leaving) {
      // held last frame: never dead-still, a slow breath in
      this.endT += dt;
      U.uFilmScale.value = 1 + 0.03 * smooth(this.endT / 14);
    }
  }
  shotSync() { return this.plate.settle(); }

  async leave() {
    this.leaving = true;
    if (!this.ended) {
      // mid-film: dissolve to the closing frame so the prayer always opens on the holi cloud
      const U = this.U, s0 = U.uFilmScale.value;
      this.ctx.audio.fade('film', 0, 0.9);
      await this.ctx.anim(0.9, (p) => { U.uStill.value = p; U.uFilmScale.value = lerp(s0, 1.03, p); }, ease.silk);
    }
    return { endedNaturally: this.ended };
  }

  exit() {
    this.ctx.audio.fade('film', 0, 1.0);
    this.ctx.audio.fade('film-fx', 0, 1.0);
    this.sfx.stopAll(1.0);
    const v = this.plate.video;
    if (SHOT) { v.pause(); return; }
    setTimeout(() => { if (this.ctx.show.cur !== this) v.pause(); }, 1100);
  }
}

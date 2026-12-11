// 2 · Short film "Built Different".
// Entry seam, built for the shadow-play title: a blade of light ignites on the stage (on the loop's own
// blade when it's crossing the middle, otherwise at the centre), throws off sparks, and cuts the stage
// in two. The halves swing away like theatre flats, light floods through the gap, and we fly through it
// into the film's opening smoke, which parts as we land. Plays once, then holds its last frame with a
// slow push-in until the next click.
import * as THREE from 'three';
import { Section } from '../../core/section.js';
import { ease, clamp, smooth, invLerp, lerp, rng } from '../../core/util.js';
import { Plate, Sfx, SHOT, url, cover, fsQuad, VERT_FS, busUp } from '../title/lib.js';
import './film.css';
import { Banner } from './banner.js';

// seam timeline (seconds from the click)
const SEAM = {
  grow: 0.42,                     // the blade runs from the middle to the top and bottom of the stage
  crack: [0.4, 0.75],             // the cut parts a hair and light pours through
  open: [0.62, 2.35],             // the halves swing away
  haze: [0.4, 0.8, 1.05, 2.55],   // light in the gap: up, hold, fade to the film
  fly: [0.95, 2.95],              // through the gap
  filmAt: 1.7,                    // the film starts behind the light, so its smoke parts as we land
  end: 2.95,
};
const THETA = 1.34;               // how far the flats swing (radians)
const CRACK = 0.05;
const EXT = 1.35;                 // the flats run past the top and bottom of the frame, so their ends never show
const SPARKS = 900;
const FOV = 40, DIST = 1 / Math.tan(THREE.MathUtils.degToRad(FOV / 2)); // camera distance so screen height = 2 units

const LIN = /* glsl */`vec3 lin(vec3 c){ return mix(c / 12.92, pow((c + .055) / 1.055, vec3(2.4)), step(.04045, c)); }`;

export default class Film extends Section {
  static id = 'film';
  static title = 'Short Film';

  constructor(ctx) {
    super(ctx);
    this.steps = 1;
    this.post = { bloom: 0, bloomThreshold: 0.92, bloomRadius: 0.5, toneMap: 0, vignette: 0, grain: 0.02 };
    this.plate = new Plate(ctx, 'media/film/film-hd.mp4', 'film', { loop: false });
    this.sfx = new Sfx(ctx, 'film-fx');
    // A single wrapper cue clarifies the class mark on the film's final hold without altering the MP4.
    this.classMark = document.createElement('div');
    this.classMark.className = 'film-class-mark';
    this.classMark.innerHTML = '<span class="film-class-word">Class 8I Assembly</span><span class="film-class-sweep"></span>';
    this.el.appendChild(this.classMark);
    this.camera = new THREE.PerspectiveCamera(FOV, ctx.size.aspect, 0.01, 50);
    this.camera.position.set(0, 0, DIST);

    this.U = {
      tPrev: { value: null }, tFilm: { value: this.plate.tex }, tStill: { value: null },
      uFilmCover: { value: new THREE.Vector4(1, 1, 0, 0) },
      uHasPrev: { value: 0 }, uFilmScale: { value: 1 }, uStill: { value: 0 }, uFade: { value: 1 },
      uAsp: { value: ctx.size.aspect }, uTime: { value: 0 },
      // seam
      uGate: { value: 0.5 }, uTheta: { value: 0 }, uDim: { value: 1 }, uLight: { value: 0 }, uRim: { value: 0 },
      uHaze: { value: 0 }, uGapL: { value: 0.5 }, uGapR: { value: 0.5 }, uGateW: { value: 0 },
      uGrow: { value: 0 }, uCore: { value: 0 }, uGlow: { value: 0 }, uFlare: { value: 0 },
      uSeamT: { value: 0 }, uPx: { value: 1 }, uMote: { value: 0 }, uOldX: { value: -1 },
    };

    // --- background: the film (behind everything), with the light in the gap over it
    this.bgMat = new THREE.ShaderMaterial({
      uniforms: this.U, vertexShader: VERT_FS, depthTest: false, depthWrite: false,
      fragmentShader: /* glsl */`
        uniform sampler2D tFilm, tStill; uniform vec4 uFilmCover;
        uniform float uHasPrev, uFilmScale, uStill, uFade, uAsp, uHaze, uGapL, uGapR;
        varying vec2 vUv;
        ${LIN}
        vec3 film(vec2 p){
          vec2 q = .5 + (p - .5) / uFilmScale;
          vec2 uv = clamp(q, .001, .999) * uFilmCover.xy + uFilmCover.zw;
          vec3 c = lin(texture2D(tFilm, uv).rgb);
          if (uStill > 0.) c = mix(c, texture2D(tStill, uv).rgb, uStill);
          return c;
        }
        void main(){
          vec3 c = film(vUv);
          if (uHasPrev > .5 && uHaze > 0.) {
            // the light flooding through the gap: brightest at its middle, a cool-white haze over the film
            float cx = (uGapL + uGapR) * .5, hw = max((uGapR - uGapL) * .5, .002);
            float dx = (vUv.x - cx) / (hw + .06);
            float h = uHaze * exp(-dx * dx * 1.6) * (1. - .25 * abs(vUv.y - .5));
            // translucent: the film's own light shows through it, so the gap is luminous, never a flat white slab
            float fl = dot(c, vec3(.2126, .7152, .0722));
            c = mix(c, vec3(.82, .9, 1.) * (.78 + .3 * fl), clamp(h * .82, 0., 1.));
          }
          gl_FragColor = vec4(c * uFade, 1.);
        }`,
    });
    this.scene.add(fsQuad(this.bgMat, 0));

    // --- the two halves of the stage, swinging away from the cut like theatre flats
    const geo = new THREE.PlaneGeometry(1, 1, 1, 1);
    this.flats = [1, -1].map((side) => {
      const mat = new THREE.ShaderMaterial({
        uniforms: { ...this.U, uSide: { value: side } },
        depthTest: false, depthWrite: false, side: THREE.DoubleSide,
        vertexShader: /* glsl */`
          uniform float uSide, uGate, uTheta, uAsp;
          varying vec2 vScr; varying float vDist; varying vec3 vP, vN;
          void main(){
            vec2 l = position.xy + .5;
            float W = (uSide > 0. ? uGate : 1. - uGate) * 2. * uAsp;   // width in world units
            float s = uSide > 0. ? l.x : 1. - l.x;                     // 0 at the hinge (screen edge), 1 at the cut
            float hinge = -uSide * uAsp;
            float c = cos(uTheta), sn = sin(uTheta);
            vec3 P = vec3(hinge + uSide * s * W * c, (l.y - .5) * 2. * ${EXT.toFixed(2)}, -s * W * sn);
            vScr = vec2(uSide > 0. ? l.x * uGate : uGate + l.x * (1. - uGate), (l.y - .5) * ${EXT.toFixed(2)} + .5);
            vDist = (1. - s) * W;
            vP = P; vN = vec3(uSide * sn, 0., c);
            gl_Position = projectionMatrix * modelViewMatrix * vec4(P, 1.);
          }`,
        fragmentShader: /* glsl */`
          uniform sampler2D tPrev; uniform float uSide, uDim, uLight, uRim, uGateW, uFade, uTheta, uOldX;
          varying vec2 vScr; varying float vDist; varying vec3 vP, vN;
          void main(){
            vec2 sc = clamp(vScr, vec2(.0005), vec2(.9995));
            vec3 col = texture2D(tPrev, sc).rgb;
            // the loop's own blade, when the cut is somewhere else: paint its line out so there's only one light
            float w = .0045;
            if (uOldX > 0. && abs(sc.x - uOldX) < w) {
              vec3 a = texture2D(tPrev, vec2(uOldX - w, sc.y)).rgb, b = texture2D(tPrev, vec2(uOldX + w, sc.y)).rgb;
              col = mix(a, b, smoothstep(-w, w, sc.x - uOldX));
            }
            // past the frame's top and bottom the stage just continues into the dark
            float out_ = max(-vScr.y, vScr.y - 1.);
            col *= 1. - smoothstep(0., .12, out_) * .9;
            // lit from the gap: the face turning toward the light catches it
            vec3 G = vec3(uGateW, 0., -.7);
            float lam = max(dot(normalize(vN), normalize(G - vP)), 0.);
            float shade = uDim * (.8 + .6 * lam * uLight);
            col *= shade;
            // depth: the far edge falls away into shadow
            col *= mix(1., .5, clamp(-vP.z * .2, 0., 1.));
            // the cut itself glows, and light washes across the flat beside it
            vec3 blade = vec3(.78, .9, 1.);
            float rim = exp(-vDist * 70.) * uRim;
            float wash = (exp(-vDist * 3.5) * .2 + exp(-vDist * 14.) * .22) * uLight;
            col += blade * (rim * 2.2 + wash);
            gl_FragColor = vec4(col * uFade, 1.);
          }`,
      });
      const m = new THREE.Mesh(geo, mat); m.frustumCulled = false; m.renderOrder = 2;
      this.scene.add(m);
      return m;
    });

    // --- the blade of light, its glow, flare and rays (screen space, added on top)
    this.lightMat = new THREE.ShaderMaterial({
      uniforms: this.U, vertexShader: VERT_FS, depthTest: false, depthWrite: false, transparent: true,
      blending: THREE.AdditiveBlending,
      fragmentShader: /* glsl */`
        uniform float uAsp, uGapL, uGapR, uGrow, uCore, uGlow, uFlare, uHaze, uFade;
        varying vec2 vUv;
        void main(){
          float cx = (uGapL + uGapR) * .5, hw = (uGapR - uGapL) * .5 * uAsp;
          float dx = max(abs(vUv.x - cx) * uAsp - hw, 0.);          // distance from the light, aspect-true
          float ay = abs(vUv.y - .5) * 2.;
          float body = smoothstep(uGrow + .001, uGrow - .06, ay);   // the line runs out from the middle
          float tip = exp(-pow((ay - uGrow) * 9., 2.)) * (1. - smoothstep(.9, 1., uGrow));   // hot points at its running ends
          float core = uCore * (exp(-dx * 900.) * body + exp(-dx * 260.) * tip * .9);
          float glow = uGlow * (exp(-dx * 22.) * (.35 + .65 * body) * .55 + exp(-dx * 5.) * .12);
          float flare = uFlare * exp(-abs(vUv.y - .5) * 320.) * exp(-dx * 1.5);
          glow += uHaze * (exp(-dx * 16.) * .32 + exp(-dx * 4.) * .08) * (1. - .3 * ay);
          vec3 c = vec3(.96, .98, 1.) * core + vec3(.6, .78, 1.) * glow + vec3(.72, .86, 1.) * flare;
          gl_FragColor = vec4(c * uFade, 1.);
        }`,
    });
    this.light = fsQuad(this.lightMat, 4);
    this.scene.add(this.light);

    // --- sparks thrown off the blade (positions are a pure function of time, so stills are exact)
    const r = rng(811), seeds = new Float32Array(SPARKS * 4), seeds2 = new Float32Array(SPARKS * 4);
    for (let i = 0; i < SPARKS * 4; i++) { seeds[i] = r(); seeds2[i] = r(); }
    const sg = new THREE.BufferGeometry();
    sg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(SPARKS * 3), 3));
    sg.setAttribute('aA', new THREE.BufferAttribute(seeds, 4));
    sg.setAttribute('aB', new THREE.BufferAttribute(seeds2, 4));
    this.sparkMat = new THREE.ShaderMaterial({
      uniforms: this.U, depthTest: false, depthWrite: false, transparent: true, blending: THREE.AdditiveBlending,
      vertexShader: /* glsl */`
        attribute vec4 aA, aB; uniform float uSeamT, uGateW, uPx;
        varying vec3 vCol; varying float vA;
        void main(){
          float ts = .02 + pow(aA.x, 1.7) * .62;                      // most fly off as the blade ignites
          float life = .45 + aA.y * 1.05;
          float age = uSeamT - ts;
          if (age < 0. || age > life) { gl_Position = vec4(2., 2., 2., 1.); gl_PointSize = 0.; return; }
          float g0 = 1. - pow(1. - clamp(ts / ${SEAM.grow.toFixed(2)}, 0., 1.), 3.);
          float y0 = (aA.z * 2. - 1.) * g0;
          float dir = aA.w < .5 ? -1. : 1.;
          vec2 v = vec2(dir * (.18 + 1.5 * pow(aB.x, 1.6)), (aB.y - .3) * 1.5);
          float k = 2.6, f = (1. - exp(-k * age)) / k;
          vec3 P = vec3(uGateW + v.x * f, y0 + v.y * f - .55 * age * age, .03 + aB.z * .12);
          vec4 mv = modelViewMatrix * vec4(P, 1.);
          gl_Position = projectionMatrix * mv;
          float heat = 1. - age / life;
          gl_PointSize = (2.2 + 4.6 * aB.w * aB.w) * uPx * (${DIST.toFixed(4)} / -mv.z) * (.45 + .55 * sqrt(heat));
          vec3 c = mix(vec3(1., .42, .1), vec3(1., .78, .42), smoothstep(.15, .6, heat));
          c = mix(c, vec3(1., .97, .9), smoothstep(.72, 1., heat));
          vCol = c;
          vA = (.65 + .35 * sin(age * 55. + aB.z * 40.)) * smoothstep(0., .04, age) * (.35 + .65 * heat);
        }`,
      fragmentShader: /* glsl */`
        uniform float uFade; varying vec3 vCol; varying float vA;
        void main(){
          vec2 d = gl_PointCoord - .5;
          float a = exp(-dot(d, d) * 26.);
          gl_FragColor = vec4(vCol * a * vA * 3. * uFade, 1.);
        }`,
    });
    this.sparks = new THREE.Points(sg, this.sparkMat); this.sparks.frustumCulled = false; this.sparks.renderOrder = 5;
    this.scene.add(this.sparks);

    // --- dust hanging in the light beyond the gap: it streams past as we fly through
    const MOTES = 320, mr = rng(77), mp = new Float32Array(MOTES * 3), ms = new Float32Array(MOTES * 4);
    for (let i = 0; i < MOTES; i++) {
      mp[i * 3] = (mr() * 2 - 1) * 1.1; mp[i * 3 + 1] = (mr() * 2 - 1) * 1.15; mp[i * 3 + 2] = -0.2 - Math.pow(mr(), 0.8) * 4.2;
      for (let k = 0; k < 4; k++) ms[i * 4 + k] = mr();
    }
    const mg = new THREE.BufferGeometry();
    mg.setAttribute('position', new THREE.BufferAttribute(mp, 3));
    mg.setAttribute('aS', new THREE.BufferAttribute(ms, 4));
    this.moteMat = new THREE.ShaderMaterial({
      uniforms: this.U, depthTest: false, depthWrite: false, transparent: true, blending: THREE.AdditiveBlending,
      vertexShader: /* glsl */`
        attribute vec4 aS; uniform float uSeamT, uGateW, uPx, uMote, uGapL, uGapR;
        varying float vA;
        void main(){
          vec3 P = position + vec3(uGateW, 0., 0.);
          P += vec3(sin(uSeamT * (.3 + aS.x * .5) + aS.y * 6.28) * .05, (uSeamT * .04 + sin(uSeamT * .7 + aS.z * 6.28) * .03), 0.);
          vec4 mv = modelViewMatrix * vec4(P, 1.);
          gl_Position = projectionMatrix * mv;
          float d = -mv.z;
          float sx = gl_Position.x / gl_Position.w * .5 + .5;
          float inGap = smoothstep(uGapL - .01, uGapL + .03, sx) * smoothstep(uGapR + .01, uGapR - .03, sx);
          gl_PointSize = (1. + 2.2 * aS.w) * uPx * ${DIST.toFixed(4)} / max(d, .05);
          vA = uMote * inGap * smoothstep(.08, .5, d) * smoothstep(6., 2.5, d) * (.25 + .75 * aS.x);
        }`,
      fragmentShader: /* glsl */`
        uniform float uFade; varying float vA;
        void main(){ vec2 d = gl_PointCoord - .5; float a = exp(-dot(d, d) * 18.); gl_FragColor = vec4(vec3(.85, .92, 1.) * a * vA * .55 * uFade, 1.); }`,
    });
    this.motes = new THREE.Points(mg, this.moteMat); this.motes.frustumCulled = false; this.motes.renderOrder = 3;
    this.scene.add(this.motes);

    this.seamObjs = [...this.flats, this.light, this.sparks, this.motes];
    this.seamObjs.forEach((m) => { m.visible = false; });

    this.still = new THREE.TextureLoader().load(url('media/film/film-last.jpg'), (t) => { t.colorSpace = THREE.SRGBColorSpace; });
    this.still.colorSpace = THREE.SRGBColorSpace;
    this.U.tStill.value = this.still;
    this.prevCopy = null;
    this._v = new THREE.Vector3();

    // the CLASS 8-I banner that unrolls over the last factory shot (optional: the film never depends on it)
    try { this.banner = new Banner(this.scene); } catch (e) { console.warn('banner off', e); this.banner = null; }
  }

  async load() {
    const b = this.banner ? this.banner.load().catch((e) => { console.warn('banner off', e); this.banner = null; }) : null;
    await Promise.all([this.plate.ready, this.sfx.load({ blade: 'media/film/seam-blade.mp3' }), b]);
  }

  /** Where the film is, in its own seconds: the video's clock live, the show's clock in screenshot mode. */
  filmTime(t) {
    if (!this.filmStarted) return -1;
    return SHOT ? t - this.filmT0 : this.plate.video.currentTime;
  }

  bannerTick(t) {
    if (!this.banner) return;
    try {
      const fade = this.U.uFade.value * (1 - this.U.uStill.value) * (this.leaving ? 0 : 1);
      this.banner.update(this.filmTime(t), t, fade);
    } catch (e) { console.warn('banner off', e); try { this.banner.hide(); } catch (_) { /* */ } this.banner = null; }
  }

  resize(w, h) {
    this.camera.aspect = w / h; this.camera.updateProjectionMatrix();
    this.U.uAsp.value = w / h;
    this.U.uPx.value = this.ctx.renderer.getPixelRatio() * h / 1080 * 1.6;
    cover(this.plate.aspect, w / h, this.U.uFilmCover.value);
    try { this.banner?.layout(w / h, this.U.uPx.value); } catch (e) { this.banner = null; }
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
    this.classMark.classList.remove('on');
    U.uStill.value = 0; U.uFilmScale.value = 1;
    this.camera.position.set(0, 0, DIST);
    this.plate.video.currentTime = 0;
    this.plate.ended.then(() => { if (this.ctx.show.cur === this) this.ended = true; });
    busUp(this.ctx, 'film-fx');
    if (from && from.tex) {
      U.tPrev.value = this.copyPrev(from.tex);
      U.uHasPrev.value = 1; U.uFade.value = 1;
      const g = from.state && typeof from.state.gateX === 'number' ? clamp(from.state.gateX, 0.16, 0.84) : 0.5;
      U.uGate.value = g;
      const bx = from.state && typeof from.state.bladeX === 'number' ? from.state.bladeX : null;
      U.uOldX.value = bx !== null && !from.state.onBlade && Math.abs(bx - g) > 0.01 ? bx : -1;
      U.uGateW.value = (g - 0.5) * 2 * U.uAsp.value;
      U.uGapL.value = U.uGapR.value = g;
      this.seamObjs.forEach((m) => { m.visible = true; });
      this.ctx.audio.fade('film', 0, 0.02);
      this.seamT = 0; this.seam(0);
      this.sfx.play('blade', { gain: 1 });
      this.filmStarted = false;
    } else {
      // dev jump / going back: the film from black
      U.uHasPrev.value = 0; U.uFade.value = 0;
      this.seamObjs.forEach((m) => { m.visible = false; });
      busUp(this.ctx, 'film');
      this.plate.play(0); this.filmStarted = true; this.filmT0 = 0;
      this.ctx.anim(1.4, (p) => { U.uFade.value = p; }, ease.silk);
    }
  }

  /** Where a point on the stage plane lands on screen (uv x). */
  screenX(x, z) {
    const v = this._v.set(x, 0, z).project(this.camera);
    return v.x * 0.5 + 0.5;
  }

  seam(t) {
    const U = this.U, S = SEAM, A = U.uAsp.value;
    U.uSeamT.value = t;
    // the blade: runs out from the middle, flashes, settles, then becomes the light in the gap
    U.uGrow.value = ease.expoOut(invLerp(0, S.grow, t));
    const ign = smooth(invLerp(0, 0.1, t));
    U.uCore.value = ign * (1.6 - 0.75 * smooth(invLerp(0.12, 0.55, t))) * (1 - smooth(invLerp(0.85, 1.7, t)));
    U.uGlow.value = ign * (1.2 - 0.5 * smooth(invLerp(0.15, 0.7, t))) * (1 - smooth(invLerp(1.2, 2.3, t)));
    U.uFlare.value = 0.85 * smooth(invLerp(0.02, 0.12, t)) * (1 - smooth(invLerp(0.18, 1.0, t)));
    // house lights down, light from the cut
    U.uDim.value = lerp(1, 0.52, ease.silk(invLerp(0, 0.8, t)));
    U.uLight.value = smooth(invLerp(0.35, 0.75, t)) * (1 - smooth(invLerp(1.7, 2.6, t)));
    U.uRim.value = smooth(invLerp(0.25, 0.55, t)) * (1 - smooth(invLerp(1.0, 2.1, t)));
    U.uHaze.value = smooth(invLerp(S.haze[0], S.haze[1], t)) * (1 - smooth(invLerp(S.haze[2], S.haze[3], t)));
    // the flats: part a hair, then swing away
    const crack = CRACK * smooth(invLerp(S.crack[0], S.crack[1], t));
    U.uTheta.value = lerp(crack, THETA, ease.glide(invLerp(S.open[0], S.open[1], t)));
    // camera: a breath in at the flash, then through the gap
    const zf = ease.glide(invLerp(S.fly[0], S.fly[1], t));
    const z0 = DIST * (1 - 0.014 * ease.silk(invLerp(0, 0.9, t)));
    this.camera.position.set(U.uGateW.value * 0.9 * zf, 0, lerp(z0, DIST * 0.1, Math.pow(zf, 1.3)));
    this.camera.updateMatrixWorld();
    // where the gap is on screen (for the light), from the flats' inner edges
    const g = U.uGate.value, th = U.uTheta.value;
    const WL = g * 2 * A, WR = (1 - g) * 2 * A;
    U.uGapL.value = this.screenX(-A + WL * Math.cos(th), -WL * Math.sin(th));
    U.uGapR.value = this.screenX(A - WR * Math.cos(th), -WR * Math.sin(th));
    // the film: further away than the stage, so it grows only a little as we fly in
    U.uFilmScale.value = lerp(0.93, 1, zf);
    this.post.bloom = 0.42 * Math.max(U.uCore.value / 1.6, U.uHaze.value * 0.4);
    U.uMote.value = smooth(invLerp(0.6, 1.1, t)) * (1 - smooth(invLerp(2.3, 2.9, t)));
    // start the film behind the light, its sound rising as we fly in
    if (!this.filmStarted && t >= S.filmAt) {
      this.filmStarted = true; this.filmT0 = S.filmAt;
      this.ctx.audio.fade('film', 0, 0.02); this.plate.play(0);
      this.ctx.audio.fade('film', 1, S.end - S.filmAt + 0.4);
    }
    if (!this.filmStarted) this.plate.tex.needsUpdate = true;   // hold its first frame (the smoke) on screen
    if (t >= S.end) {
      this.seamT = null; this.seamObjs.forEach((m) => { m.visible = false; });
      U.uHasPrev.value = 0; U.uFade.value = 1; this.post.bloom = 0; U.uHaze.value = 0;
      this.camera.position.set(0, 0, DIST);
      U.uFilmScale.value = 1.012;
      this.ctx.anim(0.9, (p) => { U.uFilmScale.value = 1.012 - 0.012 * p; }, ease.land);
    }
  }

  update(t, dt) {
    const U = this.U; U.uTime.value = t;
    if (this.seamT !== null) { this.seamT += dt; this.seam(this.seamT); }
    if (this.filmStarted) this.plate.seek(t - this.filmT0);
    this.bannerTick(t);
    if (SHOT && this.filmStarted && t - this.filmT0 >= this.plate.duration - 0.05 && this.plate.duration) this.ended = true;
    if (this.ended && this.seamT === null && !this.leaving) {
      // held last frame: never dead-still, a slow breath in
      this.endT += dt;
      U.uFilmScale.value = 1 + 0.03 * smooth(this.endT / 14);
      this.classMark.classList.toggle('on', this.endT > 0.7);
    }
  }
  shotSync() { return this.plate.settle(); }

  async leave() {
    this.leaving = true;
    this.classMark.classList.remove('on');
    if (!this.ended) {
      // mid-film: dissolve to the closing frame so the prayer always opens on the holi cloud
      const U = this.U, s0 = U.uFilmScale.value;
      this.ctx.audio.fade('film', 0, 0.9);
      await this.ctx.anim(0.9, (p) => { U.uStill.value = p; U.uFilmScale.value = lerp(s0, 1.03, p); }, ease.silk);
    }
    return { endedNaturally: this.ended };
  }

  exit() {
    try { this.banner?.hide(); } catch (e) { /* */ }
    this.ctx.audio.fade('film', 0, 1.0);
    this.ctx.audio.fade('film-fx', 0, 1.0);
    this.sfx.stopAll(1.0);
    const v = this.plate.video;
    if (SHOT) { v.pause(); return; }
    setTimeout(() => { if (this.ctx.show.cur !== this) v.pause(); }, 1100);
  }
}

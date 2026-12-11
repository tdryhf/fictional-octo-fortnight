// 3 · Morning Prayer: sunrise from orbit.
// Entry seam: the film's last frame (the holi cloud) is backlit, then parts around a rising sun as we
// push through it; the sun crests a planet's limb and its light runs along the horizon.
// Steps: 0 title + "please stand", 1 the prayer, 2 the closing line.
// leave(): everything draws in to one warm dawn glow, centred, for the Thought of the Day to catch.
import * as THREE from 'three';
import { Section } from '../../core/section.js';
import { ease, clamp, smooth, invLerp, lerp } from '../../core/util.js';
import { Sfx, SHOT, url, fsQuad, VERT_FS, NOISE, busUp, html, style } from '../title/lib.js';

const D2R = Math.PI / 180;
const FOV = 36, ALT = 0.2;                                   // camera field of view, height above a unit planet
const DIP = Math.acos(1 / (1 + ALT));                        // how far below level the horizon sits
const SEAM = { glow: [0.2, 1.4], part: [1.0, 4.2], crest: 4.8, text: 5.2, bed: 5.8 };

const CSS = /* css */`
.pr { position:absolute; inset:0; text-align:center; color:var(--paper); }
.pr > * { position:absolute; left:0; right:0; margin:0 auto; will-change: transform, opacity, filter; }
.pr-kicker { top:17.5vh; font:700 3.2vh var(--mono); letter-spacing:.42em; text-transform:uppercase; color:var(--bronze); padding-left:.42em; }
.pr-kicker::before, .pr-kicker::after { content:''; display:inline-block; vertical-align:middle; width:6vw; height:1px; margin:0 1.6vw; }
.pr-kicker::before { background:linear-gradient(90deg, transparent, var(--bronze-hi)); }
.pr-kicker::after { background:linear-gradient(90deg, var(--bronze-hi), transparent); }
.pr-title { top:22.5vh; font:400 9.6vh/1.1 var(--serif); color:#fff3dc; letter-spacing:.01em;
  text-shadow: 0 0 4vh rgba(0,0,0,.55); }
.pr-rule { top:36.5vh; width:16vw; height:1px; background:linear-gradient(90deg, transparent, var(--bronze-hi), transparent); }
.pr-instr { top:40vh; font:italic 400 5.2vh/1.3 var(--serif-2); color:var(--paper); text-shadow:0 0 3vh rgba(0,0,0,.6); }
.pr-lines { top:20.5vh; }
.pr-line { display:block; font:600 4.7vh/1.36 var(--serif-2); color:#f6ecd8; text-shadow:0 0 2.4vh rgba(0,0,0,.65); }
.pr-close { top:60vh; font:italic 400 4.5vh/1.3 var(--serif); color:#ffe2b8; text-shadow:0 0 .4vh rgba(0,0,0,.95), 0 0 1.2vh rgba(0,0,0,.9), 0 0 4vh rgba(0,0,0,.8); }
/* a soft dark scrim so the closing line stays crisp over the sunrise glow */
.pr-close::before { content:''; position:absolute; z-index:-1; left:20%; right:20%; top:-3vh; bottom:-3vh;
  background:radial-gradient(closest-side, rgba(0,0,0,.6), rgba(0,0,0,.3) 60%, transparent); }
`;

export default class Prayer extends Section {
  static id = 'prayer';
  static title = 'Morning Prayer';

  constructor(ctx) {
    super(ctx);
    this.steps = ((ctx.content.prayer || {}).lines || []).length ? 3 : 1;   // no prayer words: one step (title + please stand)
    this.base = { bloom: 0.48, bloomRadius: 0.6, bloomThreshold: 0.8, toneMap: 1, vignette: 0.24, grain: 0.022, exposure: 1 };
    this.post = { ...this.base };
    this.sfx = new Sfx(ctx, 'prayer');
    this.camera = new THREE.PerspectiveCamera(FOV, ctx.size.aspect, 0.01, 10);   // only its basis is used
    const V3 = () => new THREE.Vector3();
    this.U = {
      uRight: { value: V3() }, uUp: { value: V3() }, uFwd: { value: V3() }, uTh: { value: Math.tan(FOV / 2 * D2R) },
      uAsp: { value: ctx.size.aspect }, uC: { value: new THREE.Vector3(0, -(1 + ALT), 0) },
      uSun: { value: V3() }, uSunS: { value: new THREE.Vector2(0.5, 0.25) }, uSunVis: { value: 0 }, uSunAmt: { value: 0 },
      uDawn: { value: 0 }, uSpread: { value: 0 }, uStars: { value: 1 }, uTime: { value: 0 },
      tCloud: { value: null }, uCloudOn: { value: 0 }, uHoleR: { value: 0 }, uCloudZoom: { value: 1 }, uBack: { value: 0 }, uPreGlow: { value: 0 }, uRimK: { value: 1 },
      uGather: { value: 0 }, uGlowC: { value: new THREE.Vector2(0.5, 0.5) }, uGlowR: { value: 0.125 }, uFade: { value: 1 },
    };
    this.mat = new THREE.ShaderMaterial({
      uniforms: this.U, vertexShader: VERT_FS, depthTest: false, depthWrite: false,
      fragmentShader: /* glsl */`
        ${NOISE}
        uniform vec3 uRight, uUp, uFwd, uC, uSun; uniform float uTh, uAsp, uSunVis, uSunAmt, uDawn, uSpread, uStars, uTime;
        uniform vec2 uSunS; uniform sampler2D tCloud; uniform float uCloudOn, uHoleR, uCloudZoom, uBack, uPreGlow, uRimK;
        uniform float uGather, uGlowR, uFade; uniform vec2 uGlowC;
        varying vec2 vUv;
        const vec3 GOLD = vec3(1., .70, .26), AMBER = vec3(1., .42, .08), HOT = vec3(1., .93, .80), SKYB = vec3(.13, .28, .78);
        const vec3 DAWN = vec3(1., .6654, .3231);
        const vec3 AIRG = vec3(.25, .95, .45), AURT = vec3(.2, .85, .8), AURD = vec3(1., .72, .38);           // #ffd59a in linear light
        float hash13(vec3 p){ p = fract(p * .1031); p += dot(p, p.zyx + 31.32); return fract((p.x + p.y) * p.z); }
        float sm(float x){ x = clamp(x, 0., 1.); return x * x * (3. - 2. * x); }
        vec3 rayDir(vec2 uv){ vec2 n = (uv - .5) * 2.; return normalize(uFwd + n.x * uAsp * uTh * uRight + n.y * uTh * uUp); }

        vec3 stars(vec3 d){
          vec3 col = vec3(0.);
          for (int L = 0; L < 2; L++){
            float K = L == 0 ? 160. : 420.;
            vec3 g = d * K, cell = floor(g);
            float h = hash13(cell + float(L) * 71.);
            if (h > (L == 0 ? .86 : .93)) {
              vec3 sp = cell + .5 + (vec3(hash13(cell + 1.7), hash13(cell + 5.3), hash13(cell + 9.1)) - .5) * .7;
              float r = length(g - sp);
              float b = pow(hash13(cell + 3.3), 3.) * (L == 0 ? 1.6 : .7);
              float tw = .75 + .25 * sin(uTime * (1. + 2. * hash13(cell + 2.)) + h * 40.);
              vec3 tint = mix(vec3(1., .86, .7), vec3(.75, .85, 1.), hash13(cell + 8.));
              col += tint * b * tw * exp(-r * r * (L == 0 ? 26. : 40.));
            }
          }
          return col;
        }

        vec3 space(vec2 uv){
          vec3 d = rayDir(uv);
          float b = dot(d, uC), c = dot(uC, uC) - 1.;
          float disc = b * b - c;
          bool hit = disc > 0. && b > 0.;
          vec3 pc = d * max(b, 0.) - uC;                  // closest point of the ray to the planet centre
          float dmin = length(pc);
          float a = acos(clamp(dot(d, uSun), -1., 1.));   // angle from the sun
          // light spreading along the limb from the sunrise point
          float spread = mix(.06, .95, uSpread);
          float near = exp(-a / spread);
          float glowAmt = uDawn * (.035 + 1.5 * near) + .008;
          vec3 hue = mix(SKYB, mix(GOLD, HOT, exp(-a / .05)), exp(-a / (spread * 1.1)));
          vec3 col;
          if (!hit) {
            float h = dmin - 1.;
            float thin = exp(-h / .0035), broad = exp(-h / .028), haze = exp(-h / .16);
            col = hue * glowAmt * (1.6 * thin + .55 * broad) + mix(SKYB, AMBER, near) * haze * uDawn * .05;
            col += stars(d) * uStars * (1. - clamp(broad * 1.5 + near * uDawn * 2., 0., 1.));
            // airglow: the thin green shell that orbit photos show just above the night limb
            col += AIRG * exp(-abs(h - .0075) / .0022) * (1. - near) * (.25 + .75 * uDawn) * .07;
            // aurora, only in the outer 15% of each side (never near the words): slow, faint curtains
            // rising off the limb, dawn gold at the horizon turning cool teal above
            float phi = atan(d.x, -d.z);
            float side = smoothstep(.7, .92, abs(uv.x - .5) * 2.);
            if (side > 0.) {
              float band = smoothstep(.4, .78, fbm(vec2(phi * 5. + uTime * .015, uTime * .02)));
              float rays = .55 + .45 * vnoise(vec2(phi * 90. + uTime * .05, uTime * .08));
              float hh = h - .004;
              float prof = smoothstep(0., .006, hh) * exp(-max(hh, 0.) / .035);
              col += mix(AURD, AURT, smoothstep(.002, .03, hh)) * band * rays * prof * side * .13;
            }
            // the sun's disc, only where the planet doesn't hide it
            col += HOT * uSunAmt * (smoothstep(.0105, .0075, a) * 30. + exp(-a / .012) * 3.);
          } else {
            float t = b - sqrt(disc);
            vec3 n = normalize(d * t - uC);
            float inEdge = (1. - dmin) ;
            // night side, with sunlit cloud tops only right at the dawn edge
            float lit = smoothstep(-.04, .16, dot(n, uSun));
            vec2 sph = vec2(atan(n.z, n.x), n.y);
            float litNear = lit * near * uDawn;               // cloud tops only show at the dawn edge: skip the noise elsewhere
            float cl = litNear > .002 ? smoothstep(.45, .8, fbm(sph * vec2(9., 22.) + vec2(uTime * .002, 0.))) : 0.;
            vec3 ground = mix(vec3(.004, .007, .016), vec3(.55, .42, .3), cl * lit) ;
            col = ground * (.12 + uDawn * lit * 1.4 * near);
            // atmosphere seen against the planet's edge
            col += hue * glowAmt * (1.3 * exp(-inEdge / .0025) + .25 * exp(-inEdge / .02));
          }
          // lens: soft glow and a flat starburst around the sun, scaled by how much of it has cleared the limb
          vec2 q = uv - uSunS; q.x *= uAsp; float r = length(q);
          float ang = atan(q.y, q.x);
          float spikes = pow(abs(cos(ang * 3.)), 140.) * exp(-r * 16.) + pow(abs(cos(ang * 3. + .52)), 220.) * exp(-r * 24.) * .6;
          float streak = exp(-abs(q.y) * 420.) * exp(-abs(q.x) * 5.5);
          col += (HOT * (spikes * .35 + exp(-r * 30.) * .9) + GOLD * (streak * .45 + exp(-r * 9.) * .16)) * uSunVis * uSunAmt;
          return col;
        }

        vec3 clouds(vec2 uv, vec3 behind){
          vec2 dq = uv - uSunS; dq.x *= uAsp;
          float r = length(dq);
          float t = uTime;
          // billowing, low-frequency edge (position-based noise: no seams)
          // sampled around a circle (angle, not x/y), so the opening is round and billowing, never boxy
          vec2 ring = r > 1e-4 ? dq / r : vec2(1., 0.);
          float edgeN = (fbm(ring * 1.7 + vec2(t * .04, -t * .03)) - .5) * (.1 + .26 * min(uHoleR, 1.35))
                      + (vnoise(ring * 5. - t * .2) - .5) * .025;
          float re = r + edgeN;
          float hr = uHoleR - .14;
          // clouds roll outward away from the opening, and we push in through them
          float push = max(hr, 0.) * .55 * exp(-max(re - hr, 0.) * 2.5);
          float rs = max(r - push, 0.) / uCloudZoom;
          vec2 dir = r > 1e-4 ? dq / r : vec2(0.);
          vec2 cuv = uSunS + vec2(dir.x / uAsp, dir.y) * rs;
          cuv += (vec2(fbm(cuv * 6. + t * .1), fbm(cuv * 6. - t * .1)) - .5) * .012 * (uBack + uHoleR);
          vec3 cl = texture2D(tCloud, clamp(cuv, .001, .999)).rgb;
          float lum = dot(cl, vec3(.2126, .7152, .0722));
          // light behind: silhouettes darken, edges catch gold, thin wisps glow
          float rim = exp(-max(re - hr, 0.) / .09) * uBack * uRimK;
          cl *= mix(1., .42, uBack);
          cl += GOLD * rim * (.5 + 1.8 * (1. - smoothstep(0., .5, lum)));
          cl += mix(AMBER, GOLD, .5) * uPreGlow * exp(-r * 3.2) * (.35 + .65 * (1. - smoothstep(0., .4, lum)));
          // the first light through the opening is warm and bright, not empty space
          behind += mix(GOLD, HOT, exp(-r * 7.)) * exp(-r * 8.) * uBack * (1. - sm(uHoleR * 1.4)) * 1.6;
          float m = smoothstep(hr - .06, hr + .2, re) * uCloudOn;
          cl += GOLD * (1. - smoothstep(hr, hr + .16, re)) * uBack * .6 * uRimK;
          return mix(behind, cl, m);
        }

        void main(){
          vec2 uv = vUv;
          vec3 col = space(uv);
          if (uCloudOn > 0.) col = clouds(uv, col);
          if (uGather > 0.) {
            vec2 q = uv - uGlowC; q.x *= uAsp;
            float r = length(q) / uGlowR;
            float prof = exp(-r * r * 2.6) * (1. - smoothstep(.55, 1., r) * .35);
            prof = max(prof - .0015, 0.);
            // the scene (and the hard sun disc on the horizon) goes first, so only the one soft glow is left
            col = mix(col * (1. - sm(uGather * 2.2)), DAWN * prof, smoothstep(.15, 1., uGather));
          }
          gl_FragColor = vec4(col * uFade, 1.);
        }
      `,
    });
    this.scene.add(fsQuad(this.mat));

    this.fallbackCloud = new THREE.TextureLoader().load(url('media/film/film-last.jpg'));
    this.fallbackCloud.colorSpace = THREE.SRGBColorSpace;
    this.cloudCopy = null;

    style('prayer-css', CSS);
    const c = ctx.content.prayer;
    this.el.appendChild(html(`<div class="pr">
      <div class="pr-kicker">${c.kicker}</div>
      <div class="pr-title">${c.title}</div>
      <div class="pr-rule"></div>
      <div class="pr-instr">${c.instruction}</div>
      <div class="pr-lines">${c.lines.map((l) => `<span class="pr-line">${l}</span>`).join('')}</div>
      <div class="pr-close">${c.closing}</div>
    </div>`));
    const q = (s) => this.el.querySelector(s);
    this.dom = { kicker: q('.pr-kicker'), title: q('.pr-title'), rule: q('.pr-rule'), instr: q('.pr-instr'),
      lines: [...this.el.querySelectorAll('.pr-line')], close: q('.pr-close') };
    this.view = { cam: 0 };
  }

  async load() {
    await this.sfx.load({ rise: 'media/prayer/prayer-rise.mp3', bed: 'media/prayer/prayer-bed.mp3',
      chime: 'media/prayer/prayer-chime.mp3', gather: 'media/prayer/prayer-gather.mp3' });
  }

  resize(w, h) { this.camera.aspect = w / h; this.U.uAsp.value = w / h; }

  // ---------- text (driven by the show clock so screenshots are exact)
  setEl(el, o, y = 0, blur = 0, s = 1) {
    el.style.opacity = o.toFixed(3);
    el.style.transform = `translateY(${y.toFixed(3)}vh) scale(${s.toFixed(4)})`;
    el.style.filter = blur > 0.05 ? `blur(${blur.toFixed(2)}px)` : 'none';
  }
  /** Every text element's target for a step: [opacity, translateY vh, scale]. */
  layout(step) {
    const T = {};
    const head = step === 0 ? [1, 0, 1] : [1, -13, 0.62];
    T.kicker = step === 0 ? [1, 0, 1] : [0, -6, 1];
    T.title = head; T.rule = step === 0 ? [0.9, 0, 1] : [0, -12, 0.6];
    T.instr = step === 0 ? [1, 0, 1] : [0, -2, 1];
    T.lines = this.dom.lines.map(() => (step >= 1 ? [1, 0, 1] : [0, 1.4, 1]));
    T.close = step >= 2 ? [1, 0, 1] : [0, 1.4, 1];
    return T;
  }
  applyText(step, instant, delay0 = 0) {
    const T = this.layout(step), D = this.dom;
    const go = (el, [o, y, s], delay = 0, dur = 1.5) => {
      const from = el._st || [0, 1.4, 1];
      el._st = [o, y, s];
      if (instant) { this.setEl(el, o, y, 0, s); return; }
      const fo = +from[0], fy = +from[1], fs = +from[2];
      const blur0 = o > fo ? 7 : 0, blur1 = o < fo ? 5 : 0;
      this.ctx.anim(dur, (p) => this.setEl(el, lerp(fo, o, p), lerp(fy, y, p), lerp(blur0, blur1, p), lerp(fs, s, p)), ease.silk, { delay });
    };
    go(D.kicker, T.kicker, delay0);
    go(D.title, T.title, delay0 + (step === 0 ? 0.25 : 0), step === 0 ? 2.0 : 1.4);
    go(D.rule, T.rule, delay0 + (step === 0 ? 0.6 : 0));
    go(D.instr, T.instr, delay0 + (step === 0 ? 0.9 : 0), step === 0 ? 1.6 : 0.8);
    D.lines.forEach((el, i) => go(el, T.lines[i], delay0 + (step === 1 ? 0.35 + i * 0.3 : 0), step === 1 ? 1.6 : 1.0));
    go(D.close, T.close, delay0 + (step === 2 ? 0.15 : 0), 1.8);
  }
  hideText() { for (const el of [this.dom.kicker, this.dom.title, this.dom.rule, this.dom.instr, this.dom.close, ...this.dom.lines]) { el._st = [0, 1.4, 1]; this.setEl(el, 0, 1.4, 0, 1); } }

  // ---------- light: targets for each step, eased toward every frame
  lightFor(step) {
    return [
      { dawn: 0.75, spread: 0.32, sun: 1.0, elev: 0.5 },
      { dawn: 0.85, spread: 0.45, sun: 0.9, elev: 0.55 },
      { dawn: 1.0, spread: 0.62, sun: 0.45, elev: 0.5 },   // the closing line sits just above the sun: core dimmed and kept low
    ][step];
  }

  copyCloud(tex) {
    const r = this.ctx.renderer, { width: w, height: h } = tex.image;
    if (!this.cloudCopy || this.cloudCopy.width !== w || this.cloudCopy.height !== h) {
      this.cloudCopy?.dispose();
      this.cloudCopy = new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, depthBuffer: false });
      this.copyScene = new THREE.Scene();
      this.copyMat = new THREE.ShaderMaterial({ uniforms: { t: { value: null } }, vertexShader: VERT_FS,
        fragmentShader: 'uniform sampler2D t; varying vec2 vUv; void main(){ gl_FragColor = texture2D(t, vUv); }', depthTest: false });
      this.copyScene.add(fsQuad(this.copyMat));
    }
    this.copyMat.uniforms.t.value = tex;
    r.setRenderTarget(this.cloudCopy); r.render(this.copyScene, this.camera); r.setRenderTarget(null);
    return this.cloudCopy.texture;
  }

  enter(from) {
    const U = this.U;
    this.resize(this.ctx.size.w, this.ctx.size.h);
    busUp(this.ctx, 'prayer');
    this.hideText();
    this.L = { dawn: 0, spread: 0, sun: 0, elev: -1.6 };     // live light (elev in sun-diameters above the limb)
    this.gather = null; this.bed = null; this.textShown = false;
    U.uGather.value = 0; U.uFade.value = 1;
    // always open on the film's closing cloud: the real frame if we came from it, else the same still
    U.tCloud.value = from && from.tex ? this.copyCloud(from.tex) : this.fallbackCloud;
    this.seamT = 0;
    U.uCloudOn.value = 1; U.uHoleR.value = 0; U.uCloudZoom.value = 1; U.uBack.value = 0; U.uPreGlow.value = 0; U.uRimK.value = 1;
    this.post = { ...this.base, toneMap: 0, vignette: 0, grain: 0.02, bloom: 0 };
    this.sfx.play('rise', { gain: 1 });
    this.chimeNext = SEAM.crest;
  }

  seam(t) {
    const U = this.U, S = SEAM;
    U.uPreGlow.value = smooth(invLerp(S.glow[0], S.glow[1], t)) * (1 - smooth(invLerp(S.part[0] + 0.6, S.part[1], t)));
    U.uBack.value = smooth(invLerp(0.5, 2.0, t));
    const pl = invLerp(S.part[0], S.part[1], t), part = ease.glide(pl);
    // the opening has to reach the frame's farthest corner (the top corners, with the sun low), or the last
    // of the cloud hangs there as two gold-rimmed blobs and then vanishes in one frame
    const s = U.uSunS.value, far = Math.hypot(Math.max(s.x, 1 - s.x) * U.uAsp.value, Math.max(s.y, 1 - s.y));
    U.uHoleR.value = part * Math.max(1.35, far + 0.5);
    U.uCloudZoom.value = 1 + 0.9 * part;
    // the last of the cloud thins away and its gold edge dims, so nothing is left to pop when it switches off
    const thin = smooth(invLerp(0.35, 0.92, pl));
    U.uCloudOn.value = t > S.part[1] ? 0 : 1 - thin;
    U.uRimK.value = 1 - 0.8 * thin;
    // the grade slides from the film's flat look into the space look while the cloud still covers
    const g = smooth(invLerp(0.4, 2.6, t));
    this.post.toneMap = g; this.post.vignette = this.base.vignette * g; this.post.bloom = this.base.bloom * smooth(invLerp(1.0, 3.0, t));
    // sunrise: below the limb until the cloud opens, cresting at S.crest
    const k = invLerp(1.2, S.crest + 1.6, t);
    this.L.elev = lerp(-1.6, 0.55, ease.glide(k));
    this.L.dawn = 0.75 * smooth(invLerp(0.8, S.crest - 1.0, t));
    this.L.spread = 0.32 * ease.silk(invLerp(S.crest - 0.4, S.crest + 2.8, t));
    this.L.sun = smooth(invLerp(S.crest - 1.2, S.crest, t));
    if (t >= S.text && !this.textShown) { this.textShown = true; this.applyText(0, false); }
    if (t >= S.bed && !this.bed) this.bed = this.sfx.play('bed', { loop: true, loopLen: 40, gain: 1, fadeIn: 2.2 });
    if (t >= S.crest + 3.4) this.seamT = null;
  }

  setStep(i, instant = false) {
    const prev = this.step; this.step = i;
    if (instant) {
      this.seamT = null; this.U.uCloudOn.value = 0; this.post = { ...this.base };
      Object.assign(this.L, this.lightFor(i)); this.textShown = true;
      this.applyText(i, true);
      if (!this.bed && !SHOT) this.bed = this.sfx.play('bed', { loop: true, loopLen: 40, gain: 1, fadeIn: 1.5 });
      return;
    }
    if (this.seamT !== null) {   // clicked during the sunrise: finish it quickly
      this.seamT = null; this.U.uCloudOn.value = 0; this.post = { ...this.base };
      if (!this.bed) this.bed = this.sfx.play('bed', { loop: true, loopLen: 40, gain: 1, fadeIn: 1.5 });
    }
    this.textShown = true;
    this.applyText(i, false);
    if (i > prev) this.sfx.play('chime', { gain: 0.9 });
  }

  update(t, dt) {
    const U = this.U; U.uTime.value = t;
    if (this.seamT !== null) { this.seamT += dt; this.seam(this.seamT); }
    else if (!this.gather) {
      const tg = this.lightFor(this.step), k = 1 - Math.exp(-dt / 1.6);
      for (const key in tg) this.L[key] += (tg[key] - this.L[key]) * k;
    }
    // camera: slow push in, gentle sway and a slight roll, never still
    const yaw = 0.35 * Math.sin(t * 0.07) * D2R, roll = (-1.2 + 0.9 * Math.sin(t * 0.05)) * D2R;
    const pitch = -(DIP * 180 / Math.PI - 8.6) * D2R + 0.15 * Math.sin(t * 0.09) * D2R;
    const fov = FOV - 2.2 * smooth(t / 60);
    U.uTh.value = Math.tan(fov / 2 * D2R);
    const cam = this.camera;
    cam.rotation.set(pitch, yaw, roll, 'YXZ'); cam.updateMatrixWorld();
    const m = cam.matrixWorld.elements;
    U.uRight.value.set(m[0], m[1], m[2]); U.uUp.value.set(m[4], m[5], m[6]); U.uFwd.value.set(-m[8], -m[9], -m[10]);
    // the sun sits straight ahead, L.elev sun-diameters above the limb (a sun-diameter is ~0.018 rad here)
    const e = -DIP + this.L.elev * 0.018;
    U.uSun.value.set(0, Math.sin(e), -Math.cos(e));
    const d = U.uSun.value, f = U.uFwd.value, z = d.dot(f);
    U.uSunS.value.set(0.5 + d.dot(U.uRight.value) / z / (2 * U.uAsp.value * U.uTh.value), 0.5 + d.dot(U.uUp.value) / z / (2 * U.uTh.value));
    U.uSunVis.value = smooth(invLerp(-0.6, 0.6, this.L.elev));
    U.uSunAmt.value = this.L.sun; U.uDawn.value = this.L.dawn; U.uSpread.value = this.L.spread;
    U.uStars.value = 1 - 0.55 * this.L.dawn;
  }

  async leave() {
    // text out first (the capture only sees WebGL), then the whole sunrise draws in to one dawn glow
    const D = this.dom;
    for (const el of [D.kicker, D.title, D.rule, D.instr, D.close, ...D.lines]) {
      const o = +el.style.opacity || 0, tr = el.style.transform;
      if (o > 0) this.ctx.anim(0.4, (p) => { el.style.opacity = (o * (1 - p)).toFixed(3); el.style.transform = tr; }, ease.silk);
    }
    this.sfx.play('gather', { gain: 1 });
    if (this.bed) this.bed.fade(0, 1.2);
    const U = this.U, s0 = U.uSunS.value.clone(), b0 = { ...this.post };
    this.gather = true; this.seamT = null; U.uCloudOn.value = 0;
    await this.ctx.anim(1.1, (p) => {
      U.uGather.value = p;
      U.uGlowC.value.set(lerp(s0.x, 0.5, ease.glide(p)), lerp(s0.y, 0.5, ease.glide(p)));
      U.uGlowR.value = lerp(0.06, 0.125, ease.silk(p));
      this.post.toneMap = lerp(b0.toneMap, 0, p); this.post.bloom = lerp(b0.bloom, 0, p);
      this.post.vignette = lerp(b0.vignette, 0, p);
    }, ease.linear, { delay: 0.25 });
    return { glow: { x: 0.5, y: 0.5, radius: 0.125, color: '#ffd59a' } };
  }

  exit() {
    this.ctx.audio.fade('prayer', 0, 1.2);
    this.sfx.stopAll(1.2);
    this.bed = null; this.gather = null; this.textShown = false;
  }
}

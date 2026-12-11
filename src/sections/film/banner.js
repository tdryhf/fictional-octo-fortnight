// The "CLASS 8-I" banner that unrolls over the film's last factory shot, when the sign on the roof reads
// "CLASS 8-I ASSEMBLY" (from ~53 s). A navy cloth with gold lettering, wound on two brass rods that drop in
// at the centre and roll apart to open it; a gold sheen crosses the letters, the cloth breathes, and it is
// hauled up out of frame just before the holi cloud fills the screen. Everything is driven by the film's own
// clock (the video's currentTime), so it stays locked to the picture. If anything here fails, the film plays
// on without it (the film section guards every call).
import * as THREE from 'three';
import { ease, clamp, smooth, invLerp, lerp, rng } from '../../core/util.js';

// film-time cues (seconds into film-hd.mp4)
export const CUE = {
  drop: [53.05, 53.6],     // rods (rolled) drop in at the centre
  open: [53.55, 54.95],    // they roll apart, opening the cloth
  sheen: [54.45, 55.6],    // a gold glint crosses the letters as the cloth settles
  close: [55.85, 56.5],   // rolls back up onto the rods, fully opaque (never see-through over the film's sign)
  lift: [56.4, 56.95],     // then hauled up out of frame before the holi cloud
};

const TEX_W = 2400, TEX_H = 640;
const CORE = 0.026;       // rod radius under the cloth (world units; the screen is 2 units tall)
const K = 0.011;          // how fast the roll thickens per unit of wound cloth

function drawCloth() {
  const c = document.createElement('canvas'); c.width = TEX_W; c.height = TEX_H;
  const g = c.getContext('2d');
  // the cloth: deep navy velvet, lighter through the middle
  const bg = g.createLinearGradient(0, 0, 0, TEX_H);
  bg.addColorStop(0, '#081129'); bg.addColorStop(0.22, '#12255a'); bg.addColorStop(0.5, '#183170');
  bg.addColorStop(0.78, '#12255a'); bg.addColorStop(1, '#081129');
  g.fillStyle = bg; g.fillRect(0, 0, TEX_W, TEX_H);
  // a fine diagonal weave
  g.globalAlpha = 0.06; g.strokeStyle = '#9fb6ff'; g.lineWidth = 1;
  for (let x = -TEX_H; x < TEX_W; x += 7) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x + TEX_H, TEX_H); g.stroke(); }
  g.globalAlpha = 0.05; g.strokeStyle = '#000';
  for (let x = 0; x < TEX_W + TEX_H; x += 9) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x - TEX_H, TEX_H); g.stroke(); }
  g.globalAlpha = 1;
  // gold foil gradient, used for the border and the lettering
  const gold = (y0, y1) => {
    const f = g.createLinearGradient(0, y0, 0, y1);
    f.addColorStop(0, '#fff3c4'); f.addColorStop(0.28, '#f2c96a'); f.addColorStop(0.5, '#b8812c');
    f.addColorStop(0.62, '#d9a646'); f.addColorStop(0.82, '#ffe7a3'); f.addColorStop(1, '#9a6a22');
    return f;
  };
  // hems: a darker band top and bottom, then a double gold rule
  g.fillStyle = 'rgba(0,0,0,.35)'; g.fillRect(0, 0, TEX_W, 34); g.fillRect(0, TEX_H - 34, TEX_W, 34);
  g.strokeStyle = gold(0, TEX_H); g.lineWidth = 7; g.strokeRect(46, 46, TEX_W - 92, TEX_H - 92);
  g.lineWidth = 2.5; g.strokeRect(66, 66, TEX_W - 132, TEX_H - 132);
  // corner diamonds
  g.fillStyle = gold(0, TEX_H);
  for (const [x, y] of [[66, 66], [TEX_W - 66, 66], [66, TEX_H - 66], [TEX_W - 66, TEX_H - 66]]) {
    g.save(); g.translate(x, y); g.rotate(Math.PI / 4); g.fillRect(-13, -13, 26, 26); g.restore();
  }
  // side ornaments: a short rule ending in a diamond, either side of the kicker line
  const mid = TEX_W / 2;
  // the name
  const size = 262;
  g.font = `900 ${size}px "Playfair Display", Georgia, serif`;
  if ('letterSpacing' in g) g.letterSpacing = '14px';
  g.textAlign = 'center'; g.textBaseline = 'alphabetic';
  const base = 352;
  g.save();
  g.shadowColor = 'rgba(0,0,0,.65)'; g.shadowBlur = 26; g.shadowOffsetY = 12;
  g.fillStyle = '#4a2f0c'; g.fillText('CLASS 8-I', mid, base + 5);   // embossed underside
  g.restore();
  g.fillStyle = gold(base - size * 0.78, base + 8); g.fillText('CLASS 8-I', mid, base);
  g.lineWidth = 2; g.strokeStyle = 'rgba(255,244,210,.55)'; g.strokeText('CLASS 8-I', mid, base);
  // kicker
  g.font = '700 66px "Space Mono", "Courier New", monospace';
  if ('letterSpacing' in g) g.letterSpacing = '14px';
  g.fillStyle = '#ecd9a6';
  const kick = 'BREAKING STEREOTYPES', ky = 530;
  g.fillText(kick, mid + 8, ky);
  const kw = g.measureText(kick).width / 2 + 40;
  g.fillStyle = gold(ky - 30, ky);
  for (const s of [-1, 1]) {
    g.fillRect(mid + s * kw - (s > 0 ? 0 : 120), ky - 24, 120, 4);
    g.save(); g.translate(mid + s * (kw + 128), ky - 22); g.rotate(Math.PI / 4); g.fillRect(-7, -7, 14, 14); g.restore();
  }
  if ('letterSpacing' in g) g.letterSpacing = '0px';
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace; tex.anisotropy = 8; tex.generateMipmaps = true;
  tex.minFilter = THREE.LinearMipmapLinearFilter;
  return tex;
}

export class Banner {
  constructor(scene) {
    this.group = new THREE.Group(); this.group.visible = false; scene.add(this.group);
    this.U = {
      tCloth: { value: null }, uW: { value: 2.4 }, uH: { value: 0.64 }, uR: { value: 0 }, uOuter: { value: CORE },
      uTime: { value: 0 }, uWave: { value: 0 }, uAlpha: { value: 0 }, uSheen: { value: -1 }, uTotal: { value: 1 },
    };
    const geo = new THREE.PlaneGeometry(1, 1, 360, 6);
    this.cloth = new THREE.Mesh(geo, new THREE.ShaderMaterial({
      uniforms: this.U, side: THREE.DoubleSide, transparent: true, depthTest: true, depthWrite: true,
      vertexShader: /* glsl */`
        uniform float uW, uH, uR, uOuter, uTime, uWave, uTotal;
        varying vec2 vUv; varying vec3 vN; varying float vRoll, vX;
        void main(){
          vUv = uv;
          float X = position.x * uW, Y = position.y * uH;
          float ax = abs(X), sg = X < 0. ? -1. : 1.;
          vec3 P; vec3 N = vec3(0., 0., 1.);
          if (ax <= uR) {
            // open cloth: a slow breath travelling across it, pinned at the rods
            float pin = smoothstep(0., .25, uR - ax);
            float w = uWave * pin * (sin(X * 4.2 - uTime * 1.3) * .010 + sin(X * 9.1 + Y * 3. + uTime * 2.1) * .004);
            P = vec3(X, Y, w);
            N = normalize(vec3(-uWave * pin * (cos(X * 4.2 - uTime * 1.3) * .042), 0., 1.));
            vRoll = 0.;
          } else {
            // wound on the rod: a spiral from the outer layer inwards
            float s = ax - uR;
            float r = max(uOuter - s * ${K.toFixed(4)}, ${(CORE * 0.98).toFixed(4)});
            float a = log(uOuter / r) / ${K.toFixed(4)};
            P = vec3(sg * (uR + r * sin(a)), Y, -uOuter + r * cos(a));
            N = vec3(sg * sin(a), 0., cos(a));
            vRoll = 1.;
          }
          vX = ax;
          vN = normalize(normalMatrix * N);
          gl_Position = projectionMatrix * modelViewMatrix * vec4(P, 1.);
        }`,
      fragmentShader: /* glsl */`
        uniform sampler2D tCloth; uniform float uAlpha, uSheen, uR;
        varying vec2 vUv; varying vec3 vN; varying float vRoll, vX;
        void main(){
          vec3 c = texture2D(tCloth, vUv).rgb;
          vec3 n = normalize(vN); if (!gl_FrontFacing) { n = -n; c = vec3(.035, .05, .11); }
          vec3 L = normalize(vec3(-.35, .55, .85));
          float dif = .6 + .55 * max(dot(n, L), 0.);
          // gold in the texture: warm and bright
          float goldness = smoothstep(.12, .35, c.r - c.b) * smoothstep(.05, .3, c.r);
          // a glint sweeping across, slanted
          float band = exp(-pow((vUv.x - uSheen - (vUv.y - .5) * .12) * 11., 2.));
          vec3 spec = vec3(1., .88, .6) * pow(max(dot(reflect(-L, n), vec3(0., 0., 1.)), 0.), 18.) * .25;
          c *= dif;
          c += goldness * (band * vec3(1.6, 1.25, .7) + spec * 2.);
          // shadow where the cloth meets its roll
          c *= mix(1., .55, vRoll * .6) * (1. - .35 * exp(-(uR - vX) * 40.) * (1. - vRoll));
          gl_FragColor = vec4(c, uAlpha);
        }`,
    }));
    this.cloth.frustumCulled = false; this.cloth.renderOrder = 7;
    this.group.add(this.cloth);

    // soft shadow the banner throws on the scene behind it
    this.shadowMat = new THREE.ShaderMaterial({
      uniforms: { ...this.U, uSW: { value: 1 } }, transparent: true, depthTest: false, depthWrite: false,
      vertexShader: /* glsl */`varying vec2 vP; uniform float uSW, uH; void main(){ vP = position.xy * vec2(uSW + .5, uH + .5); gl_Position = projectionMatrix * modelViewMatrix * vec4(vP, 0., 1.); }`,
      fragmentShader: /* glsl */`
        uniform float uSW, uH, uAlpha; varying vec2 vP;
        void main(){
          vec2 d = max(abs(vP) - vec2(uSW, uH) * .5 + .02, 0.);
          float a = exp(-dot(d, d) * 260.) * .55 * uAlpha;
          gl_FragColor = vec4(0., 0., 0., a);
        }`,
    });
    this.shadow = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), this.shadowMat);
    this.shadow.position.set(0.035, -0.05, -0.12); this.shadow.renderOrder = 6; this.shadow.frustumCulled = false;
    this.group.add(this.shadow);

    // brass rods with turned finials
    this.brassMat = new THREE.ShaderMaterial({
      uniforms: { uAlpha: this.U.uAlpha }, transparent: true,
      vertexShader: /* glsl */`varying vec3 vN, vV; void main(){ vec4 mv = modelViewMatrix * vec4(position, 1.); vN = normalize(normalMatrix * normal); vV = -mv.xyz; gl_Position = projectionMatrix * mv; }`,
      fragmentShader: /* glsl */`
        uniform float uAlpha; varying vec3 vN, vV;
        void main(){
          vec3 n = normalize(vN), v = normalize(vV), L = normalize(vec3(-.35, .55, .85));
          vec3 base = vec3(.62, .40, .13);
          float dif = .35 + .75 * max(dot(n, L), 0.);
          float sp = pow(max(dot(reflect(-L, n), v), 0.), 40.);
          float fr = pow(1. - max(dot(n, v), 0.), 3.);
          vec3 c = base * dif + vec3(1., .86, .55) * (sp * 1.6 + fr * .35);
          gl_FragColor = vec4(c, uAlpha);
        }`,
    });
    this.rods = [-1, 1].map(() => {
      const r = new THREE.Group();
      const bar = new THREE.Mesh(new THREE.CylinderGeometry(CORE * 0.9, CORE * 0.9, 1, 24), this.brassMat);
      const capGeo = new THREE.SphereGeometry(CORE * 1.75, 24, 16);
      const tipGeo = new THREE.ConeGeometry(CORE * 0.9, CORE * 2.6, 20);
      const caps = [1, -1].map((s) => {
        const k = new THREE.Group();
        const ball = new THREE.Mesh(capGeo, this.brassMat);
        const tip = new THREE.Mesh(tipGeo, this.brassMat); tip.position.y = s * CORE * 2.4; if (s < 0) tip.rotation.z = Math.PI;
        k.add(ball, tip); r.add(k); return k;
      });
      r.add(bar); r.userData = { bar, caps };
      [bar, ...caps].forEach((m) => { m.renderOrder = 8; });
      r.traverse((m) => { m.frustumCulled = false; m.renderOrder = 8; });
      this.group.add(r);
      return r;
    });

    // gold sparks shed by the rods' finials and edges as they roll apart (a light touch: 140 points)
    const N = 140, rr = rng(853), a = new Float32Array(N * 4), b = new Float32Array(N * 4);
    for (let i = 0; i < N * 4; i++) { a[i] = rr(); b[i] = rr(); }
    const sg = new THREE.BufferGeometry();
    sg.setAttribute('position', new THREE.BufferAttribute(new Float32Array(N * 3), 3));
    sg.setAttribute('aA', new THREE.BufferAttribute(a, 4));
    sg.setAttribute('aB', new THREE.BufferAttribute(b, 4));
    this.sparkU = { uFt: { value: 0 }, uPx: { value: 1 }, uAlpha: this.U.uAlpha, uW: this.U.uW, uH: this.U.uH };
    this.sparks = new THREE.Points(sg, new THREE.ShaderMaterial({
      uniforms: this.sparkU, transparent: true, depthTest: false, depthWrite: false, blending: THREE.AdditiveBlending,
      vertexShader: /* glsl */`
        attribute vec4 aA, aB; uniform float uFt, uPx, uW, uH;
        varying vec3 vCol; varying float vA;
        float glide(float t){ t = clamp(t, 0., 1.); return t < .5 ? 4. * t * t * t : 1. - pow(-2. * t + 2., 3.) / 2.; }
        void main(){
          float t0 = ${CUE.open[0].toFixed(3)}, t1 = ${CUE.open[1].toFixed(3)};
          float te = t0 + .05 + pow(aA.x, .8) * (t1 - t0 - .15);     // when it leaves the rod
          float life = .5 + aA.y * .7, age = uFt - te;
          if (age < 0. || age > life) { gl_Position = vec4(2., 2., 2., 1.); gl_PointSize = 0.; return; }
          float hw = uW * .5;
          float R = mix(${(CORE * 2).toFixed(4)}, hw, glide((te - t0) / (t1 - t0)));
          float side = aA.w < .5 ? -1. : 1.;
          // most from the finials (top and bottom), some from along the cloth edge
          float yy = aA.z < .7 ? (aA.z < .35 ? 1. : -1.) * (uH * .55 + .03) : (aB.w - .5) * uH;
          vec2 v = vec2(side * (.15 + .55 * aB.x), (aB.y - .35) * .9);
          float k = 3., f = (1. - exp(-k * age)) / k;
          vec3 P = vec3(side * R + v.x * f, yy + v.y * f - .7 * age * age, .05 + aB.z * .05);
          vec4 mv = modelViewMatrix * vec4(P, 1.);
          gl_Position = projectionMatrix * mv;
          float heat = 1. - age / life;
          gl_PointSize = (1.8 + 3.2 * aB.w * aB.w) * uPx * (.4 + .6 * sqrt(heat));
          vCol = mix(vec3(1., .55, .15), vec3(1., .9, .6), smoothstep(.3, .9, heat));
          vA = smoothstep(0., .03, age) * (.3 + .7 * heat) * (.7 + .3 * sin(age * 50. + aB.z * 30.));
        }`,
      fragmentShader: /* glsl */`
        uniform float uAlpha; varying vec3 vCol; varying float vA;
        void main(){ vec2 d = gl_PointCoord - .5; float a = exp(-dot(d, d) * 24.); gl_FragColor = vec4(vCol * a * vA * 2.2 * uAlpha, 1.); }`,
    }));
    this.sparks.frustumCulled = false; this.sparks.renderOrder = 9;
    this.group.add(this.sparks);
  }

  async load() {
    try {
      await Promise.race([
        Promise.all(['900 262px "Playfair Display"', '700 66px "Space Mono"'].map((f) => document.fonts.load(f))),
        new Promise((r) => setTimeout(r, 3000)),
      ]);
    } catch (e) { /* draw with whatever font is there */ }
    this.U.tCloth.value = drawCloth();
    this.ok = true;
  }

  /** Size to the screen: screen height is 2 world units, width 2*aspect. */
  layout(aspect, px = 1) {
    this.sparkU.uPx.value = px;
    const W = Math.min(2.5, 2 * aspect * 0.72), H = W * TEX_H / TEX_W;
    this.W = W; this.H = H;
    this.U.uW.value = W; this.U.uH.value = H;
    this.y0 = 0.40;   // over the factory's windows, under the "CLASS 8-I ASSEMBLY" sign
    this.rods.forEach((r) => {
      const len = H * 1.1;
      r.userData.bar.scale.y = len;
      r.userData.caps.forEach((k, i) => { k.position.y = (i === 0 ? 1 : -1) * (len / 2 + CORE * 0.9); });
    });
  }

  hide() { this.group.visible = false; }

  /** ft: film time in seconds; t: show time; fade: 0..1 overall (the film's own fades). */
  update(ft, t, fade = 1) {
    if (!this.ok) return;
    const C = CUE;
    if (ft < C.drop[0] - 0.05 || ft > C.lift[1] + 0.05 || fade <= 0.001) { this.group.visible = false; return; }
    this.group.visible = true;
    const U = this.U, W = this.W, H = this.H;
    // drop in, rolled, with a weighty landing
    const d = ease.land(invLerp(C.drop[0], C.drop[1], ft));
    const lift = ease.expoIn(invLerp(C.lift[0], C.lift[1], ft));
    const y = this.y0 + (1 - d) * 1.35 + lift * 1.5;
    // open: the rods roll apart from the middle
    const o = ease.glide(invLerp(C.open[0], C.open[1], ft)) * (1 - ease.glide(invLerp(C.close[0], C.close[1], ft)));
    const half = W / 2;
    const wound0 = half - CORE * 2;               // cloth on each rod while closed
    const R = lerp(half - wound0, half, o);        // half-width of open cloth
    const wound = half - R;
    const outer = CORE + wound * K;
    U.uR.value = R; U.uOuter.value = outer;
    U.uTime.value = t;
    this.sparkU.uFt.value = ft;
    U.uWave.value = smooth(invLerp(C.open[1] - 0.4, C.open[1] + 0.6, ft));
    U.uSheen.value = lerp(-0.25, 1.25, smooth(invLerp(C.sheen[0], C.sheen[1], ft)));
    // fully opaque the whole time it's on screen: it arrives and leaves by moving, never by going see-through
    U.uAlpha.value = fade >= 0.999 ? 1 : clamp(fade);
    // a slight swing as it lands and as it opens, then still
    const sway = Math.sin((ft - C.drop[1]) * 5.2) * Math.exp(-Math.max(ft - C.drop[1], 0) * 2.2) * 0.02 * d;
    this.group.position.set(0, y, 0.0);
    this.group.rotation.set(0, 0, sway - lift * 0.05);
    this.rods.forEach((r, i) => {
      const s = i === 0 ? -1 : 1;
      r.position.set(s * R, 0, -outer);
      r.rotation.y = -s * (R / Math.max(outer, 1e-3));   // spins as it rolls
    });
    this.shadowMat.uniforms.uSW.value = 2 * R + outer * 2;
  }
}

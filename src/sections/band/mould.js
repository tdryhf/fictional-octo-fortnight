import * as THREE from 'three';
import { mergeGeometries } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { rng } from '../../core/util.js';

// A plaster mould that shatters. Every fragment's flight is a pure function of `uBreak`
// (0 = sealed, 1 = gone), so scrubbing backwards re-assembles it exactly.

/* ---- Voronoi cells by half-plane clipping (small N, runs once at load) ---- */
function clip(poly, nx, ny, c) {
  // keep points with nx*x + ny*y <= c
  const out = [];
  for (let i = 0; i < poly.length; i++) {
    const a = poly[i], b = poly[(i + 1) % poly.length];
    const da = nx * a[0] + ny * a[1] - c, db = nx * b[0] + ny * b[1] - c;
    if (da <= 0) out.push(a);
    if ((da < 0) !== (db < 0)) {
      const t = da / (da - db);
      out.push([a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]);
    }
  }
  return out;
}
function voronoi(w, h, n, r, focus) {
  const seeds = [];
  for (let i = 0; i < n; i++) {
    // denser near the focus point (where the crack starts)
    let x = (r() - 0.5) * w, y = (r() - 0.5) * h;
    if (focus && r() < 0.35) { x = focus[0] + (r() - 0.5) * w * 0.35; y = focus[1] + (r() - 0.5) * h * 0.35; }
    seeds.push([Math.max(-w / 2, Math.min(w / 2, x)), Math.max(-h / 2, Math.min(h / 2, y))]);
  }
  const rect = [[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]];
  return seeds.map((s, i) => {
    let poly = rect;
    for (let j = 0; j < seeds.length && poly.length; j++) {
      if (j === i) continue;
      const o = seeds[j];
      const nx = o[0] - s[0], ny = o[1] - s[1];
      const c = (nx * (o[0] + s[0]) + ny * (o[1] + s[1])) / 2;
      poly = clip(poly, nx, ny, c);
    }
    return poly;
  }).filter((p) => p.length >= 3);
}

/* ---- stamp texture: oxblood rubber-stamp ink, distressed ---- */
export function stampTexture(lines, { big = false } = {}) {
  const W = 1024, H = 512;
  const c = document.createElement('canvas'); c.width = W; c.height = H;
  const g = c.getContext('2d');
  const r = rng(lines.join('').length * 7 + 3);
  g.translate(W / 2, H / 2); g.rotate(-0.06); g.translate(-W / 2, -H / 2);
  g.strokeStyle = '#6e1712'; g.fillStyle = '#6e1712';
  g.lineWidth = 14; g.strokeRect(40, 40, W - 80, H - 80);
  g.lineWidth = 5; g.strokeRect(66, 66, W - 132, H - 132);
  g.textAlign = 'center'; g.textBaseline = 'middle';
  const size = big ? 150 : lines.length > 1 ? 118 : 150;
  g.font = `700 ${size}px "Space Mono", monospace`;
  const lh = size * 1.08;
  lines.forEach((l, i) => {
    const y = H / 2 + (i - (lines.length - 1) / 2) * lh;
    let fs = size; g.font = `700 ${fs}px "Space Mono", monospace`;
    while (g.measureText(l).width > W - 170 && fs > 40) { fs -= 4; g.font = `700 ${fs}px "Space Mono", monospace`; }
    g.fillText(l, W / 2, y + 4);
  });
  // distress: eat away ink in speckles and dragged streaks
  g.globalCompositeOperation = 'destination-out';
  for (let i = 0; i < 2600; i++) { g.globalAlpha = r() * 0.9; const s = r() * 5 + 1; g.fillRect(r() * W, r() * H, s, s); }
  for (let i = 0; i < 40; i++) { g.globalAlpha = 0.25 + r() * 0.4; g.fillRect(r() * W, r() * H, 60 + r() * 220, 2 + r() * 5); }
  g.globalAlpha = 1; g.globalCompositeOperation = 'source-over';
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 8;
  return t;
}

/**
 * Build a mould around a box. opts:
 *  min, max: THREE.Vector3 inner extents (mould-local), thick, density (cells per m²),
 *  stamp: [lines] | null, stampRect: [cx, cy, w, h] on the front face (in face coords),
 *  focus: [x,y] crack origin on the front face, seed, faces: which faces to build
 */
export function buildMould(opts) {
  const { min, max, thick = 0.05, density = 34, seed = 1, stamp = null, faces = ['front', 'back', 'left', 'right', 'top'], color = '#d9cdb5', power = 1 } = opts;
  const r = rng(seed);
  const W = max.x - min.x, H = max.y - min.y, D = max.z - min.z;
  const center = new THREE.Vector3().addVectors(min, max).multiplyScalar(0.5);
  const focus = opts.focus || [0, H * 0.1];
  const origin = new THREE.Vector3(center.x + focus[0], center.y + focus[1], max.z); // where the shock starts
  const stampRect = opts.stampRect || [0, H * 0.08, W * 0.82, W * 0.41];

  // face frames: origin point, u axis, v axis, outward normal, size
  const F = {
    front: { o: new THREE.Vector3(center.x, center.y, max.z), u: new THREE.Vector3(1, 0, 0), v: new THREE.Vector3(0, 1, 0), n: new THREE.Vector3(0, 0, 1), w: W, h: H, id: 0 },
    back: { o: new THREE.Vector3(center.x, center.y, min.z), u: new THREE.Vector3(-1, 0, 0), v: new THREE.Vector3(0, 1, 0), n: new THREE.Vector3(0, 0, -1), w: W, h: H, id: 1 },
    left: { o: new THREE.Vector3(min.x, center.y, center.z), u: new THREE.Vector3(0, 0, 1), v: new THREE.Vector3(0, 1, 0), n: new THREE.Vector3(-1, 0, 0), w: D + thick * 2, h: H, id: 2 },
    right: { o: new THREE.Vector3(max.x, center.y, center.z), u: new THREE.Vector3(0, 0, -1), v: new THREE.Vector3(0, 1, 0), n: new THREE.Vector3(1, 0, 0), w: D + thick * 2, h: H, id: 3 },
    top: { o: new THREE.Vector3(center.x, max.y, center.z), u: new THREE.Vector3(1, 0, 0), v: new THREE.Vector3(0, 0, -1), n: new THREE.Vector3(0, 1, 0), w: W + thick * 2, h: D + thick * 2, id: 4 },
  };

  const pieces = [];
  const tmp = new THREE.Vector3();
  for (const name of faces) {
    const f = F[name];
    const n = Math.max(10, Math.round(f.w * f.h * density));
    const cells = voronoi(f.w, f.h, n, r, name === 'front' ? focus : null);
    for (const poly of cells) {
      let cx = 0, cy = 0; poly.forEach((p) => { cx += p[0]; cy += p[1]; }); cx /= poly.length; cy /= poly.length;
      // hairline gap: shrink towards the centroid
      const shrink = 0.0016;
      const pts = poly.map(([x, y]) => {
        const dx = x - cx, dy = y - cy, l = Math.hypot(dx, dy) || 1;
        return new THREE.Vector2(x - (dx / l) * shrink, y - (dy / l) * shrink);
      });
      const shape = new THREE.Shape(pts);
      const geo = new THREE.ExtrudeGeometry(shape, { depth: thick * (0.85 + r() * 0.3), bevelEnabled: true, bevelThickness: 0.004, bevelSize: 0.004, bevelSegments: 1, curveSegments: 1 });
      const nonIdx = geo.toNonIndexed(); geo.dispose();
      const pos = nonIdx.attributes.position, nor = nonIdx.attributes.normal;
      const cnt = pos.count;
      const fuv = new Float32Array(cnt * 2), face = new Float32Array(cnt), front = new Float32Array(cnt);
      const m = new THREE.Matrix4().makeBasis(f.u, f.v, f.n).setPosition(f.o);
      const nm = new THREE.Matrix3().setFromMatrix4(m);
      for (let i = 0; i < cnt; i++) {
        const lx = pos.getX(i), ly = pos.getY(i), lnz = nor.getZ(i);
        fuv[i * 2] = (lx - (stampRect[0] - stampRect[2] / 2)) / stampRect[2];
        fuv[i * 2 + 1] = (ly - (stampRect[1] - stampRect[3] / 2)) / stampRect[3];
        face[i] = f.id;
        front[i] = lnz > 0.9 ? 1 : 0; // outer skin (extrude cap at +depth faces +z of the shape frame)
        tmp.set(lx, ly, pos.getZ(i)).applyMatrix4(m); pos.setXYZ(i, tmp.x, tmp.y, tmp.z);
        tmp.set(nor.getX(i), nor.getY(i), nor.getZ(i)).applyMatrix3(nm).normalize(); nor.setXYZ(i, tmp.x, tmp.y, tmp.z);
      }
      const ctr = new THREE.Vector3(cx, cy, thick / 2).applyMatrix4(m);
      // outward flight: away from the shock origin, biased along the face normal, a little up
      const away = ctr.clone().sub(origin);
      const dist = away.length();
      const dir = f.n.clone().multiplyScalar(1.1).add(away.normalize().multiplyScalar(0.9)).add(new THREE.Vector3((r() - 0.5) * 0.5, 0.35 + r() * 0.5, (r() - 0.5) * 0.5)).normalize();
      const delay = Math.min(0.42, dist * 0.22 / Math.max(1, (W + H) * 0.25) + r() * 0.06);
      const axis = new THREE.Vector3(r() - 0.5, r() - 0.5, r() - 0.5).normalize();
      const params = [delay, (1.5 + r() * 4) * (r() < 0.5 ? -1 : 1), (1.4 + r() * 2.2) * power];
      const aCenter = new Float32Array(cnt * 3), aDir = new Float32Array(cnt * 3), aAxis = new Float32Array(cnt * 3), aParams = new Float32Array(cnt * 4);
      const shade = 0.9 + r() * 0.14;
      for (let i = 0; i < cnt; i++) {
        aCenter.set([ctr.x, ctr.y, ctr.z], i * 3); aDir.set([dir.x, dir.y, dir.z], i * 3); aAxis.set([axis.x, axis.y, axis.z], i * 3);
        aParams.set([params[0], params[1], params[2], shade], i * 4);
      }
      nonIdx.setAttribute('aCenter', new THREE.BufferAttribute(aCenter, 3));
      nonIdx.setAttribute('aDir', new THREE.BufferAttribute(aDir, 3));
      nonIdx.setAttribute('aAxis', new THREE.BufferAttribute(aAxis, 3));
      nonIdx.setAttribute('aParams', new THREE.BufferAttribute(aParams, 4));
      nonIdx.setAttribute('aFuv', new THREE.BufferAttribute(fuv, 2));
      nonIdx.setAttribute('aFace', new THREE.BufferAttribute(face, 1));
      nonIdx.setAttribute('aFront', new THREE.BufferAttribute(front, 1));
      nonIdx.deleteAttribute('uv');
      pieces.push(nonIdx);
    }
  }
  const geometry = mergeGeometries(pieces);
  pieces.forEach((p) => p.dispose());

  const uniforms = {
    uBreak: { value: 0 }, uCrack: { value: 0 }, uStamp: { value: stamp ? stampTexture(stamp, { big: opts.bigStamp }) : null },
    uHasStamp: { value: stamp ? 1 : 0 }, uGravity: { value: 2.4 }, uDim: { value: 1 },
  };
  const mat = new THREE.MeshStandardMaterial({ color, roughness: 0.92, metalness: 0 });
  mat.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, uniforms);
    s.vertexShader = /* glsl */`
      attribute vec3 aCenter; attribute vec3 aDir; attribute vec3 aAxis; attribute vec4 aParams;
      attribute vec2 aFuv; attribute float aFace; attribute float aFront;
      uniform float uBreak; uniform float uCrack; uniform float uGravity;
      varying vec2 vFuv; varying float vStampOK; varying float vShade; varying vec3 vRest;
      vec3 rotAxis(vec3 v, vec3 a, float ang){ float c=cos(ang), s=sin(ang); return v*c + cross(a,v)*s + a*dot(a,v)*(1.0-c); }
      float lifeT(){ return clamp((uBreak - aParams.x) / 0.55, 0.0, 1.0); }
    ` + s.vertexShader
      .replace('#include <beginnormal_vertex>', `#include <beginnormal_vertex>
        { float lt = lifeT(); objectNormal = rotAxis(objectNormal, aAxis, aParams.y * lt * 1.6); }`)
      .replace('#include <begin_vertex>', `#include <begin_vertex>
        {
          float lt = lifeT();
          vRest = position;
          vec3 p = position - aCenter;
          p = rotAxis(p, aAxis, aParams.y * lt * 1.6);
          p *= 1.0 - smoothstep(0.72, 1.0, lt);
          float travel = aParams.z * (1.0 - pow(1.0 - lt, 2.2));
          vec3 off = aDir * travel + vec3(0.0, -uGravity * lt * lt, 0.0);
          off += aDir * 0.006 * uCrack * (0.4 + fract(aParams.w * 37.0));
          transformed = aCenter + p + off;
        }`)
      .replace('#include <uv_vertex>', `#include <uv_vertex>
        vFuv = aFuv; vStampOK = (aFace < 0.5 && aFront > 0.5) ? 1.0 : 0.0; vShade = aParams.w;`);
    s.fragmentShader = /* glsl */`
      uniform sampler2D uStamp; uniform float uHasStamp; uniform float uDim;
      varying vec2 vFuv; varying float vStampOK; varying float vShade; varying vec3 vRest;
      float h3(vec3 p){ p = fract(p*0.3183099+0.1); p*=17.0; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }
      float vnoise(vec3 x){ vec3 i=floor(x), f=fract(x); f=f*f*(3.0-2.0*f);
        return mix(mix(mix(h3(i),h3(i+vec3(1,0,0)),f.x),mix(h3(i+vec3(0,1,0)),h3(i+vec3(1,1,0)),f.x),f.y),
                   mix(mix(h3(i+vec3(0,0,1)),h3(i+vec3(1,0,1)),f.x),mix(h3(i+vec3(0,1,1)),h3(i+vec3(1,1,1)),f.x),f.y),f.z); }
    ` + s.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
        {
          float n = vnoise(vRest*38.0)*0.5 + vnoise(vRest*9.0)*0.5;
          diffuseColor.rgb *= vShade * (0.86 + 0.18*n);
          if (uHasStamp > 0.5 && vStampOK > 0.5 && vFuv.x > 0.0 && vFuv.x < 1.0 && vFuv.y > 0.0 && vFuv.y < 1.0) {
            vec4 ink = texture2D(uStamp, vFuv);
            diffuseColor.rgb = mix(diffuseColor.rgb, ink.rgb * 0.9, ink.a * (0.78 + 0.22*n));
          }
          diffuseColor.rgb *= uDim;
        }`);
  };
  const mesh = new THREE.Mesh(geometry, mat);
  mesh.frustumCulled = false;

  // light trapped inside: seen only through the opening seams, flashes as it bursts
  const glowMat = new THREE.ShaderMaterial({
    uniforms: { uI: { value: 0 }, uCol: { value: new THREE.Color('#ffd9a0') } },
    vertexShader: 'varying vec3 vN; varying vec3 vV; void main(){ vec4 mv = modelViewMatrix*vec4(position,1.); vN = normalize(normalMatrix*normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix*mv; }',
    fragmentShader: 'uniform float uI; uniform vec3 uCol; varying vec3 vN; varying vec3 vV; void main(){ float f = pow(abs(dot(vN,vV)),0.6); gl_FragColor = vec4(uCol*uI*f, 1.0); }',
    blending: THREE.AdditiveBlending, depthWrite: false, transparent: true, side: THREE.BackSide,
  });
  const glow = new THREE.Mesh(new THREE.BoxGeometry(W * 0.98, H * 0.98, D * 0.98), glowMat);
  glow.position.copy(center);
  glow.renderOrder = -1;

  // plaster dust: bursts with the break, drifts, settles
  const DN = Math.round(220 + W * H * 160);
  const dPos = new Float32Array(DN * 3), dDir = new Float32Array(DN * 4);
  for (let i = 0; i < DN; i++) {
    const fx = (r() - 0.5) * W, fy = r() * H, side = r();
    const p = side < 0.6 ? [center.x + fx, min.y + fy, max.z + thick] : side < 0.8 ? [min.x - thick, min.y + fy, center.z + (r() - 0.5) * D] : [max.x + thick, min.y + fy, center.z + (r() - 0.5) * D];
    dPos.set(p, i * 3);
    const d = new THREE.Vector3(p[0] - center.x, (r() - 0.3) * 0.8, p[2] - center.z + 0.3).normalize();
    dDir.set([d.x, d.y, d.z, r()], i * 4);
  }
  const dGeo = new THREE.BufferGeometry();
  dGeo.setAttribute('position', new THREE.BufferAttribute(dPos, 3));
  dGeo.setAttribute('aDir', new THREE.BufferAttribute(dDir, 4));
  const dustMat = new THREE.ShaderMaterial({
    uniforms: { uBreak: uniforms.uBreak, uPx: { value: 1 }, uCol: { value: new THREE.Color('#e8dcc4') }, uLight: { value: 1 } },
    vertexShader: /* glsl */`
      attribute vec4 aDir; uniform float uBreak; uniform float uPx; varying float vA;
      void main(){
        float lt = clamp((uBreak - 0.04) / 0.96, 0.0, 1.0);
        float d = (0.15 + aDir.w * 1.1) * (1.0 - pow(1.0 - lt, 3.0));
        vec3 p = position + aDir.xyz * d + vec3(0.0, -0.25 * lt * lt + 0.12*lt, 0.0);
        vec4 mv = modelViewMatrix * vec4(p, 1.0);
        gl_Position = projectionMatrix * mv;
        float life = smoothstep(0.0, 0.06, lt) * (1.0 - smoothstep(0.35, 1.0, lt));
        vA = life * (0.25 + aDir.w * 0.5);
        gl_PointSize = uPx * (0.006 + aDir.w * 0.014) * 900.0 / -mv.z;
      }`,
    fragmentShader: 'uniform vec3 uCol; uniform float uLight; varying float vA; void main(){ vec2 q = gl_PointCoord-0.5; float a = smoothstep(0.5,0.0,length(q)); gl_FragColor = vec4(uCol*uLight, a*vA*0.55); }',
    transparent: true, depthWrite: false,
  });
  const dust = new THREE.Points(dGeo, dustMat);
  dust.frustumCulled = false;

  const group = new THREE.Group();
  group.add(mesh, glow, dust);

  return {
    group, mesh, uniforms, center, size: new THREE.Vector3(W, H, D),
    /** b: break 0..1, crack: hairline glow 0..1 */
    set(b, crack = 0, flashGain = 1) {
      uniforms.uBreak.value = b;
      uniforms.uCrack.value = crack;
      // inner light: a soft leak while cracking, a flash as it bursts, then nothing
      const flash = Math.exp(-Math.pow((b - 0.12) / 0.09, 2));
      glowMat.uniforms.uI.value = (crack * 0.9 + flash * 2.6 * (b < 0.6 ? 1 : 0)) * flashGain;
      mesh.visible = b < 0.999;
      glow.visible = glowMat.uniforms.uI.value > 0.002;
      dust.visible = b > 0.02 && b < 0.999;
    },
    setPixelRatio(px) { dustMat.uniforms.uPx.value = px; },
  };
}

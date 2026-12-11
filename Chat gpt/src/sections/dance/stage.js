// The round dance floor (born from the band's drumhead), the mirror ball, its light spots,
// the haze beams, the overhead light cone and the dust in it.
import * as THREE from 'three';
import { rng } from '../../core/util.js';

export const FLOOR_R = 3.3;
export const SPOTS = 30;
// the rim ring's radius (of FLOOR_R) and its half-width (of its radius): the band's drumhead ring
// is drawn at radius 0.19 of its texture with a line 0.006 wide, so half-width / radius = 0.003 / 0.19
export const RING_K = 0.97;
export const RING_HALF = 0.003 / 0.19;

const FLOOR_FRAG = /* glsl */`
uniform float uSkin, uEra, uTime, uLight, uBeat, uSpotAmt, uBeatN, uBeatPh, uGrid, uMottle, uRingR, uRingW;
uniform vec3 uCream, uBronze;
uniform vec3 uSpots[${SPOTS}];
uniform vec3 uKeyCol;
varying vec2 vP; varying vec3 vWP;
float hash(vec2 p){ return fract(sin(dot(p, vec2(127.1,311.7)))*43758.5453); }
vec3 spectrum(float h){ return 0.5 + 0.5*cos(6.28318*(h+vec3(0.0,0.33,0.67))); }
float noise(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);
  return mix(mix(hash(i),hash(i+vec2(1,0)),f.x), mix(hash(i+vec2(0,1)),hash(i+vec2(1,1)),f.x), f.y); }
float fbm(vec2 p){ float s=0.0,a=0.5; for(int i=0;i<4;i++){ s+=a*noise(p); p*=2.03; a*=0.5;} return s; }
void main(){
  float r = length(vP); float ang = atan(vP.y, vP.x);
  float R = ${FLOOR_R.toFixed(2)};
  float eB = smoothstep(0.4, 1.0, uEra) * (1.0 - smoothstep(1.4, 2.0, uEra));
  float eC = smoothstep(1.4, 2.0, uEra);
  // the drumhead: exactly the band's cream at first, then a little calfskin mottle as the camera rises
  vec3 skin = uCream * mix(1.0, (0.9 + 0.12*fbm(vP*3.0)) * (1.0 - 0.25*smoothstep(0.6*R, R, r)), uMottle);
  // lacquer shifts from aubergine to cobalt, with a fine 24-fold radial inlay
  float grain = fbm(vec2(r*14.0, ang*2.0));
  vec3 lac = vec3(0.06,0.025,0.12) * (0.72 + 0.48*grain);
  lac = mix(lac, vec3(0.018,0.12,0.24), smoothstep(0.0, R, r) * (0.24 + 0.14*sin(ang*3.0 + uTime*0.13)));
  float rings = smoothstep(0.012, 0.0, abs(fract(r*2.2) - 0.5) - 0.485) * 0.34;
  float petals = smoothstep(0.03, 0.0, abs(sin(ang*12.0))*r - 0.02) * smoothstep(0.35*R, 0.4*R, r) * smoothstep(0.72*R, 0.66*R, r);
  vec3 bronze = vec3(0.78,0.6,0.38);
  vec3 stage = lac + bronze*(rings*0.35 + petals*0.12)*(1.0-eC);
  // NOW becomes a luminous violet-blue dance surface with a live, color-coded beat grid.
  vec3 graph = vec3(0.045,0.018,0.12) * (0.88 + 0.28*grain);
  graph += vec3(0.015,0.16,0.27) * smoothstep(0.92,0.25,abs(sin(ang*2.0 + uTime*0.12))) * 0.18;
  float G = 0.32;
  vec2 cell = floor((vWP.xz + G*0.5) / G), f = fract((vWP.xz + G*0.5) / G) - 0.5;
  float tile = smoothstep(0.5, 0.38, max(abs(f.x), abs(f.y)));
  float hit = mod(uBeatN, 4.0) > 2.5 ? 1.0 : 0.0;
  float man = abs(cell.x) + abs(cell.y);
  float lit = mix(step(0.74, hash(cell + vec2(uBeatN*7.13, uBeatN*3.7))), step(abs(man - 1.0 - uBeatPh*7.0), 0.9), hit);
  float decay = mix(pow(1.0 - uBeatPh, 2.2), 1.0 - smoothstep(0.6, 1.0, uBeatPh), hit);
  graph += spectrum(fract((cell.x + cell.y)*0.025 + uBeatN*0.09)) * tile * lit * decay * 0.62 * uGrid * smoothstep(R*0.97, R*0.9, r);
  float rippleR = 0.35 + fract(uTime*0.19) * 3.25;
  float ripple = smoothstep(0.042,0.0,abs(r-rippleR)-0.016) * (1.0-fract(uTime*0.19));
  graph += mix(vec3(0.035,0.68,0.9),vec3(0.82,0.08,0.64),0.5+0.5*sin(ang+uTime*0.32)) * ripple * (0.12+0.45*uBeat) * uGrid;
  stage = mix(stage, graph, eC);
  vec3 c = mix(stage, skin, uSkin);
  // the drum's bronze ring IS the floor's rim ring: same place, same width, it never fades
  // its edges as soft as the band's texture-drawn line (about 0.37 of the half-width each side)
  float px = max(max(fwidth(r), 0.74*uRingW), 1e-4);
  float hoop = clamp(0.5 - (abs(r - uRingR) - uRingW) / px, 0.0, 1.0);
  float hoop2 = smoothstep(0.008, 0.0, abs(r - R*0.92) - 0.004);
  vec3 hoopCol = mix(uBronze, vec3(0.75,0.88,1.0), eC);
  vec3 ringCol = mix(hoopCol * (0.75 + 0.35*uLight) * (1.0 - 0.3*eC), uBronze, uSkin);
  c = mix(c, ringCol, hoop) + hoopCol*hoop2*0.6*(1.0-uSkin);
  // the overhead pool of light
  float pool = exp(-r*r*0.45);
  c += (1.0 - uSkin) * uKeyCol * pool * 0.22 * uLight;
  // mirror-ball spots (BRIDGE onwards)
  float sp = 0.0;
  for (int k=0;k<${SPOTS};k++){ vec3 s = uSpots[k]; float d = length(vWP.xz - s.xy); sp += s.z * (smoothstep(0.1, 0.035, d) + 0.18*smoothstep(0.3, 0.0, d)); }
  c += mix(vec3(0.08,0.78,1.0),vec3(1.0,0.08,0.58),0.5+0.5*sin(ang*2.0+uTime*0.7)) * sp * uSpotAmt * 2.6;
  float edge = smoothstep(R*1.02, R*0.995, r);
  gl_FragColor = vec4(c, edge);
  #include <colorspace_fragment>
}`;

export function makeStage() {
  const group = new THREE.Group();
  const floorU = {
    uSkin: { value: 1 }, uEra: { value: 0 }, uTime: { value: 0 }, uLight: { value: 1 }, uBeat: { value: 0 }, uSpotAmt: { value: 0 }, uBeatN: { value: 0 }, uBeatPh: { value: 0 }, uGrid: { value: 0 },
    uSpots: { value: Array.from({ length: SPOTS }, () => new THREE.Vector3()) },
    uKeyCol: { value: new THREE.Color(1.0, 0.8, 0.56) },
    uMottle: { value: 0 }, uRingR: { value: FLOOR_R * RING_K }, uRingW: { value: FLOOR_R * RING_K * RING_HALF },
    uCream: { value: new THREE.Color('#e9dfc8') }, uBronze: { value: new THREE.Color('#a8773a') },
  };
  const floor = new THREE.Mesh(new THREE.CircleGeometry(FLOOR_R * 1.03, 160), new THREE.ShaderMaterial({
    uniforms: floorU, transparent: true, depthWrite: false,
    vertexShader: `varying vec2 vP; varying vec3 vWP; void main(){ vP = position.xy; vec4 w = modelMatrix*vec4(position,1.0); vWP = w.xyz; gl_Position = projectionMatrix*viewMatrix*w; }`,
    fragmentShader: FLOOR_FRAG,
  }));
  floor.rotation.x = -Math.PI / 2; floor.renderOrder = 1;
  // the floor is a little see-through so the silk's reflection shows in the lacquer
  floor.material.uniforms.uSkin = floorU.uSkin;
  group.add(floor);

  // the cream beyond the drumhead: fills the screen at first, then draws in to the floor's edge
  // (and darkens with the skin) as the camera rises, so the surround falls to black
  const surU = { uCream: floorU.uCream, uR: { value: 60 }, uSoft: { value: 1 }, uAmt: { value: 1 } };
  const surround = new THREE.Mesh(new THREE.CircleGeometry(60, 96), new THREE.ShaderMaterial({
    uniforms: surU, transparent: true, depthWrite: false,
    vertexShader: `varying vec2 vP; void main(){ vP = position.xy; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }`,
    fragmentShader: `uniform vec3 uCream; uniform float uR, uSoft, uAmt; varying vec2 vP;
      void main(){ float a = (1.0 - smoothstep(uR - uSoft, uR, length(vP))) * uAmt; gl_FragColor = vec4(uCream, a);
        #include <colorspace_fragment>
      }`,
  }));
  surround.rotation.x = -Math.PI / 2; surround.position.y = -0.003; surround.renderOrder = 0;
  group.add(surround);

  // overhead cone of light
  const coneU = { uOpacity: { value: 1 }, uCol: { value: new THREE.Color(1.0, 0.86, 0.66) } };
  const cone = new THREE.Mesh(new THREE.CylinderGeometry(0.3, 3.0, 7.5, 72, 1, true), new THREE.ShaderMaterial({
    uniforms: coneU, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide,
    vertexShader: `varying float vH; varying float vF; void main(){ vH = (position.y+3.75)/7.5; vec4 mv = modelViewMatrix*vec4(position,1.0);
      vec3 n = normalize(normalMatrix*normal); vF = pow(abs(dot(n, normalize(-mv.xyz))), 2.5); gl_Position = projectionMatrix*mv; }`,
    fragmentShader: `uniform float uOpacity; uniform vec3 uCol; varying float vH; varying float vF;
      void main(){ float a = vF * (0.035 + 0.06*(1.0-vH)) * smoothstep(0.0,0.08,vH) * uOpacity; gl_FragColor = vec4(uCol*a,1.0); }`,
  }));
  cone.position.y = 3.75; group.add(cone);

  // dust turning in the beam (the same dust as the title film)
  const N = 1100, r = rng(7), p = new Float32Array(N * 3), rr = new Float32Array(N);
  for (let i = 0; i < N; i++) { const rad = Math.sqrt(r()) * 2.6, a = r() * 6.283; p.set([Math.cos(a) * rad, r() * 6, Math.sin(a) * rad], i * 3); rr[i] = r(); }
  const dg = new THREE.BufferGeometry();
  dg.setAttribute('position', new THREE.BufferAttribute(p, 3)); dg.setAttribute('aR', new THREE.BufferAttribute(rr, 1));
  const dustU = { uTime: { value: 0 }, uOpacity: { value: 1 }, uPx: { value: 1 } };
  const dust = new THREE.Points(dg, new THREE.ShaderMaterial({
    uniforms: dustU, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: `uniform float uTime, uPx; attribute float aR; varying float vA;
      void main(){ vec3 p = position; p.y = mod(p.y + uTime*(0.03+aR*0.05), 6.0);
        p.x += sin(uTime*0.3+aR*20.0)*0.09; p.z += cos(uTime*0.25+aR*13.0)*0.09;
        vec4 mv = modelViewMatrix*vec4(p,1.0); gl_Position = projectionMatrix*mv;
        vA = (0.25+0.75*aR) * smoothstep(0.0,0.5,p.y) * smoothstep(6.0,4.5,p.y) * smoothstep(3.0, 1.0, length(p.xz));
        gl_PointSize = uPx*(1.0+aR*2.0)*(7.0/-mv.z); }`,
    fragmentShader: `uniform float uOpacity; varying float vA; void main(){ vec2 c=gl_PointCoord-0.5; float a=smoothstep(0.25,0.0,dot(c,c))*vA*uOpacity*0.5;
      gl_FragColor=vec4(vec3(1.0,0.88,0.7)*a,1.0); }`,
  }));
  dust.frustumCulled = false; group.add(dust);

  // the mirror ball on its cable
  const ball = new THREE.Group();
  const facets = new THREE.SphereGeometry(0.42, 36, 18).toNonIndexed();
  const ballMat = new THREE.MeshStandardMaterial({ color: 0xd8d2c8, metalness: 1, roughness: 0.16, flatShading: true, envMapIntensity: 2.2 });
  const ballMesh = new THREE.Mesh(facets, ballMat); ball.add(ballMesh);
  const cable = new THREE.Mesh(new THREE.CylinderGeometry(0.006, 0.006, 6, 6), new THREE.MeshBasicMaterial({ color: 0x1a1612 }));
  cable.position.y = 3.4; ball.add(cable);
  ball.position.set(0, 9, 0);
  group.add(ball);

  // facet glints on the ball
  const gN = 70, gp = new Float32Array(gN * 3), gr = new Float32Array(gN);
  for (let i = 0; i < gN; i++) { const u = r() * 2 - 1, a = r() * 6.283, s = Math.sqrt(1 - u * u); gp.set([Math.cos(a) * s * 0.43, u * 0.43, Math.sin(a) * s * 0.43], i * 3); gr[i] = r(); }
  const gg = new THREE.BufferGeometry();
  gg.setAttribute('position', new THREE.BufferAttribute(gp, 3)); gg.setAttribute('aR', new THREE.BufferAttribute(gr, 1));
  const glintU = { uTime: { value: 0 }, uAmt: { value: 0 }, uPx: { value: 1 } };
  const glints = new THREE.Points(gg, new THREE.ShaderMaterial({
    uniforms: glintU, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: `uniform float uTime, uPx; attribute float aR; varying float vA;
      void main(){ vec4 mv = modelViewMatrix*vec4(position,1.0); vec3 n = normalize(normalMatrix*position);
        float facing = max(dot(n, normalize(-mv.xyz)), 0.0);
        vA = pow(max(sin(uTime*(1.3+aR*2.0) + aR*40.0), 0.0), 18.0) * facing;
        gl_Position = projectionMatrix*mv; gl_PointSize = uPx*42.0/-mv.z; }`,
    fragmentShader: `uniform float uAmt; varying float vA; void main(){ vec2 c=gl_PointCoord-0.5; float d=length(c);
      float star = max(smoothstep(0.5,0.0,abs(c.x)*14.0+abs(c.y)), smoothstep(0.5,0.0,abs(c.y)*14.0+abs(c.x)));
      float a = (star*0.8 + smoothstep(0.2,0.0,d)) * vA * uAmt; gl_FragColor = vec4(vec3(1.0,0.95,0.86)*a*1.6,1.0); }`,
  }));
  glints.frustumCulled = false; ballMesh.add(glints);

  // haze beams: one thin additive cone per spot, from the ball down to the floor
  const beamGeo = new THREE.CylinderGeometry(0.004, 0.06, 1, 8, 1, true); beamGeo.translate(0, -0.5, 0);
  const beamU = { uAmt: { value: 0 } };
  const beams = new THREE.InstancedMesh(beamGeo, new THREE.ShaderMaterial({
    uniforms: beamU, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: `attribute float aI; varying float vH; varying float vI; void main(){ vH = -position.y; vI = aI; gl_Position = projectionMatrix*viewMatrix*modelMatrix*instanceMatrix*vec4(position,1.0); }`,
    fragmentShader: `uniform float uAmt; varying float vH; varying float vI; void main(){ float a = uAmt*vI*0.11*(1.0-vH*0.6); gl_FragColor = vec4(vec3(1.0,0.86,0.68)*a,1.0); }`,
  }), SPOTS);
  beams.geometry.setAttribute('aI', new THREE.InstancedBufferAttribute(new Float32Array(SPOTS), 1));
  beams.frustumCulled = false; group.add(beams);

  // each spot has a fixed place on the floor that turns with the ball (so every spot lands on the floor)
  const targets = [];
  const rd = rng(33);
  for (let i = 0; i < SPOTS; i++) {
    const rr = FLOOR_R * (0.18 + 0.78 * Math.sqrt(rd()));
    targets.push({ r: rr, a: rd() * 6.283, w: 0.55 + rd() * 0.45, ph: rd() * 6.283 });
  }
  const spots = Array.from({ length: SPOTS }, () => ({ pos: new THREE.Vector3(), a: 0 }));
  const tmpQ = new THREE.Quaternion(), tmpM = new THREE.Matrix4(), tmpS = new THREE.Vector3();
  const down = new THREE.Vector3(0, -1, 0), scl = new THREE.Vector3();

  function updateSpots(t, spin, amt) {
    const bp = ball.position;
    for (let i = 0; i < SPOTS; i++) {
      const T = targets[i], an = T.a + spin;
      const x = Math.cos(an) * T.r, z = Math.sin(an) * T.r;
      const a = amt * T.w * (0.75 + 0.25 * Math.sin(t * 2.0 + T.ph));
      spots[i].pos.set(x, 0.01, z); spots[i].a = a;
      floorU.uSpots.value[i].set(x, z, a);
      // beam from ball to spot
      tmpS.set(x - bp.x, -bp.y, z - bp.z);
      const len = tmpS.length();
      tmpQ.setFromUnitVectors(down, tmpS.normalize());
      tmpM.compose(bp, tmpQ, scl.set(1, len, 1));
      beams.setMatrixAt(i, tmpM);
      beams.geometry.attributes.aI.array[i] = a;
    }
    beams.instanceMatrix.needsUpdate = true; beams.geometry.attributes.aI.needsUpdate = true;
  }

  return { group, floor, floorU, surround, surU, cone, coneU, dust, dustU, ball, ballMesh, ballMat, glintU, beams, beamU, spots, updateSpots };
}

// The national flag and its Ashoka Chakra, drawn exactly (no textures, so it is sharp at any size).
// Geometry follows the Flag Code of India: 3:2, three equal bands (India saffron, white, India green),
// a navy-blue chakra of 24 spokes centred on the white band, diameter ≈ 0.925 of the band's height.
// Inside the chakra (in units of its outer radius): rim from 0.875 to 1, hub 0.175, 24 tapered spokes
// (widest at 0.35), and 24 small circles of radius 0.044 on the rim's inner edge, between the spokes.
import * as THREE from 'three';
import { CHAKRA_D } from './layout.js';

// sRGB hex → linear, because the grade re-encodes to sRGB (toneMap 0 keeps them exact)
const lin = (hex) => new THREE.Color(hex);   // three's Color() from hex is already linear (ColorManagement)
export const SAFFRON = lin('#FF9933'), WHITE = lin('#FFFFFF'), GREEN = lin('#138808'), NAVY = lin('#000080');

export const CHAKRA_GLSL = /* glsl */`
#define PI 3.14159265
// p in units of the chakra's outer radius, y up. Spoke k points at angle (90° - k*15°), clockwise from the top.
// grow: 0 = a bright point at 0.58 on each spoke's line, 1 = the full spoke. Returns coverage 0..1.
// pixel size in chakra units, set once per fragment from the (continuous) position, because fwidth of a
// distance that changes branch between neighbouring pixels would leave grey specks
float gPx = 0.01;
void setPx(vec2 p){ gPx = max(length(fwidth(p)) * 0.75, 1e-5); }
float aa(float d){ return clamp(0.5 - d / gPx, 0.0, 1.0); }
float spokeSD(vec2 p, float k, float grow){
  float a = PI*0.5 - k*(PI/12.0);
  vec2 dir = vec2(cos(a), sin(a)), perp = vec2(-dir.y, dir.x);
  float s = dot(p, dir), d = abs(dot(p, perp));
  float g = max(grow, 0.001);
  float se = 0.58 + (s - 0.58) / g;            // stretch along the spoke from its middle
  float w;
  if (se < 0.1 || se > 0.875) w = -1.0;
  else if (se < 0.35) w = 0.03 * (se - 0.1) / 0.25;
  else w = 0.03 * (0.875 - se) / 0.525;
  return d - w;                                 // < 0 inside
}
float chakraSpokes(vec2 p, float grow){
  float ang = atan(p.x, p.y);                    // 0 at top, clockwise positive
  float k = floor(ang / (PI/12.0) + 0.5);
  float c = 0.0;
  for (int j = -1; j <= 1; j++) { float kk = mod(k + float(j), 24.0); c = max(c, aa(spokeSD(p, kk, grow))); }
  return c;
}
// rim (sweeps in clockwise from the top as rimT goes 0..1), its 24 small circles, and the hub
float chakraRest(vec2 p, float rimT, float hubT){
  float r = length(p);
  float ang = atan(p.x, p.y); float u = fract(ang / (2.0*PI) + 1.0);
  float sweep = smoothstep(rimT*1.02 - 0.02, rimT*1.02 - 0.03, u) ;
  sweep = rimT >= 0.999 ? 1.0 : sweep;
  float rim = aa(abs(r - 0.9375) - 0.0625) * sweep;
  float seg = PI/12.0;
  float a2 = (floor(ang / seg) + 0.5) * seg;                        // nearest angle between two spokes
  float best = 1e9;
  for (int j = -1; j <= 1; j++) { float aj = a2 + float(j)*seg; vec2 c = 0.875 * vec2(sin(aj), cos(aj)); best = min(best, length(p - c)); }
  float dots = aa(best - 0.04375) * sweep;
  float hub = aa(r - 0.175 * hubT);
  return max(max(rim, dots), hub);
}
`;

export function makeFlag() {
  const u = {
    uUnfurl: { value: 1 }, uWave: { value: 0 }, uTime: { value: 0 }, uChakra: { value: 1 }, uAspect: { value: 1.5 },
    uSaffron: { value: SAFFRON }, uWhite: { value: WHITE }, uGreen: { value: GREEN }, uNavy: { value: NAVY },
    uRo: { value: CHAKRA_D / 3 / 2 },          // chakra outer radius in flag heights
  };
  const geo = new THREE.PlaneGeometry(1.5, 1, 150, 100);
  const mat = new THREE.ShaderMaterial({
    uniforms: u, transparent: true, depthWrite: false,
    vertexShader: /* glsl */`
      uniform float uUnfurl, uWave, uTime;
      varying vec2 vUv; varying float vShade;
      void main(){
        vUv = uv;
        vec3 p = position;
        float x = uv.x;
        // travelling waves, held still at the hoist, larger towards the fly
        float amp = uWave * (0.02 + 0.05 * x) * smoothstep(0.0, 0.25, x);
        float ph = x * 9.0 - uTime * 3.2;
        float h = sin(ph) + 0.35 * sin(ph * 1.9 + uv.y * 3.0 + 1.3);
        float dh = cos(ph) * 9.0 + 0.35 * cos(ph * 1.9 + uv.y * 3.0 + 1.3) * 1.9 * 9.0;
        p.y += h * amp * 0.5;
        p.x -= amp * 1.4 * x;                      // a waving flag is a little shorter
        vShade = 1.0 + clamp(dh * amp * 0.9, -0.4, 0.4) * uWave;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 1.0);
      }`,
    fragmentShader: /* glsl */`
      uniform float uUnfurl, uTime, uChakra, uRo;
      uniform vec3 uSaffron, uWhite, uGreen, uNavy;
      varying vec2 vUv; varying float vShade;
      ${CHAKRA_GLSL}
      void main(){
        vec2 uv = vUv;
        // unfurl from the hoist: a soft, slightly wavy leading edge
        float front = uUnfurl * 1.12 - 0.06 + 0.03 * sin(uv.y * 7.0 + uTime * 2.0) * (1.0 - uUnfurl);
        float m = smoothstep(front, front - 0.05, uv.x);
        vec3 c = uv.y > 2.0/3.0 ? uSaffron : (uv.y > 1.0/3.0 ? uWhite : uGreen);
        // crisp band edges (no blur from interpolation)
        vec2 q = vec2((uv.x - 0.5) * 1.5, uv.y - 0.5) / uRo;
        setPx(q);
        float ch = max(chakraSpokes(q, 1.0), chakraRest(q, 1.0, 1.0)) * uChakra;
        c = mix(c, uNavy, ch);
        c *= vShade;
        gl_FragColor = vec4(c, m);
      }`,
  });
  const mesh = new THREE.Mesh(geo, mat);
  return { mesh, uniforms: u };
}

/** The gold chakra that the lanterns become: same drawing, glowing, flat, in front of the cloth. */
export function makeGoldChakra() {
  const u = { uGrow: { value: 0 }, uRim: { value: 0 }, uHub: { value: 0 }, uAlpha: { value: 1 }, uGlow: { value: 1 }, uTime: { value: 0 }, uDots: { value: 1 } };
  const mesh = new THREE.Mesh(new THREE.PlaneGeometry(2.6, 2.6), new THREE.ShaderMaterial({
    uniforms: u, transparent: true, depthWrite: false, depthTest: false, blending: THREE.AdditiveBlending,
    vertexShader: 'varying vec2 vP; void main(){ vP = position.xy; gl_Position = projectionMatrix*modelViewMatrix*vec4(position,1.0); }',
    fragmentShader: /* glsl */`
      uniform float uGrow, uRim, uHub, uAlpha, uGlow, uTime, uDots;
      varying vec2 vP;
      ${CHAKRA_GLSL}
      void main(){
        vec2 p = vP; setPx(p);
        // each spoke grows a little after the one before it, clockwise from the top
        float ang = atan(p.x, p.y); float k = mod(floor(ang / (PI/12.0) + 0.5), 24.0);
        float g = clamp((uGrow * 1.5 - k / 24.0 * 0.5), 0.0, 1.0); g = g*g*(3.0-2.0*g);
        float spokes = chakraSpokes(p, g);
        float rest = chakraRest(p, uRim, uHub);
        // the lantern lights at the middle of each spoke line, fading as the spoke takes shape
        float a = PI*0.5 - k*(PI/12.0);
        vec2 c0 = 0.58 * vec2(cos(a), sin(a));
        float dd = length(p - c0);
        float dotGlow = (exp(-dd*dd/0.0016) * 1.4 + exp(-dd*dd/0.012) * 0.35) * (1.0 - g) * uDots;
        float shape = max(spokes, rest);
        float halo = exp(-pow(length(p) - 0.6, 2.0) / 0.12) * 0.06 * uGlow;
        vec3 gold = vec3(1.0, 0.68, 0.3);
        vec3 col = gold * (shape * (0.8 + 0.3*uGlow) + dotGlow) + gold * halo * smoothstep(0.0, 0.5, uGrow);
        gl_FragColor = vec4(col * uAlpha, 1.0);
      }`,
  }));
  mesh.renderOrder = 5;
  return { mesh, uniforms: u };
}

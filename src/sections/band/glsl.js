// Shader chunks for the band's supernova stage.
export const NOISE = /* glsl */`
float h21(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x*p.y); }
float vnoise(vec2 p){ vec2 i = floor(p), f = fract(p); vec2 u = f*f*(3.0 - 2.0*f);
  return mix(mix(h21(i), h21(i + vec2(1, 0)), u.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), u.x), u.y); }
float fbm(vec2 p){ float a = 0.5, s = 0.0; mat2 m = mat2(1.6, 1.2, -1.2, 1.6); for (int i = 0; i < 5; i++){ s += a*vnoise(p); p = m*p; a *= 0.5; } return s; }
// the stage palette: a cosine gradient that runs magenta -> violet -> cyan -> lime -> amber
vec3 neon(float x){ return 0.55 + 0.45*cos(6.28318*(x + vec3(0.0, 0.33, 0.67)) + vec3(0.0, 0.4, 0.9)); }
vec3 hot(float x){ return mix(vec3(1.0, 0.18, 0.82), mix(vec3(0.42, 0.3, 1.0), vec3(0.1, 0.9, 1.0), smoothstep(0.35, 0.7, x)), smoothstep(0.0, 0.5, x)); }
`;

/** Full-sky nebula on a back-faced sphere. */
export const NEBULA_FS = /* glsl */`
uniform float uT, uOn, uLevel, uHue, uCollapse; varying vec3 vDir;
${NOISE}
void main(){
  vec3 d = normalize(vDir);
  vec2 p = vec2(atan(d.x, -d.z), d.y*1.6);
  float t = uT*0.025;
  vec2 q = vec2(fbm(p*1.7 + vec2(t, -t)), fbm(p*1.7 + vec2(4.1, 1.7) - t));
  float n = fbm(p*2.2 + q*2.4 + vec2(t*2.0, 0.0));
  float fil = pow(smoothstep(0.35, 0.95, n), 2.2);
  float fil2 = pow(smoothstep(0.55, 1.0, fbm(p*5.0 - q*3.0 + t)), 3.0);
  float c = exp(-dot(p, p)*0.9);                                     // brighter toward the core
  vec3 col = hot(n + uHue)*fil*(0.35 + 0.9*c) + neon(q.x + uHue + 0.2)*fil2*0.8;
  col += vec3(0.05, 0.015, 0.09)*(0.6 + n);
  // stars: a few bright ones, many faint
  vec2 sp = p*vec2(180.0, 180.0); float s = h21(floor(sp)); vec2 fs = fract(sp) - 0.5;
  col += vec3(0.9, 0.85, 1.0)*step(0.9965, s)*smoothstep(0.35, 0.0, length(fs))*(2.0 + 2.0*sin(uT*3.0 + s*90.0));
  col *= uOn*(0.8 + uLevel*0.8)*(1.0 - uCollapse);
  gl_FragColor = vec4(col, 1.0);
}`;

/** The supernova billboard: core, corona, rays, shock rings. */
export const CORE_FS = /* glsl */`
uniform float uT, uIgn, uPre, uLevel, uBeat, uCollapse, uHue, uAspect;
uniform vec4 uBoomT, uBoomP;
varying vec2 vUv;
${NOISE}
float ring(float r, float age, float pw, float sp){
  if (age < 0.0 || age > 4.0) return 0.0;
  float R = (1.0 - exp(-age*1.8))*sp; float w = 0.012 + age*0.02;
  return exp(-pow((r - R)/w, 2.0))*exp(-age*1.4)*pw;
}
void main(){
  vec2 p = (vUv - 0.5)*2.0;
  float r = length(p), a = atan(p.y, p.x);
  float ig = clamp(uIgn, 0.0, 1.0);
  float t = uT;
  // singularity (before ignition): a tiny hot point that breathes
  vec3 col = vec3(1.0, 0.9, 1.0)*exp(-r*r*9000.0)*uPre*30.0 + vec3(0.9, 0.4, 1.0)*exp(-r*90.0)*uPre*2.0;
  float sz = mix(1.0, 0.04, uCollapse);
  float rr = r/max(sz, 0.001);
  // core
  float core = exp(-rr*rr*700.0)*10.0 + exp(-rr*34.0)*1.5;
  // corona flames in polar space
  float fl = fbm(vec2(a*3.0 + t*0.1, rr*5.0 - t*0.7)) + 0.5*fbm(vec2(a*7.0 - t*0.2, rr*9.0 - t*1.3));
  float corona = smoothstep(0.55, 1.25, fl)*exp(-rr*6.0)*(0.9 + uLevel*2.2);
  // god rays
  float ray = pow(vnoise(vec2(a*14.0, t*0.25)), 5.0) + pow(vnoise(vec2(a*37.0 + 3.0, t*0.4)), 8.0)*0.7;
  float rays = ray*exp(-rr*3.2)*(0.6 + uBeat*2.4);
  // anamorphic streak (the lens catching the core)
  float streak = exp(-abs(p.y)*160.0/max(sz, 0.05))*exp(-abs(p.x)*2.5)*(0.8 + uBeat*1.6);
  vec3 tint = hot(rr*0.8 + uHue + 0.1*sin(t*0.3));
  col += (vec3(1.0)*core + tint*corona + neon(a*0.16 + uHue + t*0.05)*rays)*ig;
  col += vec3(0.5, 0.75, 1.0)*streak*ig;
  // shock rings with a chromatic split (each channel slightly different radius)
  for (int i = 0; i < 4; i++){
    float age = t - uBoomT[i]; float pw = uBoomP[i];
    col.r += ring(r*1.00, age, pw, 0.95)*2.6;
    col.g += ring(r*1.03, age, pw, 0.95)*2.0;
    col.b += ring(r*1.07, age, pw, 0.95)*3.0;
  }
  col *= (1.0 - uCollapse*0.3);
  float edge = smoothstep(1.0, 0.75, r);
  gl_FragColor = vec4(col*edge, 1.0);
}`;

/** The hero lettering: R = fill, G = outline. Gradient stroke always; the fill floods in from the core. */
export const TYPE_FS = /* glsl */`
uniform sampler2D tType; uniform float uT, uFill, uSplit, uGlitch, uOpacity, uLayer, uHue, uBeat;
varying vec2 vUv;
${NOISE}
void main(){
  vec2 uv = vUv;
  // glitch: a few horizontal slices slide sideways on big hits (an RGB-split principle, cut to the beat)
  float band = floor(uv.y*18.0 + floor(uT*12.0));
  float g = step(0.82, h21(vec2(band, floor(uT*15.0))))*uGlitch;
  uv.x += (h21(vec2(band, 3.0)) - 0.5)*0.08*g;
  vec2 off = vec2(uSplit, uSplit*0.25);
  vec4 c0 = texture2D(tType, uv);
  float fr = texture2D(tType, uv + off).r, fb = texture2D(tType, uv - off).r;
  float sr = texture2D(tType, uv + off).g, sb = texture2D(tType, uv - off).g;
  // stroke: a moving neon gradient, a brighter glint running along it
  float flow = uv.x*0.9 + uv.y*0.35 - uT*0.18 + uHue;
  vec3 sc = neon(flow)*2.2 + vec3(1.0)*pow(max(0.0, sin((uv.x - uT*0.6)*6.28)), 24.0)*2.0;
  vec3 stroke = vec3(sr*sc.r, c0.g*sc.g, sb*sc.b);
  // fill: floods outward from the centre, with a white-hot front
  float d = length((uv - vec2(0.5, 0.45))*vec2(2.0, 1.0));
  float front = uFill*1.35;
  float inside = smoothstep(front, front - 0.12, d);
  float rim = exp(-pow((d - front)*14.0, 2.0))*step(0.01, uFill)*(1.0 - smoothstep(0.98, 1.0, uFill));
  vec3 chrome = mix(vec3(1.0, 0.97, 1.0), neon(flow + 0.5), 0.25 + 0.25*sin(uv.y*9.0 + uT));
  vec3 fill = vec3(fr, c0.r, fb)*chrome*(1.05 + uBeat*0.6)*inside + vec3(c0.r)*rim*4.0;
  vec3 col = uLayer < 0.5 ? max(stroke, fill) : stroke*0.55*neon(flow + uLayer*0.2);
  float a = max(max(c0.g, sr), max(sb, max(c0.r*inside, c0.r*rim)));
  gl_FragColor = vec4(col*uOpacity, a*uOpacity);
}`;

export const QUAD_VS = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix*modelViewMatrix*vec4(position, 1.0); }';
export const SKY_VS = 'varying vec3 vDir; void main(){ vDir = position; gl_Position = projectionMatrix*modelViewMatrix*vec4(position, 1.0); }';

/** Particles: an accretion disk that is blown outward at ignition and kicked by every hit. */
export const DUST_VS = /* glsl */`
attribute vec4 aSeed;
uniform float uT, uIgn, uBoomAge, uBoomPow, uCollapse, uPx, uLevel, uHue;
varying vec3 vCol; varying float vA;
vec3 neon(float x){ return 0.55 + 0.45*cos(6.28318*(x + vec3(0.0, 0.33, 0.67)) + vec3(0.0, 0.4, 0.9)); }
void main(){
  float R = 2.0 + pow(aSeed.x, 1.7)*46.0;
  float e = 1.0 - exp(-max(uIgn, 0.0)*1.4);
  float over = 1.0 + 0.35*exp(-max(uIgn, 0.0)*0.9)*step(0.0, uIgn);
  float kick = uBoomPow*exp(-uBoomAge*2.5)*(0.15 + aSeed.w*0.5)*step(0.0, uBoomAge);
  float r = R*e*over*(1.0 + kick)*(1.0 - uCollapse);
  float ang = aSeed.y*6.28318 + uT*(1.6/sqrt(R))*(0.6 + aSeed.z*0.6);
  float y = (aSeed.z - 0.5)*R*0.22*e + sin(ang*3.0 + aSeed.w*10.0)*0.4;
  vec3 p = vec3(cos(ang)*r, y, sin(ang)*r);
  // tilt the disk toward the hall
  float tl = 1.05; p = vec3(p.x, p.y*cos(tl) - p.z*sin(tl), p.y*sin(tl) + p.z*cos(tl));
  p += vec3(0.0, 0.0, -40.0);
  vec4 mv = modelViewMatrix*vec4(p, 1.0);
  gl_Position = projectionMatrix*mv;
  float hotness = exp(-R*0.05);
  vCol = mix(neon(aSeed.w*0.8 + R*0.012 + uHue + uT*0.02), vec3(1.0, 0.92, 1.0), hotness*0.6)*(1.0 + uLevel*1.5 + kick*3.0);
  vA = step(0.0, uIgn)*(0.35 + 0.65*aSeed.w)*(1.0 - uCollapse*0.5);
  gl_PointSize = uPx*(1.2 + aSeed.w*2.6)*(60.0/-mv.z);
}`;
export const DUST_FS = /* glsl */`
varying vec3 vCol; varying float vA;
void main(){ vec2 q = gl_PointCoord - 0.5; float d = length(q); float a = smoothstep(0.5, 0.0, d); a *= a;
  if (a*vA < 0.004) discard; gl_FragColor = vec4(vCol*a*vA, 1.0); }`;

/** Neon ribbons: light flowing along tubes that spiral down the tunnel. */
export const RIBBON_VS = /* glsl */`
varying vec2 vUv; varying float vDepth;
void main(){ vUv = uv; vec4 mv = modelViewMatrix*vec4(position, 1.0); vDepth = -mv.z; gl_Position = projectionMatrix*mv; }`;
export const RIBBON_FS = /* glsl */`
uniform float uT, uI, uSeed, uLevel, uHue, uSpeed, uCollapse;
varying vec2 vUv; varying float vDepth;
vec3 neon(float x){ return 0.55 + 0.45*cos(6.28318*(x + vec3(0.0, 0.33, 0.67)) + vec3(0.0, 0.4, 0.9)); }
void main(){
  float u = vUv.x;
  float f = fract(u*18.0 - uT*uSpeed + uSeed*7.0);
  float dash = smoothstep(0.0, 0.04, f)*smoothstep(0.55, 0.15, f);
  float base = 0.18 + dash*(1.4 + uLevel*3.0);
  float fade = smoothstep(0.4, 3.0, vDepth)*(1.0 - smoothstep(40.0, 110.0, vDepth));
  vec3 col = neon(u*2.0 + uSeed*0.37 + uHue - uT*0.05)*base*fade*uI*(1.0 - uCollapse);
  gl_FragColor = vec4(col, 1.0);
}`;

/** Concert beams: soft cones, brightest at the source, edges lit (fresnel). */
export const BEAM_VS = /* glsl */`
varying float vAlong; varying vec3 vN; varying vec3 vV;
void main(){ vAlong = uv.y; vec4 wp = modelMatrix*vec4(position, 1.0); vN = normalize(mat3(modelMatrix)*normal); vV = normalize(cameraPosition - wp.xyz);
  gl_Position = projectionMatrix*viewMatrix*wp; }`;
export const BEAM_FS = /* glsl */`
uniform vec3 uCol; uniform float uI; varying float vAlong; varying vec3 vN; varying vec3 vV;
void main(){ float e = pow(abs(dot(normalize(vN), normalize(vV))), 2.0);
  float a = pow(vAlong, 1.4)*smoothstep(0.0, 0.2, vAlong);
  gl_FragColor = vec4(uCol*a*e*uI, 1.0); }`;

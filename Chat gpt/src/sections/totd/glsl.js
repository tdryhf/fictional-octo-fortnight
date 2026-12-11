// GLSL snippets shared by the Thought of the Day and Roleplay sections.
export const NOISE = /* glsl */`
float hash1(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p+45.32); return fract(p.x*p.y); }
float vnoise(vec2 p){ vec2 i = floor(p), f = fract(p); vec2 u = f*f*(3.0-2.0*f);
  return mix(mix(hash1(i), hash1(i+vec2(1,0)), u.x), mix(hash1(i+vec2(0,1)), hash1(i+vec2(1,1)), u.x), u.y); }
float fbm(vec2 p){ float s = 0.0, a = 0.5; for (int i = 0; i < 4; i++){ s += a*vnoise(p); p = p*2.03+17.1; a *= 0.5; } return s; }
`;

// The show hands each section the last frame as an sRGB-encoded texture. If the GPU stores it
// as sRGB the sample is already linear; if not, decode it here. uDecode = 1 means "decode".
export const FRAME = /* glsl */`
vec3 srgbToLinear(vec3 c){ return mix(c/12.92, pow((c+0.055)/1.055, vec3(2.4)), step(0.04045, c)); }
vec3 frameColor(sampler2D t, vec2 uv, float decode){ vec3 c = texture2D(t, uv).rgb; return decode > 0.5 ? srgbToLinear(c) : c; }
`;

/** 1 if the shader must decode the hand-off texture itself (it is not stored as sRGB on the GPU). */
export function needsDecode(tex) { return tex && tex.colorSpace === 'srgb' ? 0 : 1; }

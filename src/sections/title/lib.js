// Shared by the opening's three sections (title, film, prayer).
import * as THREE from 'three';

export const SHOT = new URLSearchParams(location.search).has('shot');
export const url = (p) => { const b = import.meta.env.BASE_URL || ''; return (b === '/' ? '' : b) + p; };   // relative, like the shared registry

/**
 * A video we own (not in the shared registry), with its sound routed into a section bus.
 * In screenshot mode it never plays: update() seeks it to the section's clock so stills are exact.
 */
export class Plate {
  constructor(ctx, src, bus, { loop = false } = {}) {
    this.ctx = ctx; this.bus = bus;
    const v = document.createElement('video');
    v.src = url(src); v.preload = 'auto'; v.playsInline = true; v.crossOrigin = 'anonymous'; v.loop = loop; v.muted = false;
    this.video = v;
    this.tex = new THREE.VideoTexture(v);
    this.tex.colorSpace = THREE.SRGBColorSpace;
    this.tex.minFilter = THREE.LinearFilter; this.tex.magFilter = THREE.LinearFilter; this.tex.generateMipmaps = false;
    this.ready = new Promise((r) => {
      if (v.readyState >= 3) r(); else v.addEventListener('canplaythrough', r, { once: true });
      setTimeout(r, 8000);
    });
    this.routed = false; this.want = null; this.ended = new Promise((r) => v.addEventListener('ended', r));
  }
  get aspect() { return (this.video.videoWidth || 16) / (this.video.videoHeight || 9); }
  get duration() { return this.video.duration || 0; }
  route() { if (!this.routed) { this.ctx.audio.routeMedia(this.video, this.bus); this.routed = true; } }
  async play(from = null) {
    if (from !== null) this.video.currentTime = from;
    if (SHOT) { this.want = from ?? this.video.currentTime; return; }
    this.route();
    try { await this.video.play(); } catch (e) { console.warn('play failed', this.video.src, e); }
  }
  pause() { this.video.pause(); }
  /** Screenshot mode: hold the frame at `t` seconds. */
  seek(t) {
    if (!SHOT) return;
    const d = this.duration || 1e9;
    t = this.video.loop ? t % d : Math.min(t, d - 0.02);
    if (Math.abs(this.video.currentTime - t) > 0.004) { this.video.pause(); this.video.currentTime = t; }
  }
  /** Resolves once a seek has landed (used by the screenshot script). */
  settle() {
    const v = this.video;
    return new Promise((r) => {
      const ok = () => { this.tex.needsUpdate = true; r(); };
      if (!v.seeking && v.readyState >= 2) return ok();
      v.addEventListener('seeked', ok, { once: true }); setTimeout(ok, 4000);
    });
  }
}

/** One-shot and looping sound effects decoded into buffers, played into a section bus. */
export class Sfx {
  constructor(ctx, bus) { this.ctx = ctx; this.bus = bus; this.buf = {}; this.live = new Set(); }
  async load(map) {
    const ac = this.ctx.audio.ac;
    await Promise.all(Object.entries(map).map(async ([k, p]) => {
      try { const r = await fetch(url(p)); this.buf[k] = await ac.decodeAudioData(await r.arrayBuffer()); }
      catch (e) { console.warn('sfx load failed', p, e); }
    }));
  }
  /** Play `name`; returns a handle with .fade(v, s) and .stop(s). */
  play(name, { gain = 1, loop = false, at = 0, fadeIn = 0, loopLen = 0 } = {}) {
    const b = this.buf[name]; if (!b || SHOT) return { fade() {}, stop() {} };
    const ac = this.ctx.audio.ac;
    const src = ac.createBufferSource(); src.buffer = b; src.loop = loop;
    // MP3 can decode with encoder padding on the end: pin the loop to the true length so it stays seamless.
    if (loop && loopLen) { src.loopStart = Math.max(0, b.duration - loopLen); src.loopEnd = b.duration; }
    const g = ac.createGain(); src.connect(g).connect(this.ctx.audio.bus(this.bus));
    const t0 = ac.currentTime + at;
    if (fadeIn > 0) { g.gain.setValueAtTime(0, t0); g.gain.linearRampToValueAtTime(gain, t0 + fadeIn); } else g.gain.value = gain;
    src.start(t0);
    const h = {
      fade: (v, s = 1) => { const t = ac.currentTime; g.gain.cancelScheduledValues(t); g.gain.setValueAtTime(g.gain.value, t); g.gain.linearRampToValueAtTime(v, t + Math.max(0.02, s)); },
      stop: (s = 0.6) => { h.fade(0, s); try { src.stop(ac.currentTime + s + 0.05); } catch {} this.live.delete(h); },
    };
    src.onended = () => this.live.delete(h);
    this.live.add(h);
    return h;
  }
  stopAll(s = 0.8) { for (const h of [...this.live]) h.stop(s); }
}

/** Bus helpers: bring a section bus up instantly at enter, fade it out at exit. */
export function busUp(ctx, name, v = 1) { ctx.audio.fade(name, v, 0.02); }

/** Cover-fit for a texture of aspect ta in a rect of aspect ra: returns uv scale + offset (vec4). */
export function cover(ta, ra, out = new THREE.Vector4()) {
  return ta > ra ? out.set(ra / ta, 1, (1 - ra / ta) / 2, 0) : out.set(1, ta / ra, 0, (1 - ta / ra) / 2);
}

/** A full-screen quad that ignores the camera, drawn in screen space. */
export function fsQuad(material, order = 0) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), material);
  m.frustumCulled = false; m.renderOrder = order;
  return m;
}

export const VERT_FS = /* glsl */`varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0., 1.); }`;

/** Common GLSL: hashes, value noise, fbm. */
export const NOISE = /* glsl */`
  float hash12(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * .1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
  vec2 hash22(vec2 p){ vec3 p3 = fract(vec3(p.xyx) * vec3(.1031, .1030, .0973)); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.xx + p3.yz) * p3.zy); }
  float vnoise(vec2 p){ vec2 i = floor(p), f = fract(p); vec2 u = f*f*(3.-2.*f);
    return mix(mix(hash12(i), hash12(i+vec2(1,0)), u.x), mix(hash12(i+vec2(0,1)), hash12(i+vec2(1,1)), u.x), u.y); }
  float fbm(vec2 p){ float a = .5, s = 0.; for (int i = 0; i < 5; i++){ s += a * vnoise(p); p = p * 2.03 + 17.1; a *= .5; } return s; }
`;

/** Make a DOM element from an HTML string. */
export function html(s) { const t = document.createElement('template'); t.innerHTML = s.trim(); return t.content.firstElementChild; }

/** Inject a section's stylesheet once. */
export function style(id, css) {
  if (document.getElementById(id)) return;
  const s = document.createElement('style'); s.id = id; s.textContent = css; document.head.appendChild(s);
}

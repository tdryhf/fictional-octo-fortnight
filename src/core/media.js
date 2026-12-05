// Video registry. Files live in public/media/. Sections ask for a name, get {video, tex}.
// Owned by the integrator: add new files by asking.
import * as THREE from 'three';

export const MEDIA = {
  'title-loop': { src: 'media/title-loop.mp4', loop: true },   // 12 s bronze letterpress loop with its soundtrack
  'film': { src: 'media/film.mp4', loop: true },               // BUILT DIFFERENT, 58 s, 960x540, loops seamlessly
  'totd-1': { src: 'media/totd-1.mp4' },                       // Thought of the Day beat 1 (title), 6 s
  'totd-2': { src: 'media/totd-2.mp4' },                       // beat 2 (ORIGINAL), 9 s
  'totd-3': { src: 'media/totd-3.mp4' },                       // beat 3 (the copier), 15 s
  'totd-4': { src: 'media/totd-4.mp4' },                       // beat 4 (DON'T DIE A COPY), 12.5 s
};

export class Media {
  constructor(audio) { this.audio = audio; this.items = new Map(); }
  get(name) {
    if (this.items.has(name)) return this.items.get(name);
    const def = MEDIA[name]; if (!def) throw new Error('unknown media ' + name);
    const v = document.createElement('video');
    v.src = def.src; v.preload = 'auto'; v.playsInline = true; v.crossOrigin = 'anonymous';
    v.loop = !!def.loop; v.muted = false;
    const tex = new THREE.VideoTexture(v);
    tex.colorSpace = THREE.SRGBColorSpace; tex.minFilter = THREE.LinearFilter; tex.magFilter = THREE.LinearFilter;
    tex.generateMipmaps = false;
    const item = { video: v, tex, name, ready: new Promise((r) => v.addEventListener('canplaythrough', r, { once: true })) };
    this.items.set(name, item);
    return item;
  }
  /** Play a video through the audio bus `bus` (defaults to the media's name). */
  async play(name, { bus = name, from = null, loop } = {}) {
    const it = this.get(name);
    this.audio.routeMedia(it.video, bus);
    if (loop !== undefined) it.video.loop = loop;
    if (from !== null) it.video.currentTime = from;
    try { await it.video.play(); } catch (e) { console.warn('video play failed', name, e); }
    return it;
  }
  pause(name) { const it = this.items.get(name); if (it) it.video.pause(); }
  /** Seek & hold (for jumping straight to a step's end state). */
  hold(name, time) { const it = this.get(name); it.video.pause(); it.video.currentTime = time; return it; }
  preload(names) { return Promise.all(names.map((n) => this.get(n).ready)); }
}

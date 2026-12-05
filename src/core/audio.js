// One AudioContext for the whole show. Sections connect to `audio.bus(name)`, never to
// ac.destination, so M (mute), B (blackout) and section fades all work. Owned by the integrator.
export class ShowAudio {
  constructor() {
    this.ac = new (window.AudioContext || window.webkitAudioContext)({ latencyHint: 'interactive' });
    this.master = this.ac.createGain();
    this.limiter = this.ac.createDynamicsCompressor();
    Object.assign(this.limiter, {});
    this.limiter.threshold.value = -6; this.limiter.knee.value = 6; this.limiter.ratio.value = 12;
    this.limiter.attack.value = 0.003; this.limiter.release.value = 0.2;
    this.master.connect(this.limiter).connect(this.ac.destination);
    this.master.gain.value = 0.9;
    this.buses = new Map();
    this.muted = false;
    this._media = new WeakMap();
  }
  async unlock() { if (this.ac.state !== 'running') await this.ac.resume(); }
  /** A per-section gain bus. Created on demand. */
  bus(name) {
    if (!this.buses.has(name)) { const g = this.ac.createGain(); g.connect(this.master); this.buses.set(name, g); }
    return this.buses.get(name);
  }
  /** Ramp a bus (or the master) to `v` over `s` seconds. */
  fade(name, v, s = 1) {
    const g = name ? this.bus(name).gain : this.master.gain;
    const t = this.ac.currentTime; g.cancelScheduledValues(t); g.setValueAtTime(g.value, t);
    g.linearRampToValueAtTime(v, t + Math.max(0.01, s));
  }
  /** Route a <video>/<audio> element into a bus (once per element). */
  routeMedia(el, busName) {
    let src = this._media.get(el);
    if (!src) { src = this.ac.createMediaElementSource(el); this._media.set(el, src); }
    try { src.disconnect(); } catch {}
    src.connect(this.bus(busName));
    return src;
  }
  toggleMute() { this.muted = !this.muted; this.fade(null, this.muted ? 0 : 0.9, 0.25); return this.muted; }
  get now() { return this.ac.currentTime; }
}

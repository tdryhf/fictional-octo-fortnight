// TrackDeck: the band's (and the dance's) play button, timeline and analyser.
//
// HOW TO ADD THE SONG (no code):
//   Put the file at public/media/band/track.mp3 (dance: public/media/dance/track.mp3), or change
//   the list in src/content.js (band.track / dance.track). .mp3 .m4a .wav .ogg all work. Rebuild
//   (`npm run build`) or just refresh the dev server. In an emergency during the show, drag an
//   audio file onto the window while the band/dance slide is up: it loads instantly (until reload).
//
// Keys while the slide is up: P = play / pause. The button itself can be clicked (the click never
// advances the slide); clicking the timeline seeks. The button shows the elapsed time below it.
//
// Visual language (all CSS + one canvas): a conic neon ring that spins faster with the music,
// 96 radial spectrum bars around it, a play/pause icon that morphs, magnetic hover (Fitts: a huge
// target that leans toward the pointer), a squash-and-stretch press with anticipation, and a
// gradient timeline with a glowing head. Nothing here allocates per frame.
import './track.css';

const fmt = (s) => { if (!isFinite(s) || s < 0) return '–:––'; s = Math.floor(s); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
const PLAY = 'M 36 26 L 36 74 L 78 50 L 78 50 Z M 36 50 L 36 50 L 36 50 L 36 50 Z';
const PAUSE = 'M 32 27 L 32 73 L 45 73 L 45 27 Z M 57 27 L 57 73 L 70 73 L 70 27 Z';
let cursorWired = false;

export class TrackDeck {
  /**
   * @param ctx      the section ctx (audio, overlayRoot...)
   * @param parent   element to put the deck in (the section's this.el)
   * @param opts     { bus, sources: [urls], bpm (for the simulated beat when there is no file), theme: 'band'|'dance' }
   */
  constructor(ctx, parent, { bus, sources = [], bpm = 100, theme = 'band' } = {}) {
    this.ctx = ctx; this.busName = bus; this.sources = sources; this.bpm = bpm;
    this.ok = false; this.playing = false; this.level = 0; this.low = 0; this.mid = 0; this.high = 0;
    this.beat = 0; this.beatCount = 0; this.lastBeat = -9; this.avgLow = 0; this.flux = 0; this.simT = 0; this.sim = false;
    this.bars = new Float32Array(96); this.freq = null;
    this.el = document.createElement('div');
    this.el.className = `trk trk-${theme} trk-empty`;
    this.el.innerHTML = `
      <div class="trk-orb">
        <canvas class="trk-spec" width="512" height="512"></canvas>
        <div class="trk-ring"></div><div class="trk-ring trk-ring2"></div>
        <button class="trk-btn" aria-label="Play the track">
          <svg viewBox="0 0 100 100"><defs><linearGradient id="trkg-${theme}" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#ffd7ff"/></linearGradient></defs>
            <path class="trk-icon" d="${PLAY}" fill="url(#trkg-${theme})"/></svg>
        </button>
      </div>
      <div class="trk-line">
        <span class="trk-now">0:00</span>
        <div class="trk-bar"><i class="trk-fill"></i><b class="trk-head"></b></div>
        <span class="trk-dur">–:––</span>
      </div>`;
    parent.appendChild(this.el);
    this.orb = this.el.querySelector('.trk-orb');
    this.btn = this.el.querySelector('.trk-btn');
    this.icon = this.el.querySelector('.trk-icon');
    this.spec = this.el.querySelector('.trk-spec'); this.g = this.spec.getContext('2d');
    this.nowEl = this.el.querySelector('.trk-now'); this.durEl = this.el.querySelector('.trk-dur');
    this.fill = this.el.querySelector('.trk-fill'); this.head = this.el.querySelector('.trk-head');
    this.barEl = this.el.querySelector('.trk-bar');

    const stop = (e) => { e.stopPropagation(); };
    for (const n of [this.btn, this.barEl, this.orb]) { n.addEventListener('pointerdown', stop); n.addEventListener('click', stop); }
    this.btn.addEventListener('click', () => this.toggle());
    this.barEl.addEventListener('pointerdown', (e) => this.seekFrom(e));
    // magnetic hover: the orb leans a little toward the pointer
    this.orb.addEventListener('pointermove', (e) => {
      const r = this.orb.getBoundingClientRect();
      const dx = (e.clientX - (r.left + r.width / 2)) / r.width, dy = (e.clientY - (r.top + r.height / 2)) / r.height;
      this.orb.style.setProperty('--mx', (dx * 18).toFixed(1) + 'px'); this.orb.style.setProperty('--my', (dy * 18).toFixed(1) + 'px');
    });
    this.orb.addEventListener('pointerleave', () => { this.orb.style.setProperty('--mx', '0px'); this.orb.style.setProperty('--my', '0px'); });

    if (!cursorWired) {
      cursorWired = true;
      let tm = 0;
      addEventListener('pointermove', () => { document.body.classList.add('cursor-on'); clearTimeout(tm); tm = setTimeout(() => document.body.classList.remove('cursor-on'), 2200); });
    }
    this.active = false;
    addEventListener('keydown', (e) => { if (this.active && (e.key === 'p' || e.key === 'P') && !e.repeat) this.toggle(); });
    addEventListener('dragover', (e) => { if (this.active) e.preventDefault(); });
    addEventListener('drop', (e) => {
      if (!this.active) return; e.preventDefault();
      const f = [...(e.dataTransfer?.files || [])].find((x) => /^audio\//.test(x.type) || /\.(mp3|m4a|wav|ogg|aac|flac)$/i.test(x.name));
      if (f) this.useUrl(URL.createObjectURL(f), true);
    });
  }

  /** Find the first source that exists. Never throws; a missing song just leaves the deck empty. */
  async load() {
    for (const src of this.sources) { if (await this.useUrl(src, false)) return true; }
    return false;
  }

  useUrl(src, autoplay) {
    return new Promise((res) => {
      const a = new Audio(); a.preload = 'auto'; a.crossOrigin = 'anonymous';
      const done = (ok) => { a.oncanplay = a.onerror = null; clearTimeout(to); if (!ok) { res(false); return; } this.attach(a); if (autoplay) this.play(); res(true); };
      const to = setTimeout(() => done(false), 8000);
      a.oncanplay = () => done(true);
      a.onerror = () => done(false);
      a.src = src;
    });
  }

  attach(a) {
    if (this.audio) { this.audio.pause(); }
    this.audio = a; this.ok = true; this.el.classList.remove('trk-empty');
    const A = this.ctx.audio;
    const src = A.routeMedia(a, this.busName);
    if (!this.an) { this.an = A.ac.createAnalyser(); this.an.fftSize = 1024; this.an.smoothingTimeConstant = 0.72; this.freq = new Uint8Array(this.an.frequencyBinCount); }
    src.connect(this.an);
    a.addEventListener('loadedmetadata', () => { this.durEl.textContent = fmt(a.duration); });
    a.addEventListener('ended', () => this.setPlaying(false));
    if (isFinite(a.duration)) this.durEl.textContent = fmt(a.duration);
  }

  setPlaying(p) {
    this.playing = p;
    this.icon.style.d = `path("${p ? PAUSE : PLAY}")`;
    this.el.classList.toggle('trk-on', p);
    this.btn.setAttribute('aria-label', p ? 'Pause the track' : 'Play the track');
  }
  press() { this.orb.classList.remove('trk-press'); void this.orb.offsetWidth; this.orb.classList.add('trk-press'); }
  async play() {
    this.press();
    if (!this.ok) { this.sim = true; this.setPlaying(true); return; }   // no file: the visuals still dance to a simulated beat
    this.ctx.audio.fade(this.busName, 1, 0.05);
    try { await this.ctx.audio.unlock(); await this.audio.play(); this.setPlaying(true); } catch (e) { console.warn('track play failed', e); }
  }
  pause() { this.press(); if (this.audio) this.audio.pause(); this.sim = false; this.setPlaying(false); }
  toggle() { if (this.playing) this.pause(); else this.play(); }
  seekFrom(e) {
    if (!this.ok || !isFinite(this.audio.duration)) return;
    const r = this.barEl.getBoundingClientRect();
    this.audio.currentTime = Math.max(0, Math.min(1, (e.clientX - r.left) / r.width)) * this.audio.duration;
  }
  /** Fade out and stop (section exit). */
  stop(fade = 1) {
    if (this.audio && !this.audio.paused) {
      this.ctx.audio.fade(this.busName, 0, fade);
      const a = this.audio; setTimeout(() => { a.pause(); }, fade * 1000 + 50);
    }
    this.sim = false; this.setPlaying(false);
  }
  show(on) { this.el.classList.toggle('trk-in', on); this.active = on; }

  /** Per frame: analyse, detect beats, draw the spectrum ring, move the timeline. */
  update(t, dt) {
    const real = this.ok && this.playing && this.an;
    let low = 0, mid = 0, high = 0;
    if (real) {
      this.an.getByteFrequencyData(this.freq);
      const f = this.freq, n = f.length;
      for (let i = 1; i < 10; i++) low += f[i]; low /= 9 * 255;
      for (let i = 10; i < 90; i++) mid += f[i]; mid /= 80 * 255;
      for (let i = 90; i < 300; i++) high += f[i]; high /= 210 * 255;
      for (let b = 0; b < 96; b++) {
        const i0 = Math.floor(Math.pow(b / 96, 1.9) * (n * 0.6)) + 1, i1 = Math.max(i0 + 1, Math.floor(Math.pow((b + 1) / 96, 1.9) * (n * 0.6)) + 1);
        let s = 0; for (let i = i0; i < i1; i++) s += f[i]; s /= (i1 - i0) * 255;
        this.bars[b] += (s - this.bars[b]) * 0.5;
      }
    } else if (this.playing || this.sim) {
      // simulated groove: kick on every beat, snare on 2 and 4, hats on the off-beats
      this.simT += dt;
      const bp = this.simT * this.bpm / 60, ph = bp % 1, k = Math.exp(-ph * 7);
      low = 0.35 + 0.6 * k; mid = 0.3 + 0.35 * Math.exp(-((bp + 1) % 2) * 6) + 0.1 * Math.sin(t * 3);
      high = 0.25 + 0.3 * Math.exp(-((bp + 0.5) % 1) * 10);
      for (let b = 0; b < 96; b++) { const x = b / 96; const s = (1 - x) * low * 0.9 + Math.sin(x * 17 + t * 5) * 0.08 + mid * 0.5 * Math.exp(-Math.pow((x - 0.35) * 4, 2)) + high * 0.4 * x; this.bars[b] += (Math.max(0, s) - this.bars[b]) * 0.4; }
    } else {
      for (let b = 0; b < 96; b++) this.bars[b] *= 0.9;
    }
    // beat: low-band flux against a slow average, with a refractory window
    const fl = low - this.low; this.low = low; this.mid = mid; this.high = high;
    this.avgLow += (low - this.avgLow) * Math.min(1, dt * 1.5);
    this.level += ((low * 0.5 + mid * 0.35 + high * 0.15) - this.level) * Math.min(1, dt * 12);
    this.beat *= Math.exp(-dt * 6);
    if ((real || this.sim || this.playing) && fl > 0.06 && low > this.avgLow * 1.08 && t - this.lastBeat > 0.24) {
      this.lastBeat = t; this.beat = 1; this.beatCount++;
    }
    // timeline
    if (this.ok) {
      const d = this.audio.duration, c = this.audio.currentTime;
      const p = isFinite(d) && d > 0 ? c / d : 0;
      this.fill.style.transform = `scaleX(${p.toFixed(4)})`; this.head.style.left = (p * 100).toFixed(3) + '%';
      const s = fmt(c); if (s !== this._now) { this._now = s; this.nowEl.textContent = s; }
    } else if (this.sim) {
      const s = fmt(this.simT); if (s !== this._now) { this._now = s; this.nowEl.textContent = s; }
    }
    this.el.style.setProperty('--lvl', this.level.toFixed(3));
    this.el.style.setProperty('--beat', this.beat.toFixed(3));
    this.drawSpec(t);
  }

  drawSpec(t) {
    const g = this.g, W = 512, c = W / 2;
    g.clearRect(0, 0, W, W);
    const r0 = 150, on = this.playing ? 1 : 0.35;
    g.lineCap = 'round';
    for (let b = 0; b < 96; b++) {
      const v = this.bars[b] * on;
      const a = (b / 96) * Math.PI * 2 - Math.PI / 2 + t * 0.15;
      const len = 6 + v * 92;
      const hue = (300 + b * 2.2 + t * 40) % 360;
      g.strokeStyle = `hsla(${hue}, 100%, ${62 + v * 25}%, ${0.35 + v * 0.65})`;
      g.lineWidth = 4 + v * 3;
      const ca = Math.cos(a), sa = Math.sin(a);
      g.beginPath(); g.moveTo(c + ca * r0, c + sa * r0); g.lineTo(c + ca * (r0 + len), c + sa * (r0 + len)); g.stroke();
    }
  }
}

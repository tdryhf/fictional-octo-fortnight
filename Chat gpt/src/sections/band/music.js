// Offline arrangement for the walkthrough. Replace with the confirmed track URL or recording
// before the live assembly; no performer names or song title are assumed here.
// The sequencer runs on SECTION time, so visuals (keys pressed, strings plucked, drum heads
// rippling) are deterministic in screenshots and stay locked to the sound.
// Layers join as each mould breaks: guitar (old-style fingerpicking), keys (the title's
// A-F-G-E-D motif in felt piano), voices (wordless choir), then the beat drops (drums + bass)
// and the "old" filter, crackle and tape wobble fall away.

import { rng } from '../../core/util.js';

export const BPM = 84;
export const BEAT = 60 / BPM;
export const BAR = BEAT * 4;
const SR = 44100;
const mtof = (m) => 440 * Math.pow(2, (m - 69) / 12);

// Dm | Bb | F | C
const CHORDS = [
  { root: 38, gtr: [50, 57, 62, 65, 69], choir: [62, 65, 69], bass: 38 },
  { root: 34, gtr: [46, 53, 58, 62, 65], choir: [62, 65, 70], bass: 34 },
  { root: 41, gtr: [53, 57, 60, 65, 69], choir: [60, 65, 69], bass: 41 },
  { root: 36, gtr: [48, 55, 60, 64, 67], choir: [60, 64, 67], bass: 36 },
];
// keys melody per bar: [beat, midi, beats]
const MELODY = [
  [[0, 69, 1.5], [1.5, 65, 0.5], [2, 67, 2]],
  [[0, 65, 1], [1, 62, 1], [2, 65, 2]],
  [[0, 69, 1.5], [1.5, 72, 0.5], [2, 69, 2]],
  [[0, 67, 1], [1, 64, 1], [2, 64, 2]],
];
const PICK = [0, 2, 3, 4, 2, 3, 1, 3]; // 8th-note fingerpicking order through the voicing

/* ---------- offline synthesis of one-shot buffers ---------- */
function buf(ac, secs, fill, ch = 1) {
  const n = Math.floor(secs * SR);
  const b = ac.createBuffer(ch, n, SR);
  for (let c = 0; c < ch; c++) fill(b.getChannelData(c), n, c);
  return b;
}
function karplus(ac, midi, secs = 3.2) {
  const f = mtof(midi), N = Math.round(SR / f), r = rng(midi * 13);
  return buf(ac, secs, (d, n) => {
    const ring = new Float32Array(N);
    for (let i = 0; i < N; i++) ring[i] = (r() * 2 - 1) * (0.6 + 0.4 * Math.sin((i / N) * Math.PI));
    let idx = 0, prev = 0;
    const damp = 0.996 - Math.min(0.006, f / 200000);
    for (let i = 0; i < n; i++) {
      const cur = ring[idx];
      const nxt = ring[(idx + 1) % N];
      const v = damp * (0.5 * (cur + nxt));
      ring[idx] = v;
      d[i] = cur * 0.55;
      idx = (idx + 1) % N;
    }
    // body: gentle lowpass + soft attack thump
    for (let i = 0; i < n; i++) { prev += (d[i] - prev) * 0.5; d[i] = prev + (i < 220 ? Math.sin(i * 0.05) * 0.06 * (1 - i / 220) : 0); }
  });
}
function felt(ac, midi, secs = 3.6) {
  const f = mtof(midi), r = rng(midi * 7 + 1);
  const partials = [1, 2, 3, 4, 5, 6, 7].map((k) => ({ k, fr: f * k * Math.sqrt(1 + 0.0004 * k * k), a: 1 / Math.pow(k, 1.6) * (k === 1 ? 1 : 0.7), dec: 1.1 + k * 0.9 }));
  return buf(ac, secs, (d, n) => {
    for (let i = 0; i < n; i++) {
      const t = i / SR;
      let s = 0;
      for (const p of partials) s += p.a * Math.exp(-t * p.dec) * Math.sin(2 * Math.PI * p.fr * t);
      const atk = Math.min(1, t / 0.006);
      const hammer = t < 0.02 ? (r() * 2 - 1) * 0.08 * (1 - t / 0.02) : 0;
      d[i] = (s * 0.3 * atk + hammer) * Math.exp(-t * 0.6);
    }
    let lp = 0; for (let i = 0; i < n; i++) { lp += (d[i] - lp) * 0.35; d[i] = lp; } // the felt
  });
}
function kick(ac) {
  return buf(ac, 0.6, (d, n) => {
    let ph = 0;
    for (let i = 0; i < n; i++) {
      const t = i / SR; const f = 48 + 110 * Math.exp(-t * 28);
      ph += (2 * Math.PI * f) / SR;
      d[i] = Math.tanh(Math.sin(ph) * 1.6 * Math.exp(-t * 7)) * 0.9 + (t < 0.004 ? (1 - t / 0.004) * 0.4 : 0);
    }
  });
}
function snare(ac) {
  const r = rng(5);
  return buf(ac, 0.5, (d, n) => {
    let bp = 0, lp = 0;
    for (let i = 0; i < n; i++) {
      const t = i / SR;
      const noise = r() * 2 - 1; lp += (noise - lp) * 0.6; bp = noise - lp;
      d[i] = (bp * 0.55 * Math.exp(-t * 16) + Math.sin(2 * Math.PI * 185 * t) * 0.45 * Math.exp(-t * 26) + Math.sin(2 * Math.PI * 330 * t) * 0.12 * Math.exp(-t * 30)) * 0.9;
    }
  });
}
function hat(ac, open = false) {
  const r = rng(open ? 9 : 8);
  const freqs = [263, 400, 421, 474, 587, 845].map((x) => x * 1.7);
  return buf(ac, open ? 0.7 : 0.12, (d, n) => {
    let hp = 0, prev = 0;
    for (let i = 0; i < n; i++) {
      const t = i / SR;
      let m = 0; for (const f of freqs) m += Math.sign(Math.sin(2 * Math.PI * f * t));
      const x = m / 6 * 0.5 + (r() * 2 - 1) * 0.5;
      hp = 0.85 * (hp + x - prev); prev = x;
      d[i] = hp * 0.35 * Math.exp(-t * (open ? 6 : 55));
    }
  });
}
function crash(ac) {
  const r = rng(11);
  const freqs = [263, 400, 421, 474, 587, 845, 1130, 1395].map((x) => x * 1.33);
  return buf(ac, 3.2, (d, n, c) => {
    let hp = 0, prev = 0;
    for (let i = 0; i < n; i++) {
      const t = i / SR;
      let m = 0; for (const f of freqs) m += Math.sin(2 * Math.PI * f * (1 + c * 0.003) * t + f);
      const x = m / 8 * 0.4 + (r() * 2 - 1) * 0.6;
      hp = 0.9 * (hp + x - prev); prev = x;
      d[i] = hp * 0.32 * Math.exp(-t * 1.3) * Math.min(1, t / 0.002);
    }
  }, 2);
}
function tom(ac, f0) {
  return buf(ac, 0.8, (d, n) => {
    let ph = 0;
    for (let i = 0; i < n; i++) { const t = i / SR; ph += 2 * Math.PI * (f0 * (1 + 0.5 * Math.exp(-t * 20))) / SR; d[i] = Math.sin(ph) * 0.7 * Math.exp(-t * 6); }
  });
}
function bassNote(ac, midi) {
  const f = mtof(midi);
  return buf(ac, 0.7, (d, n) => {
    for (let i = 0; i < n; i++) {
      const t = i / SR;
      const s = Math.sin(2 * Math.PI * f * t) + 0.45 * Math.sin(4 * Math.PI * f * t) + 0.18 * Math.sin(6 * Math.PI * f * t);
      d[i] = Math.tanh(s * 1.4) * 0.5 * Math.min(1, t / 0.004) * Math.exp(-t * 2.4);
    }
  });
}
function impulse(ac, secs = 2.6) {
  const r = rng(21);
  // ConvolverNode rejects buffers whose sample rate differs from its AudioContext. The
  // generated instrument samples can be resampled by AudioBufferSourceNode, but this impulse
  // response is assigned directly to a ConvolverNode and must use the context's native rate.
  const rate = ac.sampleRate;
  const n = Math.floor(secs * rate);
  const b = ac.createBuffer(2, n, rate);
  for (let c = 0; c < 2; c++) {
    const d = b.getChannelData(c);
    let lp = 0;
    for (let i = 0; i < n; i++) {
      const t = i / rate;
      lp += ((r() * 2 - 1) - lp) * (0.9 - 0.7 * (t / secs));
      d[i] = lp * Math.pow(1 - t / secs, 2.4) * (t < 0.012 ? t / 0.012 : 1);
    }
  }
  return b;
}
function crackle(ac) {
  const r = rng(31);
  return buf(ac, 4, (d, n) => {
    let lp = 0;
    for (let i = 0; i < n; i++) { lp += ((r() * 2 - 1) - lp) * 0.05; d[i] = lp * 0.05 + (r() < 0.0006 ? (r() * 2 - 1) * 0.5 : 0); }
  });
}

export class Music {
  constructor(audio, busName) {
    this.audio = audio; this.ac = audio.ac;
    this.out = audio.bus(busName);
    this.layers = { guitar: -1, keys: -1, choir: -1, drums: -1 }; // section-time each layer starts (-1 = off)
    this.endAt = Infinity;     // section-time the music stops (after the finale)
    this.listeners = [];
    this.head = 0;             // next 16th to generate (index from t0)
    this.t0 = 0;               // section time of beat 0
    this.queue = [];
    this.ready = false;
  }

  async load() {
    const ac = this.ac;
    const B = (this.b = {});
    B.gtr = {}; for (const c of CHORDS) for (const m of c.gtr) if (!B.gtr[m]) B.gtr[m] = karplus(ac, m);
    B.pno = {}; for (const bar of MELODY) for (const [, m] of bar) if (!B.pno[m]) B.pno[m] = felt(ac, m);
    for (const c of CHORDS) for (const m of [c.root + 12, c.root + 24]) if (!B.pno[m]) B.pno[m] = felt(ac, m, 4);
    B.pluck = karplus(ac, 64, 4.5); B.kick = kick(ac); B.snare = snare(ac); B.hat = hat(ac); B.ohat = hat(ac, true); B.crash = crash(ac);
    B.tom = [tom(ac, 140), tom(ac, 112), tom(ac, 86)];
    B.bass = {}; for (const c of CHORDS) B.bass[c.bass] = bassNote(ac, c.bass);
    // routing: "old" chain (lowpass + wobble) -> mix; clean drums/bass -> mix; mix -> reverb send -> bus
    this.mix = ac.createGain(); this.mix.gain.value = 0.9;
    this.old = ac.createBiquadFilter(); this.old.type = 'lowpass'; this.old.frequency.value = 2600; this.old.Q.value = 0.4;
    this.oldIn = ac.createGain();
    this.wobble = ac.createDelay(0.05); this.wobble.delayTime.value = 0.012;
    const lfo = ac.createOscillator(); lfo.frequency.value = 0.55; const lfoAmt = ac.createGain(); lfoAmt.gain.value = 0.0012;
    lfo.connect(lfoAmt).connect(this.wobble.delayTime); lfo.start();
    this.wobbleAmt = lfoAmt;
    this.oldIn.connect(this.wobble).connect(this.old).connect(this.mix);
    this.clean = ac.createGain(); this.clean.connect(this.mix);
    this.verb = ac.createConvolver(); this.verb.buffer = impulse(ac);
    this.send = ac.createGain(); this.send.gain.value = 0.32;
    this.mix.connect(this.out); this.mix.connect(this.send).connect(this.verb).connect(this.out);
    // vinyl crackle bed
    this.crackleGain = ac.createGain(); this.crackleGain.gain.value = 0;
    this.crackleGain.connect(this.out);
    this.choirBus = ac.createGain(); this.choirBus.connect(this.oldIn);
    this.ready = true;
  }

  on(fn) { this.listeners.push(fn); }

  /** Start the transport so beat 0 lands at section time `t`. */
  start(t) {
    this.t0 = t; this.head = 0; this.queue.length = 0; this.endAt = Infinity; this.started = true;
    this._crackle();
    this.setOld(1, 0);
  }
  stop() { this.started = false; this._stopCrackle(); }

  /** Old (lowpassed, wobbly, crackly) = 1, clean modern = 0. */
  setOld(v, ramp = 0.4) {
    if (!this.ready) return;
    const ac = this.ac, now = ac.currentTime;
    const f = 2600 * Math.pow(18000 / 2600, 1 - v);
    this.old.frequency.cancelScheduledValues(now); this.old.frequency.setTargetAtTime(f, now, ramp / 3 + 0.01);
    this.wobbleAmt.gain.setTargetAtTime(0.0012 * v, now, ramp / 3 + 0.01);
    this.crackleGain.gain.setTargetAtTime(0.5 * v, now, ramp / 3 + 0.01);
  }
  _crackle() {
    if (!this.ready || this.crackleSrc) return;
    const s = this.ac.createBufferSource(); s.buffer = crackle(this.ac); s.loop = true; s.connect(this.crackleGain); s.start();
    this.crackleSrc = s;
  }
  _stopCrackle() { try { this.crackleSrc?.stop(); } catch {} this.crackleSrc = null; }

  /** quantise a request to the next beat boundary */
  nextBeat(t) { return this.t0 + Math.ceil((t - this.t0) / BEAT - 1e-6) * BEAT; }
  nextBar(t) { return this.t0 + Math.ceil((t - this.t0) / BAR - 1e-6) * BAR; }

  _play(buffer, when, { gain = 1, dest, rate = 1, pan = 0 } = {}) {
    const ac = this.ac;
    const s = ac.createBufferSource(); s.buffer = buffer; s.playbackRate.value = rate;
    const g = ac.createGain(); g.gain.value = gain;
    let node = g;
    if (pan) { const p = ac.createStereoPanner(); p.pan.value = pan; g.connect(p); node = p; }
    s.connect(g); node.connect(dest || this.clean);
    s.start(Math.max(ac.currentTime, when));
    return { s, g };
  }
  _choir(chord, when, dur) {
    const ac = this.ac;
    const out = ac.createGain(); out.gain.value = 0;
    const t0 = Math.max(ac.currentTime, when);
    out.gain.setValueAtTime(0, t0); out.gain.linearRampToValueAtTime(0.085, t0 + 0.7); out.gain.setValueAtTime(0.085, t0 + dur - 0.3); out.gain.linearRampToValueAtTime(0, t0 + dur + 0.6);
    const forms = [[730, 8], [1090, 10], [2440, 12]].map(([f, q], i) => { const b = ac.createBiquadFilter(); b.type = 'bandpass'; b.frequency.value = f; b.Q.value = q; const g = ac.createGain(); g.gain.value = [1, 0.6, 0.25][i]; b.connect(g).connect(out); return b; });
    const oscs = [];
    chord.forEach((m, vi) => {
      for (const det of [-7, 6]) {
        const o = ac.createOscillator(); o.type = 'sawtooth'; o.frequency.value = mtof(m); o.detune.value = det;
        const vib = ac.createOscillator(); vib.frequency.value = 4.6 + vi * 0.3; const va = ac.createGain(); va.gain.value = 9; vib.connect(va).connect(o.detune);
        forms.forEach((f) => o.connect(f));
        o.start(t0); vib.start(t0); o.stop(t0 + dur + 0.8); vib.stop(t0 + dur + 0.8); oscs.push(o);
      }
    });
    out.connect(this.choirBus);
  }

  /** Generate + schedule everything up to section time `t + ahead`. Returns nothing; emits note events. */
  update(t, audioLive) {
    if (!this.started) return;
    const ahead = 0.2;
    const sixteenth = BEAT / 4;
    while (this.t0 + this.head * sixteenth < t + ahead) {
      const i = this.head++;
      const when = this.t0 + i * sixteenth;
      if (when >= this.endAt) continue;
      const bar = Math.floor(i / 16), step = i % 16, ci = bar % 4, chord = CHORDS[ci];
      const on = (k) => this.layers[k] >= 0 && when >= this.layers[k] - 1e-4;
      const ev = [];
      // guitar: fingerpicked 8ths
      if (on('guitar') && step % 2 === 0) {
        const k = PICK[step / 2]; const m = chord.gtr[k];
        ev.push({ layer: 'guitar', midi: m, string: 5 - k, vel: step === 0 ? 1 : 0.7, buf: this.b.gtr[m], gain: 0.42 * (step === 0 ? 1 : 0.75), dest: 'old', pan: -0.18 });
      }
      // keys: motif + left-hand octaves
      if (on('keys')) {
        for (const [b, m, len] of MELODY[ci]) if (Math.round(b * 4) === step) ev.push({ layer: 'keys', midi: m, dur: len * BEAT, vel: 0.9, buf: this.b.pno[m], gain: 0.5, dest: 'old', pan: 0.15 });
        if (step === 0) for (const m of [chord.root + 12, chord.root + 24]) ev.push({ layer: 'keys', midi: m, dur: BAR * 0.9, vel: 0.6, buf: this.b.pno[m], gain: 0.28, dest: 'old', pan: 0.1 });
      }
      // choir: one swell per bar
      if (on('choir') && step === 0) ev.push({ layer: 'choir', chord: chord.choir, dur: BAR, vel: 0.9 });
      // drums + bass: half-time-feel groove, fill every 4th bar
      if (on('drums')) {
        const fill = ci === 3 && step >= 12;
        if (step === 0 || step === 7 || step === 10) ev.push({ layer: 'drums', pad: 'kick', vel: step === 0 ? 1 : 0.8, buf: this.b.kick, gain: 0.95 });
        if ((step === 4 || step === 12) && !fill) ev.push({ layer: 'drums', pad: 'snare', vel: 1, buf: this.b.snare, gain: 0.7 });
        if (!fill && step % 2 === 0) ev.push({ layer: 'drums', pad: 'hat', vel: step % 4 === 0 ? 0.9 : 0.55, buf: step === 14 ? this.b.ohat : this.b.hat, gain: step % 4 === 0 ? 0.32 : 0.2, pan: -0.3 });
        if (fill) { const k = step - 12; const pads = ['tom1', 'tom2', 'ftom', 'snare']; ev.push({ layer: 'drums', pad: pads[k], vel: 1, buf: k < 3 ? this.b.tom[k] : this.b.snare, gain: 0.62 }); }
        if (step % 2 === 0 && step !== 14) ev.push({ layer: 'bass', midi: chord.bass, vel: 1, buf: this.b.bass[chord.bass], gain: step % 4 === 0 ? 0.55 : 0.36 });
      }
      for (const e of ev) {
        e.time = when;
        if (audioLive && this.ready) {
          const ac = this.ac, at = ac.currentTime + (when - t);
          if (e.layer === 'choir') this._choir(e.chord, at, e.dur);
          else this._play(e.buf, at, { gain: e.gain, dest: e.dest === 'old' ? this.oldIn : this.clean, pan: e.pan || 0 });
        }
        delete e.buf;
        this.queue.push(e);
      }
    }
    // hand events to the visuals as their moment arrives
    while (this.queue.length && this.queue[0].time <= t) {
      const e = this.queue.shift();
      for (const fn of this.listeners) fn(e);
    }
  }

  /** One-off hits outside the grid (the pluck, the crash at the wall). */
  hit(kind, t, audioLive, sectionT) {
    const e = { time: t };
    if (kind === 'pluck') Object.assign(e, { layer: 'guitar', midi: 64, string: 5, vel: 1.4 });
    if (kind === 'crash') Object.assign(e, { layer: 'drums', pad: 'crash', vel: 1 });
    if (audioLive && this.ready) {
      const at = this.ac.currentTime + Math.max(0, t - sectionT);
      if (kind === 'pluck') { this._play(this.b.pluck, at, { gain: 0.7, dest: this.oldIn }); }
      if (kind === 'crash') { this._play(this.b.crash, at, { gain: 0.8 }); this._play(this.b.kick, at, { gain: 1 }); }
    }
    this.queue.push(e); this.queue.sort((a, b) => a.time - b.time);
  }
}

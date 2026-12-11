// Cine: a small trailer-style sound kit, built in Web Audio at load (no files, works offline).
// Every sound is layered the way a sound designer would build it in a DAW, then sent into a
// long stereo hall (a generated impulse response) so nothing sounds like a bare oscillator:
//   impact()  : sub drop (sine glide) + transient crack (high-passed noise) + body (low-passed
//               noise burst) + saturation, with a big reverb tail
//   riser()   : filtered noise sweep + detuned saw stack climbing in pitch + reverse-swell tail
//   whoosh()  : band-pass noise that sweeps and pans across the stereo field
//   shimmer() : a soft chord of sine partials with slow attack and chorus into the hall
//   pad()     : a held, slowly breathing synth chord (returns a stop function)
//   tick()    : a tiny glassy click for UI motion
// Everything routes to the section's bus, never to ac.destination.

function makeIR(ac, seconds = 4.2, decay = 2.6, damp = 0.35) {
  const n = Math.floor(ac.sampleRate * seconds), buf = ac.createBuffer(2, n, ac.sampleRate);
  for (let ch = 0; ch < 2; ch++) {
    const d = buf.getChannelData(ch); let lp = 0, seed = ch ? 0x9e3779b9 : 0x7f4a7c15;
    for (let i = 0; i < n; i++) {
      seed ^= seed << 13; seed ^= seed >>> 17; seed ^= seed << 5;
      const w = ((seed >>> 0) / 4294967296) * 2 - 1;
      const k = i / n; lp += (w - lp) * (1 - damp * k);            // darker as it decays, like real air
      const early = i < ac.sampleRate * 0.08 ? (Math.random() < 0.004 ? 1.6 : 0) : 0;   // a few early reflections
      d[i] = (lp + early * w) * Math.pow(1 - k, decay) * (i < 64 ? i / 64 : 1);
    }
  }
  return buf;
}
function noiseBuf(ac, seconds = 2) {
  const n = ac.sampleRate * seconds | 0, b = ac.createBuffer(2, n, ac.sampleRate);
  for (let ch = 0; ch < 2; ch++) { const d = b.getChannelData(ch); let p = 0; for (let i = 0; i < n; i++) { const w = Math.random() * 2 - 1; p = 0.97 * p + 0.03 * w; d[i] = w * 0.6 + p * 3; } }
  return b;
}
function satCurve(k = 2.2) { const N = 2048, c = new Float32Array(N); for (let i = 0; i < N; i++) { const x = i / (N - 1) * 2 - 1; c[i] = Math.tanh(k * x) / Math.tanh(k); } return c; }

export class Cine {
  constructor(audio, bus, { wet = 0.32 } = {}) {
    this.A = audio; this.ac = audio.ac;
    const ac = this.ac;
    this.out = ac.createGain(); this.out.gain.value = 0.85; this.out.connect(audio.bus(bus));
    this.verb = ac.createConvolver(); this.verb.buffer = makeIR(ac);
    this.wet = ac.createGain(); this.wet.gain.value = wet;
    this.verb.connect(this.wet).connect(this.out);
    this.dry = ac.createGain(); this.dry.connect(this.out);
    this.sat = ac.createWaveShaper(); this.sat.curve = satCurve(); this.sat.oversample = '2x';
    this.sat.connect(this.dry); this.sat.connect(this.verb);
    this.noise = noiseBuf(ac);
  }
  /** route a node into the mix: dry through saturation, plus reverb send */
  _send(node, verb = 1) { node.connect(this.sat); if (verb > 0) { const s = this.ac.createGain(); s.gain.value = verb; node.connect(s).connect(this.verb); } }
  _env(g, t, a, peak, hold, rel) {
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(peak, t + a);
    g.gain.setValueAtTime(peak, t + a + hold); g.gain.exponentialRampToValueAtTime(0.0001, t + a + hold + rel);
  }
  _noise(t, dur) { const s = this.ac.createBufferSource(); s.buffer = this.noise; s.loop = true; s.start(t, Math.random()); s.stop(t + dur + 0.1); return s; }
  at(delay) { return this.ac.currentTime + Math.max(0, delay || 0); }

  impact(delay = 0, size = 1) {
    const ac = this.ac, t = this.at(delay);
    // sub: 90 Hz falling to 32 Hz, long
    const o = ac.createOscillator(), og = ac.createGain();
    o.frequency.setValueAtTime(92, t); o.frequency.exponentialRampToValueAtTime(30, t + 1.6 * size);
    this._env(og, t, 0.006, 0.9 * size, 0.05, 1.9 * size); o.connect(og); this._send(og, 0.15); o.start(t); o.stop(t + 2.5 * size);
    // crack
    const n1 = this._noise(t, 0.25), hp = ac.createBiquadFilter(), g1 = ac.createGain();
    hp.type = 'highpass'; hp.frequency.value = 2400; this._env(g1, t, 0.002, 0.55 * size, 0.01, 0.16);
    n1.connect(hp).connect(g1); this._send(g1, 0.8);
    // body
    const n2 = this._noise(t, 1.6), lp = ac.createBiquadFilter(), g2 = ac.createGain();
    lp.type = 'lowpass'; lp.frequency.setValueAtTime(3800, t); lp.frequency.exponentialRampToValueAtTime(140, t + 1.2); lp.Q.value = 0.8;
    this._env(g2, t, 0.004, 0.7 * size, 0.03, 1.3 * size); n2.connect(lp).connect(g2); this._send(g2, 1.2);
    // metallic ring (inharmonic partials, like a struck plate)
    [173, 241, 389, 611].forEach((f, i) => {
      const r = ac.createOscillator(), rg = ac.createGain(); r.type = 'sine'; r.frequency.value = f * (1 + size * 0.02);
      this._env(rg, t, 0.003, 0.05 / (i + 1), 0, 2.2); r.connect(rg); this._send(rg, 1.5); r.start(t); r.stop(t + 2.4);
    });
  }

  riser(delay = 0, dur = 2) {
    const ac = this.ac, t = this.at(delay);
    const n = this._noise(t, dur), bp = ac.createBiquadFilter(), g = ac.createGain();
    bp.type = 'bandpass'; bp.Q.value = 2.2; bp.frequency.setValueAtTime(180, t); bp.frequency.exponentialRampToValueAtTime(7200, t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.5, t + dur * 0.97); g.gain.linearRampToValueAtTime(0.0001, t + dur + 0.04);
    n.connect(bp).connect(g); this._send(g, 1.1);
    // saw stack climbing an octave and a fifth, slightly detuned for width
    [-9, 0, 7, 12].forEach((dt, i) => {
      const o = ac.createOscillator(), og = ac.createGain(), f = ac.createBiquadFilter(), pan = ac.createStereoPanner();
      o.type = 'sawtooth'; o.detune.value = dt; o.frequency.setValueAtTime(110 * (i === 3 ? 1.5 : 1), t); o.frequency.exponentialRampToValueAtTime(110 * 3 * (i === 3 ? 1.5 : 1), t + dur);
      f.type = 'lowpass'; f.frequency.setValueAtTime(300, t); f.frequency.exponentialRampToValueAtTime(5200, t + dur);
      pan.pan.value = [-0.7, -0.2, 0.25, 0.7][i];
      og.gain.setValueAtTime(0.0001, t); og.gain.exponentialRampToValueAtTime(0.06, t + dur * 0.98); og.gain.linearRampToValueAtTime(0.0001, t + dur + 0.03);
      o.connect(f).connect(og).connect(pan); this._send(pan, 0.9); o.start(t); o.stop(t + dur + 0.1);
    });
  }

  whoosh(delay = 0, dur = 0.9, from = -0.8, to = 0.8, gain = 0.5) {
    const ac = this.ac, t = this.at(delay);
    const n = this._noise(t, dur), bp = ac.createBiquadFilter(), g = ac.createGain(), p = ac.createStereoPanner();
    bp.type = 'bandpass'; bp.Q.value = 1.4; bp.frequency.setValueAtTime(400, t); bp.frequency.exponentialRampToValueAtTime(3600, t + dur * 0.55); bp.frequency.exponentialRampToValueAtTime(700, t + dur);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(gain, t + dur * 0.5); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    p.pan.setValueAtTime(from, t); p.pan.linearRampToValueAtTime(to, t + dur);
    n.connect(bp).connect(g).connect(p); this._send(p, 0.7);
  }

  shimmer(delay = 0, root = 220, dur = 4, gain = 0.08) {
    const ac = this.ac, t = this.at(delay);
    [1, 1.5, 2, 2.5, 3, 4, 5].forEach((m, i) => {
      [-6, 6].forEach((dt) => {
        const o = ac.createOscillator(), g = ac.createGain(); o.type = 'sine'; o.frequency.value = root * m; o.detune.value = dt;
        const a = 0.4 + i * 0.12; this._env(g, t, a, gain / (1 + i * 0.6), dur * 0.3, dur * 0.7);
        o.connect(g); this._send(g, 2.2); o.start(t); o.stop(t + a + dur + 0.2);
      });
    });
  }

  /** A held chord that breathes. Returns stop(fadeSeconds). */
  pad(notes = [110, 164.8, 220, 277.2], gain = 0.05, bright = 1400) {
    const ac = this.ac, t = ac.currentTime, nodes = [];
    const g = ac.createGain(); g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(gain, t + 2.5);
    const f = ac.createBiquadFilter(); f.type = 'lowpass'; f.frequency.value = bright; f.Q.value = 0.6;
    const lfo = ac.createOscillator(), lg = ac.createGain(); lfo.frequency.value = 0.09; lg.gain.value = bright * 0.45; lfo.connect(lg).connect(f.frequency); lfo.start();
    f.connect(g); this._send(g, 1.8);
    notes.forEach((fr, i) => [-8, 0, 8].forEach((dt, k) => {
      const o = ac.createOscillator(); o.type = k === 1 ? 'triangle' : 'sawtooth'; o.frequency.value = fr; o.detune.value = dt + i;
      const og = ac.createGain(); og.gain.value = k === 1 ? 0.5 : 0.22; o.connect(og).connect(f); o.start(); nodes.push(o);
    }));
    nodes.push(lfo);
    return (fade = 1.5) => {
      const n = ac.currentTime; g.gain.cancelScheduledValues(n); g.gain.setValueAtTime(g.gain.value, n); g.gain.exponentialRampToValueAtTime(0.0001, n + fade);
      nodes.forEach((o) => { try { o.stop(n + fade + 0.1); } catch {} });
    };
  }

  /* ---- sounds that belong to one seam each (named for the thing they are, not a generic swoosh) ---- */

  /** Paper ripping: a dry crackle (noise chopped into tiny random grains) that runs for dur, brightening. */
  tear(delay = 0, dur = 0.35, gain = 0.5) {
    const ac = this.ac, t = this.at(delay);
    const n = this._noise(t, dur + 0.1), hp = ac.createBiquadFilter(), bp = ac.createBiquadFilter(), g = ac.createGain(), p = ac.createStereoPanner();
    hp.type = 'highpass'; hp.frequency.value = 700;
    bp.type = 'peaking'; bp.frequency.setValueAtTime(1800, t); bp.frequency.linearRampToValueAtTime(4200, t + dur); bp.gain.value = 8;
    g.gain.setValueAtTime(0.0001, t);
    // the fibres: grains 4-14 ms apart, random level, so it crackles instead of hissing
    let x = t, s = 0x2545f491;
    while (x < t + dur) { s ^= s << 13; s ^= s >>> 17; s ^= s << 5; const r = (s >>> 0) / 4294967296;
      g.gain.setValueAtTime(gain * (0.25 + 0.75 * r) * (0.6 + 0.4 * (x - t) / dur), x); g.gain.setValueAtTime(0.0001, x + 0.002 + r * 0.004); x += 0.004 + r * 0.01; }
    p.pan.setValueAtTime(0, t); p.pan.linearRampToValueAtTime(0.15, t + dur);
    n.connect(hp).connect(bp).connect(g).connect(p); this._send(p, 0.5);
    // the paper body: a low papery thump as it gives
    const b = this._noise(t, 0.2), lp = ac.createBiquadFilter(), bg = ac.createGain();
    lp.type = 'lowpass'; lp.frequency.value = 600; this._env(bg, t, 0.004, gain * 0.5, 0.02, 0.15); b.connect(lp).connect(bg); this._send(bg, 0.4);
  }

  /** A hand clap (three noise flams and a short room), for a dancer's count-in. */
  clap(delay = 0, gain = 0.5, pan = 0) {
    const ac = this.ac, t = this.at(delay);
    const n = this._noise(t, 0.3), bp = ac.createBiquadFilter(), g = ac.createGain(), p = ac.createStereoPanner();
    bp.type = 'bandpass'; bp.frequency.value = 1150; bp.Q.value = 1.1; p.pan.value = pan;
    g.gain.setValueAtTime(0.0001, t);
    [0, 0.011, 0.022].forEach((o, i) => { g.gain.setValueAtTime(gain * (i === 2 ? 1 : 0.7), t + o); g.gain.exponentialRampToValueAtTime(0.02, t + o + 0.009); });
    g.gain.setValueAtTime(gain * 0.9, t + 0.033); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.21);
    n.connect(bp).connect(g).connect(p); this._send(p, 0.9);
  }

  /** Gravity: a sub that sinks, and air that spins faster and faster around the listener (frame dragging),
   *  swelling to a hard stop: the silence before a star detonates. */
  vortex(delay = 0, dur = 1.8, gain = 0.5) {
    const ac = this.ac, t = this.at(delay), end = t + dur;
    const o = ac.createOscillator(), og = ac.createGain();
    o.frequency.setValueAtTime(70, t); o.frequency.exponentialRampToValueAtTime(34, end);
    og.gain.setValueAtTime(0.0001, t); og.gain.exponentialRampToValueAtTime(0.55 * gain, end - 0.05); og.gain.linearRampToValueAtTime(0.0001, end);
    o.connect(og); this._send(og, 0.1); o.start(t); o.stop(end + 0.05);
    // the swirl: band-passed noise on an auto-panner whose rate climbs from 0.6 to 9 turns a second
    const n = this._noise(t, dur), bp = ac.createBiquadFilter(), g = ac.createGain(), p = ac.createStereoPanner();
    bp.type = 'bandpass'; bp.Q.value = 3; bp.frequency.setValueAtTime(260, t); bp.frequency.exponentialRampToValueAtTime(1900, end);
    g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(0.45 * gain, end - 0.06); g.gain.linearRampToValueAtTime(0.0001, end);
    const lfo = ac.createOscillator(), lg = ac.createGain(); lfo.frequency.setValueAtTime(0.6, t); lfo.frequency.exponentialRampToValueAtTime(9, end); lg.gain.value = 0.9;
    lfo.connect(lg).connect(p.pan); lfo.start(t); lfo.stop(end + 0.05);
    n.connect(bp).connect(g).connect(p); this._send(p, 0.8);
    // a glassy Doppler whine that bends down as the light falls in
    const w = ac.createOscillator(), wg = ac.createGain(); w.type = 'triangle';
    w.frequency.setValueAtTime(1400, t + dur * 0.3); w.frequency.exponentialRampToValueAtTime(220, end);
    wg.gain.setValueAtTime(0.0001, t + dur * 0.3); wg.gain.exponentialRampToValueAtTime(0.05 * gain, end - 0.1); wg.gain.linearRampToValueAtTime(0.0001, end);
    w.connect(wg); this._send(wg, 1.4); w.start(t + dur * 0.3); w.stop(end + 0.05);
  }

  /** A string of light pulled taut: a bright tone that slides up an octave and a fifth and rings. */
  zing(delay = 0, from = 330, to = 990, gain = 0.12) {
    const ac = this.ac, t = this.at(delay);
    [0, 7].forEach((dt, i) => {
      const o = ac.createOscillator(), g = ac.createGain(); o.type = i ? 'sine' : 'triangle'; o.detune.value = dt;
      o.frequency.setValueAtTime(from, t); o.frequency.exponentialRampToValueAtTime(to, t + 0.32);
      const vib = ac.createOscillator(), vg = ac.createGain(); vib.frequency.value = 6.5; vg.gain.setValueAtTime(0, t); vg.gain.linearRampToValueAtTime(to * 0.008, t + 0.8);
      vib.connect(vg).connect(o.frequency); vib.start(t); vib.stop(t + 2.4);
      this._env(g, t, 0.01, gain / (i + 1), 0.25, 1.9); o.connect(g); this._send(g, 1.6); o.start(t); o.stop(t + 2.4);
    });
  }

  /** Theatre flying: hemp rope running through a pulley (a rapid tremolo of filtered noise) for dur. */
  pulley(delay = 0, dur = 0.9, gain = 0.3, up = true) {
    const ac = this.ac, t = this.at(delay);
    const n = this._noise(t, dur), bp = ac.createBiquadFilter(), g = ac.createGain(), am = ac.createGain();
    bp.type = 'bandpass'; bp.Q.value = 4; bp.frequency.setValueAtTime(up ? 520 : 760, t); bp.frequency.linearRampToValueAtTime(up ? 760 : 520, t + dur);
    const lfo = ac.createOscillator(), lg = ac.createGain(); lfo.type = 'square'; lfo.frequency.setValueAtTime(14, t); lfo.frequency.linearRampToValueAtTime(26, t + dur * 0.5); lfo.frequency.linearRampToValueAtTime(9, t + dur);
    lg.gain.value = 0.5; am.gain.value = 0.5; lfo.connect(lg).connect(am.gain); lfo.start(t); lfo.stop(t + dur + 0.05);
    this._env(g, t, 0.08, gain, dur - 0.25, 0.17);
    n.connect(bp).connect(am).connect(g); this._send(g, 0.6);
  }

  tick(delay = 0, f = 2400, gain = 0.06) {
    const ac = this.ac, t = this.at(delay);
    const o = ac.createOscillator(), g = ac.createGain(); o.type = 'sine'; o.frequency.setValueAtTime(f, t); o.frequency.exponentialRampToValueAtTime(f * 0.6, t + 0.08);
    this._env(g, t, 0.002, gain, 0, 0.12); o.connect(g); this._send(g, 0.9); o.start(t); o.stop(t + 0.2);
  }
}

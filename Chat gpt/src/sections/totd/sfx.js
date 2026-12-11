// Small procedural sound kit shared by the Thought of the Day and Roleplay sections.
// Everything is synthesised (no files), routed through the section's own bus, and kept in the
// mids at a modest level so it sits under the room, not on top of it.
export class Sfx {
  constructor(audio, bus, level = 0.55) {
    this.audio = audio; this.busName = bus; this.level = level;
    this._noise = null;
  }
  get ac() { return this.audio.ac; }
  get out() { return this.audio.bus(this.busName); }
  get t() { return this.ac.currentTime + 0.01; }
  open(s = 0.25) { this.audio.fade(this.busName, this.level, s); }
  close(s = 1) { this.audio.fade(this.busName, 0, s); }

  noiseBuf() {
    if (this._noise) return this._noise;
    const n = this.ac.sampleRate * 2; const b = this.ac.createBuffer(1, n, this.ac.sampleRate);
    const d = b.getChannelData(0); let s = 7;
    for (let i = 0; i < n; i++) { s = (s * 16807) % 2147483647; d[i] = (s / 2147483647) * 2 - 1; }
    return (this._noise = b);
  }

  env(g, t, a, d, peak) {
    g.gain.setValueAtTime(0.0001, t);
    g.gain.linearRampToValueAtTime(peak, t + a);
    g.gain.exponentialRampToValueAtTime(0.0001, t + a + d);
  }

  /** Filtered noise burst. */
  noise({ at = 0, a = 0.005, d = 0.2, gain = 0.3, type = 'bandpass', f = 1200, f2 = null, q = 1, rate = 1 } = {}) {
    const t = this.t + at; const src = this.ac.createBufferSource(); src.buffer = this.noiseBuf();
    src.playbackRate.value = rate;
    const fl = this.ac.createBiquadFilter(); fl.type = type; fl.frequency.setValueAtTime(f, t); fl.Q.value = q;
    if (f2) fl.frequency.exponentialRampToValueAtTime(f2, t + a + d);
    const g = this.ac.createGain(); this.env(g, t, a, d, gain);
    src.connect(fl).connect(g).connect(this.out);
    src.loop = true; src.start(t, Math.random() * 1.5); src.stop(t + a + d + 0.05);
  }

  /** A pitched tone with an optional glide. */
  tone({ at = 0, f = 220, f2 = null, type = 'sine', a = 0.01, d = 0.5, gain = 0.2, lp = 6000 } = {}) {
    const t = this.t + at; const o = this.ac.createOscillator(); o.type = type;
    o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + a + d);
    const fl = this.ac.createBiquadFilter(); fl.type = 'lowpass'; fl.frequency.value = lp;
    const g = this.ac.createGain(); this.env(g, t, a, d, gain);
    o.connect(fl).connect(g).connect(this.out); o.start(t); o.stop(t + a + d + 0.05);
  }

  // ---- named sounds -------------------------------------------------------------------------
  thump(at = 0, gain = 0.5) {   // a soft, heavy landing (rubber stamp, the final line)
    // 12 ms attack: slower than the show limiter's 3 ms, so it catches the hit instead of letting it click
    this.tone({ at, f: 120, f2: 48, a: 0.012, d: 0.32, gain });
    this.noise({ at, a: 0.006, d: 0.06, gain: gain * 0.35, type: 'lowpass', f: 900 });
  }
  paper(at = 0, gain = 0.12, len = 0.18) { // a sheet sliding / flicking
    this.noise({ at, a: 0.02, d: len, gain, type: 'bandpass', f: 2600, f2: 1400, q: 0.8 });
  }
  tick(at = 0, gain = 0.1) { this.noise({ at, a: 0.001, d: 0.025, gain, type: 'highpass', f: 2500 }); }
  copierPass(at = 0, dur = 0.6, gain = 0.16) {   // motor + lamp sweep
    this.tone({ at, f: 52, type: 'sawtooth', a: 0.05, d: dur, gain: gain * 0.6, lp: 380 });
    this.noise({ at, a: 0.06, d: dur, gain, type: 'bandpass', f: 700, f2: 1500, q: 1.2 });
    this.tick(at + dur, gain * 0.7);
  }
  relay(at = 0, gain = 0.14) {    // a light switching off
    this.tick(at, gain); this.tone({ at, f: 90, f2: 40, a: 0.003, d: 0.12, gain: gain * 0.8 });
  }
  swell(at = 0, gain = 0.09, dur = 3.5, root = 220) {   // a warm chord that blooms and fades
    [1, 1.26, 1.5, 2.25].forEach((m, i) => this.tone({ at: at + i * 0.04, f: root * m, type: 'triangle', a: dur * 0.35, d: dur * 0.65, gain: gain / (1 + i * 0.35), lp: 2400 }));
  }
  bell(at = 0, f = 660, gain = 0.06) {
    this.tone({ at, f, a: 0.004, d: 1.8, gain }); this.tone({ at, f: f * 2.76, a: 0.002, d: 0.6, gain: gain * 0.25 });
  }
  crack(at = 0, gain = 0.25) {    // a pane of paper-glass cracking
    this.noise({ at, a: 0.001, d: 0.09, gain, type: 'highpass', f: 3000 });
    for (let i = 0; i < 6; i++) this.tick(at + 0.02 + i * 0.035 * Math.random(), gain * 0.5);
  }
  pluck(at = 0, f = 700, gain = 0.12) {   // a taut string snapping
    this.tone({ at, f, f2: f * 0.62, type: 'triangle', a: 0.001, d: 0.35, gain, lp: 3000 });
    this.tick(at, gain * 0.8);
  }
  whoosh(at = 0, dur = 0.9, gain = 0.1) {
    this.noise({ at, a: dur * 0.45, d: dur * 0.55, gain, type: 'bandpass', f: 400, f2: 1800, q: 0.7 });
  }
  hum(at = 0, dur = 2, gain = 0.05) {     // tungsten lamp warming up
    this.tone({ at, f: 100, type: 'sawtooth', a: 0.4, d: dur, gain, lp: 300 });
  }
  crackle(at = 0, dur = 1.5, gain = 0.06) {  // vinyl surface
    for (let i = 0; i < 26; i++) this.tick(at + Math.random() * dur, gain * (0.3 + Math.random()));
    this.noise({ at, a: dur * 0.5, d: dur * 0.5, gain: gain * 0.4, type: 'bandpass', f: 1800, q: 0.5 });
  }
}

// A continuous tonal atmosphere for the Thought section: a low warm bed, fifths and a filtered
// air layer, all with slow movement and soft envelopes. It replaces the former short arcade-like cues.
export class AmbientBed {
  constructor(audio, busName) { this.audio=audio; this.ac=audio.ac; this.bus=audio.bus(busName); this.nodes=[]; this.noise=null; }
  start() {
    this.stop();
    const ac=this.ac, now=ac.currentTime, bed=ac.createGain(); bed.gain.setValueAtTime(.0001,now); bed.gain.linearRampToValueAtTime(.75,now+2.6); bed.connect(this.bus); this.nodes.push(bed);
    const partials=[
      [65.406,.0058,'sine',-0.34],[98,.0038,'sine',.32],[130.813,.0031,'triangle',-.2],
      [196,.0024,'sine',.24],[261.626,.0014,'sine',-.42],[392,.0008,'triangle',.42],
    ];
    for(const [hz,amp,type,pan] of partials){
      const o=ac.createOscillator(), g=ac.createGain(), f=ac.createBiquadFilter(), p=ac.createStereoPanner();
      o.type=type; o.frequency.value=hz; f.type='lowpass'; f.frequency.value=type==='triangle'?1100:2600; f.Q.value=.38;
      g.gain.value=amp; p.pan.value=pan; o.connect(f).connect(g).connect(p).connect(bed); o.start(now);
      const l=ac.createOscillator(), a=ac.createGain(); l.frequency.value=.055+hz/12000; a.gain.value=type==='triangle'?amp*.12:amp*.055;
      l.connect(a).connect(g.gain); l.start(now); this.nodes.push(o,l);
    }
    if(!this.noise){const n=ac.sampleRate*4,b=ac.createBuffer(1,n,ac.sampleRate),d=b.getChannelData(0);let x=271;for(let i=0;i<n;i++){x=(x*16807)%2147483647;d[i]=x/1073741823.5-1;}this.noise=b;}
    const src=ac.createBufferSource(), lp=ac.createBiquadFilter(), band=ac.createBiquadFilter(), ng=ac.createGain();
    src.buffer=this.noise; src.loop=true; lp.type='lowpass'; lp.frequency.value=1600; band.type='peaking'; band.frequency.value=480; band.Q.value=.65; band.gain.value=1.5;
    ng.gain.value=.0015; src.connect(lp).connect(band).connect(ng).connect(bed); src.start(now); this.nodes.push(src);
    this.output=bed;
  }
  stop() {
    if(!this.output) return;
    const ac=this.ac, now=ac.currentTime; this.output.gain.cancelScheduledValues(now); this.output.gain.setValueAtTime(Math.max(.0001,this.output.gain.value),now); this.output.gain.linearRampToValueAtTime(.0001,now+1.1);
    const nodes=this.nodes.splice(0); setTimeout(()=>nodes.forEach((n)=>{try{n.stop();n.disconnect();}catch{}}),1200); this.output=null;
  }
}

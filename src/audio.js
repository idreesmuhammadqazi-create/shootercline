// VOXEL STRIKE — everything you hear is synthesised live with the Web Audio API.
// No sample files, no network requests: noise buffers, oscillators, filters & envelopes only.

export class AudioSys {
  constructor() {
    this.ctx = null;
    this.master = null;
    this.comp = null;
    this.noiseBuf = null;
    this.distCurve = null;
    this.volume = 0.72;
    this.ambientNodes = null;
    this.gunshipNodes = null;
    this._lastStep = 0;
  }

  init() {
    if (this.ctx) return;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    this.ctx = new AC();
    this.master = this.ctx.createGain();
    this.master.gain.value = this.volume;
    this.comp = this.ctx.createDynamicsCompressor();
    this.comp.threshold.value = -16; this.comp.knee.value = 20; this.comp.ratio.value = 5;
    this.comp.attack.value = 0.003; this.comp.release.value = 0.22;
    this.master.connect(this.comp);
    this.comp.connect(this.ctx.destination);
    // 2 second white-noise buffer reused by every noise-based sound
    const sr = this.ctx.sampleRate, len = sr * 2;
    this.noiseBuf = this.ctx.createBuffer(1, len, sr);
    const d = this.noiseBuf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
    // tanh waveshaper curve for grit
    const n = 1024, curve = new Float32Array(n);
    for (let i = 0; i < n; i++) { const x = (i / (n - 1)) * 2 - 1; curve[i] = Math.tanh(x * 2.2); }
    this.distCurve = curve;
    this._buildAmbient();
  }

  resume() {
    this.init();
    if (this.ctx && this.ctx.state === 'suspended') this.ctx.resume().catch(() => {});
  }
  setVolume(v) {
    this.volume = Math.max(0, Math.min(1, v));
    if (this.master) this.master.gain.setTargetAtTime(this.volume, this.ctx.currentTime, 0.03);
  }
  get t() { return this.ctx ? this.ctx.currentTime : 0; }
  get ready() { return !!(this.ctx && this.master); }

  /* ------------------------- primitives ------------------------- */
  _chain(node, pan) {
    if (pan) {
      const p = this.ctx.createStereoPanner();
      p.pan.value = Math.max(-1, Math.min(1, pan));
      node.connect(p); p.connect(this.master);
    } else node.connect(this.master);
  }
  _gainEnv(t, attack, dur, vol) {
    const g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0003, vol), t + Math.max(0.001, attack));
    g.gain.exponentialRampToValueAtTime(0.0001, t + Math.max(attack + 0.005, dur));
    return g;
  }
  // Filtered noise burst with optional pitch sweep
  noise({ dur = 0.15, vol = 0.4, type = 'bandpass', f0 = 1000, f1 = null, q = 0.8, delay = 0, attack = 0.002, pan = 0, dist = 0, rate = 1 } = {}) {
    if (!this.ready) return;
    const ctx = this.ctx, t = ctx.currentTime + delay;
    const src = ctx.createBufferSource(); src.buffer = this.noiseBuf; src.loop = true; src.playbackRate.value = rate;
    const flt = ctx.createBiquadFilter(); flt.type = type; flt.frequency.setValueAtTime(f0, t); flt.Q.value = q;
    if (f1 !== null) flt.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t + dur);
    const g = this._gainEnv(t, attack, dur, vol);
    src.connect(flt);
    if (dist > 0) {
      const ws = ctx.createWaveShaper(); ws.curve = this.distCurve; ws.oversample = '2x';
      const dg = ctx.createGain(); dg.gain.value = dist * 0.7 + 0.6;
      flt.connect(dg); dg.connect(ws); ws.connect(g);
    } else flt.connect(g);
    this._chain(g, pan);
    src.start(t, Math.random() * 1.5); src.stop(t + dur + 0.05);
  }
  // Oscillator blip / sweep
  osc({ type = 'sine', f0 = 440, f1 = null, dur = 0.12, vol = 0.2, delay = 0, attack = 0.003, pan = 0, dist = 0, curve = 'exp' } = {}) {
    if (!this.ready) return;
    const ctx = this.ctx, t = ctx.currentTime + delay;
    const o = ctx.createOscillator(); o.type = type; o.frequency.setValueAtTime(f0, t);
    if (f1 !== null) {
      if (curve === 'exp') o.frequency.exponentialRampToValueAtTime(Math.max(15, f1), t + dur);
      else o.frequency.linearRampToValueAtTime(f1, t + dur);
    }
    const g = this._gainEnv(t, attack, dur, vol);
    if (dist > 0) {
      const ws = ctx.createWaveShaper(); ws.curve = this.distCurve; ws.oversample = '2x';
      const dg = ctx.createGain(); dg.gain.value = dist * 0.7 + 0.6;
      o.connect(dg); dg.connect(ws); ws.connect(g);
    } else o.connect(g);
    this._chain(g, pan);
    o.start(t); o.stop(t + dur + 0.04);
  }
  _click(time, freq = 1100, vol = 0.1, q = 3) {
    if (!this.ready) return;
    const ctx = this.ctx, t = ctx.currentTime + time;
    const src = ctx.createBufferSource(); src.buffer = this.noiseBuf;
    const flt = ctx.createBiquadFilter(); flt.type = 'bandpass'; flt.frequency.value = freq; flt.Q.value = q;
    const g = ctx.createGain(); g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + 0.045);
    src.connect(flt); flt.connect(g); g.connect(this.master); src.start(t, Math.random()); src.stop(t + 0.07);
  }
  _thud(time, f0 = 120, f1 = 55, vol = 0.25, dur = 0.12) {
    this.osc({ type: 'sine', f0, f1, dur, vol, delay: time });
    this.noise({ dur: dur * 0.5, vol: vol * 0.5, type: 'lowpass', f0: 500, f1: 150, delay: time });
  }

  _buildAmbient() {
    if (!this.ready || this.ambientNodes) return;
    const ctx = this.ctx;
    const out = ctx.createGain(); out.gain.value = 0.55; out.connect(this.master);
    // Wind bed
    const wind = ctx.createBufferSource(); wind.buffer = this.noiseBuf; wind.loop = true;
    const wf = ctx.createBiquadFilter(); wf.type = 'lowpass'; wf.frequency.value = 300; wf.Q.value = 0.4;
    const wg = ctx.createGain(); wg.gain.value = 0.04;
    wind.connect(wf); wf.connect(wg); wg.connect(out); wind.start();
    const lfo = ctx.createOscillator(); lfo.frequency.value = 0.11;
    const lfoG = ctx.createGain(); lfoG.gain.value = 0.016;
    lfo.connect(lfoG); lfoG.connect(wg.gain); lfo.start();
    // Low tension drone (two slightly detuned oscillators through a soft lowpass)
    const droneG = ctx.createGain(); droneG.gain.value = 0.022;
    const df = ctx.createBiquadFilter(); df.type = 'lowpass'; df.frequency.value = 190; df.Q.value = 1.2;
    for (const [f, v] of [[55, 0.6], [82.4, 0.3], [110.2, 0.15]]) {
      const o = ctx.createOscillator(); o.type = 'triangle'; o.frequency.value = f;
      const og = ctx.createGain(); og.gain.value = v; o.connect(og); og.connect(df); o.start();
    }
    df.connect(droneG); droneG.connect(out);
    this.ambientNodes = { out, droneG };
  }

  /* ------------------------- weapons ------------------------- */
  playGun(id, opts = {}) {
    if (!this.ready) return;
    const vol = opts.vol ?? 1, pan = opts.pan || 0, delay = opts.delay || 0;
    if (id === 'ar') {
      this.noise({ dur: 0.115, vol: 0.5 * vol, type: 'bandpass', f0: 1500, f1: 420, q: 0.75, delay, pan, dist: 0.5 });
      this.noise({ dur: 0.036, vol: 0.2 * vol, type: 'highpass', f0: 3200, delay, pan });
      this.osc({ type: 'square', f0: 155, f1: 52, dur: 0.085, vol: 0.24 * vol, delay, pan, dist: 0.4 });
      this.osc({ type: 'sine', f0: 92, f1: 42, dur: 0.13, vol: 0.42 * vol, delay, pan });
      this._click(delay, 2100, 0.1 * vol, 2);
    } else if (id === 'smg') {
      this.noise({ dur: 0.075, vol: 0.34 * vol, type: 'bandpass', f0: 2300, f1: 850, q: 0.9, delay, pan, dist: 0.45 });
      this.noise({ dur: 0.025, vol: 0.16 * vol, type: 'highpass', f0: 3800, delay, pan });
      this.osc({ type: 'square', f0: 210, f1: 88, dur: 0.055, vol: 0.15 * vol, delay, pan, dist: 0.3 });
      this.osc({ type: 'sine', f0: 110, f1: 58, dur: 0.085, vol: 0.25 * vol, delay, pan });
    } else if (id === 'shotgun') {
      this.noise({ dur: 0.36, vol: 0.75 * vol, type: 'lowpass', f0: 1700, f1: 160, q: 0.6, delay, pan, dist: 0.9 });
      this.noise({ dur: 0.12, vol: 0.34 * vol, type: 'bandpass', f0: 2600, f1: 380, q: 0.7, delay, pan });
      this.osc({ type: 'sine', f0: 105, f1: 32, dur: 0.34, vol: 0.62 * vol, delay, pan, dist: 0.25 });
      this.osc({ type: 'square', f0: 128, f1: 44, dur: 0.18, vol: 0.22 * vol, delay, pan, dist: 0.7 });
      // pump action clack-clack
      this._click(delay + 0.38, 1250, 0.16 * vol, 2.5);
      this._click(delay + 0.50, 900, 0.18 * vol, 2.2);
      this._thud(delay + 0.5, 180, 90, 0.1 * vol, 0.05);
    } else if (id === 'sniper') {
      this.noise({ dur: 0.26, vol: 0.68 * vol, type: 'highpass', f0: 2100, f1: 380, q: 0.6, delay, pan, dist: 0.8 });
      this.noise({ dur: 0.4, vol: 0.55 * vol, type: 'bandpass', f0: 1000, f1: 220, q: 0.55, delay, pan, dist: 0.55 });
      this.osc({ type: 'sine', f0: 135, f1: 30, dur: 0.48, vol: 0.68 * vol, delay, pan, dist: 0.3 });
      this.osc({ type: 'square', f0: 310, f1: 55, dur: 0.07, vol: 0.25 * vol, delay, pan, dist: 0.6 });
      this.noise({ dur: 0.45, vol: 0.17 * vol, type: 'bandpass', f0: 820, f1: 300, q: 0.7, delay: delay + 0.13, pan, dist: 0.2 });
      // bolt cycle
      this._click(delay + 0.46, 950, 0.13 * vol, 2.5);
      this._click(delay + 0.62, 1400, 0.12 * vol, 3);
    }
  }
  playDryFire() { this._click(0, 1900, 0.1, 4); this.osc({ type: 'square', f0: 1200, f1: 800, dur: 0.025, vol: 0.05 }); }
  playWeaponSwitch() {
    this.noise({ dur: 0.11, vol: 0.11, type: 'bandpass', f0: 900, f1: 1900, q: 0.8 });
    this._click(0.12, 1300, 0.11, 2.5);
    this._thud(0.12, 190, 110, 0.08, 0.05);
  }
  playReload(id, duration, empty = false) {
    if (!this.ready) return;
    const d = duration;
    if (id === 'shotgun') {
      const n = 5;
      for (let i = 0; i < n; i++) {
        const t = 0.1 + (i / n) * (d * 0.72);
        this._click(t, 1100 + (i % 2) * 180, 0.13, 3);
        this._thud(t + 0.02, 190, 105, 0.067, 0.05);
      }
      this._click(d * 0.88, 900, 0.18, 2.2); this._click(d * 0.94, 1250, 0.18, 2.5);
    } else if (id === 'sniper') {
      this._click(d * 0.08, 1200, 0.13, 3);
      this.noise({ dur: 0.09, vol: 0.1, type: 'bandpass', f0: 1500, q: 0.8, delay: d * 0.16 });
      this._thud(d * 0.33, 170, 90, 0.12, 0.07);
      this._click(d * 0.42, 1050, 0.15, 2.8);
      this._click(d * 0.66, 1550, 0.16, 2.8); this._thud(d * 0.67, 220, 110, 0.12, 0.06);
      this._click(d * 0.84, 1800, 0.15, 3); this._click(d * 0.92, 1400, 0.18, 2.5);
    } else {
      this._click(d * 0.04, 1300, 0.12, 3);
      this.noise({ dur: 0.1, vol: 0.09, type: 'bandpass', f0: 1700, f1: 1100, q: 0.8, delay: d * 0.12 });
      this._thud(d * 0.28, 180, 95, 0.11, 0.06);
      this._click(d * 0.66, 1600, 0.16, 2.8); this._thud(d * 0.67, 220, 110, 0.13, 0.06);
      this._click(d * 0.86, 1250, 0.16, 2.6);
      if (empty) this._click(d * 0.93, 2000, 0.13, 3);
    }
  }
  playEnemyShot(id, distance = 20, pan = 0) {
    if (!this.ready) return;
    const v = Math.max(0.07, Math.min(0.48, 0.65 / (1 + distance * 0.055)));
    if (id === 'smg' || id === 'scout') {
      this.noise({ dur: 0.07, vol: 0.32 * v, type: 'bandpass', f0: 1700, f1: 600, q: 0.9, pan, dist: 0.25 });
      this.osc({ type: 'sine', f0: 125, f1: 60, dur: 0.07, vol: 0.24 * v, pan });
    } else if (id === 'shotgun' || id === 'bruiser') {
      this.noise({ dur: 0.25, vol: 0.55 * v, type: 'lowpass', f0: 1300, f1: 180, q: 0.6, pan, dist: 0.6 });
      this.osc({ type: 'sine', f0: 96, f1: 38, dur: 0.22, vol: 0.42 * v, pan });
    } else if (id === 'sniper' || id === 'marksman') {
      this.noise({ dur: 0.3, vol: 0.55 * v, type: 'bandpass', f0: 1500, f1: 300, q: 0.6, pan, dist: 0.6 });
      this.osc({ type: 'sine', f0: 120, f1: 38, dur: 0.3, vol: 0.4 * v, pan });
    } else {
      this.noise({ dur: 0.1, vol: 0.36 * v, type: 'bandpass', f0: 1250, f1: 420, q: 0.8, pan, dist: 0.35 });
      this.osc({ type: 'sine', f0: 102, f1: 48, dur: 0.1, vol: 0.3 * v, pan });
    }
  }
  playFootstep(sprint = false, crouch = false) {
    if (!this.ready) return;
    const now = this.ctx.currentTime;
    if (now - this._lastStep < 0.12) return; this._lastStep = now;
    const v = crouch ? 0.06 : sprint ? 0.21 : 0.14;
    this.noise({ dur: 0.085, vol: v, type: 'lowpass', f0: 520, f1: 130, q: 0.8 });
    this.noise({ dur: 0.035, vol: v * 0.55, type: 'highpass', f0: 1900 });
    this.osc({ type: 'sine', f0: 82, f1: 52, dur: 0.075, vol: v * 0.85 });
  }
  playJump() { this.noise({ dur: 0.09, vol: 0.1, type: 'bandpass', f0: 520, f1: 900, q: 0.6 }); }
  playLand(intensity = 1) { this._thud(0, 95, 45, 0.16 * intensity, 0.12); this.noise({ dur: 0.09, vol: 0.12 * intensity, type: 'lowpass', f0: 480, f1: 160 }); }
  playEquip() { this._click(0, 1400, 0.12, 2.5); this._thud(0.02, 170, 95, 0.1, 0.06); }
  playGrenadeThrow() { this.noise({ dur: 0.16, vol: 0.12, type: 'bandpass', f0: 700, f1: 1500, q: 0.8 }); this._thud(0.04, 200, 130, 0.08, 0.05); this._click(0.1, 1700, 0.08, 3); }
  playGrenadeBounce(vol = 0.12) { this._thud(0, 260, 120, vol, 0.05); this._click(0, 900, vol * 0.6, 2); }

  /* ------------------------- feedback ------------------------- */
  playHit(head = false, kill = false) {
    if (!this.ready) return;
    if (head) {
      this.osc({ type: 'triangle', f0: 2100, f1: 1700, dur: 0.07, vol: 0.15 });
      this.osc({ type: 'sine', f0: 3100, f1: 2700, dur: 0.08, vol: 0.1, delay: 0.012 });
      this._click(0, 4200, 0.13, 4);
    } else {
      this.osc({ type: 'square', f0: 1500, f1: 1050, dur: 0.032, vol: 0.09 });
      this._click(0, 2600, 0.12, 3);
    }
    if (kill) {
      this.osc({ type: 'triangle', f0: 620, f1: 880, dur: 0.07, vol: 0.15, delay: 0.055 });
      this.osc({ type: 'triangle', f0: 880, f1: 1320, dur: 0.11, vol: 0.13, delay: 0.115 });
      this._thud(0.055, 150, 80, 0.18, 0.09);
    }
  }
  playPlayerHurt() {
    this.noise({ dur: 0.14, vol: 0.26, type: 'lowpass', f0: 650, f1: 160, q: 0.7 });
    this.osc({ type: 'sine', f0: 150, f1: 62, dur: 0.2, vol: 0.28 });
    this.noise({ dur: 0.045, vol: 0.12, type: 'highpass', f0: 2400, delay: 0.02 });
  }
  playShieldHit() { this.osc({ type: 'triangle', f0: 900, f1: 500, dur: 0.09, vol: 0.1 }); }
  playExplosion(distance = 8, pan = 0, scale = 1) {
    if (!this.ready) return;
    const v = Math.max(0.16, Math.min(1, (1.15 / (1 + distance * 0.045)) * scale));
    const dly = Math.min(0.35, distance * 0.006);
    this.noise({ dur: 0.85, vol: 0.8 * v, type: 'lowpass', f0: 3400, f1: 110, q: 0.5, delay: dly, pan, dist: 1 });
    this.noise({ dur: 0.7, vol: 0.5 * v, type: 'bandpass', f0: 1500, f1: 180, q: 0.5, delay: dly, pan, dist: 0.6 });
    this.osc({ type: 'sine', f0: 88, f1: 24, dur: 1.05, vol: 0.85 * v, delay: dly, pan, dist: 0.4 });
    this.osc({ type: 'square', f0: 64, f1: 28, dur: 0.6, vol: 0.25 * v, delay: dly, pan, dist: 0.9 });
    this.noise({ dur: 0.26, vol: 0.28 * v, type: 'highpass', f0: 2800, delay: dly, pan });
    this.noise({ dur: 0.95, vol: 0.24 * v, type: 'lowpass', f0: 190, f1: 75, delay: dly + 0.12, pan });
  }
  playBounceCredit() { this._click(0, 1700, 0.08, 3); }
  playUavPing() {
    this.osc({ type: 'sine', f0: 1320, f1: 1320, dur: 0.2, vol: 0.12 });
    this.osc({ type: 'sine', f0: 1760, f1: 1760, dur: 0.16, vol: 0.08, delay: 0.06 });
    this.osc({ type: 'sine', f0: 1320, f1: 1320, dur: 0.22, vol: 0.07, delay: 0.42 });
    this.noise({ dur: 0.45, vol: 0.06, type: 'bandpass', f0: 600, f1: 2400, q: 1.5 });
  }
  startGunship() {
    if (!this.ready || this.gunshipNodes) return;
    const ctx = this.ctx;
    const out = ctx.createGain(); out.gain.value = 0.0001; out.gain.linearRampToValueAtTime(0.5, ctx.currentTime + 1.2);
    out.connect(this.master);
    const src = ctx.createBufferSource(); src.buffer = this.noiseBuf; src.loop = true;
    const f = ctx.createBiquadFilter(); f.type = 'bandpass'; f.frequency.value = 180; f.Q.value = 0.7;
    const g = ctx.createGain(); g.gain.value = 0.09;
    src.connect(f); f.connect(g); g.connect(out); src.start();
    const o = ctx.createOscillator(); o.type = 'sawtooth'; o.frequency.value = 58;
    const of = ctx.createBiquadFilter(); of.type = 'lowpass'; of.frequency.value = 220;
    const og = ctx.createGain(); og.gain.value = 0.05;
    o.connect(of); of.connect(og); og.connect(out); o.start();
    const lfo = ctx.createOscillator(); lfo.frequency.value = 6.5;
    const lg = ctx.createGain(); lg.gain.value = 0.014; lfo.connect(lg); lg.connect(g.gain); lfo.start();
    this.gunshipNodes = { out, src, o, lfo };
  }
  stopGunship() {
    if (!this.gunshipNodes) return;
    const { out, src, o, lfo } = this.gunshipNodes; this.gunshipNodes = null;
    const t = this.ctx.currentTime;
    out.gain.cancelScheduledValues(t); out.gain.setValueAtTime(Math.max(0.0001, out.gain.value), t);
    out.gain.exponentialRampToValueAtTime(0.0001, t + 0.8);
    try { src.stop(t + 0.9); o.stop(t + 0.9); lfo.stop(t + 0.9); } catch (e) { /* noop */ }
  }
  playGunshipShot(distance = 20) {
    if (!this.ready) return;
    const v = Math.max(0.2, 0.7 / (1 + distance * 0.02));
    this.noise({ dur: 0.11, vol: 0.45 * v, type: 'bandpass', f0: 1900, f1: 600, q: 0.7, dist: 0.6 });
    this.osc({ type: 'sine', f0: 150, f1: 55, dur: 0.13, vol: 0.42 * v, dist: 0.3 });
  }
  playJetFlyby(duration = 2.2) {
    if (!this.ready) return;
    this.noise({ dur: duration, vol: 0.34, type: 'bandpass', f0: 240, f1: 1900, q: 0.7, attack: duration * 0.55 });
    this.noise({ dur: duration, vol: 0.16, type: 'highpass', f0: 1400, f1: 400, attack: duration * 0.45 });
    this.osc({ type: 'sawtooth', f0: 76, f1: 190, dur: duration * 0.8, vol: 0.09, attack: duration * 0.4 });
  }

  /* ------------------------- stingers / UI ------------------------- */
  playSting(kind = 'unlock') {
    if (!this.ready) return;
    // Heroic minor-to-major brass arpeggio, built from detuned saw/triangle stacks.
    const note = (freq, delay, dur = 0.34, vol = 0.1, type = 'triangle') => {
      this.osc({ type, f0: freq, dur, vol, delay, attack: 0.02, dist: 0.15 });
      this.osc({ type, f0: freq * 1.006, dur, vol: vol * 0.55, delay: delay + 0.008, attack: 0.025 });
      this.osc({ type: 'sine', f0: freq / 2, dur, vol: vol * 0.5, delay, attack: 0.02 });
    };
    if (kind === 'unlock') {
      this.noise({ dur: 0.5, vol: 0.09, type: 'bandpass', f0: 500, f1: 3000, q: 1.2, attack: 0.2 });
      note(293.66, 0.0, 0.24); note(440, 0.09, 0.26); note(587.33, 0.18, 0.30); note(880, 0.28, 0.55, 0.12, 'sawtooth');
      this.osc({ type: 'sine', f0: 1760, dur: 0.5, vol: 0.045, delay: 0.28 });
    } else if (kind === 'uav') {
      note(659.25, 0.0, 0.16, 0.08); note(880, 0.09, 0.16, 0.08); note(1318.5, 0.18, 0.42, 0.09);
      this.playUavPing();
    } else if (kind === 'airstrike') {
      note(146.83, 0.0, 0.5, 0.12, 'sawtooth'); note(185, 0.04, 0.5, 0.08, 'sawtooth'); note(220, 0.1, 0.75, 0.11, 'sawtooth');
      this.noise({ dur: 0.9, vol: 0.12, type: 'bandpass', f0: 300, f1: 1800, q: 0.8, attack: 0.5 });
    } else if (kind === 'gunship') {
      note(110, 0.0, 0.55, 0.15, 'sawtooth'); note(164.81, 0.12, 0.55, 0.11, 'sawtooth'); note(220, 0.24, 0.6, 0.12, 'sawtooth'); note(329.63, 0.38, 1.0, 0.14, 'sawtooth');
      this.osc({ type: 'sine', f0: 55, dur: 1.1, vol: 0.2, delay: 0.2 });
    } else if (kind === 'victory') {
      note(293.66, 0.0, 0.3, 0.1); note(369.99, 0.14, 0.3, 0.1); note(440, 0.28, 0.3, 0.1); note(587.33, 0.42, 0.9, 0.14, 'sawtooth'); note(739.99, 0.42, 0.9, 0.07, 'triangle');
    } else if (kind === 'defeat') {
      note(220, 0.0, 0.45, 0.12, 'sawtooth'); note(196, 0.24, 0.45, 0.11, 'sawtooth'); note(146.83, 0.48, 1.1, 0.14, 'sawtooth');
    } else if (kind === 'wave') {
      this.osc({ type: 'sawtooth', f0: 98, f1: 98, dur: 1.0, vol: 0.1, attack: 0.12, dist: 0.2 });
      this.osc({ type: 'sawtooth', f0: 146.8, f1: 146.8, dur: 1.0, vol: 0.07, attack: 0.12, delay: 0.02 });
      this.osc({ type: 'sine', f0: 49, dur: 1.1, vol: 0.17, attack: 0.1 });
    } else if (kind === 'waveClear') {
      note(392, 0.0, 0.2, 0.085); note(523.25, 0.11, 0.2, 0.085); note(659.25, 0.22, 0.45, 0.1);
    } else if (kind === 'redeploy') {
      note(246.94, 0.0, 0.2, 0.08); note(369.99, 0.1, 0.2, 0.08); note(493.88, 0.2, 0.4, 0.09);
    }
  }
  playDeath() {
    if (!this.ready) return;
    this.osc({ type: 'sine', f0: 120, f1: 32, dur: 1.2, vol: 0.4 });
    this.noise({ dur: 1.1, vol: 0.22, type: 'lowpass', f0: 900, f1: 90, q: 0.6 });
    this.osc({ type: 'sawtooth', f0: 180, f1: 60, dur: 0.8, vol: 0.08, dist: 0.3 });
  }
  uiHover() { this._click(0, 1500, 0.035, 4); }
  uiClick() { this.osc({ type: 'triangle', f0: 660, f1: 990, dur: 0.055, vol: 0.07 }); this._click(0, 2200, 0.06, 3); }
  uiBack() { this.osc({ type: 'triangle', f0: 700, f1: 460, dur: 0.065, vol: 0.06 }); }
  uiDeploy() {
    this._thud(0, 110, 48, 0.22, 0.18); this._click(0.02, 1300, 0.12, 2.5);
    this.osc({ type: 'sawtooth', f0: 110, f1: 165, dur: 0.25, vol: 0.07, delay: 0.05, dist: 0.2 });
  }
}

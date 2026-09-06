/* ===== VOXEL STRIKE — audio: 100% synthesized Web Audio SFX ===== */
"use strict";
const AU = {
  ctx: null, master: null, comp: null, noiseBuf: null, vol: 0.8,
  heliNodes: null, windNodes: null,

  init() {
    if (AU.ctx) { if (AU.ctx.state === "suspended") AU.ctx.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    AU.ctx = new AC();
    AU.comp = AU.ctx.createDynamicsCompressor();
    AU.comp.threshold.value = -14; AU.comp.knee.value = 24; AU.comp.ratio.value = 8;
    AU.master = AU.ctx.createGain();
    AU.master.gain.value = AU.vol;
    AU.master.connect(AU.comp); AU.comp.connect(AU.ctx.destination);
    // shared white-noise buffer
    const len = AU.ctx.sampleRate * 2;
    AU.noiseBuf = AU.ctx.createBuffer(1, len, AU.ctx.sampleRate);
    const d = AU.noiseBuf.getChannelData(0);
    for (let i = 0; i < len; i++) d[i] = Math.random() * 2 - 1;
  },
  setVolume(v) { AU.vol = v; if (AU.master) AU.master.gain.value = v; },
  now() { return AU.ctx ? AU.ctx.currentTime : 0; },

  _noise(t0, dur, filterType, freq, q, gain, freqEnd) {
    const c = AU.ctx, src = c.createBufferSource();
    src.buffer = AU.noiseBuf; src.loop = true;
    src.playbackRate.value = U.rand(0.9, 1.1);
    const f = c.createBiquadFilter(); f.type = filterType; f.frequency.setValueAtTime(freq, t0);
    if (freqEnd) f.frequency.exponentialRampToValueAtTime(Math.max(30, freqEnd), t0 + dur);
    f.Q.value = q;
    const g = c.createGain();
    g.gain.setValueAtTime(gain, t0);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    src.connect(f); f.connect(g); g.connect(AU.master);
    src.start(t0); src.stop(t0 + dur + 0.05);
  },
  _tone(t0, dur, type, f0, f1, gain) {
    const c = AU.ctx, o = c.createOscillator();
    o.type = type; o.frequency.setValueAtTime(f0, t0);
    if (f1) o.frequency.exponentialRampToValueAtTime(Math.max(20, f1), t0 + dur);
    const g = c.createGain();
    g.gain.setValueAtTime(gain, t0);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    o.connect(g); g.connect(AU.master);
    o.start(t0); o.stop(t0 + dur + 0.05);
  },

  /* ---- gunshots: kind = ar | smg | shotgun | sniper | enemy ---- */
  shot(kind, dist) {
    if (!AU.ctx) return;
    const t = AU.now();
    const att = dist ? U.clamp(14 / (dist + 4), 0.08, 1) : 1;
    const lp = dist ? U.clamp(6000 - dist * 90, 900, 6000) : 6000;
    switch (kind) {
      case "ar":
        AU._noise(t, 0.09, "bandpass", Math.min(lp, 2400), 0.8, 0.55 * att);
        AU._noise(t, 0.045, "highpass", Math.min(lp, 3800), 0.7, 0.4 * att);
        AU._tone(t, 0.09, "square", 190, 55, 0.5 * att);
        break;
      case "smg":
        AU._noise(t, 0.06, "bandpass", Math.min(lp, 3000), 0.9, 0.42 * att);
        AU._tone(t, 0.06, "square", 240, 80, 0.36 * att);
        break;
      case "shotgun":
        AU._noise(t, 0.3, "lowpass", Math.min(lp, 1500), 0.6, 0.9 * att, 220);
        AU._noise(t, 0.05, "highpass", 2500, 0.7, 0.5 * att);
        AU._tone(t, 0.22, "sine", 120, 38, 0.9 * att);
        break;
      case "sniper":
        AU._noise(t, 0.05, "highpass", Math.min(lp, 4200), 0.7, 0.75 * att);
        AU._noise(t, 0.55, "lowpass", Math.min(lp, 2600), 0.5, 0.8 * att, 160);
        AU._tone(t, 0.4, "sine", 150, 34, 0.85 * att);
        break;
      case "enemy":
        AU._noise(t, 0.08, "bandpass", lp, 1.0, 0.4 * att);
        AU._tone(t, 0.08, "square", 160, 60, 0.3 * att);
        break;
    }
  },
  dryFire() { if (AU.ctx) { const t = AU.now(); AU._tone(t, 0.03, "square", 1400, 900, 0.12); } },
  reload(stage) { // 0 = mag out, 1 = mag in, 2 = rack
    if (!AU.ctx) return; const t = AU.now();
    if (stage === 0) { AU._tone(t, 0.05, "square", 500, 260, 0.16); AU._noise(t, 0.05, "bandpass", 1800, 2, 0.1); }
    if (stage === 1) { AU._tone(t, 0.05, "square", 320, 190, 0.2); AU._noise(t, 0.06, "bandpass", 1200, 2, 0.16); }
    if (stage === 2) { AU._noise(t, 0.07, "bandpass", 2600, 1.5, 0.24); AU._tone(t + 0.05, 0.05, "square", 700, 350, 0.2); }
  },
  footstep(sprint) {
    if (!AU.ctx) return; const t = AU.now();
    AU._noise(t, 0.055, "lowpass", U.rand(380, 520), 0.8, sprint ? 0.16 : 0.1);
  },
  land() { if (AU.ctx) { const t = AU.now(); AU._noise(t, 0.12, "lowpass", 300, 0.8, 0.3); AU._tone(t, 0.1, "sine", 90, 45, 0.3); } },
  jump() { if (AU.ctx) AU._noise(AU.now(), 0.06, "lowpass", 500, 0.8, 0.08); },

  /* ---- explosions / grenades ---- */
  explosion(dist, big) {
    if (!AU.ctx) return; const t = AU.now();
    const att = U.clamp(26 / (dist + 6), 0.1, 1.2) * (big ? 1.25 : 1);
    AU._noise(t, big ? 1.4 : 0.9, "lowpass", 900, 0.4, 1.1 * att, 60);
    AU._noise(t, 0.12, "highpass", 2000, 0.6, 0.5 * att);
    AU._tone(t, big ? 1.1 : 0.7, "sine", 110, 26, 1.1 * att);
    AU._tone(t + 0.03, 0.4, "triangle", 70, 30, 0.5 * att);
  },
  nadeBounce() { if (AU.ctx) { const t = AU.now(); AU._tone(t, 0.05, "square", 800, 400, 0.1); AU._noise(t, 0.04, "bandpass", 2000, 2, 0.08); } },
  nadeThrow() { if (AU.ctx) AU._noise(AU.now(), 0.15, "bandpass", 900, 1, 0.12, 300); },
  pinPull() { if (AU.ctx) { const t = AU.now(); AU._tone(t, 0.04, "square", 1200, 800, 0.1); } },

  /* ---- feedback ---- */
  hitmarker(head) {
    if (!AU.ctx) return; const t = AU.now();
    AU._tone(t, 0.035, "square", head ? 2100 : 1500, head ? 1600 : 1100, 0.16);
    if (head) AU._tone(t + 0.02, 0.04, "square", 2600, 2000, 0.12);
  },
  kill() {
    if (!AU.ctx) return; const t = AU.now();
    AU._tone(t, 0.06, "square", 880, 880, 0.14);
    AU._tone(t + 0.07, 0.09, "square", 1320, 1320, 0.14);
  },
  hurt() {
    if (!AU.ctx) return; const t = AU.now();
    AU._noise(t, 0.12, "lowpass", 700, 1, 0.4);
    AU._tone(t, 0.14, "sawtooth", 160, 70, 0.22);
  },
  whizz() {
    if (!AU.ctx) return; const t = AU.now();
    AU._noise(t, 0.06, "highpass", 3800, 1.2, 0.16);
    AU._tone(t, 0.05, "sine", 2800, 1400, 0.06);
  },
  melee() { if (AU.ctx) { const t = AU.now(); AU._noise(t, 0.12, "bandpass", 1400, 1.2, 0.3, 400); } },
  meleeHit() { if (AU.ctx) { const t = AU.now(); AU._noise(t, 0.1, "lowpass", 900, 1, 0.5); AU._tone(t, 0.1, "sine", 200, 60, 0.5); } },

  /* ---- UI ---- */
  uiClick() { if (AU.ctx) { const t = AU.now(); AU._tone(t, 0.04, "square", 900, 700, 0.12); AU._tone(t + 0.03, 0.05, "square", 1400, 1200, 0.08); } },
  uiHover() { if (AU.ctx) AU._tone(AU.now(), 0.025, "square", 1800, 1700, 0.04); },
  countBlip(final) {
    if (!AU.ctx) return; const t = AU.now();
    AU._tone(t, final ? 0.3 : 0.09, "square", final ? 1180 : 700, final ? 1180 : 700, 0.2);
  },

  /* ---- stings & events ---- */
  streakSting(n) { // n = streak tier 1..3
    if (!AU.ctx) return; const t = AU.now();
    const base = [523, 587, 659][U.clamp(n - 1, 0, 2)];
    [0, 4, 7, 12].forEach((st, i) => {
      const f = base * Math.pow(2, st / 12);
      AU._tone(t + i * 0.09, 0.22, "sawtooth", f, f, 0.12);
      AU._tone(t + i * 0.09, 0.22, "square", f / 2, f / 2, 0.07);
    });
  },
  waveStart() {
    if (!AU.ctx) return; const t = AU.now();
    AU._tone(t, 0.35, "sawtooth", 98, 98, 0.22);
    AU._tone(t, 0.35, "sawtooth", 147, 147, 0.15);
    AU._tone(t + 0.35, 0.5, "sawtooth", 196, 196, 0.22);
    AU._noise(t, 0.5, "lowpass", 500, 1, 0.12);
  },
  deathSting() {
    if (!AU.ctx) return; const t = AU.now();
    [220, 174, 130, 98].forEach((f, i) => AU._tone(t + i * 0.22, 0.3, "sawtooth", f, f * 0.97, 0.16));
  },
  victorySting() {
    if (!AU.ctx) return; const t = AU.now();
    [523, 659, 784, 1046, 784, 1046].forEach((f, i) => AU._tone(t + i * 0.13, 0.24, "square", f, f, 0.12));
  },
  jetFlyby() {
    if (!AU.ctx) return; const t = AU.now();
    AU._noise(t, 1.6, "bandpass", 400, 1.4, 0.5, 2600);
    AU._noise(t + 0.9, 1.2, "bandpass", 2400, 1.2, 0.4, 300);
  },
  airstrikeWhistle() {
    if (!AU.ctx) return; const t = AU.now();
    AU._tone(t, 1.1, "sine", 2400, 500, 0.14);
  },


  /* ---- loops: helicopter + ambient wind ---- */
  heliStart() {
    if (!AU.ctx || AU.heliNodes) return;
    const c = AU.ctx;
    const src = c.createBufferSource(); src.buffer = AU.noiseBuf; src.loop = true;
    const bp = c.createBiquadFilter(); bp.type = "bandpass"; bp.frequency.value = 420; bp.Q.value = 0.8;
    const chop = c.createGain(); chop.gain.value = 0;
    const lfo = c.createOscillator(); lfo.type = "square"; lfo.frequency.value = 11.5;
    const lfoG = c.createGain(); lfoG.gain.value = 0.34;
    lfo.connect(lfoG); lfoG.connect(chop.gain);
    const base = c.createGain(); base.gain.value = 0.34;
    const sub = c.createOscillator(); sub.type = "sine"; sub.frequency.value = 52;
    const subG = c.createGain(); subG.gain.value = 0.12;
    src.connect(bp); bp.connect(chop); chop.connect(base);
    sub.connect(subG); subG.connect(base);
    base.connect(AU.master);
    src.start(); lfo.start(); sub.start();
    AU.heliNodes = { stop() { try { src.stop(); lfo.stop(); sub.stop(); } catch (e) {} base.disconnect(); } };
  },
  heliStop() { if (AU.heliNodes) { AU.heliNodes.stop(); AU.heliNodes = null; } },
  windStart() {
    if (!AU.ctx || AU.windNodes) return;
    const c = AU.ctx;
    const src = c.createBufferSource(); src.buffer = AU.noiseBuf; src.loop = true; src.playbackRate.value = 0.4;
    const lp = c.createBiquadFilter(); lp.type = "lowpass"; lp.frequency.value = 260; lp.Q.value = 0.4;
    const g = c.createGain(); g.gain.value = 0.035;
    const lfo = c.createOscillator(); lfo.type = "sine"; lfo.frequency.value = 0.13;
    const lfoG = c.createGain(); lfoG.gain.value = 0.02;
    lfo.connect(lfoG); lfoG.connect(g.gain);
    src.connect(lp); lp.connect(g); g.connect(AU.master);
    src.start(); lfo.start();
    AU.windNodes = { stop() { try { src.stop(); lfo.stop(); } catch (e) {} g.disconnect(); } };
  },
  windStop() { if (AU.windNodes) { AU.windNodes.stop(); AU.windNodes = null; } },
};


// All effects are synthesised with Web Audio, so there are no audio files to load.
let ctx, out, pad, on = false;
const subs = new Set();
export const isOn = () => on;
export const subscribe = (f) => { subs.add(f); return () => subs.delete(f); };
export function setSound(v) {
  on = v;
  if (v) {
    if (!ctx) { ctx = new (window.AudioContext || window.webkitAudioContext)(); out = ctx.createGain(); out.gain.value = 0.5; out.connect(ctx.destination); startPad(); }
    ctx.resume(); pad.gain.setTargetAtTime(0.05, ctx.currentTime, 1);
  } else if (ctx) { pad.gain.setTargetAtTime(0, ctx.currentTime, 0.1); setTimeout(() => !on && ctx.suspend(), 500); }
  subs.forEach((f) => f(on));
}
function startPad() {
  pad = ctx.createGain(); pad.gain.value = 0; const lp = ctx.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 600; pad.connect(lp).connect(out);
  [110, 164.8, 220.5, 277.2].forEach((f, i) => { const o = ctx.createOscillator(), g = ctx.createGain(), l = ctx.createOscillator(), a = ctx.createGain(); o.type = i % 2 ? 'sine' : 'triangle'; o.frequency.value = f; g.gain.value = 0.25; l.frequency.value = 0.05 + i * 0.03; a.gain.value = 0.18; l.connect(a).connect(g.gain); o.connect(g).connect(pad); o.start(); l.start(); });
}
function tone(f, dur, { type = 'sine', vol = 0.2, to, delay = 0 } = {}) {
  if (!on || !ctx) return;
  const t = ctx.currentTime + delay, o = ctx.createOscillator(), g = ctx.createGain();
  o.type = type; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + dur);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(out); o.start(t); o.stop(t + dur + 0.02);
}
function noise(dur, { vol = 0.3, from = 800, to = 800, type = 'bandpass', delay = 0 } = {}) {
  if (!on || !ctx) return;
  const t = ctx.currentTime + delay, buf = ctx.createBuffer(1, ctx.sampleRate * dur, ctx.sampleRate), d = buf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
  s.buffer = buf; f.type = type; f.frequency.setValueAtTime(from, t); f.frequency.exponentialRampToValueAtTime(to, t + dur);
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  s.connect(f).connect(g).connect(out); s.start(t);
}
export const sfx = {
  ping: (n = 0) => { const f = 620 + (n % 6) * 90; tone(f, 0.12, { vol: 0.16 }); tone(f * 1.5, 0.16, { vol: 0.1, delay: 0.06 }); tone(90, 0.12, { vol: 0.25, to: 50 }); },
  crack: () => { noise(0.09, { vol: 0.8, from: 3500, to: 2500, type: 'highpass' }); noise(0.25, { vol: 0.35, from: 5000, to: 1800, delay: 0.07 }); tone(140, 0.3, { vol: 0.5, to: 40 }); },
  shatter: () => { noise(0.9, { vol: 0.55, from: 6000, to: 900, type: 'highpass' }); for (let i = 0; i < 18; i++) tone(1800 + Math.random() * 3800, 0.18 + Math.random() * 0.25, { vol: 0.07, delay: Math.random() * 0.55, type: 'triangle' }); tone(70, 0.7, { vol: 0.6, to: 30 }); },
  whoosh: () => noise(0.55, { vol: 0.12, from: 250, to: 2600 }),
  chime: () => [523, 659, 784, 1047].forEach((f, i) => tone(f, 0.7, { vol: 0.12, delay: i * 0.09 })),
  tick: () => tone(1300, 0.04, { vol: 0.06, type: 'square' }),
};

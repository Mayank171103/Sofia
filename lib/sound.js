// A few short synthesised effects. No ambient loop and no controls.
// Browsers keep audio locked until the visitor clicks, taps or presses a key.
let ctx, out;
export function unlockOnGesture() {
  const events = ['pointerdown', 'keydown', 'touchend'];
  const unlock = () => {
    if (!ctx) { const A = window.AudioContext || window.webkitAudioContext; if (!A) return; ctx = new A(); out = ctx.createGain(); out.gain.value = 0.3; out.connect(ctx.destination); }
    ctx.resume();
  };
  events.forEach((e) => addEventListener(e, unlock, { passive: true }));
  return () => events.forEach((e) => removeEventListener(e, unlock));
}
const ready = () => ctx && ctx.state === 'running';
function tone(f, dur, { type = 'sine', vol = 0.2, to, delay = 0 } = {}) {
  if (!ready()) return;
  const t = ctx.currentTime + delay, o = ctx.createOscillator(), g = ctx.createGain();
  o.type = type; o.frequency.setValueAtTime(f, t); if (to) o.frequency.exponentialRampToValueAtTime(to, t + dur);
  g.gain.setValueAtTime(0.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + 0.008); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  o.connect(g).connect(out); o.start(t); o.stop(t + dur + 0.02);
}
function noise(dur, { vol = 0.3, from = 800, to = 800, delay = 0 } = {}) {
  if (!ready()) return;
  const t = ctx.currentTime + delay, buf = ctx.createBuffer(1, ctx.sampleRate * dur, ctx.sampleRate), d = buf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  const s = ctx.createBufferSource(), f = ctx.createBiquadFilter(), g = ctx.createGain();
  s.buffer = buf; f.type = 'highpass'; f.frequency.setValueAtTime(from, t); f.frequency.exponentialRampToValueAtTime(to, t + dur);
  g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
  s.connect(f).connect(g).connect(out); s.start(t);
}
export const sfx = {
  crack: () => { noise(0.08, { vol: 0.5, from: 3500, to: 2500 }); tone(140, 0.2, { vol: 0.3, to: 50 }); },
  shatter: () => { noise(0.6, { vol: 0.3, from: 6000, to: 1500 }); for (let i = 0; i < 10; i++) tone(2000 + Math.random() * 3000, 0.16, { vol: 0.04, delay: 0.1 + Math.random() * 0.9, type: 'triangle' }); }, // tinkles as pieces land
  chime: () => [523, 784].forEach((f, i) => tone(f, 0.5, { vol: 0.08, delay: i * 0.1 })),
};

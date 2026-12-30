'use client';
import { useEffect, useRef, useState } from 'react';
import { setSound, sfx } from '../lib/sound';
let played = false; // replays on every load or reload, not on in-site navigation

export default function Intro({ onEnter }) {
  const canvas = useRef(null);
  const [pct, setPct] = useState(0);
  const [state, setState] = useState(played ? 'gone' : 'loading');
  const enter = (sound) => {
    if (played) return;
    played = true; if (sound) { setSound(true); sfx.chime(); sfx.whoosh(); }
    setState('leaving'); document.documentElement.style.overflow = ''; onEnter();
    setTimeout(() => setState('gone'), 1300);
  };

  useEffect(() => {
    if (played || matchMedia('(prefers-reduced-motion: reduce)').matches) { played = true; setState('gone'); onEnter(); return; }
    history.scrollRestoration = 'manual'; scrollTo(0, 0);
    document.documentElement.style.overflow = 'hidden';
    const c = canvas.current, g = c.getContext('2d'), dpr = Math.min(devicePixelRatio, 2);
    const W = (c.width = innerWidth * dpr), H = (c.height = innerHeight * dpr);
    let raf, parts = [], start;
    const img = new Image();
    img.onload = () => {
      // Sample the swirl mark (left part of the logo) into particle targets.
      const off = document.createElement('canvas'), s = 150; off.width = off.height = s;
      const o = off.getContext('2d'), side = img.height; o.drawImage(img, 0, 0, side * 0.76, side, 18, 0, s * 0.76, s);
      const data = o.getImageData(0, 0, s, s).data, size = Math.min(W, H) * 0.42;
      for (let y = 0; y < s; y += 3) for (let x = 0; x < s; x += 3) if (data[(y * s + x) * 4 + 3] > 128) {
        const a = Math.random() * 7, r = Math.max(W, H) * (0.4 + Math.random() * 0.5);
        parts.push({ x0: W / 2 + Math.cos(a) * r, y0: H / 2 + Math.sin(a) * r, x: W / 2 + (x / s - 0.5) * size, y: H * 0.4 + (y / s - 0.5) * size, d: Math.random() * 0.35, h: x / s });
      }
      const draw = (ms) => {
        start ??= ms; const p = Math.min(1, (ms - start) / 2400);
        setPct(Math.round(p * 100));
        g.clearRect(0, 0, W, H); g.globalCompositeOperation = 'lighter';
        for (const q of parts) {
          const k = 1 - Math.pow(1 - Math.min(1, Math.max(0, (p - q.d) / (1 - q.d))), 4), swirl = (1 - k) * 2.4;
          const dx = q.x0 + (q.x - q.x0) * k - W / 2, dy = q.y0 + (q.y - q.y0) * k - H * 0.4;
          g.fillStyle = `hsl(${265 + q.h * 125} 90% 66%)`;
          g.beginPath(); g.arc(W / 2 + dx * Math.cos(swirl) - dy * Math.sin(swirl), H * 0.4 + dx * Math.sin(swirl) + dy * Math.cos(swirl) + Math.sin(ms / 400 + q.d * 30) * 2, 2.2 * dpr, 0, 7); g.fill();
        }
        if (p === 1) setState((s) => (s === 'loading' ? 'ready' : s));
        if (!played) raf = requestAnimationFrame(draw);
      };
      raf = requestAnimationFrame(draw);
    };
    img.onerror = () => setState('ready');
    img.src = '/logo-sofia-ai.png';
    const key = (e) => e.key === 'Escape' && enter(false);
    addEventListener('keydown', key);
    const auto = setTimeout(() => enter(false), 12000);
    return () => { cancelAnimationFrame(raf); clearTimeout(auto); removeEventListener('keydown', key); document.documentElement.style.overflow = ''; };
  }, []);

  if (state === 'gone') return null;
  return (
    <div className={`intro ${state}`} role="dialog" aria-label="Welcome to Sofia AI">
      <canvas ref={canvas} aria-hidden="true" />
      <div>
        {state === 'loading' ? <p className="pct">{pct}<small>%</small></p> : (
          <div className="row"><button className="btn" onClick={() => enter(true)} autoFocus>Enter with sound</button><button className="btn ghost" onClick={() => enter(false)}>Enter quietly</button></div>
        )}
        <p>Waking up Sofia</p>
      </div>
    </div>
  );
}

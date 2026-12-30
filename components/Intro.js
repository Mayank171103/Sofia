'use client';
import { useEffect, useRef, useState } from 'react';
let played = false; // replays on every load or reload, not on in-site navigation

export default function Intro({ onEnter, onArrive, getTargets }) {
  const canvas = useRef(null);
  const [pct, setPct] = useState(0);
  const [state, setState] = useState(played ? 'gone' : 'loading');
  // enter: the page starts appearing. arrive: the particles have formed Sofia.
  const enter = () => {
    if (played) return;
    played = true; setState('leaving'); document.documentElement.style.overflow = ''; onEnter();
  };
  const arrive = () => { onArrive(); setState('arrived'); setTimeout(() => setState('gone'), 700); };

  useEffect(() => {
    if (played || matchMedia('(prefers-reduced-motion: reduce)').matches) { played = true; setState('gone'); onEnter(); onArrive(); return; }
    history.scrollRestoration = 'manual'; scrollTo(0, 0);
    document.documentElement.style.overflow = 'hidden';
    const c = canvas.current, g = c.getContext('2d'), dpr = Math.min(devicePixelRatio, 2);
    const W = (c.width = innerWidth * dpr), H = (c.height = innerHeight * dpr);
    let raf, parts = [], start, goals = null, began = 0, fallback;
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
      const at = (q, ms, p) => {
        const k = 1 - Math.pow(1 - Math.min(1, Math.max(0, (p - q.d) / (1 - q.d))), 4), swirl = (1 - k) * 2.4;
        const dx = q.x0 + (q.x - q.x0) * k - W / 2, dy = q.y0 + (q.y - q.y0) * k - H * 0.4;
        return [W / 2 + dx * Math.cos(swirl) - dy * Math.sin(swirl), H * 0.4 + dx * Math.sin(swirl) + dy * Math.cos(swirl) + Math.sin(ms / 400 + q.d * 30) * 2];
      };
      const draw = (ms) => {
        start ??= ms; const run = ms - start, p = Math.min(1, run / 1600);
        setPct(Math.round(p * 100));
        // 0-1.6s the mark assembles, 1.9-3.1s the same particles travel out and become Sofia.
        // Hold the logo until the 3D guide is ready (slow connections), then morph.
        if (run > 1900 && !goals) {
          const targets = getTargets(parts.length * 2) || [];
          if (targets.length) {
            goals = targets.map((t, i) => ({ q: parts[(i * 7) % parts.length], x: t.x * dpr, y: t.y * dpr, color: t.color, d: Math.random() * 0.3 }));
            began = ms; enter();
          } else if (run > 4500) { enter(); arrive(); return; }
        }
        g.clearRect(0, 0, W, H);
        if (!goals) {
          g.globalCompositeOperation = 'lighter';
          for (const q of parts) { const [x, y] = at(q, ms, p); g.fillStyle = `hsl(${265 + q.h * 125} 90% 66%)`; g.beginPath(); g.arc(x, y, 2.2 * dpr, 0, 7); g.fill(); }
        } else {
          g.globalCompositeOperation = 'source-over';
          const m = Math.min(1, (ms - began) / 1200);
          for (const n of goals) {
            const u = Math.min(1, Math.max(0, (m - n.d) / (1 - n.d))), k = u * u * (3 - 2 * u), [x, y] = at(n.q, ms, 1);
            const arc = Math.sin(k * Math.PI) * (n.d - 0.15) * 260 * dpr;
            g.fillStyle = k < 0.45 ? `hsl(${265 + n.q.h * 125} 90% 66%)` : n.color;
            g.beginPath(); g.arc(x + (n.x - x) * k + arc, y + (n.y - y) * k - arc * 0.5, (2.2 + k * 0.4) * dpr, 0, 7); g.fill();
          }
          if (m === 1) { arrive(); return; }
        }
        raf = requestAnimationFrame(draw);
      };
      raf = requestAnimationFrame(draw);
    };
    const skip = () => { enter(); arrive(); };
    img.onerror = skip;
    img.src = '/logo-sofia-ai.png';
    fallback = setTimeout(() => !played && skip(), 6000);
    return () => { cancelAnimationFrame(raf); clearTimeout(fallback); document.documentElement.style.overflow = ''; };
  }, []);

  if (state === 'gone') return null;
  return (
    <div className={`intro ${state}`} aria-hidden="true">
      <canvas ref={canvas} />
      <div><p className="pct">{pct}<small>%</small></p><p>Waking up Sofia</p></div>
    </div>
  );
}

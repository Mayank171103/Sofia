// "Busywork" scene: an inbox floods, the glass cracks, then breaks apart.
import { sfx } from '../lib/sound';
const ITEMS = [['CALL', 'Missed call', 'Unknown number · 9:02'], ['CHAT', '“Are you open Saturday?”', 'Website · same question again'], ['MAIL', 'Re: Re: Re: quote', '“Any update on this?”'], ['TASK', 'Copy lead into CRM', 'Due yesterday'], ['CAL', 'Reschedule request', 'Tomorrow 10:00'], ['BILL', 'Invoice overdue', 'Reminder not sent'], ['CALL', 'Call back!', 'Third attempt'], ['MAIL', 'New enquiry', 'Waiting 3 days'], ['TASK', 'Update the sheet', 'Numbers don’t match'], ['CAL', 'No-show', 'Reminder was forgotten'], ['CHAT', '“Did you get my form?”', 'WhatsApp'], ['TASK', 'Weekly report', 'Due in 1 hour'], ['MAIL', '37 unread emails', 'And counting'], ['CAL', 'Double booking', 'Two clients, one slot'], ['CALL', 'Voicemail full', 'Callers can’t leave messages'], ['BILL', 'Follow up with Priya', 'Lead going cold'], ['CHAT', '“Never mind, found someone”', 'Lost client'], ['TASK', 'Everything, urgent', 'Now']];
const TINT = { CALL: '#fb7185', CHAT: '#c084fc', MAIL: '#a78bfa', TASK: '#fb923c', CAL: '#f472b6', BILL: '#fbbf24' };
const clamp = (v) => Math.min(1, Math.max(0, v));

export function createShatter(canvas) {
  const g = canvas.getContext('2d'), art = document.createElement('canvas'), a = art.getContext('2d');
  let W = 0, H = 0, dpr = 1, cells = [], rays = [], hit = [0, 0], shown = 0, start = 0, began = 0, stage = 0;
  const born = [];
  let seed = 5; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const resize = () => {
    W = canvas.clientWidth; H = canvas.clientHeight; dpr = Math.min(devicePixelRatio, 1.5);
    canvas.width = art.width = W * dpr; canvas.height = art.height = H * dpr;
    // Shared, jittered polar grid around the impact point, so neighbouring shards fit exactly.
    seed = 5; hit = [W * 0.54, H * 0.54];
    const N = 14, far = Math.hypot(W, H), radii = [0, 46, 120, 230, 400, far];
    rays = radii.map((r, i) => Array.from({ length: N }, (_, k) => { const an = (k / N) * 6.283 + (rnd() - 0.5) * 0.3, rr = i === 0 || i === radii.length - 1 ? r : r * (0.75 + rnd() * 0.5); return [hit[0] + Math.cos(an) * rr, hit[1] + Math.sin(an) * rr]; }));
    cells = [];
    for (let i = 0; i < radii.length - 1; i++) for (let k = 0; k < N; k++) {
      const pts = [rays[i][k], rays[i + 1][k], rays[i + 1][(k + 1) % N], rays[i][(k + 1) % N]];
      const cx = pts.reduce((s, p) => s + p[0], 0) / 4, cy = pts.reduce((s, p) => s + p[1], 0) / 4;
      const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
      // Only the on-screen part of each shard is copied, which keeps the burst smooth.
      const bx = Math.max(0, Math.min(...xs)), by = Math.max(0, Math.min(...ys)), bw = Math.min(W, Math.max(...xs)) - bx, bh = Math.min(H, Math.max(...ys)) - by;
      if (bw <= 0 || bh <= 0) continue;
      cells.push({ pts, cx, cy, bx, by, bw, bh, ring: i, spin: (rnd() - 0.5) * 2.6, push: 0.6 + rnd(), flip: rnd() * 5 });
    }
  };
  const box = (x, y, w, h, r, fill, stroke) => { a.beginPath(); a.roundRect(x, y, w, h, r); a.fillStyle = fill; a.fill(); if (stroke) { a.strokeStyle = stroke; a.lineWidth = 1.2; a.stroke(); } };
  const text = (s, x, y, size, color, weight = 600, align = 'left') => { a.font = `${weight} ${size}px 'Space Grotesk Variable', system-ui, sans-serif`; a.fillStyle = color; a.textAlign = align; a.fillText(s, x, y); };

  const paint = (now) => {
    a.setTransform(dpr, 0, 0, dpr, 0, 0); a.clearRect(0, 0, W, H);
    const small = W < 800, pw = Math.min(W - 24, 860), ph = Math.min(H * (small ? 0.66 : 0.68), 560), px = (W - pw) / 2, py = H - ph - (small ? 20 : 34);
    const stress = clamp(shown / ITEMS.length);
    a.shadowColor = `rgba(251,146,60,${stress * 0.6})`; a.shadowBlur = 60 * stress;
    box(px, py, pw, ph, 22, '#170d28', `rgba(196,167,255,.35)`); a.shadowBlur = 0;
    text('INBOX · CALLS · FOLLOW-UPS', px + 22, py + 33, small ? 11 : 13, '#b3a9c9', 700);
    const count = shown >= ITEMS.length ? '99+' : String(shown * 5);
    box(px + pw - 122, py + 14, 104, 30, 15, stress > 0.5 ? '#b91c1c' : '#3b2360'); text(`${count} unread`, px + pw - 70, py + 34, 13, '#fff', 700, 'center');
    a.save(); a.beginPath(); a.rect(px, py + 54, pw, ph - 54); a.clip();
    const cols = small ? 1 : 2, cw = small ? pw - 40 : pw * 0.56, ch = 58;
    for (let i = 0; i < shown; i++) {
      const [kind, title, sub] = ITEMS[i], age = clamp((now - born[i]) / 260), drop = 1 - Math.pow(1 - age, 3);
      const col = i % cols, row = Math.floor(i / cols), rows = Math.ceil(ITEMS.length / cols);
      const step = Math.min((ph - 140) / (rows - 1), 66);
      const x = px + 20 + (cols === 1 ? 0 : col * (pw - cw - 40)) + Math.sin(i * 7.3) * 14, y = py + 66 + row * step + Math.cos(i * 3.1) * 8;
      a.save(); a.translate(x + cw / 2, y + ch / 2 - (1 - drop) * 140); a.rotate(Math.sin(i * 4.7) * 0.035 + (1 - drop) * 0.2); a.scale(1 + (1 - drop) * 0.35, 1 + (1 - drop) * 0.35); a.globalAlpha = age;
      a.shadowColor = 'rgba(0,0,0,.55)'; a.shadowBlur = 20; a.shadowOffsetY = 8;
      box(-cw / 2, -ch / 2, cw, ch, 14, '#2a1a46', 'rgba(196,167,255,.3)'); a.shadowBlur = 0; a.shadowOffsetY = 0;
      box(-cw / 2 + 10, -18, 36, 36, 11, TINT[kind]); text(kind.slice(0, 1), -cw / 2 + 28, 6, 16, '#170d28', 800, 'center');
      text(title, -cw / 2 + 58, -3, small ? 13 : 15, '#f2eefa', 700); text(sub, -cw / 2 + 58, 16, 11.5, '#9d91b8', 500);
      a.fillStyle = '#fb923c'; a.beginPath(); a.arc(cw / 2 - 16, -12, 4, 0, 7); a.fill();
      a.restore();
    }
    a.restore(); a.globalAlpha = 1;
  };

  const path = (c, pts) => { c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.closePath(); };

  function draw(ms) {
    if (!W || canvas.clientWidth !== W || canvas.clientHeight !== H) resize();
    // One scroll brings the visitor here; the pile-up and the break then play on the clock.
    if (!start) start = ms;
    const run = ms - start;
    const want = Math.min(ITEMS.length, Math.floor(clamp(run / 850) * ITEMS.length) + 3);
    while (shown < want) { born[shown] = ms; shown++; }
    if (!began && run > 1150) began = ms;
    const since = began ? ms - began : 0;
    const crack = clamp(since / 180), burst = clamp((since - 220) / 750);
    if (began && stage < 1) { stage = 1; sfx.crack(); }
    if (burst > 0 && stage < 2) { stage = 2; sfx.shatter(); }
    if (burst === 0) paint(ms);
    g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H);
    if (burst > 0) {
      // What is left behind once the noise is gone.
      const k = clamp(burst * 1.8);
      const glow = g.createRadialGradient(W / 2, H * 0.55, 0, W / 2, H * 0.55, W * 0.45); glow.addColorStop(0, `rgba(168,85,247,${0.5 * k})`); glow.addColorStop(1, 'rgba(168,85,247,0)');
      g.fillStyle = glow; g.fillRect(0, 0, W, H);
      g.globalAlpha = k; g.textAlign = 'center';
      g.font = `italic 400 ${Math.min(W * 0.14, 110)}px 'Instrument Serif', Georgia, serif`; g.fillStyle = '#f2eefa'; g.fillText('All handled.', W / 2, H * 0.55);
      g.font = `500 ${W < 800 ? 14 : 18}px 'Space Grotesk Variable', system-ui`; g.fillStyle = '#b3a9c9'; g.fillText('Keep scrolling to see how.', W / 2, H * 0.55 + 46); g.globalAlpha = 1;
    }
    const shake = burst === 0 ? clamp((run - 500) / 600) * 2 + (began ? 6 : 0) : 0;
    const sx = Math.sin(ms / 23) * shake, sy = Math.cos(ms / 31) * shake;
    if (burst <= 0) g.drawImage(art, sx, sy, W, H);
    else if (burst < 1) for (const c of cells) {
      const e = 1 - Math.pow(1 - clamp(burst * 1.25 - c.ring * 0.04), 2.2); if (e >= 1) continue;
      const dx = c.cx - hit[0], dy = c.cy - hit[1], d = Math.hypot(dx, dy) || 1, z = 1 + e * c.push * 0.9;
      g.save(); g.globalAlpha = 1 - clamp((e - 0.55) / 0.45);
      g.translate(c.cx + (dx / d) * e * 520 * c.push, c.cy + (dy / d) * e * 380 * c.push + e * e * 260);
      g.rotate(e * c.spin); g.scale(z * Math.cos(e * c.flip * 0.5), z); g.translate(-c.cx, -c.cy);
      path(g, c.pts); g.save(); g.clip(); g.drawImage(art, c.bx * dpr, c.by * dpr, c.bw * dpr, c.bh * dpr, c.bx, c.by, c.bw, c.bh); g.restore();
      g.strokeStyle = `rgba(235,222,255,${0.85 - e * 0.5})`; g.lineWidth = 1; g.stroke(); g.restore();
    }
    if (crack > 0 && burst < 0.25) {
      g.save(); g.globalAlpha = 1 - burst * 4; g.translate(sx, sy);
      g.beginPath(); g.arc(hit[0], hit[1], crack * Math.max(W, H), 0, 7); g.clip();
      g.strokeStyle = '#f5ecff'; g.shadowColor = '#fb923c'; g.shadowBlur = 12; g.lineWidth = 1.5;
      for (let k = 0; k < rays[0].length; k++) { g.beginPath(); rays.forEach((r, i) => (i ? g.lineTo(...r[k]) : g.moveTo(...r[k]))); g.stroke(); }
      g.lineWidth = 0.8;
      rays.slice(1, -1).forEach((r, i) => r.forEach((p, k) => { if ((k + i) % 4) { g.beginPath(); g.moveTo(...p); g.lineTo(...r[(k + 1) % r.length]); g.stroke(); } }));
      const flash = g.createRadialGradient(hit[0], hit[1], 0, hit[0], hit[1], 120); flash.addColorStop(0, 'rgba(255,255,255,.8)'); flash.addColorStop(1, 'rgba(251,146,60,0)');
      g.fillStyle = flash; g.globalAlpha = (1 - crack) * 0.9; g.fillRect(hit[0] - 120, hit[1] - 120, 240, 240);
      g.restore();
    }
    return burst;
  }
  return { draw, reset: () => { shown = 0; start = 0; began = 0; stage = 0; } };
}

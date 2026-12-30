// "Busywork" scene: an inbox floods, the glass cracks, then breaks apart.
import { sfx } from '../lib/sound';
const ITEMS = [['CALL', 'Missed call', 'Unknown number · 9:02'], ['CHAT', '“Are you open Saturday?”', 'Website · same question again'], ['MAIL', 'Re: Re: Re: quote', '“Any update on this?”'], ['TASK', 'Copy lead into CRM', 'Due yesterday'], ['CAL', 'Reschedule request', 'Tomorrow 10:00'], ['BILL', 'Invoice overdue', 'Reminder not sent'], ['CALL', 'Call back!', 'Third attempt'], ['MAIL', 'New enquiry', 'Waiting 3 days'], ['TASK', 'Update the sheet', 'Numbers don’t match'], ['CAL', 'No-show', 'Reminder was forgotten'], ['CHAT', '“Did you get my form?”', 'WhatsApp'], ['TASK', 'Weekly report', 'Due in 1 hour'], ['MAIL', '37 unread emails', 'And counting'], ['CAL', 'Double booking', 'Two clients, one slot'], ['CALL', 'Voicemail full', 'Callers can’t leave messages'], ['BILL', 'Follow up with Priya', 'Lead going cold'], ['CHAT', '“Never mind, found someone”', 'Lost client'], ['TASK', 'Everything, urgent', 'Now']];
const TINT = { CALL: '#fb7185', CHAT: '#c084fc', MAIL: '#a78bfa', TASK: '#fb923c', CAL: '#f472b6', BILL: '#fbbf24' };
const clamp = (v) => Math.min(1, Math.max(0, v));

// Everything is drawn once into sprites; each frame only moves pictures around, which phones can do smoothly.
const make = (w, h, dpr) => { const c = document.createElement('canvas'); c.width = Math.ceil(w * dpr); c.height = Math.ceil(h * dpr); const x = c.getContext('2d'); x.scale(dpr, dpr); return [c, x]; };
const round = (c, x, y, w, h, r) => { c.beginPath(); if (c.roundRect) c.roundRect(x, y, w, h, r); else c.rect(x, y, w, h); }; // older iPads have no roundRect
const path = (c, pts) => { c.beginPath(); pts.forEach((p, i) => (i ? c.lineTo(p[0], p[1]) : c.moveTo(p[0], p[1]))); c.closePath(); };
const SANS = "'Space Grotesk Variable', system-ui, sans-serif", SERIF = "'Instrument Serif', Georgia, serif";

export function createShatter(canvas) {
  const g = canvas.getContext('2d');
  let W = 0, H = 0, dpr = 1, cw = 0, ch = 0, cards = [], slots = [], cells = [], rays = [], chips = [], hit = [0, 0];
  let shown = 0, began = 0, stage = 0, art = null, painted = '';
  const born = [];
  let seed = 5; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;

  const sprite = ([kind, title, sub]) => {
    const pad = 20, [c, x] = make(cw + pad * 2, ch + pad * 2, dpr), k = ch / 64;
    x.translate(pad, pad);
    x.shadowColor = 'rgba(0,0,0,.6)'; x.shadowBlur = 16; x.shadowOffsetY = 7;
    round(x, 0, 0, cw, ch, 14); x.fillStyle = '#2a1a46'; x.fill(); x.shadowColor = 'transparent';
    x.strokeStyle = 'rgba(196,167,255,.4)'; x.lineWidth = 1.2; x.stroke();
    round(x, 10 * k, 12 * k, 40 * k, 40 * k, 12); x.fillStyle = TINT[kind]; x.fill();
    x.fillStyle = '#170d28'; x.textAlign = 'center'; x.font = `800 ${17 * k}px ${SANS}`; x.fillText(kind[0], 30 * k, 38 * k);
    x.textAlign = 'left'; const room = cw - 72 * k;
    x.fillStyle = '#f2eefa'; x.font = `700 ${15 * k}px ${SANS}`; x.fillText(title, 60 * k, 29 * k, room);
    x.fillStyle = '#a89cc4'; x.font = `500 ${12 * k}px ${SANS}`; x.fillText(sub, 60 * k, 47 * k, room);
    x.fillStyle = '#fb923c'; x.beginPath(); x.arc(cw - 12, 12, 4, 0, 7); x.fill();
    return c;
  };

  const resize = () => {
    W = canvas.clientWidth; H = canvas.clientHeight;
    dpr = Math.min(devicePixelRatio, matchMedia('(pointer: coarse)').matches ? 1.25 : 1.5);
    canvas.width = Math.round(W * dpr); canvas.height = Math.round(H * dpr);
    cw = Math.round(Math.min(310, Math.max(210, W * 0.6))); ch = Math.round(cw * 0.225);
    cards = ITEMS.map(sprite);
    // A jittered grid tighter than the cards, filled in random order: heavy overlap, edge to edge.
    seed = 7;
    const cols = Math.ceil(W / (cw * 0.74)), rows = Math.ceil(H / (ch * 1.02));
    slots = [];
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) slots.push({ x: ((c + 0.5) / cols) * W + (rnd() - 0.5) * cw * 0.3, y: ((r + 0.5) / rows) * H + (rnd() - 0.5) * ch * 0.6, a: (rnd() - 0.5) * 0.3, o: rnd() });
    slots.sort((p, q) => p.o - q.o);
    // Shared, jittered polar grid around the impact point, so neighbouring shards fit exactly.
    hit = [W * 0.53, H * 0.5];
    const N = W < 700 ? 10 : 14, far = Math.hypot(W, H), k = Math.max(0.8, Math.min(1.3, Math.max(W, H) / 1100));
    const radii = [0, 50 * k, 130 * k, 250 * k, 430 * k, far];
    rays = radii.map((r, i) => Array.from({ length: N }, (_, n) => { const an = (n / N) * 6.283 + (rnd() - 0.5) * 0.3, rr = i === 0 || i === radii.length - 1 ? r : r * (0.75 + rnd() * 0.5); return [hit[0] + Math.cos(an) * rr, hit[1] + Math.sin(an) * rr]; }));
    cells = [];
    for (let i = 0; i < radii.length - 1; i++) for (let n = 0; n < N; n++) {
      const pts = [rays[i][n], rays[i + 1][n], rays[i + 1][(n + 1) % N], rays[i][(n + 1) % N]];
      const cx = pts.reduce((s, p) => s + p[0], 0) / 4, cy = pts.reduce((s, p) => s + p[1], 0) / 4;
      const xs = pts.map((p) => p[0]), ys = pts.map((p) => p[1]);
      const bx = Math.max(0, Math.min(...xs)), by = Math.max(0, Math.min(...ys)), bw = Math.min(W, Math.max(...xs)) - bx, bh = Math.min(H, Math.max(...ys)) - by;
      if (bw <= 0 || bh <= 0) continue;
      cells.push({ pts, cx, cy, bx, by, bw, bh, ring: i, spin: (rnd() - 0.5) * 2.6, push: 0.6 + rnd(), flip: rnd() * 5, img: null });
    }
    chips = Array.from({ length: W < 800 ? 36 : 100 }, () => { const an = rnd() * 6.283, r = rnd() * 130, sp = 120 + rnd() * 620; return { x: hit[0] + Math.cos(an) * r, y: hit[1] + Math.sin(an) * r, vx: Math.cos(an) * sp, vy: Math.sin(an) * sp - 160, size: 2 + rnd() * 8, spin: (rnd() - 0.5) * 14, at: rnd() * 0.12 }; });
    art = null; painted = '';
  };

  // The whole scene: the pile of messages with the headline on top of it.
  const paint = (c, now) => {
    const stress = clamp(shown / slots.length);
    c.fillStyle = `rgba(14,8,26,${0.55 + stress * 0.45})`; c.fillRect(0, 0, W, H);
    for (let i = 0; i < shown; i++) {
      const s = slots[i], age = clamp((now - born[i]) / 300), drop = 1 - Math.pow(1 - age, 3), img = cards[i % cards.length];
      const z = 1 + (1 - drop) * 0.4, a = s.a + (1 - drop) * 0.25;
      c.setTransform(dpr * z * Math.cos(a), dpr * z * Math.sin(a), -dpr * z * Math.sin(a), dpr * z * Math.cos(a), dpr * s.x, dpr * (s.y - (1 - drop) * 110));
      c.globalAlpha = age; c.drawImage(img, -cw / 2 - 20, -ch / 2 - 20, cw + 40, ch + 40);
    }
    c.setTransform(dpr, 0, 0, dpr, 0, 0); c.globalAlpha = 1;
    const two = W < 700, size = two ? Math.min(W * 0.14, H * 0.1) : Math.min(W * 0.068, H * 0.13), mid = H * 0.5;
    const half = two ? W * 0.62 : size * 7.2;
    c.save(); c.translate(W / 2, mid); c.scale(1, (two ? size * 2.3 : size * 1.5) / half);
    const veil = c.createRadialGradient(0, 0, 0, 0, 0, half); veil.addColorStop(0, 'rgba(10,6,18,.97)'); veil.addColorStop(0.65, 'rgba(10,6,18,.9)'); veil.addColorStop(1, 'rgba(10,6,18,0)');
    c.fillStyle = veil; c.fillRect(-half, -half, half * 2, half * 2); c.restore();
    const plain = `700 ${size}px ${SANS}`, fancy = `italic 400 ${size * 1.08}px ${SERIF}`;
    c.font = plain; const a = 'Drowning in ', aw = c.measureText(a).width; c.font = fancy; const bw = c.measureText('busywork?').width;
    const ax = two ? (W - aw) / 2 : (W - aw - bw) / 2, bx = two ? (W - bw) / 2 : ax + aw, ay = two ? mid - size * 0.12 : mid + size * 0.34, by = two ? mid + size * 0.95 : ay;
    c.textAlign = 'left'; c.font = plain; c.fillStyle = '#f7f4ff'; c.fillText(a, ax, ay);
    const grad = c.createLinearGradient(bx, 0, bx + bw, 0); grad.addColorStop(0, '#a78bfa'); grad.addColorStop(0.55, '#d65fb0'); grad.addColorStop(1, '#fb923c');
    c.font = fancy; c.fillStyle = grad; c.fillText('busywork?', bx, by);
    const label = `${shown >= slots.length ? '99+' : shown} unread`, ly = (two ? by : ay) + size * 0.55;
    c.font = `700 ${two ? 13 : 15}px ${SANS}`; const lw = c.measureText(label).width + 30;
    round(c, (W - lw) / 2, ly, lw, 30, 15); c.fillStyle = stress > 0.5 ? '#b91c1c' : '#3b2360'; c.fill();
    c.fillStyle = '#fff'; c.textAlign = 'center'; c.fillText(label, W / 2, ly + 20);
  };

  // Cut the finished scene into one picture per shard, a single time.
  const cut = (now) => {
    const [full, f] = make(W, H, dpr); paint(f, now + 1000); art = full;
    for (const c of cells) {
      const [img, x] = make(c.bw, c.bh, dpr); x.translate(-c.bx, -c.by);
      path(x, c.pts); x.save(); x.clip(); x.drawImage(full, 0, 0, W, H); x.restore();
      x.strokeStyle = 'rgba(245,236,255,.75)'; x.lineWidth = 1.4; x.stroke();
      c.img = img;
    }
  };

  function draw(t, ms) {
    if (!W || canvas.clientWidth !== W || canvas.clientHeight !== H) resize();
    // Scrolling builds the pile (t 0-0.45) and spreads the cracks (0.48-0.6), so the visitor is
    // always there for the break. The break itself plays on the clock: smooth, never frozen mid-air.
    const total = slots.length, want = Math.min(total, Math.floor(clamp(t / 0.45) * total) + Math.ceil(total * 0.15));
    while (shown < want) { born[shown] = ms - (want - shown - 1) * 16; shown++; }
    if (want < shown && !began) shown = want;
    if (!began && t > 0.62) began = ms;
    if (began && t < 0.56) { began = 0; stage = 0; art = null; }
    const crack = began ? 1 : clamp((t - 0.48) / 0.12);
    const fall = began ? Math.max(0, ms - began - 220) / 1000 : 0; // a beat on the cracked glass, then it lets go
    const burst = clamp(fall / 1.9);
    if (crack > 0 && stage < 1) { stage = 1; sfx.crack(); }
    if (crack === 0 && !began) stage = 0;
    if (burst > 0 && stage < 2) { stage = 2; sfx.shatter(); }
    if (began && !art) cut(ms);

    const settling = shown > 0 && ms - born[shown - 1] < 340;
    const key = `${shown}|${crack.toFixed(3)}|${burst.toFixed(3)}`;
    if (key === painted && !settling && !(began && fall === 0)) return fall; // nothing moved
    painted = settling ? '' : key;

    g.setTransform(dpr, 0, 0, dpr, 0, 0); g.clearRect(0, 0, W, H);
    if (fall === 0) {
      if (art) g.drawImage(art, 0, 0, W, H); else paint(g, ms);
    } else {
      // What is left behind once the noise is gone.
      const k = clamp((fall - 0.6) / 0.8);
      const glow = g.createRadialGradient(W / 2, H * 0.52, 0, W / 2, H * 0.52, Math.max(W * 0.45, 280)); glow.addColorStop(0, `rgba(168,85,247,${0.5 * k})`); glow.addColorStop(1, 'rgba(168,85,247,0)');
      g.fillStyle = glow; g.fillRect(0, 0, W, H);
      g.globalAlpha = k; g.textAlign = 'center';
      g.font = `italic 400 ${Math.min(W * 0.15, H * 0.2, 110)}px ${SERIF}`; g.fillStyle = '#f2eefa'; g.fillText('All handled.', W / 2, H * 0.52);
      g.font = `500 ${W < 800 ? 14 : 18}px ${SANS}`; g.fillStyle = '#b3a9c9'; g.fillText('Keep scrolling to see how.', W / 2, H * 0.52 + 46); g.globalAlpha = 1;
      if (burst < 1) {
        for (const c of cells) {
          // The break travels outwards from the impact, so inner pieces drop first.
          const tm = Math.max(0, fall - c.ring * 0.07 - c.spin * 0.02), dx = c.cx - hit[0], dy = c.cy - hit[1], d = Math.hypot(dx, dy) || 1;
          const speed = (260 * c.push) / (1 + c.ring * 0.35);
          const x = c.cx + (dx / d) * speed * tm, y = c.cy + (dy / d) * speed * 0.6 * tm - 90 * c.push * tm + 0.5 * 1150 * tm * tm;
          const alpha = c.ring >= 4 ? 1 - clamp(tm / 0.6) : 1 - clamp((tm - 1.1) / 0.6); // the big outer panes clear first
          if (y - c.bh > H || alpha <= 0) continue;
          const tumble = tm * (1.5 + c.flip * 0.6), face = Math.cos(tumble);
          g.save(); g.globalAlpha = alpha;
          g.translate(x, y); g.rotate(tm * c.spin * 1.4); g.scale(Math.sign(face || 1) * Math.max(0.12, Math.abs(face)), 1 + tm * 0.12 * c.push); g.translate(-c.cx, -c.cy);
          g.drawImage(c.img, c.bx, c.by, c.bw, c.bh);
          // Light catches each pane as it turns.
          const shine = Math.pow(Math.abs(Math.sin(tumble)), 3) * 0.3;
          if (shine > 0.04) { g.fillStyle = `rgba(226,210,255,${shine})`; path(g, c.pts); g.fill(); }
          g.restore();
        }
        g.fillStyle = '#efe6ff';
        for (const p of chips) {
          const tm = fall - p.at; if (tm <= 0) continue;
          const x = p.x + p.vx * tm, y = p.y + p.vy * tm + 0.5 * 1150 * tm * tm; if (y > H || tm > 1.5) continue;
          g.save(); g.globalAlpha = 0.85 * (1 - clamp((tm - 0.7) / 0.8)); g.translate(x, y); g.rotate(p.spin * tm);
          g.beginPath(); g.moveTo(-p.size / 2, 0); g.lineTo(p.size / 2, -p.size / 4); g.lineTo(0, p.size / 2); g.fill(); g.restore();
        }
      }
    }
    if (crack > 0 && fall < 0.12) {
      g.save(); g.globalAlpha = 1 - fall / 0.12;
      g.beginPath(); g.arc(hit[0], hit[1], crack * Math.max(W, H), 0, 7); g.clip();
      // A wide faint stroke under a thin bright one reads as a glow without the cost of canvas shadows.
      g.beginPath();
      for (let n = 0; n < rays[0].length; n++) rays.forEach((r, i) => (i ? g.lineTo(...r[n]) : g.moveTo(...r[n])));
      rays.slice(1, -1).forEach((r, i) => r.forEach((p, n) => { if ((n + i) % 4) { g.moveTo(...p); g.lineTo(...r[(n + 1) % r.length]); } }));
      g.strokeStyle = 'rgba(251,146,60,.35)'; g.lineWidth = 6; g.stroke(); g.strokeStyle = '#f5ecff'; g.lineWidth = 1.2; g.stroke();
      const flash = g.createRadialGradient(hit[0], hit[1], 0, hit[0], hit[1], 120); flash.addColorStop(0, 'rgba(255,255,255,.8)'); flash.addColorStop(1, 'rgba(251,146,60,0)');
      g.fillStyle = flash; g.globalAlpha = (1 - crack) * 0.9; g.fillRect(hit[0] - 120, hit[1] - 120, 240, 240);
      g.restore();
    }
    return fall;
  }
  return { draw, reset: () => { shown = 0; began = 0; stage = 0; art = null; painted = ''; } };
}

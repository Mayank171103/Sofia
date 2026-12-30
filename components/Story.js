'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { createGuide } from './guide';

// Sofia's lines, one per chapter.
const LINES = [
  'Hi, I’m Sofia. Scroll and I’ll show you around.',
  'Oh no. Is this what your Monday looks like?',
  'Lead follow-up, reminders, data entry. I can take those.',
  'Here are three concept sites, to show what we can design.',
  'When someone asks an AI, you want to be in the answer.',
  'Shall we talk? The first consultation is free.',
];
const NAMES = ['Meet Sofia', 'The busywork', 'Automation', 'Websites & apps', 'SEO & GEO', 'Start'];
const NOISE = ['Missed call', '“Are you open Saturday?”', 'Follow up with Priya', 'Copy lead into CRM', 'Send reminder', 'Reschedule request', '37 unread emails', 'Invoice overdue', 'Update the sheet', 'Same question, again', 'Approve leave', 'Weekly report due', 'New enquiry (3 days old)', 'Call back!'];
const FLOW = [['Capture', 'Every enquiry lands in one place'], ['Reply', 'An instant, accurate first answer'], ['Book', 'Straight into your calendar'], ['Remind', 'Confirmations sent for you'], ['Report', 'Numbers without the spreadsheet']];
const CONCEPTS = [
  ['law', 'Harbor & Vale', 'Law firm', 'Clear advice when it matters.', 'Book a consultation'],
  ['clinic', 'Northlight', 'Clinic', 'Care that fits your day.', 'Request appointment'],
  ['homes', 'Keystone', 'Real estate', 'Find the door that’s yours.', 'Schedule a viewing'],
];
const CRACKS = ['M50 50 L58 38 L55 26 L68 14 L71 0', 'M50 50 L66 52 L74 44 L88 47 L100 39', 'M50 50 L60 64 L57 77 L69 88 L66 100', 'M50 50 L42 66 L27 70 L22 86 L8 100', 'M50 50 L33 49 L25 57 L11 52 L0 61', 'M50 50 L40 36 L43 24 L28 17 L20 0', 'M58 38 L66 52 L60 64 L42 66 L33 49 L40 36 L58 38', 'M55 26 L74 44 L57 77 L27 70 L25 57 L43 24 L55 26'];

export default function Story() {
  const root = useRef(null), canvas = useRef(null);
  const [live, setLive] = useState(false);
  const [now, setNow] = useState(0);

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    setLive(true);
  }, []);

  useEffect(() => {
    let guide, dead = false, raf = 0, last = -1;
    createGuide(canvas.current, !live).then((g) => { if (dead) g?.dispose(); else guide = g; });
    const tick = (ms) => {
      const el = root.current;
      if (live) {
        const box = el.getBoundingClientRect();
        const pos = Math.min(NAMES.length - 0.001, Math.max(0, (-box.top / Math.max(1, box.height - innerHeight)) * (NAMES.length - 0.4)));
        const i = Math.floor(pos);
        el.style.setProperty('--t', (pos - i).toFixed(3));
        if (i !== last) { last = i; setNow(i); }
        if (box.bottom > 0) guide?.render(ms / 1000, i);
      } else guide?.render(0, 0);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => { dead = true; cancelAnimationFrame(raf); guide?.dispose(); };
  }, [live]);

  const ch = (i, extra = '') => `ch ${extra} ${!live || now === i ? 'on' : ''}`;
  const go = (i) => {
    const el = root.current;
    scrollTo({ top: el.offsetTop + ((i + 0.3) / (NAMES.length - 0.4)) * (el.offsetHeight - innerHeight), behavior: 'smooth' });
  };

  return (
    <section className={`story ${live ? 'live' : ''} at${now}`} ref={root} aria-label="How Sofia AI helps">
      <div className="stage">
        <div className="aurora" aria-hidden="true" />
        <canvas ref={canvas} aria-hidden="true" />
        {live && <p className="bubble" key={now} aria-hidden="true"><b>SOFIA</b>{LINES[now]}</p>}

        <div className={ch(0, 'left')}>
          <p className="eyebrow">AI-powered growth partner</p>
          <h1>Smarter tools. More clients. <em>Less busywork.</em></h1>
          <p className="sub">Custom automation, premium websites and apps, and search visibility that gets you found on Google and in AI answers.</p>
          <div className="row"><Link href="/contact" className="btn">Book a free consultation</Link><Link href="/services" className="btn ghost">Explore services</Link></div>
        </div>

        <div className={ch(1, 'chaos')}>
          <h2>Drowning in <em>busywork?</em></h2>
          <ul>{NOISE.map((n, i) => <li key={n} style={{ '--n': i, '--x': ((i * 37) % 78) + 2, '--y': ((i * 53) % 62) + 22, '--r': ((i * 29) % 17) - 8 }}>{n}</li>)}</ul>
          <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">{CRACKS.map((d) => <path key={d} d={d} vectorEffect="non-scaling-stroke" />)}</svg>
        </div>

        <div className={ch(2, 'right')}>
          <p className="eyebrow">01 / Business automation</p>
          <h2>Then it <em>runs itself.</em></h2>
          <ol className="pipe">{FLOW.map(([a, b], i) => <li key={a} style={{ '--n': i }}><b>{a}</b><span>{b}</span></li>)}</ol>
          <Link href="/services/automation" className="btn ghost">How automation works</Link>
        </div>

        <div className={ch(3, 'wide')}>
          <p className="eyebrow">02 / Websites & apps</p>
          <h2>Sites people <em>remember.</em></h2>
          <div className="concepts">{CONCEPTS.map(([k, name, type, head, cta], i) => (
            <figure className={`mock ${k}`} key={k} style={{ '--n': i }}>
              <div aria-hidden="true"><i /><small>{name}</small><strong>{head}</strong><span>{cta}</span></div>
              <figcaption>Concept design · {type}</figcaption>
            </figure>))}</div>
          <Link href="/services/website-apps" className="btn ghost">Website & app development</Link>
        </div>

        <div className={ch(4, 'left')}>
          <p className="eyebrow">03 / SEO + GEO</p>
          <h2>Be the answer, <em>not just a link.</em></h2>
          <div className="chat">
            <p className="ask">Who can help my clinic stop missing appointment requests?</p>
            <p className="reply"><mark>Your business</mark> offers online booking and automatic reminders, and serves your area.</p>
            <small>Illustration of an AI answer, not a real result.</small>
          </div>
          <Link href="/services/seo-geo" className="btn ghost">How we get you found</Link>
        </div>

        <div className={ch(5, 'center')}>
          <h2>Let’s build your <em>quiet Monday.</em></h2>
          <p className="sub">A free, no-obligation consultation. Pick one service or several.</p>
          <div className="row"><Link href="/contact" className="btn">Book your free consultation</Link></div>
        </div>

        {live && <nav className="dots" aria-label="Story chapters">{NAMES.map((n, i) => <button key={n} onClick={() => go(i)} aria-current={now === i ? 'step' : undefined}><span>{n}</span></button>)}</nav>}
      </div>
    </section>
  );
}

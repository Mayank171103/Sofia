'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { createGuide } from './guide';
import { createShatter } from './shatter';
import Intro from './Intro';
import { sfx, unlockOnGesture } from '../lib/sound';

// Sofia's lines, one per chapter.
const LINES = [
  'Hi, I’m Sofia. Scroll and I’ll show you around.',
  'Oh no. Is this what your Monday looks like?',
  'Lead follow-up, reminders, data entry. I can take those.',
  'Go on, open one. These are working concept sites.',
  'When someone asks an AI, you want to be in the answer.',
  'Shall we talk? The first consultation is free.',
];
const NAMES = ['Meet Sofia', 'The busywork', 'Automation', 'Websites & apps', 'SEO & GEO', 'Start'];
const NOISE = ['Missed call', '“Are you open Saturday?”', 'Follow up with Priya', 'Copy lead into CRM', 'Send reminder', 'Reschedule request', '37 unread emails', 'Invoice overdue', 'Update the sheet', 'Same question, again', 'Approve leave', 'Weekly report due', 'New enquiry (3 days old)', 'Call back!'];
const FLOW = [['Capture', 'Every enquiry lands in one place'], ['Reply', 'An instant, accurate first answer'], ['Book', 'Straight into your calendar'], ['Remind', 'Confirmations sent for you'], ['Report', 'Numbers without the spreadsheet']];
// Working concept sites in /public/work.
const CONCEPTS = [
  ['law', 'Harbor & Vale', 'Law firm'],
  ['clinic', 'Northlight', 'Dental clinic'],
  ['homes', 'Keystone', 'Real estate'],
];
// How much scrolling each chapter gets.
const WEIGHT = [1, 2.3, 1.1, 1.2, 1.1, 0.5]; // the busywork scene gets room to build, crack and break
const START = WEIGHT.map((_, i) => WEIGHT.slice(0, i).reduce((s, w) => s + w, 0));
const SPAN = START.at(-1) + 0.3;
const HEIGHT = `${Math.round(SPAN * 100 + 100)}svh`; // about one screen of scrolling per chapter

export default function Story() {
  const root = useRef(null), canvas = useRef(null), glass = useRef(null), guideRef = useRef(null);
  const [live, setLive] = useState(false);
  const [now, setNow] = useState(0);
  const [shown, setShown] = useState(false);
  const [here, setHere] = useState(false);

  useEffect(unlockOnGesture, []);

  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    setLive(true);
  }, []);

  useEffect(() => {
    let guide, dead = false, raf = 0, last = -1, lastT = -1, frame = 0, slot = null, size = '';
    const shatter = createShatter(glass.current);
    createGuide(canvas.current, !live).then((g) => { if (dead) g?.dispose(); else guide = guideRef.current = g; });
    const tick = (ms) => {
      const el = root.current, stageEl = el.querySelector('.stage');
      if (live) {
        const box = el.getBoundingClientRect();
        const pos = Math.min(SPAN - 0.001, Math.max(0, (-box.top / Math.max(1, box.height - stageEl.offsetHeight)) * SPAN));
        let i = START.length - 1; while (pos < START[i]) i--;
        const t = Math.min(1, (pos - START[i]) / WEIGHT[i]);
        if (t.toFixed(3) !== lastT) el.style.setProperty('--t', (lastT = t.toFixed(3)));
        if (i !== last) { if (last >= 0 && i === START.length - 1) sfx.chime(); if (i !== 1) shatter.reset(); last = i; setNow(i); }
        // On upright screens Sofia is fitted into the space left between the header and the words.
        const view = `${i}:${innerWidth}x${stageEl.offsetHeight}`;
        if (view !== size || frame++ % 20 === 0) {
          size = view;
          const words = el.querySelectorAll('.ch')[i].firstElementChild;
          const top = document.querySelector('.top').getBoundingClientRect().bottom + 6;
          slot = innerWidth < stageEl.offsetHeight && words ? { top, bottom: words.parentElement.offsetTop + words.offsetTop - 8 } : null;
        }
        if (box.bottom > 0) {
          const broke = i === 1 && shatter.draw(t, ms) > 0;
          if (i === 1) el.classList.toggle('broke', broke);
          if (i !== 1 || broke) guide?.render(ms / 1000, i, broke, slot); // hidden behind the pile otherwise
        }
      } else guide?.render(0, 0);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => { dead = true; cancelAnimationFrame(raf); guideRef.current = null; guide?.dispose(); };
  }, [live]);

  const ch = (i, extra = '') => `ch ${extra} ${!live || now === i ? 'on' : ''}`;
  const go = (i) => {
    const el = root.current;
    scrollTo({ top: el.offsetTop + ((START[i] + WEIGHT[i] * (i === 1 ? 0.4 : 0.15)) / SPAN) * (el.offsetHeight - el.querySelector('.stage').offsetHeight), behavior: 'smooth' });
  };

  return (
    <section className={`story ${live ? 'live' : ''} ${shown ? 'entered' : ''} ${here ? 'arrived' : ''} at${now}`} style={live ? { height: HEIGHT } : undefined} ref={root} aria-label="How Sofia AI helps">
      <Intro onEnter={() => setShown(true)} onArrive={() => setHere(true)} getTargets={(n) => guideRef.current?.silhouette(n)} />
      <div className="stage">
        <div className="aurora" aria-hidden="true" />
        <canvas ref={canvas} aria-hidden="true" />
        {live && <p className="bubble" key={now} aria-hidden="true"><b>SOFIA</b>{LINES[now]}</p>}

        <canvas className="glass" ref={glass} aria-hidden="true" />

        <div className={ch(0, 'left')}>
          <p className="eyebrow">AI-powered growth partner</p>
          <h1>Smarter tools. More clients. <em>Less busywork.</em></h1>
          <p className="sub">Custom automation, premium websites and apps, and search visibility that gets you found on Google and in AI answers.</p>
          <div className="row"><Link href="/contact" className="btn">Book a free consultation</Link><Link href="/services" className="btn ghost">Explore services</Link></div>
        </div>

        <div className={ch(1, 'chaos')}>
          <h2>Drowning in <em>busywork?</em></h2>
          <ul>{NOISE.map((n) => <li key={n}>{n}</li>)}</ul>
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
          <div className="concepts">{CONCEPTS.map(([k, name, type], i) => (
            <figure key={k} style={{ '--n': i }}>
              <a className="shot" href={`/work/${k}/index.html`} target="_blank" rel="noopener">
                <span className="bar" aria-hidden="true"><i /><i /><i /></span>
                <span className="view"><img src={`/work/shots/${k}.jpg`} alt={`${name}: concept ${type.toLowerCase()} website`} loading="lazy" /></span>
                <span className="open">Open live demo ↗</span>
              </a>
              <figcaption><b>{name}</b> Concept · {type}</figcaption>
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

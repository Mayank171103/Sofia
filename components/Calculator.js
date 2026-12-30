'use client';
import { useState } from 'react';
export default function Calculator() {
  const [people, setPeople] = useState(3);
  const [hours, setHours] = useState(6);
  const total = people * hours * 4;
  return (
    <section className="wrap calc reveal">
      <div>
        <p className="eyebrow">Your numbers, not ours</p>
        <h2>How much time goes into busywork?</h2>
        <label>People doing repetitive tasks: <b>{people}</b><input type="range" min="1" max="50" value={people} onChange={(e) => setPeople(+e.target.value)} /></label>
        <label>Hours each per week: <b>{hours}</b><input type="range" min="1" max="30" value={hours} onChange={(e) => setHours(+e.target.value)} /></label>
      </div>
      <output aria-live="polite"><strong>{total.toLocaleString('en-US')}</strong> hours a month spent on repetitive work<small>{people} × {hours} hours × 4 weeks</small></output>
    </section>
  );
}

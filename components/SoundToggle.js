'use client';
import { useEffect, useState } from 'react';
import { isOn, setSound, subscribe, sfx } from '../lib/sound';
export default function SoundToggle() {
  const [on, set] = useState(false);
  useEffect(() => {
    set(isOn());
    const click = (e) => e.target.closest?.('a,button,summary') && sfx.tick();
    let last; const over = (e) => { const el = e.target.closest?.('a,button,.card,.shot'); if (el && el !== last) sfx.tick(); last = el; };
    addEventListener('click', click); addEventListener('pointerover', over);
    const off = subscribe(set);
    return () => { off(); removeEventListener('click', click); removeEventListener('pointerover', over); };
  }, []);
  return <button className={`sound ${on ? 'on' : ''}`} aria-pressed={on} onClick={() => setSound(!on)}><i /><i /><i /><i /><span>Sound {on ? 'on' : 'off'}</span></button>;
}

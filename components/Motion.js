'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';
// Scroll reveals and pointer spotlight. Content is visible without JS.
export default function Motion() {
  const path = usePathname();
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.12 });
    document.querySelectorAll('.reveal').forEach((el) => { if (el.getBoundingClientRect().top > innerHeight) { el.classList.add('wait'); io.observe(el); } });
    const move = (e) => { const c = e.target.closest?.('.card'); if (!c) return; const r = c.getBoundingClientRect(); c.style.setProperty('--x', e.clientX - r.left + 'px'); c.style.setProperty('--y', e.clientY - r.top + 'px'); };
    addEventListener('pointermove', move, { passive: true });
    return () => { io.disconnect(); removeEventListener('pointermove', move); };
  }, [path]);
  return <div className="progress" aria-hidden="true" />;
}

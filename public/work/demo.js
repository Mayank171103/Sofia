(() => {
  const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const root = document.documentElement;
  requestAnimationFrame(() => setTimeout(() => root.classList.add('ready'), still ? 0 : 500));
  const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } }), { threshold: 0.15 });
  document.querySelectorAll('[data-r]').forEach((el) => io.observe(el));
  const para = [...document.querySelectorAll('[data-speed]')], pins = [...document.querySelectorAll('[data-pin]')];
  const tick = () => {
    root.style.setProperty('--sy', scrollY + 'px');
    root.classList.toggle('scrolled', scrollY > 40);
    if (!still) {
      para.forEach((el) => { const r = el.parentElement.getBoundingClientRect(); el.style.translate = `0 ${(r.top + r.height / 2 - innerHeight / 2) * -el.dataset.speed}px`; });
      pins.forEach((el) => {
        const track = el.querySelector('.track'), r = el.getBoundingClientRect();
        const p = Math.min(1, Math.max(0, -r.top / (r.height - innerHeight)));
        if (innerWidth > 800) track.style.transform = `translateX(${-p * (track.scrollWidth - innerWidth)}px)`; else track.style.transform = '';
      });
    }
  };
  addEventListener('scroll', tick, { passive: true }); addEventListener('resize', tick); tick();
  document.querySelectorAll('form[data-demo]').forEach((f) => f.addEventListener('submit', (e) => { e.preventDefault(); f.querySelector('output').textContent = 'This is a concept demo, so nothing was sent.'; }));
  document.querySelectorAll('[data-pick] button').forEach((b) => b.addEventListener('click', () => { b.parentElement.querySelectorAll('button').forEach((x) => x.setAttribute('aria-pressed', x === b)); }));
  const calc = document.querySelector('[data-calc]');
  if (calc) { const run = () => { const [p, y, r] = [...calc.querySelectorAll('input')].map((i) => +i.value); const m = r / 1200, n = y * 12; calc.querySelector('output').textContent = '$' + Math.round((p * m) / (1 - (1 + m) ** -n)).toLocaleString('en-US'); calc.querySelectorAll('label b').forEach((el, i) => (el.textContent = i === 0 ? '$' + p.toLocaleString('en-US') : i === 1 ? y + ' years' : r + '%')); }; calc.addEventListener('input', run); run(); }
})();

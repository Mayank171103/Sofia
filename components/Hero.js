'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';

const TASKS = ['New enquiry', 'Missed call', 'Follow-up due', 'Copy to CRM', 'Send reminder', 'Reschedule?', 'Invoice #204', 'Unread email', 'Update sheet', 'Approve this', 'Same question', 'Weekly report'];
const STAGES = ['Capture', 'Reply', 'Book', 'Report'];
const COLORS = ['#7c5cff', '#22d3ee', '#34d399', '#fbbf24'];
const CAPTIONS = ['This is your week right now.', 'We map where the time goes.', 'Then it runs itself.'];

export default function Hero() {
  const wrap = useRef(null), canvas = useRef(null);
  const [step, setStep] = useState(0);

  useEffect(() => {
    let dispose = () => {}, dead = false;
    (async () => {
      const THREE = await import('three');
      if (dead) return;
      let renderer;
      try { renderer = new THREE.WebGLRenderer({ canvas: canvas.current, antialias: true, alpha: true }); }
      catch { return; } // no WebGL: CSS background and text remain
      const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
      const small = innerWidth < 760;
      const scene = new THREE.Scene();
      scene.fog = new THREE.Fog('#05060a', 14, 34);
      const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100);
      const world = new THREE.Group(); scene.add(world);
      let seed = 7; const rnd = () => ((seed = (seed * 16807) % 2147483647) / 2147483647 - 0.5);

      const texture = (label, color) => {
        const c = document.createElement('canvas'); c.width = 512; c.height = 192;
        const g = c.getContext('2d');
        g.fillStyle = 'rgba(16,19,34,.94)'; g.strokeStyle = color; g.lineWidth = 5;
        g.beginPath(); g.roundRect(4, 4, 504, 184, 36); g.fill(); g.stroke();
        g.fillStyle = color; g.beginPath(); g.arc(62, 96, 17, 0, 7); g.fill();
        g.fillStyle = '#f4f5ff'; g.font = '600 46px system-ui, sans-serif'; g.textBaseline = 'middle'; g.fillText(label, 104, 98);
        const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return t;
      };

      // Organised layout: four lanes. Portrait screens stack them vertically.
      let portrait = false;
      const lane = (i) => (portrait ? new THREE.Vector3(0, 1.0 - i * 1.55, 0) : new THREE.Vector3(-6 + i * 4, -1.7, 0));
      const geo = new THREE.PlaneGeometry(2.6, 0.975);
      const cards = TASKS.map((label, n) => {
        const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: texture(label, n % 2 ? '#f472b6' : '#fb7185'), transparent: true, depthWrite: false }));
        m.userData = { chaos: new THREE.Vector3(rnd() * 17, rnd() * 10, rnd() * 9 - 1), spin: new THREE.Euler(rnd() * 1.4, rnd() * 1.8, rnd() * 1.2), lane: n % 4, depth: Math.floor(n / 4) };
        world.add(m); return m;
      });
      const heads = STAGES.map((label, i) => {
        const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ map: texture(label, COLORS[i]), transparent: true, opacity: 0 }));
        world.add(m); return m;
      });
      const lineMat = new THREE.LineBasicMaterial({ color: '#8b7bff', transparent: true, opacity: 0 });
      const line = new THREE.Line(new THREE.BufferGeometry(), lineMat); world.add(line);
      const pulses = [0, 1, 2, 3, 4].map(() => { const p = new THREE.Mesh(new THREE.SphereGeometry(0.09, 16, 16), new THREE.MeshBasicMaterial({ color: '#a5f3fc', transparent: true })); world.add(p); return p; });

      // Particles: a loose cloud that settles into a two-arm swirl, echoing the logo.
      const count = small ? 900 : 2600;
      const from = new Float32Array(count * 3), to = new Float32Array(count * 3), pos = new Float32Array(count * 3);
      for (let i = 0; i < count; i++) {
        from.set([rnd() * 40, rnd() * 26, rnd() * 22 - 4], i * 3);
        const r = 3 + (i / count) * 9, a = (i % 2) * Math.PI + r * 0.75 + rnd() * 0.7;
        to.set([Math.cos(a) * r, Math.sin(a) * r * 0.62, -7 + rnd() * 2], i * 3);
      }
      const pg = new THREE.BufferGeometry(); pg.setAttribute('position', new THREE.BufferAttribute(pos, 3));
      scene.add(new THREE.Points(pg, new THREE.PointsMaterial({ color: '#8ea2ff', size: 0.055, transparent: true, opacity: 0.75 })));

      const resize = () => {
        const w = canvas.current.clientWidth, h = canvas.current.clientHeight;
        portrait = w / h < 0.9;
        renderer.setPixelRatio(Math.min(devicePixelRatio, small ? 1.5 : 2));
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.position.z = portrait ? 17 : Math.max(14, 25 / camera.aspect);
        camera.updateProjectionMatrix();
        heads.forEach((m, i) => m.position.copy(lane(i)).add(new THREE.Vector3(0, portrait ? 0 : 0.2, 0.4)));
        line.geometry.setFromPoints(STAGES.map((_, i) => lane(i).add(new THREE.Vector3(0, portrait ? 0 : 0.2, 0))));
      };
      const ro = new ResizeObserver(resize); ro.observe(canvas.current); resize();

      let mx = 0, my = 0, p = 0, raf = 0, visible = true, last = -1;
      const pointer = (e) => { mx = e.clientX / innerWidth - 0.5; my = e.clientY / innerHeight - 0.5; };
      addEventListener('pointermove', pointer, { passive: true });
      const ease = (x) => { x = Math.min(1, Math.max(0, x)); return x * x * (3 - 2 * x); };
      const goal = new THREE.Vector3();

      const frame = (ms = 0) => {
        const t = ms / 1000;
        const box = wrap.current.getBoundingClientRect();
        const target = reduced ? 1 : Math.min(1, Math.max(0, -box.top / Math.max(1, box.height - innerHeight)));
        p = reduced ? 1 : p + (target - p) * 0.09;
        const s = p < 0.25 ? 0 : p < 0.65 ? 1 : 2;
        if (s !== last) { last = s; setStep(s); }
        cards.forEach((m, n) => {
          const u = m.userData, k = ease((p - 0.08 - u.lane * 0.05) / 0.55);
          goal.copy(lane(u.lane));
          if (portrait) goal.add(new THREE.Vector3((u.depth - 1) * 1.55, -0.55, -1));
          else goal.add(new THREE.Vector3(0, 1.45 + u.depth * 1.1, -u.depth * 0.3));
          m.position.lerpVectors(u.chaos, goal, k);
          m.position.y += Math.sin(t * 0.9 + n) * 0.25 * (1 - k);
          m.rotation.set(u.spin.x * (1 - k), u.spin.y * (1 - k) + Math.sin(t * 0.4 + n) * 0.2 * (1 - k), u.spin.z * (1 - k));
          m.scale.setScalar(1 - k * (portrait ? 0.45 : 0.1));
          m.material.opacity = 1 - k * (portrait ? 1 : 0.55);
        });
        const done = ease((p - 0.55) / 0.3);
        heads.forEach((m) => { m.material.opacity = done; m.scale.setScalar(0.6 + done * (portrait ? 0.55 : 0.65)); });
        lineMat.opacity = done;
        pulses.forEach((d, i) => {
          const f = ((t * 0.35 + i / pulses.length) % 1) * 3, a = Math.min(2, Math.floor(f));
          d.position.lerpVectors(lane(a), lane(a + 1), f - a); d.position.y += portrait ? 0 : 0.2; d.position.z = -0.05;
          d.material.opacity = done;
        });
        const k = ease(p);
        for (let i = 0; i < count * 3; i++) pos[i] = from[i] + (to[i] - from[i]) * k;
        pg.attributes.position.needsUpdate = true;
        if (!reduced) { world.rotation.y += (mx * 0.18 - world.rotation.y) * 0.05; world.rotation.x += (my * 0.1 - world.rotation.x) * 0.05; }
        renderer.render(scene, camera);
        if (!reduced && visible) raf = requestAnimationFrame(frame);
      };
      const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; cancelAnimationFrame(raf); if (visible) raf = requestAnimationFrame(frame); });
      io.observe(wrap.current);
      dispose = () => { cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); removeEventListener('pointermove', pointer); scene.traverse((o) => { o.geometry?.dispose(); o.material?.map?.dispose(); o.material?.dispose(); }); renderer.dispose(); };
    })();
    return () => { dead = true; dispose(); };
  }, []);

  return (
    <section className="hero" ref={wrap}>
      <div className="stage">
        <canvas ref={canvas} aria-hidden="true" />
        <div className={`scrim ${step ? 'off' : ''}`} />
        <div className={`copyblock s${step}`}>
          <p className="eyebrow">AI-powered growth partner</p>
          <h1>Smarter tools. More clients. <em>Less busywork.</em></h1>
          <p className="sub">Custom automation, premium websites and apps, and search visibility that gets you found on Google and in AI answers.</p>
          <div className="row">
            <Link href="/contact" className="btn">Book a free consultation</Link>
            <Link href="/services" className="btn ghost">Explore our services</Link>
          </div>
        </div>
        <p className="caption" aria-hidden="true">{CAPTIONS[step]}<span>Scroll</span></p>
      </div>
    </section>
  );
}

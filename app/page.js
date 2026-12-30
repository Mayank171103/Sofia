import Link from 'next/link';
import Hero from '../components/Hero';
import Workflow from '../components/Workflow';
import Calculator from '../components/Calculator';
import Answer from '../components/Answer';
import { Cta } from '../components/Ui';
import { SERVICES } from '../lib/site';
import { meta } from '../lib/schema';
export const metadata = meta('Sofia AI Consulting | Automation, Websites & Apps, SEO/GEO', 'Custom business automation, premium websites and apps, and SEO + GEO that gets service businesses found on Google and in AI answers.', '/');
const WHY = [['Pick exactly what you need', 'No bundling. Each service stands on its own.'], ['No technical headaches', 'We handle setup and configuration.'], ['Built to grow with you', 'Start with one service and add more later.'], ['Transparent reporting', 'Rankings, traffic, bookings and AI visibility.']];
const STEPS = [['Free consultation', 'We learn about your business and where time or leads are lost.'], ['Custom plan', 'We recommend only the services that will help most.'], ['Build and launch', 'We design, build and set everything up for you.'], ['Grow and optimize', 'We track results and keep improving.']];
export default function Home() {
  return (
    <>
      <Hero />
      <ul className="marquee" aria-label="Built for">{['Law Firms', 'Clinics', 'Agencies', 'Real Estate', 'Local Businesses'].map((x) => <li key={x}>{x}</li>)}</ul>
      <section className="wrap">
        <p className="eyebrow">What we do</p>
        <h2>Three specialized services. Pick what you need.</h2>
        <div className="stack">
          {SERVICES.map((s, i) => (
            <article className="card big" key={s.slug} style={{ '--i': i }}>
              <span className="num">0{i + 1}</span>
              <h3>{s.name}</h3>
              <p>{s.blurb}</p>
              <ul>{s.gets.slice(0, 3).map((g) => <li key={g}>{g}</li>)}</ul>
              <Link href={`/services/${s.slug}`} className="btn ghost">Explore {s.short}</Link>
            </article>
          ))}
        </div>
      </section>
      <Workflow />
      <Calculator />
      <Answer />
      <section className="wrap reveal">
        <p className="eyebrow">Why businesses choose us</p>
        <h2>Tailored solutions, not templates.</h2>
        <div className="grid">{WHY.map(([t, d]) => <article className="card" key={t}><h3>{t}</h3><p>{d}</p></article>)}</div>
      </section>
      <section className="wrap reveal">
        <p className="eyebrow">How it works</p>
        <h2>From consultation to results.</h2>
        <ol className="grid steps">{STEPS.map(([t, d], i) => <li className="card" key={t}><span className="num">0{i + 1}</span><h3>{t}</h3><p>{d}</p></li>)}</ol>
      </section>
      <section className="wrap showcase reveal">
        <h2>Like this website? We build them.</h2>
        <p>3D scenes, scroll storytelling and fast, accessible pages, designed around your brand.</p>
        <Link href="/services/website-apps" className="btn ghost">See website & app development</Link>
      </section>
      <Cta />
    </>
  );
}

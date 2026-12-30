import Link from 'next/link';
import { SITE, SERVICES } from '../lib/site';
export const JsonLd = ({ data }) => <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />;
export function Header() {
  const links = [['/services', 'Services'], ['/about', 'About'], ['/faq', 'FAQ'], ['/contact', 'Contact']];
  return (
    <header className="top">
      <Link href="/" className="logo"><img src="/logo-sofia-ai.png" alt={SITE.name} width="120" height="32" /></Link>
      <nav aria-label="Main">{links.map(([h, t]) => <Link key={h} href={h}>{t}</Link>)}</nav>
      <Link href="/contact" className="btn small">Book a call</Link>
    </header>
  );
}
export function Cta({ title = 'Ready to modernize your business?' }) {
  return (
    <section className="cta reveal">
      <h2>{title}</h2>
      <p>Find the tools that save you the most time and bring in more clients. It starts with a free, no-obligation consultation.</p>
      <Link href="/contact" className="btn">Book your free consultation</Link>
    </section>
  );
}
export function Footer() {
  return (
    <footer>
      <div>
        <img src="/logo-sofia-ai.png" alt={SITE.name} width="150" height="40" />
        <p>An AI-powered growth partner for service businesses. Hire us for exactly what you need.</p>
        <p><a href={`mailto:${SITE.email}?subject=Free%20Consultation%20Request`}>{SITE.email}</a><br /><a href={`tel:${SITE.tel}`}>{SITE.phone}</a></p>
      </div>
      <nav aria-label="Services"><h2>Services</h2>{SERVICES.map((s) => <Link key={s.slug} href={`/services/${s.slug}`}>{s.short}</Link>)}</nav>
      <nav aria-label="Company"><h2>Company</h2><Link href="/about">About us</Link><Link href="/faq">FAQ</Link><Link href="/contact">Book a consultation</Link></nav>
      <p className="copy">© {new Date().getFullYear()} {SITE.name}. All rights reserved. Serving India, the US, the UK and Europe, and the Middle East.</p>
    </footer>
  );
}
export const Faq = ({ items }) => items.map(([q, a]) => <details key={q} className="qa"><summary>{q}</summary><p>{a}</p></details>);

import Link from 'next/link';
import { Cta } from '../../components/Ui';
import { SERVICES } from '../../lib/site';
import { meta } from '../../lib/schema';
export const metadata = meta('Services | Sofia AI Consulting', 'Business automation, website and app development, and SEO + GEO, each tailored to your business.', '/services');
export default function Services() {
  return (
    <>
      <div className="page"><p className="eyebrow">Our services</p><h1>Smarter tools. More clients. Less busywork.</h1>
        <p className="sub">AI-powered automation, high-converting websites and search visibility, built to fit your business and not a one-size-fits-all package.</p></div>
      {SERVICES.map((s, i) => (
        <section className="wrap split reveal" id={s.anchor} key={s.slug}>
          <div><span className="num">0{i + 1}</span><h2>{s.name}</h2><p>{s.intro}</p><p><b>How it works:</b> {s.how}</p><Link href={`/services/${s.slug}`} className="btn ghost">Details and questions</Link></div>
          <div className="card"><h3>What you get</h3><ul>{s.gets.map((g) => <li key={g}>{g}</li>)}</ul></div>
        </section>
      ))}
      <Cta />
    </>
  );
}

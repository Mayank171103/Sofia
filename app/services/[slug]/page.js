import { notFound } from 'next/navigation';
import { Cta, Faq, JsonLd } from '../../../components/Ui';
import { SERVICES, SITE } from '../../../lib/site';
import { meta, faqSchema } from '../../../lib/schema';
import faq from '../../../lib/faq.json';
export const dynamicParams = false;
export const generateStaticParams = () => SERVICES.map(({ slug }) => ({ slug }));
export async function generateMetadata({ params }) {
  const { slug } = await params;
  const s = SERVICES.find((x) => x.slug === slug);
  return meta(`${s.title} | Sofia AI`, s.blurb, `/services/${s.slug}`);
}
export default async function Service({ params }) {
  const { slug } = await params;
  const s = SERVICES.find((x) => x.slug === slug);
  if (!s) notFound();
  const items = faq.find((g) => g.group === s.faq).items;
  return (
    <>
      <div className="page"><p className="eyebrow">{s.short}</p><h1>{s.name}</h1><p className="sub">{s.intro}</p></div>
      <section className="wrap split">
        <div className="card"><h2>What you get</h2><ul>{s.gets.map((g) => <li key={g}>{g}</li>)}</ul></div>
        <div className="card"><h2>How it works</h2><p>{s.how}</p></div>
      </section>
      <section className="wrap"><h2>Common questions</h2><Faq items={items} /></section>
      <Cta />
      <JsonLd data={faqSchema(items)} />
      <JsonLd data={{ '@context': 'https://schema.org', '@type': 'Service', name: s.name, description: s.blurb, provider: { '@id': SITE.url + '/#org' }, areaServed: SITE.areas }} />
    </>
  );
}

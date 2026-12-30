import { Cta, Faq, JsonLd } from '../../components/Ui';
import { meta, faqSchema } from '../../lib/schema';
import faq from '../../lib/faq.json';
export const metadata = meta('FAQ | Sofia AI Consulting', 'Answers about our business automation, website and app development, and SEO + GEO services.', '/faq');
const id = (s) => s.toLowerCase().replace(/ /g, '-');
export default function FaqPage() {
  return (
    <>
      <div className="page"><p className="eyebrow">FAQ</p><h1>Frequently asked questions</h1>
        <nav className="chips" aria-label="Topics">{faq.map((g) => <a key={g.group} href={`#${id(g.group)}`}>{g.group}</a>)}</nav></div>
      {faq.map((g) => <section className="wrap" id={id(g.group)} key={g.group}><h2>{g.group}</h2><Faq items={g.items} /></section>)}
      <Cta title="Still have questions?" />
      <JsonLd data={faqSchema(faq.flatMap((g) => g.items))} />
    </>
  );
}

import { Cta } from '../../components/Ui';
import { meta } from '../../lib/schema';
export const metadata = meta('About Us | Sofia AI Consulting', 'A digital growth partner for service businesses, with specialists in AI, automation, web design, SEO and GEO.', '/about');
const BLOCKS = [
  ['What makes us different', [['We specialize, we don’t generalize', 'Each service is its own specialty.'], ['We tailor everything', 'No reselling the same template.'], ['We stay ahead of search', 'We optimize for GEO as well as SEO.'], ['We keep things simple', 'Every tool has a simple admin interface, so you need no in-house developer.']]],
  ['Who we work with', [['Law firms', 'Legal practices that rely on consultations.'], ['Clinics', 'Medical and dental practices.'], ['Real estate', 'Firms that live on enquiries and viewings.'], ['Local businesses', 'Consultancies, financial advisors and agencies.']]],
  ['What guides how we work', [['Transparency', 'Real reporting, not vague promises.'], ['Simplicity', 'Powerful tools that are easy to use.'], ['Long-term thinking', 'Building for a world of AI-driven answers.'], ['Partnership', 'Part of your team, not a vendor you check in with once a year.']]],
];
export default function About() {
  return (
    <>
      <div className="page"><p className="eyebrow">About us</p><h1>Who we are</h1>
        <p className="sub">A digital growth partner for service-based businesses. We replace manual work with AI tools and help you get found on Google and through AI platforms such as ChatGPT.</p></div>
      <section className="wrap split reveal">
        <div className="card"><h2>Our story</h2><p>Businesses were settling for generalist agencies. We built a team of specialists in AI, automation, web design, SEO and GEO, so you can hire the exact specialty you need.</p></div>
        <div className="card"><h2>Our mission</h2><p>Enterprise-level digital tools without enterprise cost or complexity. A local law firm or clinic should offer the same quality of AI-powered client experience as a large brand, without an in-house tech team.</p></div>
      </section>
      {BLOCKS.map(([h, cards]) => <section className="wrap reveal" key={h}><h2>{h}</h2><div className="grid">{cards.map(([t, d]) => <article className="card" key={t}><h3>{t}</h3><p>{d}</p></article>)}</div></section>)}
      <Cta title="Ready to work together?" />
    </>
  );
}

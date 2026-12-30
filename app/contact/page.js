import ContactForm from '../../components/ContactForm';
import { SITE } from '../../lib/site';
import { meta } from '../../lib/schema';
export const metadata = meta('Contact | Sofia AI Consulting', 'Book a free, no-obligation consultation about automation, websites and apps, or SEO + GEO.', '/contact');
export default function Contact() {
  return (
    <>
      <div className="page"><p className="eyebrow">Contact</p><h1>Book a free consultation</h1>
        <p className="sub">A no-obligation session to show where automation, a better website or SEO/GEO could help most.</p></div>
      <section className="wrap split">
        <ContactForm />
        <div className="card"><h2>What to expect</h2>
          <ul><li>We learn about your business and where time or leads are lost.</li><li>We recommend which services would help most.</li><li>No pressure to buy anything you don’t need.</li></ul>
          <h2>Or reach us directly</h2>
          <p>Email: <a href={`mailto:${SITE.email}`}>{SITE.email}</a><br />Call or WhatsApp: <a href={`tel:${SITE.tel}`}>{SITE.phone}</a></p></div>
      </section>
    </>
  );
}

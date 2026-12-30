'use client';
import { SITE } from '../lib/site';
// No backend: opens the visitor's WhatsApp or email app with the message filled in.
export default function ContactForm() {
  const send = (e) => {
    e.preventDefault();
    const d = new FormData(e.currentTarget);
    const text = [['Name', 'name'], ['Email', 'email'], ['Phone', 'phone'], ['Business', 'business'], ['Interested in', 'interest'], ['About', 'about']]
      .map(([l, k]) => d.get(k) && `${l}: ${d.get(k)}`).filter(Boolean).join('\n');
    const q = encodeURIComponent(text);
    if (e.nativeEvent.submitter?.value === 'wa') window.open(`https://wa.me/${SITE.wa}?text=${q}`, '_blank', 'noopener');
    else location.href = `mailto:${SITE.email}?subject=Free%20Consultation%20Request&body=${q}`;
  };
  return (
    <form onSubmit={send} className="form">
      <label>Full name<input name="name" autoComplete="name" required /></label>
      <label>Email<input name="email" type="email" autoComplete="email" required /></label>
      <label>Phone (optional)<input name="phone" type="tel" autoComplete="tel" /></label>
      <label>Business name (optional)<input name="business" autoComplete="organization" /></label>
      <label>What are you interested in?<select name="interest">{['Not sure yet', 'Business Automation', 'Website & App Development', 'SEO & GEO', 'All three'].map((o) => <option key={o}>{o}</option>)}</select></label>
      <label>Tell us about your business<textarea name="about" rows="5" /></label>
      <div className="row"><button className="btn" value="email">Send by email</button><button className="btn ghost" value="wa">Send on WhatsApp</button></div>
      <p className="note">This opens your email app or WhatsApp with your message ready to send.</p>
    </form>
  );
}

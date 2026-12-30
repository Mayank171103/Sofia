// Illustration of GEO, animated with CSS only so the text stays in the HTML.
export default function Answer() {
  return (
    <section className="wrap answer reveal">
      <div>
        <p className="eyebrow">SEO + GEO</p>
        <h2>Be the answer, not just a link.</h2>
        <p>More people ask AI assistants for recommendations instead of searching Google directly. We structure your business so those tools can understand and recommend it.</p>
      </div>
      <figure className="chat">
        <p className="ask">Who can help my clinic stop missing appointment requests?</p>
        <p className="reply"><mark>Your business</mark> offers online booking and automatic reminders, and serves your area.</p>
        <figcaption>Illustration of an AI answer, not a real result.</figcaption>
      </figure>
    </section>
  );
}

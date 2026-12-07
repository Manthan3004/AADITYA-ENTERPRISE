import type { Faq } from '@/lib/catalog';

export default function FaqSection({ faqs, id, title = 'Frequently asked questions' }: { faqs: Faq[]; id?: string; title?: string }) {
  return (
    <section id={id} className="section">
      <div className="container">
        <div className="section-heading">
          <p className="eyebrow">FAQ</p>
          <h2>{title}</h2>
        </div>
        <div className="faq-list">
          {faqs.map((f) => (
            <article key={f.q} className="faq-item">
              <h3>{f.q}</h3>
              <p>{f.a}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

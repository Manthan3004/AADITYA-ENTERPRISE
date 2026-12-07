import InquiryForm from './InquiryForm';
import { SITE } from '@/lib/site';

export default function ContactSection({ defaultInterest, heading }: { defaultInterest?: string; heading?: string }) {
  return (
    <section id="contact" className="section section-alt">
      <div className="container contact-grid">
        <div>
          <div className="section-heading left-align">
            <p className="eyebrow">Contact Us</p>
            <h2>{heading ?? 'Let’s talk about your industrial requirements'}</h2>
          </div>
          <div className="contact-card">
            <p><strong>Company Name:</strong> {SITE.name}</p>
            <p>
              <strong>Mobile:</strong>{' '}
              {SITE.phones.map((p, i) => (
                <span key={p.e164}>
                  {i > 0 && ', '}
                  <a href={`tel:${p.e164}`}>{p.display}</a>
                </span>
              ))}
            </p>
            <p><strong>Email:</strong> <a href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
            <p><strong>Location:</strong> {SITE.address.locality}, {SITE.address.region}</p>
          </div>
        </div>
        <InquiryForm defaultInterest={defaultInterest} />
      </div>
    </section>
  );
}

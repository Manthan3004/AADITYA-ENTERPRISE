import type { Metadata } from 'next';
import Link from 'next/link';
import type { CSSProperties } from 'react';
import ContactSection from '@/components/ContactSection';
import FaqSection from '@/components/FaqSection';
import JsonLd from '@/components/JsonLd';
import Pic from '@/components/Pic';
import { HOME_FAQS, MAT_CLASSES, MAT_IMAGES, PACKING_TYPES, RUBBER_TYPES, HOSE_TYPES } from '@/lib/catalog';
import { faqSchema } from '@/lib/jsonld';
import { SITE } from '@/lib/site';

const title = 'AADITYA ENTERPRISE – Insulation Mats & Rubber Sheets, Vadodara';
const description =
  'Vadodara, Gujarat supplier of ERDA-approved electrical insulation mats (3.3/11/33 kV), rubber sheets, gland packing and rubber hoses. Request a quote.';

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: '/' },
  openGraph: { type: 'website', url: '/', title, description },
  twitter: { card: 'summary_large_image', title, description },
};

const layers: { label: string; z: string; tint: string }[] = [
  { label: 'Top Ply — Protective Finish', z: '120px', tint: '#f2a30f' },
  { label: 'Insulation Core — Electrical Rated', z: '60px', tint: '#e8ecef' },
  { label: 'Rubber Body — Sealing & Cushioning', z: '0px', tint: '#163a54' },
  { label: 'Base Ply — Structural Support', z: '-60px', tint: '#0f2a3f' },
];

const MORE = (slug: string, label: string) => (
  <Link className="card-link" href={`/products/${slug}`}>{label} →</Link>
);

export default function HomePage() {
  return (
    <main id="home">
      <JsonLd data={faqSchema(HOME_FAQS)} />

      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow">Trusted Industrial Supplier · Vadodara, Gujarat</p>
            <h1>Electrical insulation mats, rubber sheets &amp; gland packing.</h1>
            <p className="hero-text">
              {SITE.name} is a Vadodara-based supplier of insulation mats, rubber sheets, gland packing and flexible
              rubber hoses for manufacturing, power and process industries, backed by technical guidance and a
              customer-first approach.
            </p>
            <div className="hero-actions">
              <a className="btn btn-primary" href="#products">Explore Products</a>
              <a className="btn btn-secondary" href="#contact">Request a Quote</a>
            </div>
            <div className="hero-badges">
              <span>Quality Assured</span>
              <span>Competitive Pricing</span>
              <span>Professional Support</span>
            </div>
          </div>

          <div className="hero-visual" aria-hidden="true">
            <div className="stack-scene">
              <div className="stack-3d">
                {layers.map((l) => (
                  <div
                    key={l.label}
                    className="stack-layer"
                    data-label={l.label}
                    style={{ '--z': l.z, '--tint': l.tint } as CSSProperties}
                  />
                ))}
              </div>
            </div>
            <p className="stack-caption">Layer construction of an industrial insulation &amp; sealing sheet</p>
          </div>
        </div>
      </section>

      <section className="stats-bar">
        <div className="container stats-grid">
          <div className="stat-card">
            <strong>Reliable Supply</strong>
            <span>Consistent availability and dependable delivery support</span>
          </div>
          <div className="stat-card">
            <strong>Trusted Quality</strong>
            <span>Products selected for durability and industrial performance</span>
          </div>
          <div className="stat-card">
            <strong>Customer Focus</strong>
            <span>Professional guidance tailored to your operational needs</span>
          </div>
        </div>
      </section>

      <section className="section signature-section">
        <div className="container signature-grid">
          <div className="signature-card signature-highlight">
            <p className="eyebrow">What Sets Us Apart</p>
            <h2 className="h3-style">Engineered for demanding industrial environments.</h2>
            <p>We combine dependable sourcing, technical understanding, and responsive service to support operations where reliability cannot be compromised.</p>
          </div>
          <div className="signature-stack">
            <div className="mini-card">
              <strong>End-to-End Support</strong>
              <span>From product selection to delivery coordination</span>
            </div>
            <div className="mini-card">
              <strong>Trusted Materials</strong>
              <span>Selected for industrial durability and performance</span>
            </div>
            <div className="mini-card">
              <strong>Business-Ready Service</strong>
              <span>Professional communication for fast quotation and follow-up</span>
            </div>
          </div>
        </div>
      </section>

      <section id="about" className="section">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">About Us</p>
            <h2>Building Lasting Partnerships Through Quality, Trust, and Reliability</h2>
          </div>
          <div className="about-grid">
            <div className="about-copy">
              <p>
                AADITYA ENTERPRISE is a trusted industrial supplier based in Vadodara, Gujarat, dedicated to providing high-quality industrial products and solutions to customers across various sectors.
              </p>
              <p>
                We specialize in Electrical Insulation Sheets, Natural Rubber Sheets, Gland Packing, Flexible Rubber Hoses, and other industrial maintenance products.
              </p>
              <p>
                Our mission is to deliver reliable products, competitive pricing, and exceptional customer service that help industries operate safely and efficiently.
              </p>
            </div>
            <div className="about-card">
              <h3>Why Choose Us</h3>
              <ul>
                <li>Quality-assured industrial products</li>
                <li>Competitive market pricing</li>
                <li>Fast and reliable delivery</li>
                <li>Professional technical support</li>
              </ul>
              <h3>Our Vision</h3>
              <p>To become a leading industrial supply partner in India by delivering innovative, reliable, and cost-effective solutions that contribute to the growth and success of our customers.</p>
              <h3>Our Mission</h3>
              <p>To provide high-quality industrial products with excellent service, ensuring safety, efficiency, and value for every customer we serve.</p>
            </div>
          </div>
        </div>
      </section>

      <section id="products" className="section section-alt">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">Products</p>
            <h2>Core Industrial Solutions Built for Performance and Safety</h2>
          </div>
          <div className="cards-grid">
            <article className="card insulation-card">
              <div className="card-icon">MAT&#8209;01</div>
              <h3>Electrical Insulation Sheets</h3>
              <p>Reliable electrical insulation sheets available in the following classes:</p>
              <div className="insulation-classes" aria-label="Electrical insulation sheet classes">
                {MAT_CLASSES.map((c) => (
                  <div className="insulation-class" key={c.name}>
                    <strong>{c.name}</strong>
                    <span>Thickness: {c.thickness}</span>
                    <span>Voltage: {c.voltage}</span>
                  </div>
                ))}
              </div>
              <div className="insulation-gallery" aria-label="Electrical insulation mat photos">
                {MAT_IMAGES.map((m) => (
                  <Pic key={m.src} img={m} sizes="(max-width: 680px) 100vw, (max-width: 900px) 50vw, 280px" />
                ))}
              </div>
              {MORE('electrical-insulation-mats', 'View insulation mat details')}
            </article>

            <article className="card rubber-card">
              <div className="card-icon">RUB&#8209;02</div>
              <h3>Rubber Sheets</h3>
              <p>Available in the following rubber sheet types:</p>
              <div className="rubber-types" aria-label="Rubber sheet types">
                {RUBBER_TYPES.map((r) => (
                  <div className="rubber-type rubber-photo-type" key={r.name}>
                    <strong>{r.name}</strong>
                    <Pic img={r.images[0]} sizes="(max-width: 680px) 100vw, (max-width: 900px) 50vw, 220px" />
                  </div>
                ))}
              </div>
              {MORE('rubber-sheets', 'View rubber sheet details')}
            </article>

            <article className="card">
              <div className="card-icon">GLP&#8209;03</div>
              <h3>Gland Packing</h3>
              <p>Available in the following gland packing types:</p>
              <div className="product-types" aria-label="Gland packing types">
                {PACKING_TYPES.map((t) => (
                  <div className={`product-type packing-type${t.name === 'Graphite' ? ' graphite-type' : ''}`} key={t.name}>
                    <strong>{t.name}</strong>
                    <div
                      className={
                        t.name === 'Graphite' ? 'graphite-gallery' : `packing-gallery${t.images.length === 1 ? ' single-image' : ''}`
                      }
                    >
                      {t.images.map((m) => (
                        <Pic key={m.src} img={m} sizes="(max-width: 680px) 50vw, 200px" />
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              {MORE('gland-packing', 'View gland packing details')}
            </article>

            <article className="card">
              <div className="card-icon">HOS&#8209;04</div>
              <h3>Flexible Rubber Hoses</h3>
              <p>Available in the following flexible rubber hose types:</p>
              <div className="hose-types" aria-label="Flexible rubber hose types">
                {HOSE_TYPES.map((h) => (
                  <div className="hose-type" key={h.name}><strong>{h.name}</strong></div>
                ))}
              </div>
              {MORE('flexible-rubber-hoses', 'View rubber hose details')}
            </article>
          </div>
        </div>
      </section>

      <section id="industries" className="section">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">Industries Served</p>
            <h2>Serving diverse industrial needs with dependable supply</h2>
          </div>
          <ul className="industries-list">
            {['Manufacturing', 'Engineering', 'Chemical', 'Pharmaceutical', 'Power', 'Infrastructure', 'Maintenance'].map((i) => (
              <li key={i}>{i}</li>
            ))}
          </ul>
        </div>
      </section>

      <FaqSection id="faq" faqs={HOME_FAQS} />
      <ContactSection />
    </main>
  );
}

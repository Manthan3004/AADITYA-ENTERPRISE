import type { Metadata } from 'next';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import ContactSection from '@/components/ContactSection';
import FaqSection from '@/components/FaqSection';
import JsonLd from '@/components/JsonLd';
import Pic from '@/components/Pic';
import { MAT_CLASSES, PRODUCTS, getProduct } from '@/lib/catalog';
import { breadcrumbSchema, faqSchema, productSchema } from '@/lib/jsonld';
import { SITE } from '@/lib/site';

export const dynamicParams = false;

export function generateStaticParams() {
  return PRODUCTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getProduct((await params).slug);
  if (!p) return {};
  const url = `/products/${p.slug}`;
  const fullTitle = `${p.seoTitle} | ${SITE.name}`;
  const image = { url: p.ogImage.src, width: p.ogImage.w, height: p.ogImage.h, alt: p.ogImage.alt };
  return {
    title: p.seoTitle,
    description: p.metaDescription,
    alternates: { canonical: url },
    openGraph: { type: 'website', url, title: fullTitle, description: p.metaDescription, images: [image] },
    twitter: { card: 'summary_large_image', title: fullTitle, description: p.metaDescription, images: [image.url] },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = getProduct((await params).slug);
  if (!p) notFound();
  const isMat = p.slug === 'electrical-insulation-mats';
  const others = PRODUCTS.filter((o) => o.slug !== p.slug);

  return (
    <main>
      <JsonLd data={[productSchema(p), breadcrumbSchema(p), faqSchema(p.faqs)]} />

      <section className="page-hero">
        <div className="container">
          <nav aria-label="Breadcrumb" className="breadcrumbs">
            <ol>
              <li><Link href="/">Home</Link></li>
              <li><Link href="/#products">Products</Link></li>
              <li aria-current="page">{p.name}</li>
            </ol>
          </nav>
          <p className="eyebrow">{p.code} · Vadodara, Gujarat</p>
          <h1>{p.h1}</h1>
          <p className="page-lead">{p.lead}</p>
          <div className="hero-actions">
            <a className="btn btn-primary" href="#contact">Request a Quote</a>
            <a className="btn btn-secondary" href={`tel:${SITE.phones[0].e164}`}>Call {SITE.phones[0].display}</a>
          </div>
        </div>
      </section>

      {isMat && (
        <section className="section">
          <div className="container">
            <div className="section-heading">
              <p className="eyebrow">Specifications</p>
              <h2>Insulation mat classes</h2>
            </div>
            <div className="table-scroll">
              <table className="spec-table">
                <thead>
                  <tr><th scope="col">Class</th><th scope="col">Thickness</th><th scope="col">Voltage rating</th></tr>
                </thead>
                <tbody>
                  {MAT_CLASSES.map((c) => (
                    <tr key={c.name}>
                      <th scope="row">{c.name}</th><td>{c.thickness}</td><td>{c.voltage}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="spec-note">All three classes are ERDA approved. Choose a class rated at or above the highest voltage at the installation.</p>
          </div>
        </section>
      )}

      {p.variants && (
        <section className="section">
          <div className="container">
            <div className="section-heading">
              <p className="eyebrow">Range</p>
              <h2>{p.variantsTitle}</h2>
            </div>
            <div className="variant-grid">
              {p.variants.map((v) => (
                <article className="variant-card" key={v.name}>
                  {v.images.length > 0 && (
                    <div className={`variant-pics${v.images.length === 1 ? ' single' : ''}`}>
                      {v.images.map((m) => (
                        <Pic key={m.src} img={m} sizes="(max-width: 680px) 100vw, (max-width: 900px) 50vw, 280px" />
                      ))}
                    </div>
                  )}
                  <h3>{v.name}</h3>
                  <p>{v.blurb}</p>
                </article>
              ))}
            </div>
          </div>
        </section>
      )}

      {p.gallery && (
        <section className="section section-alt">
          <div className="container">
            <div className="section-heading">
              <p className="eyebrow">Gallery</p>
              <h2>Colours and surface patterns</h2>
            </div>
            <div className="insulation-gallery">
              {p.gallery.map((m) => (
                <Pic key={m.src} img={m} sizes="(max-width: 680px) 100vw, (max-width: 900px) 50vw, 280px" />
              ))}
            </div>
          </div>
        </section>
      )}

      <section className="section">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">Applications</p>
            <h2>Where {p.name.toLowerCase()} are used</h2>
          </div>
          <ul className="uses-list">
            {p.uses.map((u) => <li key={u}>{u}</li>)}
          </ul>
        </div>
      </section>

      <FaqSection faqs={p.faqs} title={`${p.name}: common questions`} />

      <ContactSection defaultInterest={p.interest} heading={`Request a quote for ${p.name.toLowerCase()}`} />

      <section className="section">
        <div className="container">
          <div className="section-heading">
            <p className="eyebrow">More products</p>
            <h2>Also from AADITYA ENTERPRISE</h2>
          </div>
          <ul className="industries-list link-pills">
            {others.map((o) => (
              <li key={o.slug}><Link href={`/products/${o.slug}`}>{o.name}</Link></li>
            ))}
          </ul>
        </div>
      </section>
    </main>
  );
}

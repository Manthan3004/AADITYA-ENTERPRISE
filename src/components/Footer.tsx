import Link from 'next/link';
import { PRODUCTS } from '@/lib/catalog';
import { SITE } from '@/lib/site';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <strong className="footer-title">{SITE.name}</strong>
          <p>{SITE.address.locality}, {SITE.address.region}, India</p>
          <p>
            {SITE.phones.map((p, i) => (
              <span key={p.e164}>
                {i > 0 && ', '}
                <a href={`tel:${p.e164}`}>{p.display}</a>
              </span>
            ))}
          </p>
          <p><a href={`mailto:${SITE.email}`}>{SITE.email}</a></p>
        </div>
        <nav aria-label="Products">
          <strong className="footer-title">Products</strong>
          <ul className="footer-links">
            {PRODUCTS.map((p) => (
              <li key={p.slug}><Link href={`/products/${p.slug}`}>{p.name}</Link></li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="container footer-wrap">
        <p>© {new Date().getFullYear()} {SITE.name}. All rights reserved.</p>
        <p>Industrial Supplies | Quality | Reliability</p>
      </div>
    </footer>
  );
}

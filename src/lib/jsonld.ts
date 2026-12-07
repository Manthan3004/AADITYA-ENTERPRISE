import { SITE, abs } from './site';
import { PRODUCTS, type Faq, type Product } from './catalog';

const orgId = abs('/#organization');
const siteId = abs('/#website');

export function organizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': ['LocalBusiness', 'Organization'],
        '@id': orgId,
        name: SITE.name,
        alternateName: SITE.shortName,
        url: abs('/'),
        description: SITE.description,
        slogan: SITE.tagline,
        email: SITE.email,
        telephone: SITE.phones.map((p) => p.e164),
        logo: abs('/icon.svg'),
        image: abs('/opengraph-image'),
        address: {
          '@type': 'PostalAddress',
          addressLocality: SITE.address.locality,
          addressRegion: SITE.address.region,
          addressCountry: SITE.address.country,
        },
        areaServed: [
          { '@type': 'City', name: 'Vadodara' },
          { '@type': 'AdministrativeArea', name: 'Gujarat' },
          { '@type': 'Country', name: 'India' },
        ],
        contactPoint: SITE.phones.map((p) => ({
          '@type': 'ContactPoint',
          contactType: 'sales',
          telephone: p.e164,
          email: SITE.email,
          areaServed: 'IN',
          availableLanguage: ['English', 'Hindi', 'Gujarati'],
        })),
        knowsAbout: [
          'Electrical insulation mats',
          'Rubber sheets',
          'Gland packing',
          'Flexible rubber hoses',
        ],
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Industrial products',
          itemListElement: PRODUCTS.map((p) => ({
            '@type': 'Offer',
            itemOffered: { '@type': 'Product', name: p.name, url: abs(`/products/${p.slug}`) },
          })),
        },
        ...(SITE.sameAs.length ? { sameAs: SITE.sameAs } : {}),
      },
      {
        '@type': 'WebSite',
        '@id': siteId,
        url: abs('/'),
        name: SITE.name,
        inLanguage: 'en-IN',
        publisher: { '@id': orgId },
      },
    ],
  };
}

export function faqSchema(faqs: Faq[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.q,
      acceptedAnswer: { '@type': 'Answer', text: f.a },
    })),
  };
}

export function breadcrumbSchema(product: Product) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: abs('/') },
      { '@type': 'ListItem', position: 2, name: 'Products', item: abs('/#products') },
      { '@type': 'ListItem', position: 3, name: product.name, item: abs(`/products/${product.slug}`) },
    ],
  };
}

export function productSchema(product: Product) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    '@id': abs(`/products/${product.slug}#product`),
    name: product.name,
    description: product.lead,
    url: abs(`/products/${product.slug}`),
    image: abs(product.ogImage.src),
    category: 'Industrial supplies',
    brand: { '@type': 'Brand', name: SITE.name },
    seller: { '@id': orgId },
  };
}

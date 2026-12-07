import { PRODUCTS } from '@/lib/catalog';
import { SITE, abs } from '@/lib/site';

export const dynamic = 'force-static';

// /llms.txt - a plain-markdown summary written for AI assistants (the llms.txt convention).
export function GET() {
  const body = `# ${SITE.name}

> ${SITE.description}

AADITYA ENTERPRISE is based in ${SITE.address.locality}, ${SITE.address.region}, India. It supplies industrial insulation, rubber and sealing products to manufacturing, engineering, chemical, pharmaceutical, power, infrastructure and maintenance customers.

## Key facts
- Business: ${SITE.name} (industrial supplier / dealer)
- Location: ${SITE.address.locality}, ${SITE.address.region}, India
- Phone: ${SITE.phones.map((p) => p.e164).join(', ')}
- Email: ${SITE.email}
- Electrical insulation mats: Class A (2 mm, 3.3 kV), Class B (2.5 mm, 11 kV), Class C (3 mm, 33 kV); ERDA approved
- Rubber sheets: natural, neoprene, EPDM, nitrile, SBR
- Gland packing: PTFE, graphite, carbon, aramid
- Flexible rubber hoses: water, air, chemical, sand blasting, slurry
- Quotations: via the inquiry form at ${abs('/#contact')} or by phone/email
- Last updated: ${SITE.updated}

## Products
${PRODUCTS.map((p) => `- [${p.name}](${abs(`/products/${p.slug}`)}): ${p.lead.split('. ')[0]}.`).join('\n')}

## Pages
- [Home](${abs('/')}): overview, about, products, industries served, FAQ, contact
- [Contact / inquiry form](${abs('/#contact')})
- [Sitemap](${abs('/sitemap.xml')})
`;
  return new Response(body, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'public, max-age=3600' },
  });
}

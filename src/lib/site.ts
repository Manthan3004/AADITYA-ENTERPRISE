export const SITE = {
  name: 'AADITYA ENTERPRISE',
  shortName: 'Aaditya Enterprise',
  url: (process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000').replace(/\/$/, ''),
  tagline: 'Powering Industries with Quality, Trust & Reliability.',
  description:
    'AADITYA ENTERPRISE is a Vadodara, Gujarat based supplier of electrical insulation mats, rubber sheets, gland packing and flexible rubber hoses for manufacturing, power and process industries.',
  phones: [
    { display: '7777966467', e164: '+917777966467' },
    { display: '9426324273', e164: '+919426324273' },
  ],
  email: 'aadityaent2003@yahoo.co.in',
  address: { locality: 'Vadodara', region: 'Gujarat', country: 'IN' },
  // Add real social / directory profiles here once you have them (Google Business Profile,
  // IndiaMART, LinkedIn...). They are emitted as `sameAs` in the Organization schema,
  // which helps search engines and AI assistants confirm this is the same business.
  sameAs: [] as string[],
  // Bump when page content changes materially (used in sitemap + llms.txt).
  updated: '2026-11-23',
};

export const abs = (path = '/') => `${SITE.url}${path.startsWith('/') ? path : `/${path}`}`;

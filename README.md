# AADITYA ENTERPRISE — Next.js website

Next.js 16 (App Router, TypeScript) version of the HTML/CSS site, with SEO / AEO / GEO built in and a real inquiry backend.
The visual design is unchanged (same CSS, same 3D stack hero, same layout).

## Run locally

```bash
npm install
cp .env.example .env      # then edit it
npm run dev               # http://localhost:3000
```

Production check: `npm run build && npm start`

## What was added

### Backend (inside Next.js, no separate server)
| Piece | Where |
|---|---|
| `POST /api/inquiries` — validates (zod), rate-limits (5 / 10 min / IP), honeypot spam trap, saves, emails you | `src/app/api/inquiries/route.ts` |
| `GET /api/inquiries` — list inquiries (admin cookie, or `Authorization: Bearer <ADMIN_PASSWORD>` for Postman) | same file |
| `/admin` — password-protected dashboard, mark inquiries new / contacted / closed | `src/app/admin/` |
| Storage — **PostgreSQL** when `DATABASE_URL` is set (table is created automatically), otherwise `data/inquiries.json` for local dev | `src/lib/db.ts` |
| Email notification via SMTP (optional; inquiry is saved even if mail fails) | `src/lib/mailer.ts` |

The Web3Forms key that was visible in `script.js` is no longer used.

### SEO
- Unique `<title>`, description, canonical, Open Graph and Twitter tags on every page (`generateMetadata`)
- Four indexable product pages: `/products/electrical-insulation-mats`, `/rubber-sheets`, `/gland-packing`, `/flexible-rubber-hoses`
- `sitemap.xml`, `robots.txt`, generated social-share image, favicon
- Images served as AVIF/WebP with descriptive alt text; fonts self-hosted (no Google Fonts request)
- Local SEO: `LocalBusiness` schema with Vadodara / Gujarat service area, `tel:` / `mailto:` links, `en-IN` language

### AEO (answer engines)
- Each page opens with a one-paragraph, self-contained definition ("Gland packing is… AADITYA ENTERPRISE supplies…")
- Question-style FAQ blocks on the home page and every product page, with `FAQPage` schema
- Specs in real HTML tables (insulation classes: thickness / voltage)

### GEO (generative engines: ChatGPT, Perplexity, Claude, Gemini…)
- `/llms.txt` — plain-markdown fact sheet for AI assistants
- `robots.txt` explicitly allows the major AI crawlers
- Consistent business facts (name, phone, email, location, product list) in visible text, schema and `llms.txt`
- No tool can guarantee AI citations. What helps most is accurate, specific content plus mentions on other sites (IndiaMART, Google Business Profile, LinkedIn). Add those URLs to `SITE.sameAs` in `src/lib/site.ts`.

## Deploy (recommended: Vercel + Neon free Postgres)

1. Push this folder to GitHub, import it in Vercel.
2. Create a free Postgres database (neon.tech or supabase.com) and copy its connection string.
3. In Vercel → Settings → Environment Variables, set:
   `NEXT_PUBLIC_SITE_URL` (your real domain), `DATABASE_URL`, `ADMIN_PASSWORD`, and the `SMTP_*` values if you want emails (Gmail needs an App Password).
4. Deploy, then open `/admin` and send a test inquiry from the site.

Vercel has no persistent disk, so `DATABASE_URL` is required there. On your own VPS the JSON-file fallback works.

## Before you go live — please check

1. **`NEXT_PUBLIC_SITE_URL`** must be your real domain, or canonical URLs and the sitemap will be wrong.
2. **ERDA approval** is stated on the insulation-mat page, in its FAQ, in `llms.txt` and in the home meta description. This came from you, so confirm it is accurate. To remove it, search for "ERDA" in `src/`.
3. **Street address / GST number** are not on the site. Adding a full address to `src/lib/site.ts` and the schema strengthens local search.
4. **Product descriptions** (which rubber or packing suits which medium) are general industry guidance. Review them against what you actually sell.
5. After launch: add the site to Google Search Console (set `GOOGLE_SITE_VERIFICATION`), submit `/sitemap.xml`, and claim your Google Business Profile.

## Structure

```
src/app/            pages, API, admin, sitemap, robots, llms.txt, OG image
src/components/     Header, Footer, InquiryForm, FaqSection, JsonLd...
src/lib/catalog.ts  all product / FAQ content (edit copy here)
src/lib/site.ts     business name, phones, email, URL
public/images/      product photos
```

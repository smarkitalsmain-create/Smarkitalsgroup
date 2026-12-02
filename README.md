# smarkitalsgroup.com

Corporate website for **Smarkitals Group**: an umbrella brand for Smarkitals Strategist LLP and Smarkitals Technologies India Pvt. Ltd., plus a profile of Mel Milap Foundation.

- **Stack:** [Astro 5](https://astro.build), fully static (SSG). Every page is pre-rendered HTML; JavaScript only adds enhancements.
- **Content:** typed records in `src/content/*.ts`; articles in `src/content/insights/*.md`.
- **Brand:** approved logo sources in `brand-source/`. Run `npm run brand` to regenerate the web versions.
- **Forms:** posts JSON to a configurable endpoint. There is a reference Cloudflare Pages Function at `functions/api/inquiry.js`.
- **URL policy:** HTTPS, `https://smarkitalsgroup.com`, every page URL ends in `/`.

## Quick start

```bash
npm install
```

```bash
npm run dev
```

```bash
npm run build
```

`npm run build` builds into `dist/` and then runs `scripts/verify-build.mjs`. The script fails the build if it finds:

- a page without exactly one H1
- duplicate titles or descriptions
- a canonical that does not point to the page itself
- invalid JSON-LD
- a broken internal link or a link without a trailing slash
- an image without alt text or dimensions
- a missing link to any of the three dedicated websites
- a sitemap entry that points to a missing or unapproved page

## Routes

| Route | Source |
|---|---|
| `/` | `src/pages/index.astro` |
| `/about/` | `src/pages/about/index.astro` |
| `/companies/`, `/companies/smarkitals-strategist/`, `/companies/smarkitals-technologies/` | `src/pages/companies/` |
| `/capabilities/` + 12 × `/capabilities/[slug]/` | `src/pages/capabilities/`, data in `src/content/capabilities.ts` |
| `/solutions/` + 9 × `/solutions/[slug]/` | `src/pages/solutions/`, data in `src/content/solutions.ts` |
| `/industries/` + 6 × `/industries/[slug]/` | `src/pages/industries/`, data in `src/content/industries.ts` |
| `/impact/mel-milap-foundation/` | `src/pages/impact/mel-milap-foundation/index.astro`, data in `src/content/foundation.ts` |
| `/insights/` + `/insights/[slug]/` | `src/pages/insights/`, Markdown in `src/content/insights/` |
| `/contact/` | `src/pages/contact/index.astro` + `src/components/ContactForm.astro` |
| `/privacy/`, `/terms/` | `src/pages/[policy].astro`, data in `src/content/policies.ts` (noindex until approved) |
| 404 | `src/pages/404.astro` |
| `/sitemap.xml`, `/robots.txt` | `src/pages/sitemap.xml.ts`, `src/pages/robots.txt.ts` |

## Deploying (Cloudflare Pages, recommended)

1. Push this repository to GitHub and create a Cloudflare Pages project from it.
2. Set the build command to `npm run build` and the output directory to `dist`. Use Node 20 or later.
3. Under **Settings → Environment variables**, add the variables from `.env.example`:
   - **Production:** set `PUBLIC_ALLOW_INDEXING=true`.
   - **Preview:** leave `PUBLIC_ALLOW_INDEXING` unset. Every page then gets `noindex` and `robots.txt` disallows all crawling, so previews stay out of search results.
   - Add the server-only inquiry variables (`RESEND_API_KEY`, `INQUIRY_*`, `TURNSTILE_SECRET_KEY`, `ALLOWED_ORIGIN`). Do not give these a `PUBLIC_` prefix.
   - Set `PUBLIC_INQUIRY_ENDPOINT=/api/inquiry` once the recipients are approved.
4. Add the custom domain `smarkitalsgroup.com` and redirect `www.smarkitalsgroup.com` to the apex domain with a 301, using a Cloudflare Bulk Redirect.
5. Cloudflare applies `public/_redirects` and `public/_headers` automatically.

**Other hosts:** Netlify reads `_redirects` and `_headers` as they are. Port `functions/api/inquiry.js` to a Netlify Function. On Vercel, convert the redirects to `vercel.json`. Any static host can serve `dist/` if you configure redirects and the inquiry endpoint separately.

## Testing the form locally

The Browser preview config runs a mock endpoint. To test by hand:

```bash
node scripts/mock-inquiry.mjs
```

```bash
PUBLIC_INQUIRY_ENDPOINT=http://localhost:8787/api/inquiry npm run build && npm run preview
```

A message that contains `FAIL` makes the mock return a delivery error, so you can check the error state.

See **MAINTENANCE.md** for editing content, redirects, forms and analytics. See **LAUNCH-CHECKLIST.md** for the items still awaiting approval.

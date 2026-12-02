# Launch checklist: items awaiting approval or integration

Everything below is built to stay hidden, or to fall back safely, until it is supplied. Nothing unapproved is published.

## Brand and legal
- [x] **Logos supplied and in use:** the Smarkitals Group, Strategist and Technologies wordmarks, plus the Mel Milap Foundation logo pack (sources in `brand-source/`).
- [ ] **Higher-resolution or vector Smarkitals logos.** The site uses PNG wordmarks converted to transparent and reverse versions. SVG or high-resolution transparent masters, including an official reverse version, would be sharper.
- [ ] **Favicon / app icon.** No Smarkitals icon was supplied, so the favicon uses the "Ki" and yellow dot cropped from the approved wordmark. Approve it or supply an official icon.
- [x] **Brand colours** taken from the logos: Smarkitals navy `#08334D` and yellow `#F4C303`, plus the Foundation's indigo `#1E2A78`, magenta `#C8185A` and amber `#F5A623`. Teal remains as the link and button accent; confirm or replace it.
- [ ] **Umbrella-brand disclosure wording** in `site.ts → site.disclosure`, confirmed by legal.
- [ ] **Ownership or holding-company relationships.** None are claimed in the copy or in JSON-LD. Add them only if they are approved and documented.
- [ ] **Registered office addresses and registration numbers** (LLPIN, CIN), if they should appear in the footer.

## Contacts and form routing
- [ ] Approved public email, phone and address for the group, Strategist and Technologies (`site.ts → contacts`).
- [ ] Inquiry recipients: `INQUIRY_TO_GROUP`, `INQUIRY_TO_STRATEGIST`, `INQUIRY_TO_TECHNOLOGIES`.
- [ ] A Resend account (or a replacement provider), a verified sending domain, `INQUIRY_FROM` and `RESEND_API_KEY`.
- [ ] `PUBLIC_INQUIRY_ENDPOINT=/api/inquiry`. **Until this is set, the form shows as unpublished.**
- [ ] Optional Cloudflare Turnstile keys.
- [ ] A test submission for each route once the recipients are live.
- [ ] A Foundation inquiry route, **only if** the Foundation approves a recipient and purpose (`PUBLIC_FOUNDATION_INQUIRY_ENABLED`, `INQUIRY_TO_FOUNDATION`).

## Policies
- [ ] Approved **Privacy policy** text, which should cover the inquiry form and analytics.
- [ ] Approved **Terms of use** text.
  - Until both are published, `/privacy/` and `/terms/` show a holding notice, are `noindex` and are left out of the sitemap and footer.
- [ ] Confirm the form's privacy line ("We use these details only to respond to your inquiry") matches the approved policy.

## People and imagery
- [ ] Leadership: see "Leadership page" below.
- [ ] Approved editorial photography for the hero and pages, if you want photography instead of the current illustrative compositions.
- [ ] Approved Foundation documentary photographs, captions and consent records.

## Leadership page (/leadership/)
Records are in `src/content/leadership.ts`. The page is live now that Sanket's profile is published. Sections with no approved profiles (currently Strategist) stay hidden until a profile in them is approved.
- [x] **Sanket Kulshrestha:** published (approved 2 December 2026) with "Founder & CEO, Smarkitals Group", "CEO & Managing Director, Smarkitals Technologies India Pvt. Ltd." and the short bio.
- [ ] **Sanket Kulshrestha, remaining:** any Smarkitals Strategist LLP title (still draft), verified LinkedIn URL. Portrait added.
- [ ] **Manish Kulshrestha:** approved biography with specific milestones, the principles he helped shape and his role in the group's early development; approved title and tenure for any formal positions; portrait.
- [x] **Rakhi Kulshrestha:** published (2 December 2026) as "Founder & Executive Director, Mel Milap Foundation", with a short bio and responsibilities.
- [ ] **Rakhi Kulshrestha, remaining:** extended bio (why she established the Foundation, examples of its approach), public links. Portrait added.
- [x] **Gopali Verma:** published (2 December 2026) as "Director & VP Operations, Mel Milap Foundation" and "Associate Chief of Staff, Smarkitals Group", with a short bio and responsibilities.
- [ ] **Gopali Verma, remaining:** responsibilities for the Associate Chief of Staff role, if they should be listed; a higher-resolution portrait (the supplied photo is 384×480). Portrait added.
- [x] **Anugrah Kulshrestha:** published (2 December 2026) as "Director, Smarkitals Group", "Partner, Smarkitals Strategist LLP" and "Director, Smarkitals Technologies India Pvt. Ltd.", with bio, responsibilities and portrait.
- [ ] **Strategist and Technologies leaders:** names, titles, remits and bios for practice, technology, AI, engineering, product and delivery leads. An empty section stays hidden.
- [ ] **Board or governance section:** add only when membership and appointments are confirmed.
- [ ] **Individual profile pages:** a page at `/leadership/<id>/` is generated for any approved leader with a full extended bio and `fullPage: true`.

## Products
- [ ] Confirm the Merceton feature list: storefronts, order workflows, invoicing and business ledgers are published as confirmed.
- [ ] Merceton's own product URL, if it should be linked.
- [ ] Availability of the ERP, nonprofit management, business intelligence and business risk analysis products (`drafts.ts → products`).

## Strategist draft practices
Publish each once its team and offering are approved (`drafts.ts → draftPractices`):
- [ ] Quality & Operational Excellence
- [ ] Workplace & Facilities Management
- [ ] Corporate Learning
- [ ] Export Readiness
- [ ] Sustainability & Supplier Readiness

## Mel Milap Foundation
- [ ] Foundation approval of the group-site profile copy, including the programme "need" and "work" descriptions in `foundation.ts`.
- [ ] Verified current activities, programme locations and implementation partners.
- [ ] Impact stories, with consent recorded for names, images and beneficiary details.
- [ ] Impact figures, each with a reporting period and source.
- [ ] Disclosures and reporting links (registrations, annual reports).
- [ ] Exact official URLs for donate, volunteer and partner pages (`site.ts → foundationLinks`). Until they are set, every engagement CTA goes to https://www.melmilapfoundation.com/.

## Claims review
- [ ] Review all page copy for claims about results, clients, credentials and reach. The current copy makes none: scenarios are labelled as illustrative and there are no client names, testimonials or figures.
- [ ] Approve the statement that each commercial business "contracts and invoices in its own name".
- [ ] Approve the statement that the group discloses any interest in products it recommends (Technology Consulting and ERP FAQs).
- [ ] Approve client names, results or testimonials before any are added.

## SEO and analytics
- [ ] Production environment: `PUBLIC_ALLOW_INDEXING=true`. Previews: leave unset.
- [ ] Search Console verification (`PUBLIC_GSC_VERIFICATION` or DNS), then submit the sitemap.
- [ ] Legacy URLs added to `public/_redirects`.
- [ ] `www` → apex 301 redirect.
- [ ] Choose an analytics provider (optional) and check whether consent applies.
- [ ] Location-specific pages: publish only for confirmed service areas.

## Pre-launch verification (already automated in `npm run build`)
- [x] One H1 per page, unique titles and descriptions, self-referencing canonicals, valid JSON-LD
- [x] No broken internal links; trailing-slash policy enforced
- [x] Links to https://smarkitals.in/, https://smarkitalstech.com/ and https://www.melmilapfoundation.com/ present
- [x] Sitemap lists only published, built pages (42 URLs at handover); drafts and unapproved policies are excluded

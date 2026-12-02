import { SITE_URL, entities, site } from '../content/site';

export const env = {
  allowIndexing: import.meta.env.PUBLIC_ALLOW_INDEXING === 'true',
  gscVerification: (import.meta.env.PUBLIC_GSC_VERIFICATION as string | undefined) || '',
  inquiryEndpoint: (import.meta.env.PUBLIC_INQUIRY_ENDPOINT as string | undefined) || '',
  turnstileSiteKey: (import.meta.env.PUBLIC_TURNSTILE_SITE_KEY as string | undefined) || '',
  analyticsProvider: (import.meta.env.PUBLIC_ANALYTICS_PROVIDER as string | undefined) || '',
  analyticsScript: (import.meta.env.PUBLIC_ANALYTICS_SCRIPT as string | undefined) || '',
  analyticsDomain: (import.meta.env.PUBLIC_ANALYTICS_DOMAIN as string | undefined) || '',
  ga4Id: (import.meta.env.PUBLIC_GA4_ID as string | undefined) || '',
};

/** Absolute canonical URL for a path, enforcing the trailing-slash policy. */
export function absUrl(path: string): string {
  if (/^https?:\/\//.test(path)) return path;
  let p = path.startsWith('/') ? path : '/' + path;
  if (!p.endsWith('/') && !/[#?]/.test(p) && !/\.[a-z0-9]+$/i.test(p)) p += '/';
  return SITE_URL + p;
}

export type Crumb = { name: string; href: string };

export function breadcrumbLd(crumbs: Crumb[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.name,
      item: absUrl(c.href),
    })),
  };
}

/** Group brand + the three distinct entities. Ownership relations deliberately omitted. */
export function organisationGraph() {
  const s = entities.strategist;
  const t = entities.technologies;
  const f = entities.foundation;
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': entities.group.schemaId,
        name: 'Smarkitals Group',
        url: SITE_URL + '/',
        logo: SITE_URL + '/brand/logo-512.png',
        description: site.description,
      },
      {
        '@type': 'WebSite',
        '@id': SITE_URL + '/#website',
        url: SITE_URL + '/',
        name: 'Smarkitals Group',
        inLanguage: 'en-IN',
        publisher: { '@id': entities.group.schemaId },
      },
      {
        '@type': 'ProfessionalService',
        '@id': s.schemaId,
        name: s.legalName,
        legalName: s.legalName,
        alternateName: s.shortName,
        url: s.website,
        description: s.summary,
        brand: { '@id': entities.group.schemaId },
        areaServed: 'IN',
      },
      {
        '@type': 'Organization',
        '@id': t.schemaId,
        name: t.legalName,
        legalName: t.legalName,
        alternateName: t.shortName,
        url: t.website,
        description: t.summary,
        brand: { '@id': entities.group.schemaId },
      },
      {
        '@type': 'NGO',
        '@id': f.schemaId,
        name: f.legalName,
        url: f.website,
        logo: SITE_URL + '/brand/mmf/mmf-logo-512.png',
        description: f.summary,
      },
    ],
  };
}

export function serviceLd(opts: { name: string; description: string; path: string; provider: 'strategist' | 'technologies'; serviceType?: string }) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: opts.name,
    description: opts.description,
    url: absUrl(opts.path),
    serviceType: opts.serviceType ?? opts.name,
    provider: { '@id': entities[opts.provider].schemaId },
    brand: { '@id': entities.group.schemaId },
    areaServed: { '@type': 'Country', name: 'India' },
  };
}

export function faqLd(faqs: { q: string; a: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
}

/** Appends the brand to a page title only when it keeps the title a sensible length. */
export const withBrand = (t: string, brand = 'Smarkitals') => (t.length <= 56 ? `${t} | ${brand}` : t);

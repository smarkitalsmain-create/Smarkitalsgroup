import type { Entity, EntityId } from './types';

export const SITE_URL = 'https://smarkitalsgroup.com';

export const site = {
  name: 'Smarkitals Group',
  url: SITE_URL,
  /** Fallback share image (1200×630). Replace public/og/default.png to change it. */
  defaultOgImage: '/og/default.png',
  locale: 'en_IN',
  description:
    "Explore Smarkitals Group's business advisory, managed operations, SaaS and technology consulting services, and learn about Mel Milap Foundation.",
  /**
   * Umbrella-brand disclosure used in the footer. Do NOT add holding-company or ownership
   * language here until it is approved and documented (see LAUNCH-CHECKLIST.md).
   */
  disclosure:
    'Smarkitals Group is an umbrella brand used by Smarkitals Strategist LLP and Smarkitals Technologies India Pvt. Ltd. Each business contracts, invoices and delivers services in its own name. Mel Milap Foundation is a social impact initiative of Smarkitals Group and a separately governed nonprofit; it does not sell commercial services, and donations to it are handled only through its official website.',
};

/**
 * Approved contact details. Leave a value as null until it is approved for publication.
 * Nothing null is rendered.
 */
export const contacts: {
  group: { email: string | null; phone: string | null; address: string | null };
  strategist: { email: string | null; phone: string | null };
  technologies: { email: string | null; phone: string | null };
} = {
  group: { email: null, phone: null, address: null },
  strategist: { email: null, phone: null },
  technologies: { email: null, phone: null },
};

/**
 * Foundation destinations. Programme-specific pages are linked only after the exact URL and
 * availability are confirmed; until then every engagement CTA points to the homepage.
 */
export const foundationLinks = {
  home: 'https://www.melmilapfoundation.com/',
  donate: null as string | null,
  volunteer: null as string | null,
  partner: null as string | null,
  reports: null as string | null,
};

export const entities: Record<EntityId, Entity> = {
  group: {
    id: 'group',
    legalName: 'Smarkitals Group',
    shortName: 'Smarkitals Group',
    website: SITE_URL + '/',
    websiteLabel: 'smarkitalsgroup.com',
    profilePath: '/about/',
    kind: 'umbrella',
    tagline: 'Business advisory, operations and technology under one group.',
    summary:
      'The umbrella brand that brings together Smarkitals Strategist, Smarkitals Technologies and the social impact work of Mel Milap Foundation.',
    profile: [],
    remit: [],
    schemaId: SITE_URL + '/#organization',
  },
  strategist: {
    id: 'strategist',
    legalName: 'Smarkitals Strategist LLP',
    shortName: 'Smarkitals Strategist',
    website: 'https://smarkitals.in/',
    websiteLabel: 'smarkitals.in',
    profilePath: '/companies/smarkitals-strategist/',
    kind: 'commercial',
    tagline: 'Business advisory, management consulting and managed services.',
    summary:
      'Advisory and hands-on operating support for finance, tax structuring, strategy, sales, people, operations, risk, family wealth records and nonprofit management.',
    profile: [
      'Smarkitals Strategist LLP is the group’s advisory and managed services business. It works with founders, MSME owners, family businesses and nonprofits on the day-to-day questions that decide whether an organisation runs well: are the books current, do we know which products make money, who owns which decision, and is the next hire the right one?',
      'Strategist works in two modes. In advisory engagements it diagnoses a problem and hands over a model, a plan or a policy the client’s team can run. In managed engagements it takes ownership of a recurring function — bookkeeping and reporting, HR operations, a Founder’s Office or an NPO programme office — and runs it to an agreed calendar.',
      'Where work needs a licensed or registered professional, such as statutory audit, representation before tax authorities or investment advice, Strategist coordinates with appropriately qualified professionals rather than presenting that work as its own.',
    ],
    remit: [
      'Finance, accounting and management reporting',
      'Tax compliance support and business structuring',
      'Strategy, pricing and go-to-market',
      'Sales systems, HR and operating processes',
      'Internal audit, controls and risk reviews',
      'Family office records and NPO management',
    ],
    schemaId: SITE_URL + '/#smarkitals-strategist',
  },
  technologies: {
    id: 'technologies',
    legalName: 'Smarkitals Technologies India Pvt. Ltd.',
    shortName: 'Smarkitals Technologies',
    website: 'https://smarkitalstech.com/',
    websiteLabel: 'smarkitalstech.com',
    profilePath: '/companies/smarkitals-technologies/',
    kind: 'commercial',
    tagline: 'Software products, technology consulting and digital product delivery.',
    summary:
      'Software products including the Merceton e-commerce platform, plus technology assessments, ERP and custom implementations, integrations and product delivery management.',
    profile: [
      'Smarkitals Technologies India Pvt. Ltd. is the group’s technology business. It builds and runs software products, and it helps organisations choose, implement and adopt the systems they need — from an ERP rollout to a customer portal or an automated approval workflow.',
      'Its flagship product is Merceton, an e-commerce platform covering storefronts, order workflows, invoicing and business ledgers. Alongside products, the team takes on implementation and integration projects, and manages digital product delivery for organisations that need someone accountable for scope, vendors, testing and launch.',
      'Technologies works closely with Strategist when a system change depends on how the business actually operates. Strategist maps the process, costing and controls; Technologies designs, configures and delivers the system. Each company contracts for its own part of the work.',
    ],
    remit: [
      'SaaS products, including Merceton',
      'Technology assessments and vendor evaluation',
      'ERP architecture and implementation',
      'Custom applications, portals and integrations',
      'Workflow automation and analytics',
      'Digital product and project management',
    ],
    schemaId: SITE_URL + '/#smarkitals-technologies',
  },
  foundation: {
    id: 'foundation',
    legalName: 'Mel Milap Foundation',
    shortName: 'Mel Milap Foundation',
    website: 'https://www.melmilapfoundation.com/',
    websiteLabel: 'melmilapfoundation.com',
    profilePath: '/impact/mel-milap-foundation/',
    kind: 'nonprofit',
    tagline: 'Education, meals and nutrition, and animal welfare.',
    summary:
      'A social impact initiative of Smarkitals Group and a separately governed nonprofit working in education, meals and nutrition, and animal welfare.',
    profile: [],
    remit: ['Education', 'Meals and nutrition', 'Animal welfare'],
    schemaId: SITE_URL + '/#mel-milap-foundation',
  },
};

export const commercialEntities = [entities.strategist, entities.technologies];

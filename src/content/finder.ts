/** Homepage capability finder: "What are you working on?" */
export interface FinderGoal {
  id: string;
  label: string;
  explanation: string;
  capabilities: string[];
  lead: 'strategist' | 'technologies';
  leadNote: string;
  next: { label: string; href: string };
  secondary?: { label: string; href: string };
  /** Shown only for nonprofit/CSR goal. */
  foundation?: { text: string; label: string; href: string; externalLabel: string; externalHref: string };
}

export const finderGoals: FinderGoal[] = [
  {
    id: 'start-expand',
    label: 'Start or expand a business',
    explanation:
      'Test whether the opportunity is worth pursuing, choose the right structure, price it and set up the systems you need before launch.',
    capabilities: ['business-strategy', 'taxation-business-structuring', 'marketing-sales'],
    lead: 'strategist',
    leadNote: 'Strategist leads; Technologies joins if the launch needs a storefront or software.',
    next: { label: 'Explore the Business Launch Desk', href: '/solutions/business-launch-desk/' },
    secondary: { label: 'Discuss a launch', href: '/contact/?interest=business-launch-desk' },
  },
  {
    id: 'cash-margins',
    label: 'Improve cash flow and margins',
    explanation:
      'Find out which products and customers make money after every cost, release cash tied up in receivables and stock, and forecast the next 13 weeks.',
    capabilities: ['finance-accounts', 'business-operations', 'marketing-sales'],
    lead: 'strategist',
    leadNote: 'Strategist leads finance, pricing and working-capital work.',
    next: { label: 'See Profitability & Working Capital Improvement', href: '/solutions/profitability-working-capital/' },
    secondary: { label: 'Start with a Business Health Check', href: '/solutions/business-health-check/' },
  },
  {
    id: 'team-processes',
    label: 'Build a team and operating processes',
    explanation:
      'Define roles and decision rights, hire against clear scorecards, document how work moves and set up a review rhythm that does not depend on the founder.',
    capabilities: ['human-resource-management', 'business-operations'],
    lead: 'strategist',
    leadNote: 'Strategist leads people, process and operating-rhythm work.',
    next: { label: 'Explore Fractional COO & Founder’s Office', href: '/solutions/fractional-coo-founders-office/' },
    secondary: { label: 'See Managed Back Office', href: '/solutions/managed-back-office/' },
  },
  {
    id: 'controls-risk',
    label: 'Strengthen controls and manage risk',
    explanation:
      'Understand where money, stock and data are exposed, test whether controls work in practice, and track fixes until they are closed.',
    capabilities: ['assurance-specialised-advisory', 'finance-accounts', 'taxation-business-structuring'],
    lead: 'strategist',
    leadNote: 'Strategist leads; attest work is coordinated through qualified professionals.',
    next: { label: 'Explore Assurance & Specialised Advisory', href: '/capabilities/assurance-specialised-advisory/' },
    secondary: { label: 'Start with a Business Health Check', href: '/solutions/business-health-check/' },
  },
  {
    id: 'technology',
    label: 'Build software or implement technology',
    explanation:
      'Assess your systems, choose what to buy, build or integrate, and deliver an ERP, portal, product or automation that people actually adopt.',
    capabilities: ['technology-consulting', 'digital-product-project-management', 'saas-software-products'],
    lead: 'technologies',
    leadNote: 'Technologies leads; Strategist supports process, costing and controls design.',
    next: { label: 'See ERP Implementation & Process Redesign', href: '/solutions/erp-implementation-process-redesign/' },
    secondary: { label: 'Explore Technology Consulting', href: '/capabilities/technology-consulting/' },
  },
  {
    id: 'nonprofit-csr',
    label: 'Run a nonprofit or CSR programme',
    explanation:
      'Hire Smarkitals Strategist for professional services — governance, proposals, CSR programme design, partner assessment, monitoring and reporting.',
    capabilities: ['npo-services-management'],
    lead: 'strategist',
    leadNote: 'Strategist delivers NPO and CSR advisory and programme management as a commercial service.',
    next: { label: 'Explore CSR Programme Management', href: '/solutions/csr-programme-management/' },
    secondary: { label: 'Explore NPO Services & Management', href: '/capabilities/npo-services-management/' },
    foundation: {
      text: 'Looking to partner with or support a social impact programme instead? Mel Milap Foundation is a separately governed nonprofit and handles its own partnerships.',
      label: 'About Mel Milap Foundation',
      href: '/impact/mel-milap-foundation/',
      externalLabel: 'Visit Mel Milap Foundation',
      externalHref: 'https://www.melmilapfoundation.com/',
    },
  },
];

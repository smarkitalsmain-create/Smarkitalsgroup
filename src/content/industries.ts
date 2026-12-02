import type { Industry } from './types';

export const industries: Industry[] = [
  {
    slug: 'manufacturing-distribution',
    title: 'Manufacturing & Distribution',
    status: 'published',
    summary: 'Costing, inventory, working capital and ERP support for manufacturers, distributors and stockists.',
    homeProblem: 'Inventory ageing and customer-level margins hide where cash and profit are lost.',
    metaTitle: 'Manufacturing & Distribution Consulting | Costing, Inventory & ERP',
    metaDescription:
      'Help for manufacturers and distributors with product costing, inventory ageing, customer margins, working capital, procurement and ERP implementation.',
    intro:
      'Manufacturers and distributors run on thin margins and long cash cycles. Small errors in costing, stock or credit terms compound across thousands of transactions. We help you see true margins by product and customer, release cash tied up in stock and receivables, and put systems in place that keep it that way.',
    challenges: [
      { title: 'Inventory ageing', text: 'Slow-moving and obsolete stock ties up cash and warehouse space. We analyse ageing by SKU and location, reset reorder levels from consumption and plan liquidation.', solution: 'profitability-working-capital' },
      { title: 'Customer-level margins', text: 'Large customers often demand discounts, credit and frequent deliveries. We calculate contribution margin per customer after freight, schemes and credit cost so pricing reflects the cost to serve.', capability: 'finance-accounts' },
      { title: 'Product costing', text: 'Standard costs drift from reality as material prices and yields change. We build costing models linked to actual consumption and production data.', capability: 'finance-accounts' },
      { title: 'Procurement discipline', text: 'Purchases made without approval or visibility of stock inflate inventory. We design approval limits, vendor onboarding and reorder rules.', capability: 'business-operations' },
      { title: 'Systems that do not connect', text: 'Production, inventory and accounting in separate tools make month-end slow. We assess, select and implement ERP with costing and controls designed in.', solution: 'erp-implementation-process-redesign' },
      { title: 'Dealer and distributor channels', text: 'Channel partners need clear schemes, targets and credit rules. We design channel programmes and the reviews that run them.', capability: 'marketing-sales' },
    ],
    solutions: ['profitability-working-capital', 'erp-implementation-process-redesign', 'business-health-check', 'fractional-coo-founders-office'],
    capabilities: ['finance-accounts', 'business-operations', 'technology-consulting', 'assurance-specialised-advisory'],
  },
  {
    slug: 'd2c-ecommerce',
    title: 'D2C & E-commerce',
    status: 'published',
    summary: 'Storefronts, returns, settlement reconciliation and true product profitability for online brands.',
    homeProblem: 'Profit disappears after shipping, returns, discounts and marketplace fees.',
    metaTitle: 'D2C & E-commerce Consulting | Profitability, Returns & Reconciliation',
    metaDescription:
      'Help for D2C and e-commerce brands with storefront setup, order and returns workflows, marketplace settlement reconciliation and product profitability after shipping and returns.',
    intro:
      'Direct-to-consumer and marketplace brands see revenue in real time but profit weeks later, if at all. We connect storefront operations to finance so you know what each order, product and channel actually earns after every cost.',
    challenges: [
      { title: 'Profitability after shipping and returns', text: 'A product with healthy gross margin can lose money after shipping, return logistics, payment fees and discounts. We build SKU and channel contribution margins that include them.', solution: 'ecommerce-setup-operations' },
      { title: 'Marketplace settlement reconciliation', text: 'Payouts net off commissions, fees, penalties and returns. We reconcile settlements to orders and bank receipts every month.', capability: 'finance-accounts' },
      { title: 'Order and returns workflows', text: 'Returns handled ad hoc create stock and refund errors. We design workflows that capture return reasons, condition and restocking.', capability: 'saas-software-products' },
      { title: 'Storefront and platform choice', text: 'We set up storefronts, payments and shipping — on Merceton where it fits — and integrate them with finance.', capability: 'saas-software-products' },
      { title: 'Cash tied in inventory', text: 'Seasonal buying and many variants inflate stock. We plan purchases from sell-through and age inventory by variant.', solution: 'profitability-working-capital' },
    ],
    solutions: ['ecommerce-setup-operations', 'profitability-working-capital', 'business-launch-desk'],
    capabilities: ['saas-software-products', 'finance-accounts', 'marketing-sales', 'technology-consulting'],
  },
  {
    slug: 'professional-services',
    title: 'Professional Services',
    status: 'published',
    summary: 'Utilisation, billing, collections and partner reporting for consulting, design, legal-support and other service firms.',
    homeProblem: 'Unbilled hours and slow collections strain cash even when the team is fully booked.',
    metaTitle: 'Professional Services Firms | Billing, Collections & Operations',
    metaDescription:
      'Support for professional services firms with invoicing, collections, engagement profitability, partner reporting, HR operations and managed back-office services.',
    intro:
      'Service firms sell time and expertise, so their economics depend on how well time turns into invoices and invoices into cash. We help firms price engagements, bill promptly, collect on time and give partners clear reporting — while running the back office so professionals can focus on clients.',
    challenges: [
      { title: 'Billing delays', text: 'Work completed but not invoiced is a hidden loan to clients. We set up billing calendars tied to milestones and timesheets.', solution: 'managed-back-office' },
      { title: 'Collections', text: 'Receivables stretch as firms hesitate to follow up with clients. We run ageing reports and structured reminder routines.', capability: 'finance-accounts' },
      { title: 'Engagement profitability', text: 'Fixed-fee work often overruns. We report margin by engagement, client and service line.', capability: 'finance-accounts' },
      { title: 'Hiring and retention', text: 'Growth depends on hiring well. We design roles, scorecards and performance frameworks.', capability: 'human-resource-management' },
      { title: 'Pipeline visibility', text: 'Referral-led firms struggle to forecast. We set up CRM stages and pipeline reviews.', capability: 'marketing-sales' },
    ],
    solutions: ['managed-back-office', 'business-health-check', 'fractional-coo-founders-office'],
    capabilities: ['finance-accounts', 'human-resource-management', 'marketing-sales', 'business-operations'],
  },
  {
    slug: 'startups-saas',
    title: 'Startups & SaaS',
    status: 'published',
    summary: 'Finance, compliance, product delivery and operating rhythm for early-stage companies and software businesses.',
    homeProblem: 'Burn, runway and investor reporting outgrow spreadsheets before a finance hire is justified.',
    metaTitle: 'Startup & SaaS Support | Finance, Compliance & Product Delivery',
    metaDescription:
      'Support for startups and SaaS companies with bookkeeping, runway forecasting, investor readiness, compliance, MVP scoping and product delivery management.',
    intro:
      'Startups need investor-grade finance and disciplined product delivery long before they can hire a CFO or head of product. We provide those capabilities on a fractional basis, so founders can focus on customers and the team.',
    challenges: [
      { title: 'Runway and burn', text: 'Founders need to know how many months of cash remain under different hiring and revenue scenarios. We build forecasts updated from actuals.', capability: 'finance-accounts' },
      { title: 'Investor readiness', text: 'Due diligence exposes gaps in records, contracts and compliance. We prepare data rooms and fix gaps in advance.', capability: 'business-strategy' },
      { title: 'Compliance from day one', text: 'Missed filings create problems at funding time. We set up compliance calendars and coordinate with qualified professionals.', capability: 'taxation-business-structuring' },
      { title: 'MVP scope creep', text: 'Products launch late because scope grows. We define the MVP, roadmap and release criteria and manage delivery.', capability: 'digital-product-project-management' },
      { title: 'SaaS metrics', text: 'Recurring revenue, churn and customer acquisition cost need consistent definitions. We set them up in monthly reporting.', capability: 'finance-accounts' },
    ],
    solutions: ['business-launch-desk', 'managed-back-office', 'fractional-coo-founders-office'],
    capabilities: ['finance-accounts', 'digital-product-project-management', 'business-strategy', 'taxation-business-structuring'],
  },
  {
    slug: 'family-businesses',
    title: 'Family Businesses',
    status: 'published',
    summary: 'Roles, decision rights, reporting, succession preparation and family office records for business families.',
    homeProblem: 'Overlapping roles and informal decisions slow the business as the next generation joins.',
    metaTitle: 'Family Business Consulting | Governance, Roles & Succession',
    metaDescription:
      'Support for family businesses with management roles, decision rights, reporting, process ownership, succession preparation and family office records.',
    intro:
      'Family businesses combine long-term thinking with personal relationships that can make change difficult. We help families separate business decisions from family dynamics, professionalise management and prepare for succession — at a pace the family is comfortable with.',
    challenges: [
      { title: 'Overlapping roles', text: 'When several family members can approve the same decision, managers wait. We define roles and decision rights.', solution: 'family-business-professionalisation' },
      { title: 'Bringing in professional managers', text: 'Professionals leave when authority is unclear. We design structures that give them a clear remit.', capability: 'human-resource-management' },
      { title: 'Business and family finances', text: 'Personal and business records are mixed. We separate and organise them and report net worth clearly.', capability: 'wealth-family-office-support' },
      { title: 'Succession preparation', text: 'Leadership transitions need years of preparation. We plan roles, development and records for the family’s advisers.', solution: 'family-business-professionalisation' },
      { title: 'Independent assurance', text: 'Owners who no longer run every function need confidence in controls. We provide internal audit and controls reviews.', capability: 'assurance-specialised-advisory' },
    ],
    solutions: ['family-business-professionalisation', 'business-health-check', 'fractional-coo-founders-office'],
    capabilities: ['wealth-family-office-support', 'business-operations', 'assurance-specialised-advisory', 'human-resource-management'],
  },
  {
    slug: 'nonprofits-csr',
    title: 'Nonprofits & CSR',
    status: 'published',
    summary: 'Governance, fundraising, programme management and reporting for NGOs, foundations and corporate CSR teams.',
    homeProblem: 'Funders expect strong governance and outcome reporting from small teams.',
    metaTitle: 'Nonprofit & CSR Consulting | Governance, Programmes & Reporting',
    metaDescription:
      'Professional services for NGOs, foundations and corporate CSR teams: setup support, governance, grant proposals, CSR programme management, monitoring and donor reporting.',
    intro:
      'Nonprofits and CSR teams carry high expectations of accountability with limited administrative capacity. Smarkitals Strategist provides commercial professional services that strengthen governance, fundraising, programme delivery and reporting.',
    challenges: [
      { title: 'Governance and policies', text: 'Funders and regulators expect documented policies and board oversight. We draft policies and governance calendars.', capability: 'npo-services-management' },
      { title: 'Grant proposals', text: 'Good programmes lose funding to weak proposals. We prepare proposals with clear logframes and budgets.', capability: 'npo-services-management' },
      { title: 'CSR partner selection', text: 'CSR teams need confidence in implementing partners. We assess partners on governance, finance and delivery.', solution: 'csr-programme-management' },
      { title: 'Outcome measurement', text: 'Reports often list activities, not outcomes. We design indicators and data collection that show change over time.', capability: 'npo-services-management' },
      { title: 'Finance and compliance', text: 'Fund-wise accounting and utilisation reports require discipline. We set up and run NPO finance processes.', capability: 'finance-accounts' },
    ],
    solutions: ['csr-programme-management'],
    capabilities: ['npo-services-management', 'finance-accounts', 'assurance-specialised-advisory'],
    foundationNote: true,
  },
];

export const publishedIndustries = industries.filter((i) => i.status === 'published');
export const getIndustry = (slug: string) => industries.find((i) => i.slug === slug);

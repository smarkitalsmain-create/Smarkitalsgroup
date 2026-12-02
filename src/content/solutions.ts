import type { Solution } from './types';

/**
 * Solutions are engagements organised around an outcome. Scenarios are illustrative and must
 * stay labelled as such. Add client names, results or testimonials only with written approval.
 */
export const solutions: Solution[] = [
  {
    slug: 'business-health-check',
    title: 'Business Health Check',
    status: 'published',
    summary: 'A structured review of margins, cash flow, processes and controls that ends in a prioritised 90-day action plan.',
    metaTitle: 'Business Health Check | Margins, Cash Flow & Controls Review',
    metaDescription:
      'A four-to-six-week review of margins, cash flow, processes and controls for founders and MSMEs, ending in a prioritised 90-day action plan.',
    forWho: [
      'Founders who sense something is wrong but cannot pinpoint it',
      'MSMEs growing revenue without growing profit or cash',
      'New CEOs, partners or next-generation leaders who need an independent baseline',
    ],
    problem:
      'Revenue is up, but cash is tight, margins are unclear and the same operational problems recur. Without an independent, numbers-first review, management debates symptoms instead of fixing causes.',
    scope: [
      { title: 'Margins', text: 'Gross and contribution margin by product, customer and channel, and the cost drivers behind them.' },
      { title: 'Cash flow', text: 'Receivable, payable and inventory cycles, cash conversion and a short-term forecast.' },
      { title: 'Processes', text: 'Order-to-cash, procure-to-pay and month-end close walk-throughs to find delays and rework.' },
      { title: 'Controls', text: 'Approvals, access, segregation of duties and reconciliations in high-risk areas.' },
    ],
    deliverables: [
      'Health check report with findings ranked by financial impact',
      'Margin analysis by product, customer and channel',
      '13-week cash-flow forecast',
      'Process and control observations with root causes',
      'Prioritised 90-day action plan with owners and measures',
      'Leadership workshop to agree priorities',
    ],
    lead: 'strategist',
    steps: [
      { title: 'Kick-off and data request', text: 'We agree scope, interview leadership and collect ledgers, sales and inventory data.', duration: 'Week 1' },
      { title: 'Analysis and walk-throughs', text: 'We analyse margins and cash and walk through key processes with your team.', duration: 'Weeks 2–4' },
      { title: 'Findings and priorities', text: 'We present findings and agree the 90-day plan in a leadership workshop.', duration: 'Weeks 5–6' },
      { title: 'Optional follow-through', text: 'We support implementation through a monthly review of the action plan.', duration: '90 days' },
    ],
    scenario: {
      title: 'Illustrative scenario',
      text: 'A regional distributor with rising sales finds that a fifth of its SKUs and two of its largest customers are loss-making after freight and credit costs. The 90-day plan reprices those accounts, tightens credit terms and clears slow-moving stock. This is an example of the kind of finding a health check produces, not a description of a specific client.',
    },
    capabilities: ['finance-accounts', 'business-operations', 'assurance-specialised-advisory'],
    industries: ['manufacturing-distribution', 'family-businesses', 'professional-services'],
    faqs: [
      { q: 'How much of our team’s time does it take?', a: 'Expect a few hours a week from the owner and finance lead, plus walk-through sessions of one to two hours with process owners.' },
      { q: 'What if we find problems we cannot fix ourselves?', a: 'The 90-day plan names the owner for each action. Where your team needs support, we can propose a follow-on engagement — but there is no obligation.' },
    ],
    homepage: { order: 1, blurb: 'For founders who want an independent view of margins, cash, processes and controls — and a 90-day plan to act on it.' },
  },
  {
    slug: 'business-launch-desk',
    title: 'Business Launch Desk',
    status: 'published',
    summary: 'Feasibility, setup coordination, pricing, an initial budget, operating systems and a launch plan for a new business or business line.',
    metaTitle: 'Business Launch Desk | Feasibility, Setup & Launch Plan',
    metaDescription:
      'Launch a new business, location or product line with feasibility, entity setup coordination, pricing, an initial budget, operating systems and a launch plan.',
    forWho: [
      'First-time founders turning an idea into a business',
      'Established businesses launching a new product line, brand or location',
      'Family businesses creating a new venture for the next generation',
    ],
    problem:
      'Launching involves dozens of decisions across legal, tax, pricing, people, systems and marketing. Founders end up coordinating many advisers and still discover gaps after going live.',
    scope: [
      { title: 'Feasibility', text: 'Market sizing, competitor review and financial feasibility with a go / no-go recommendation.' },
      { title: 'Setup coordination', text: 'Entity choice, registrations, bank accounts and compliance calendar, coordinated with qualified professionals.' },
      { title: 'Pricing and budget', text: 'Pricing architecture, unit economics and a first-year operating budget.' },
      { title: 'Operating systems', text: 'Accounting, invoicing, CRM, HR and, where relevant, e-commerce or ERP set up for day one.' },
      { title: 'Launch plan', text: 'Go-to-market plan, hiring plan and a week-by-week launch calendar.' },
    ],
    deliverables: [
      'Feasibility report and financial model',
      'Entity setup and registration checklist with status',
      'Pricing architecture and unit economics',
      'First-year budget and cash-flow forecast',
      'Configured core systems and SOPs for launch',
      'Launch plan with owners, milestones and budget',
    ],
    lead: 'strategist',
    support: { entity: 'technologies', role: 'Sets up storefronts, product software or core systems where the launch needs them.' },
    steps: [
      { title: 'Validate', text: 'We test the opportunity and agree the business model.', duration: '2–4 weeks' },
      { title: 'Set up', text: 'We coordinate entity, registrations, banking and compliance.', duration: '2–6 weeks' },
      { title: 'Build the base', text: 'We price, budget and set up systems and processes.', duration: '3–6 weeks' },
      { title: 'Launch', text: 'We run the launch plan with you and review the first months.', duration: '1–3 months' },
    ],
    diagram: [
      { phase: 'Validate', summary: 'Is this worth launching?', strategist: 'Market research, feasibility model, go / no-go recommendation' },
      { phase: 'Set up', summary: 'Legal and financial foundations', strategist: 'Entity choice, registrations coordination, compliance calendar, bank setup' },
      { phase: 'Build the base', summary: 'Pricing, budget and systems', strategist: 'Pricing, budget, SOPs, HR and finance processes', technologies: 'Storefront, product software or core system setup where required' },
      { phase: 'Launch', summary: 'Go live and learn', strategist: 'Go-to-market plan, launch calendar, first-month reviews', technologies: 'Launch support and fixes for systems in scope' },
    ],
    scenario: {
      title: 'Illustrative scenario',
      text: 'A food manufacturer wants to launch a direct-to-consumer brand. The Launch Desk tests demand and unit economics after shipping, coordinates a separate entity, prices the range and sets up an online store and order workflow before a staged city-by-city launch. This is an illustrative example only.',
    },
    capabilities: ['business-strategy', 'taxation-business-structuring', 'marketing-sales', 'saas-software-products'],
    industries: ['startups-saas', 'd2c-ecommerce', 'family-businesses'],
    faqs: [
      { q: 'Can we use the Launch Desk for only part of the work?', a: 'Yes. Some clients start with feasibility only; others already have a validated idea and need setup, pricing and systems.' },
      { q: 'Who handles registrations?', a: 'We coordinate registrations and prepare the documentation. Filings that require a qualified professional are made by one, and we name that role upfront.' },
    ],
    homepage: { order: 3, blurb: 'For founders and established businesses launching something new — from feasibility to a configured, ready-to-run operation.' },
  },
  {
    slug: 'managed-back-office',
    title: 'Managed Back Office',
    status: 'published',
    summary: 'Recurring bookkeeping, invoicing, collections tracking, payroll coordination and management reporting run by our team.',
    metaTitle: 'Managed Back Office | Bookkeeping, Invoicing, Payroll & MIS',
    metaDescription:
      'Outsourced back-office operations for growing businesses: bookkeeping, invoicing, collections tracking, payroll coordination and monthly management reporting.',
    forWho: [
      'Businesses with 10–200 people and no dedicated finance or HR team',
      'Founders spending evenings on invoices, follow-ups and salary sheets',
      'Companies whose back office depends on one long-serving employee',
    ],
    problem:
      'Back-office work is essential but rarely anyone’s priority. Invoices go out late, collections are followed up when cash runs short, payroll inputs are checked at the last minute and management sees numbers weeks after month-end.',
    scope: [
      { title: 'Bookkeeping', text: 'Daily or weekly recording, bank and ledger reconciliations, and month-end close.' },
      { title: 'Invoicing', text: 'Raising invoices from approved orders or contracts, with correct tax treatment.' },
      { title: 'Collections tracking', text: 'Receivable ageing, reminder schedules and a weekly collections report.' },
      { title: 'Payroll coordination', text: 'Attendance and leave inputs, salary changes and data for your payroll processor.' },
      { title: 'Management reporting', text: 'A monthly MIS pack with commentary by a fixed working day.' },
    ],
    deliverables: [
      'Written service calendar with daily, weekly and monthly tasks',
      'Monthly closed books and reconciliation file',
      'Weekly receivable ageing and collections report',
      'Monthly payroll input pack',
      'Monthly MIS pack with commentary',
      'Quarterly service review',
    ],
    lead: 'strategist',
    steps: [
      { title: 'Transition', text: 'We document current processes, access and open items, and agree the service calendar.', duration: '2–4 weeks' },
      { title: 'Stabilise', text: 'We clean up backlogs and run the first cycles alongside your team.', duration: '1–2 months' },
      { title: 'Run', text: 'We operate the back office to the agreed calendar and service levels.', duration: 'Ongoing' },
      { title: 'Review', text: 'We review performance quarterly and adjust scope as you grow.', duration: 'Quarterly' },
    ],
    scenario: {
      title: 'Illustrative scenario',
      text: 'A 60-person professional services firm moves invoicing, collections follow-up and monthly reporting to a managed back office. The partners receive the MIS by the seventh working day and a weekly list of overdue accounts. This scenario is illustrative.',
    },
    capabilities: ['finance-accounts', 'human-resource-management', 'business-operations'],
    industries: ['professional-services', 'manufacturing-distribution', 'startups-saas'],
    faqs: [
      { q: 'Do we need to change our accounting software?', a: 'Usually not. We work in your existing system if it is adequate and recommend changes only where it limits the service.' },
      { q: 'Who approves payments?', a: 'You do. Payment approvals and bank authorisations stay with your designated signatories; we prepare the payment lists and supporting documents.' },
    ],
    homepage: { order: 2, blurb: 'For growing businesses that want books, invoicing, collections, payroll inputs and MIS run to a calendar.' },
  },
  {
    slug: 'fractional-coo-founders-office',
    title: 'Fractional COO & Founder’s Office',
    status: 'published',
    summary: 'Senior operating capacity for execution reviews, project ownership, operating dashboards and decision tracking.',
    metaTitle: 'Fractional COO & Founder’s Office | Execution & Operating Rhythm',
    metaDescription:
      'Part-time senior operating support for founders: execution reviews, project ownership, operating dashboards and decision tracking from Smarkitals Strategist.',
    forWho: [
      'Founders who are the bottleneck for approvals and follow-ups',
      'Businesses between 20 and 300 people without a full-time COO',
      'Leadership teams that meet often but rarely close decisions',
    ],
    problem:
      'The founder holds the plan, the priorities and the follow-ups. Meetings produce updates but not decisions, projects drift without an owner and nobody sees the operating numbers in one place.',
    scope: [
      { title: 'Execution reviews', text: 'A weekly and monthly review rhythm with standard agendas and pre-reads.' },
      { title: 'Project ownership', text: 'Owning priority cross-functional projects from charter to closure.' },
      { title: 'Operating dashboards', text: 'A small set of metrics per function, reviewed against targets.' },
      { title: 'Decision tracking', text: 'A decision and action log that records who agreed what, by when.' },
    ],
    deliverables: [
      'Management operating calendar',
      'Weekly operating dashboard',
      'Decision and action log',
      'Project charters and status reports for priority initiatives',
      'Quarterly priorities document',
      'Monthly note to the founder on risks and open decisions',
    ],
    lead: 'strategist',
    steps: [
      { title: 'Listen', text: 'We meet leaders, review current priorities and agree the remit.', duration: '2 weeks' },
      { title: 'Set the rhythm', text: 'We install reviews, dashboards and the decision log.', duration: '4–6 weeks' },
      { title: 'Drive', text: 'We own priority projects and follow through on decisions.', duration: 'Ongoing' },
      { title: 'Transition', text: 'When ready, we help hire and hand over to a full-time operations leader.', duration: 'As agreed' },
    ],
    scenario: {
      title: 'Illustrative scenario',
      text: 'A founder running a 120-person manufacturing business spends most of each week resolving escalations. A Founder’s Office introduces a Monday operating review, a ten-metric dashboard and a decision log, and takes ownership of a delayed warehouse move. This is an illustrative example.',
    },
    capabilities: ['business-operations', 'human-resource-management', 'finance-accounts'],
    industries: ['manufacturing-distribution', 'family-businesses', 'startups-saas'],
    faqs: [
      { q: 'Is the fractional COO an employee?', a: 'No. The service is provided by Smarkitals Strategist LLP under an engagement contract with a defined remit, time commitment and reporting line.' },
    ],
  },
  {
    slug: 'profitability-working-capital',
    title: 'Profitability & Working Capital Improvement',
    status: 'published',
    summary: 'Product and customer margins, receivables, inventory ageing, procurement and cash-flow planning to release cash and protect profit.',
    metaTitle: 'Profitability & Working Capital Improvement | Margins & Cash',
    metaDescription:
      'Improve profit and release cash with product and customer margin analysis, receivables management, inventory ageing, procurement review and cash-flow planning.',
    forWho: [
      'Manufacturers and distributors with growing inventory and receivables',
      'D2C and retail brands whose profit disappears after discounts, shipping and returns',
      'Businesses dependent on working-capital limits from banks',
    ],
    problem:
      'Profit on paper does not become cash. Customers pay late, stock piles up in slow-moving items, buyers place orders without visibility of consumption, and pricing ignores the real cost to serve.',
    scope: [
      { title: 'Product and customer margins', text: 'Contribution margin after discounts, freight, returns and credit cost, by SKU and customer.' },
      { title: 'Receivables', text: 'Ageing, credit terms, collection routines and customer credit limits.' },
      { title: 'Inventory ageing', text: 'Slow and non-moving stock, reorder levels and liquidation options.' },
      { title: 'Procurement', text: 'Supplier terms, purchase approvals and order quantities against consumption.' },
      { title: 'Cash-flow planning', text: 'A rolling 13-week forecast and working-capital targets.' },
    ],
    deliverables: [
      'Margin waterfall by product, customer and channel',
      'Receivable ageing analysis and collections playbook',
      'Inventory ageing report and liquidation plan',
      'Procurement and reorder policy',
      '13-week cash-flow forecast',
      'Working-capital targets and monthly dashboard',
    ],
    lead: 'strategist',
    steps: [
      { title: 'Measure', text: 'We build margin, ageing and cash baselines from your data.', duration: '2–3 weeks' },
      { title: 'Prioritise', text: 'We identify the largest profit and cash levers and agree targets.', duration: '1–2 weeks' },
      { title: 'Act', text: 'We implement pricing, credit, inventory and procurement changes with your team.', duration: '2–4 months' },
      { title: 'Sustain', text: 'We track working-capital days and margin monthly.', duration: 'Ongoing' },
    ],
    scenario: {
      title: 'Illustrative scenario',
      text: 'A components distributor carries stock worth several months of sales, a large share of it older than a year. Reorder levels are reset from actual consumption, ageing stock is liquidated in a planned sequence and credit limits are enforced for the slowest-paying accounts. This scenario is illustrative.',
    },
    capabilities: ['finance-accounts', 'business-operations', 'marketing-sales'],
    industries: ['manufacturing-distribution', 'd2c-ecommerce'],
    faqs: [
      { q: 'What data do you need?', a: 'Sales and purchase registers, ledgers, inventory movement data and customer and supplier terms. We work with exports from your existing systems.' },
    ],
  },
  {
    slug: 'erp-implementation-process-redesign',
    title: 'ERP Implementation & Process Redesign',
    status: 'published',
    summary: 'Requirements, process mapping, architecture, migration, implementation, training and adoption — with business processes, costing and controls designed in.',
    metaTitle: 'ERP Implementation & Process Redesign | Requirements to Adoption',
    metaDescription:
      'ERP implementation led by Smarkitals Technologies with process, costing and controls support from Smarkitals Strategist: requirements, architecture, migration, training and adoption.',
    forWho: [
      'MSMEs moving from accounting software and spreadsheets to an ERP',
      'Manufacturers that need costing, production and inventory in one system',
      'Organisations recovering from an ERP rollout that was not adopted',
    ],
    problem:
      'ERP projects often automate today’s problems. Requirements are collected without agreeing future processes, costing and controls are configured late, data is migrated without cleaning and users are trained on screens rather than on their jobs.',
    scope: [
      { title: 'Requirements and process mapping', text: 'Future-state processes agreed with process owners before configuration begins.' },
      { title: 'Architecture', text: 'Modules, integrations, data ownership and customisation rules.' },
      { title: 'Costing and controls design', text: 'Costing method, approval workflows, access roles and segregation of duties.' },
      { title: 'Migration and implementation', text: 'Data cleansing, trial loads, configuration, testing and cut-over.' },
      { title: 'Training and adoption', text: 'Role-based training, go-live support and usage tracking.' },
    ],
    deliverables: [
      'Future-state process maps and requirements document',
      'ERP implementation roadmap',
      'Solution architecture and integration design',
      'Product costing model and control matrix for the ERP',
      'Data migration plan and reconciliation sign-off',
      'Training material, go-live checklist and adoption dashboard',
    ],
    lead: 'technologies',
    support: { entity: 'strategist', role: 'Designs business processes, costing and controls, and leads change management with process owners.' },
    steps: [
      { title: 'Discover', text: 'Joint team maps processes, requirements and data.', duration: '3–6 weeks' },
      { title: 'Design', text: 'Architecture, costing, controls and configuration design are agreed.', duration: '3–6 weeks' },
      { title: 'Build and test', text: 'Configuration, integrations, migration rehearsals and user acceptance testing.', duration: '2–6 months' },
      { title: 'Go live and adopt', text: 'Cut-over, hypercare and adoption tracking.', duration: '1–3 months' },
    ],
    diagram: [
      { phase: 'Discover', summary: 'Agree how the business should work', strategist: 'Process mapping workshops, pain points, policy decisions', technologies: 'Requirements capture, system inventory, data assessment' },
      { phase: 'Design', summary: 'Decide what the ERP will do', strategist: 'Costing method, approval limits, control matrix', technologies: 'Architecture, module scope, integration design, vendor selection' },
      { phase: 'Build and test', summary: 'Configure, migrate and prove it works', strategist: 'Test scenarios from real transactions, migration reconciliation sign-off', technologies: 'Configuration, integrations, data migration, test management' },
      { phase: 'Go live and adopt', summary: 'Run the business on the new system', strategist: 'SOP updates, first month-end close on the ERP, control testing', technologies: 'Cut-over, hypercare support, training, adoption dashboard' },
    ],
    scenario: {
      title: 'Illustrative scenario',
      text: 'A manufacturer with three plants replaces separate accounting and inventory tools with an ERP. Process owners agree a standard purchase-to-pay flow and a costing method before configuration, and the first month-end close on the new system is run jointly by finance and the implementation team. This is an illustrative example.',
    },
    capabilities: ['technology-consulting', 'business-operations', 'finance-accounts', 'digital-product-project-management'],
    industries: ['manufacturing-distribution', 'family-businesses'],
    faqs: [
      { q: 'Which company do we contract with?', a: 'Smarkitals Technologies India Pvt. Ltd. leads ERP delivery. Where process, costing and controls work is in scope, Smarkitals Strategist LLP contracts for that part, and both teams work to one plan.' },
      { q: 'Do you recommend a specific ERP?', a: 'We recommend based on your requirements and budget after a structured evaluation. We disclose any group interest in a product we recommend.' },
    ],
    homepage: { order: 4, blurb: 'For businesses moving to an ERP — with processes, costing and controls designed before configuration starts.' },
  },
  {
    slug: 'ecommerce-setup-operations',
    title: 'E-commerce Setup & Operations',
    status: 'published',
    summary: 'Storefront setup, order and returns workflows, marketplace settlement reconciliation and product profitability.',
    metaTitle: 'E-commerce Setup & Operations | Storefronts, Returns & Reconciliation',
    metaDescription:
      'Set up and run e-commerce with storefronts, order and returns workflows, marketplace settlement reconciliation and product profitability analysis. Merceton where suitable.',
    forWho: [
      'D2C brands launching or replatforming their own store',
      'Manufacturers and distributors adding online channels',
      'Brands selling on marketplaces without clear settlement reconciliation',
    ],
    problem:
      'Online sales look healthy until shipping, returns, marketplace fees and discounts are counted. Orders, returns and settlements live in different tools, so finance cannot reconcile them and nobody knows which products truly make money.',
    scope: [
      { title: 'Storefront setup', text: 'Catalogue, pricing, tax, payment and shipping configuration — on Merceton where it fits.' },
      { title: 'Order and returns workflows', text: 'Order routing, fulfilment, return reasons, refunds and restocking rules.' },
      { title: 'Marketplace settlement reconciliation', text: 'Matching orders, fees, returns and payouts to bank receipts.' },
      { title: 'Product profitability', text: 'Contribution margin per SKU and channel after shipping, returns and fees.' },
    ],
    deliverables: [
      'Configured storefront and order workflow',
      'Returns policy and returns workflow',
      'Monthly settlement reconciliation',
      'SKU and channel profitability report',
      'E-commerce operations SOPs',
    ],
    lead: 'technologies',
    support: { entity: 'strategist', role: 'Runs settlement reconciliation, product profitability analysis and finance processes.' },
    steps: [
      { title: 'Plan', text: 'We define channels, catalogue, workflows and reporting needs.', duration: '1–2 weeks' },
      { title: 'Set up', text: 'We configure the storefront, payments, shipping and workflows.', duration: '2–6 weeks' },
      { title: 'Reconcile', text: 'We set up settlement reconciliation and profitability reporting.', duration: '2–4 weeks' },
      { title: 'Operate and improve', text: 'We run or support operations and review profitability monthly.', duration: 'Ongoing' },
    ],
    diagram: [
      { phase: 'Plan', summary: 'Channels and requirements', strategist: 'Channel economics, pricing and target margins', technologies: 'Platform fit check, catalogue and workflow requirements' },
      { phase: 'Set up', summary: 'Store and workflows', technologies: 'Storefront, payments, shipping, order and returns workflows' },
      { phase: 'Reconcile', summary: 'Money in matches orders out', strategist: 'Settlement reconciliation process and SKU profitability model', technologies: 'Order, invoice and ledger data exports for reconciliation' },
      { phase: 'Operate', summary: 'Run and improve', strategist: 'Monthly profitability review and finance close', technologies: 'Platform support and workflow improvements' },
    ],
    scenario: {
      title: 'Illustrative scenario',
      text: 'A personal-care brand selling on its own site and two marketplaces finds that one bestseller loses money after return rates and fees. Settlement reconciliation is set up monthly, the product’s pack size and price are revised and the returns workflow captures reasons for every return. This is an illustrative example.',
    },
    capabilities: ['saas-software-products', 'technology-consulting', 'finance-accounts'],
    industries: ['d2c-ecommerce', 'manufacturing-distribution'],
    faqs: [
      { q: 'Do we have to use Merceton?', a: 'No. We recommend Merceton where its storefront, order, invoicing and ledger features fit your needs. Where another platform fits better, we work with it.' },
    ],
  },
  {
    slug: 'csr-programme-management',
    title: 'CSR Programme Management',
    status: 'published',
    summary: 'Programme design, partner assessment, budgets, monitoring and reporting for corporate CSR teams and foundations.',
    metaTitle: 'CSR Programme Management | Design, Partner Assessment & Reporting',
    metaDescription:
      'CSR programme management from Smarkitals Strategist LLP: programme design, implementing-partner assessment, budgets, monitoring and reporting for corporate CSR teams.',
    forWho: [
      'Companies with a CSR obligation and a small internal team',
      'CSR committees that need better partner due diligence and reporting',
      'Corporate foundations seeking an outsourced programme management office',
    ],
    problem:
      'CSR budgets are approved annually, but programme design, partner selection and monitoring are often rushed. The result is fragmented projects, weak evidence of outcomes and reports that satisfy compliance but not the board.',
    scope: [
      { title: 'Programme design', text: 'Focus areas, theory of change, target groups and outcome indicators aligned with your CSR policy.' },
      { title: 'Partner assessment', text: 'Shortlisting and due diligence of implementing partners on governance, finance and delivery.' },
      { title: 'Budgets and fund flow', text: 'Programme budgets, disbursement schedules tied to milestones and utilisation tracking.' },
      { title: 'Monitoring', text: 'Field visits, data collection and quarterly progress reviews.' },
      { title: 'Reporting', text: 'Board and committee reports with outputs, outcomes and spend for each reporting period.' },
    ],
    deliverables: [
      'CSR programme design document',
      'Partner assessment reports',
      'Programme budget and disbursement schedule',
      'Monitoring and evaluation framework',
      'Quarterly monitoring reports',
      'Annual CSR committee report',
    ],
    lead: 'strategist',
    steps: [
      { title: 'Design', text: 'We align on focus areas, outcomes and budget with the CSR committee.', duration: '3–5 weeks' },
      { title: 'Select partners', text: 'We assess partners and prepare agreements and milestones.', duration: '3–6 weeks' },
      { title: 'Monitor', text: 'We track activities, spend and outcomes through the year.', duration: 'Programme period' },
      { title: 'Report', text: 'We prepare committee and board reports for each reporting period.', duration: 'Quarterly / annual' },
    ],
    scenario: {
      title: 'Illustrative scenario',
      text: 'A mid-sized manufacturer consolidates several small CSR grants into one education programme near its plants, selects two implementing partners after due diligence and reports attendance and learning outcomes to its CSR committee each quarter. This is an illustrative example.',
    },
    capabilities: ['npo-services-management', 'assurance-specialised-advisory', 'finance-accounts'],
    industries: ['nonprofits-csr'],
    faqs: [
      { q: 'Can we fund Mel Milap Foundation through this engagement?', a: 'This is a commercial advisory engagement with Smarkitals Strategist. Mel Milap Foundation is a separately governed nonprofit and handles its own partnerships. If you want to explore a partnership with the Foundation, please visit its official website.' },
      { q: 'Will you recommend implementing partners?', a: 'We assess partners against criteria agreed with your committee and disclose any relationship between a shortlisted partner and Smarkitals Group.' },
    ],
    foundationNote: true,
  },
  {
    slug: 'family-business-professionalisation',
    title: 'Family Business Professionalisation',
    status: 'published',
    summary: 'Management roles, decision rights, reporting, process ownership and succession preparation for business families.',
    metaTitle: 'Family Business Professionalisation | Roles, Governance & Succession',
    metaDescription:
      'Help for family businesses to define management roles, decision rights, reporting, process ownership and succession preparation, from Smarkitals Strategist.',
    forWho: [
      'Family businesses with two generations or several branches working together',
      'Promoters bringing in professional managers for the first time',
      'Families preparing a transition of leadership',
    ],
    problem:
      'Family and business decisions are intertwined. Roles overlap, decisions depend on who is in the room, professional managers lack authority and the next generation is unsure what they will own or run.',
    scope: [
      { title: 'Management roles', text: 'Clear roles for family members and professional managers, with responsibilities and reporting lines.' },
      { title: 'Decision rights', text: 'Who decides, approves and is consulted on spending, hiring, pricing and investments.' },
      { title: 'Reporting', text: 'Monthly management reporting that all family stakeholders see in the same form.' },
      { title: 'Process ownership', text: 'Named owners and documented processes for core functions.' },
      { title: 'Succession preparation', text: 'Leadership transition plans and organised records for the family’s legal and tax advisers.' },
    ],
    deliverables: [
      'Organisation structure and role charters',
      'Decision-rights matrix and approval limits',
      'Monthly management reporting pack',
      'Process ownership map and core SOPs',
      'Succession readiness plan',
      'Family and management forum calendar',
    ],
    lead: 'strategist',
    steps: [
      { title: 'Listen', text: 'Confidential conversations with family members and key managers.', duration: '2–4 weeks' },
      { title: 'Design', text: 'Roles, decision rights and reporting are drafted and discussed.', duration: '3–6 weeks' },
      { title: 'Agree', text: 'Family and management forums agree and adopt the new structure.', duration: '2–4 weeks' },
      { title: 'Embed', text: 'We support the first review cycles and refine as needed.', duration: '3–6 months' },
    ],
    scenario: {
      title: 'Illustrative scenario',
      text: 'Two brothers and their children run a textile business together. Roles are rewritten so each family member owns a function, approval limits are written down, a professional finance head is hired and a monthly review gives every family member the same numbers. This is an illustrative example.',
    },
    capabilities: ['business-operations', 'human-resource-management', 'wealth-family-office-support', 'finance-accounts'],
    industries: ['family-businesses', 'manufacturing-distribution'],
    faqs: [
      { q: 'Do you draft family constitutions or wills?', a: 'We facilitate the business discussions and prepare the operating structures. Legal documents such as family constitutions, wills and trust deeds are drafted by the family’s qualified legal advisers, with whom we coordinate.' },
    ],
  },
];

export const publishedSolutions = solutions.filter((s) => s.status === 'published');
export const getSolution = (slug: string) => solutions.find((s) => s.slug === slug);
export const homepageSolutions = publishedSolutions
  .filter((s) => s.homepage)
  .sort((a, b) => (a.homepage!.order - b.homepage!.order));

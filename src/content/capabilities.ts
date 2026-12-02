import type { Capability } from './types';

/**
 * The 12 core capability domains. Edit copy here; pages, cards, menus, the finder,
 * the inquiry form options and the sitemap all read from this file.
 */
export const capabilities: Capability[] = [
  // ───────────────────────────── Smarkitals Strategist LLP ─────────────────────────────
  {
    slug: 'finance-accounts',
    number: 1,
    entity: 'strategist',
    title: 'Finance & Accounts',
    status: 'published',
    summary:
      'Current books, a reliable month-end close and the reports and forecasts founders need to make decisions.',
    highlights: ['Bookkeeping & month-end close', 'Cash-flow forecasting', 'Costing & margin analysis', 'Fractional CFO support'],
    metaTitle: 'Finance & Accounts Services | Bookkeeping, MIS & Fractional CFO',
    metaDescription:
      'Bookkeeping, reconciliations, month-end close, management reporting, cash-flow forecasting, costing and fractional CFO support from Smarkitals Strategist LLP.',
    intro:
      'Most growing businesses do not lack financial data. They lack books that are closed on time, numbers they trust and a clear view of cash for the next quarter. Our finance team sets up and runs that discipline — either alongside your accountant or as your outsourced finance function.',
    audience: [
      'Founders and MSME owners who see the P&L only once a year, at tax time',
      'Businesses that have outgrown a part-time accountant',
      'Companies preparing for a bank loan, investor conversation or audit',
      'Management teams that need product, customer or branch-level margins',
    ],
    triggers: [
      'Bank balance and book balance do not agree, and nobody can say why',
      'Month-end takes three weeks, or does not happen at all',
      'Sales are growing but cash is always tight',
      'A lender or investor has asked for monthly MIS and a forecast',
      'Pricing decisions are made without a costing model',
    ],
    work: [
      { title: 'Bookkeeping and reconciliations', text: 'Recording transactions in your accounting system, reconciling bank, cash, GST and vendor or customer ledgers, and clearing old suspense entries.' },
      { title: 'Month-end close', text: 'A written close calendar with owners and cut-off dates, accruals and provisions, inter-company entries and a checklist that the same team can run every month.' },
      { title: 'Management reporting', text: 'A monthly MIS pack built around the decisions you actually take — revenue by segment, gross margin, overheads, receivables, payables and cash.' },
      { title: 'Budgeting and forecasting', text: 'An annual budget with monthly phasing, and a rolling 13-week cash-flow forecast that is updated weekly from actual bank movements.' },
      { title: 'Working capital, costing and margins', text: 'Receivable and inventory ageing, payment-term analysis, product and customer costing, and contribution margin by channel.' },
      { title: 'Outsourced finance and fractional CFO', text: 'A recurring finance function run by our team, with a senior finance lead available for board, lender and investor conversations.' },
    ],
    deliverables: [
      { title: 'Month-end close checklist', text: 'Every task, owner and deadline needed to close the books by a fixed working day.' },
      { title: 'Monthly MIS pack', text: 'A standard management report with commentary on variances and actions.' },
      { title: '13-week cash-flow forecast', text: 'A weekly view of receipts, payments and minimum cash, with the assumptions written down.' },
      { title: 'Product costing model', text: 'Material, labour, overhead and channel costs per SKU or service line, linked to pricing.' },
      { title: 'Annual budget', text: 'Revenue, cost and capital budget phased by month, with owners for each line.' },
      { title: 'Working-capital dashboard', text: 'Receivable, payable and inventory days tracked against targets.' },
    ],
    steps: [
      { title: 'Diagnose', text: 'We review your accounting system, last close, open reconciliations and the reports management uses today.', duration: '1–2 weeks' },
      { title: 'Clean up', text: 'We bring books current, clear reconciliation gaps and agree the chart of accounts and reporting structure.', duration: '2–6 weeks' },
      { title: 'Set the rhythm', text: 'We install the close calendar, MIS template and cash forecast and run the first cycles with your team.', duration: '1–2 months' },
      { title: 'Run or hand over', text: 'We either continue as your managed finance team or train your staff to run the process.', duration: 'Ongoing' },
    ],
    related: ['taxation-business-structuring', 'assurance-specialised-advisory', 'business-operations'],
    solutions: ['managed-back-office', 'profitability-working-capital', 'business-health-check'],
    faqs: [
      { q: 'Do you replace our chartered accountant?', a: 'No. We usually work alongside your CA or statutory auditor. We keep the books, reports and working papers in order so that statutory work is faster and better documented.' },
      { q: 'Which accounting software do you work with?', a: 'We work with the system you already use where it is fit for purpose, including common Indian accounting packages and ERP finance modules. If the system is the bottleneck, our technology colleagues can assess alternatives.' },
      { q: 'Can we start with only a cash-flow forecast?', a: 'Yes. A 13-week cash-flow forecast is a common first piece of work and usually takes two to three weeks to set up from your bank and ledger data.' },
    ],
  },
  {
    slug: 'taxation-business-structuring',
    number: 2,
    entity: 'strategist',
    title: 'Taxation & Business Structuring',
    status: 'published',
    summary:
      'Organised income tax, GST and TDS compliance, the right entity structure, and documentation that stands up when questions arrive.',
    highlights: ['GST, TDS & income tax support', 'Entity setup & restructuring', 'Compliance calendars', 'Notice documentation'],
    metaTitle: 'Taxation & Business Structuring | GST, TDS & Entity Setup Support',
    metaDescription:
      'Income tax, GST and TDS compliance support, entity setup, group restructuring and compliance calendars from Smarkitals Strategist LLP, coordinated with qualified professionals.',
    intro:
      'Tax problems in growing businesses are rarely about the law itself. They come from missed due dates, mismatched GST credits, undocumented transactions and entity structures chosen in a hurry. We organise the compliance work, prepare the documentation and help you choose structures that suit the next stage of the business.',
    audience: [
      'Founders setting up a new company, LLP or partnership',
      'Businesses with multiple GST registrations or entities',
      'Groups planning a reorganisation, merger of entities or new subsidiary',
      'Finance teams handling tax notices without organised records',
    ],
    triggers: [
      'GST input credit in the books does not match the returns',
      'TDS defaults or late-filing fees keep appearing',
      'A tax notice has arrived and the supporting documents are scattered',
      'You are adding a new business line, partner or investor and need the right entity',
      'Several entities share costs with no clear inter-company arrangement',
    ],
    work: [
      { title: 'Compliance support', text: 'Data preparation, reconciliations and working papers for income tax, GST and TDS filings, prepared to the timelines your filing professional needs.' },
      { title: 'Compliance calendar', text: 'A single calendar of statutory due dates across entities and registrations, with owners and reminders.' },
      { title: 'Entity setup', text: 'Comparison of company, LLP and other structures for your situation, and coordination of incorporation, registrations and bank accounts.' },
      { title: 'Group restructuring', text: 'Mapping current entities, flows and agreements, and preparing options for simplifying or reorganising the group.' },
      { title: 'Transaction tax planning', text: 'Working with qualified tax professionals to plan the tax treatment of acquisitions, asset transfers, new investors or business sales.' },
      { title: 'Notice documentation', text: 'Collating and indexing the documents, reconciliations and explanations needed to respond to a notice through your authorised representative.' },
    ],
    deliverables: [
      { title: 'Statutory compliance calendar', text: 'Every due date by entity and registration, with owners and evidence of filing.' },
      { title: 'GST reconciliation workbook', text: 'Books versus returns versus supplier filings, with differences listed and resolved.' },
      { title: 'Entity structure options paper', text: 'Options compared on liability, tax, compliance load, funding and exit.' },
      { title: 'Group structure chart', text: 'Entities, ownership as documented, inter-company flows and agreements on one page.' },
      { title: 'Notice response file', text: 'An indexed evidence pack prepared for your representative.' },
    ],
    steps: [
      { title: 'Review', text: 'We list registrations, filings, open notices and known gaps for each entity.', duration: '1–2 weeks' },
      { title: 'Regularise', text: 'We reconcile records, prepare pending working papers and agree priorities with your filing professional.', duration: '2–6 weeks' },
      { title: 'Structure', text: 'Where needed, we prepare structure options and coordinate implementation with qualified professionals.', duration: 'As required' },
      { title: 'Maintain', text: 'We run the compliance calendar and monthly reconciliations as part of a recurring engagement.', duration: 'Ongoing' },
    ],
    related: ['finance-accounts', 'business-strategy', 'wealth-family-office-support'],
    solutions: ['business-launch-desk', 'managed-back-office', 'family-business-professionalisation'],
    faqs: [
      { q: 'Will you file our returns and appear before tax authorities?', a: 'Filings that must be signed or certified, and representation before tax authorities, are handled by appropriately qualified professionals — your own CA or advocate, or one we coordinate with. We prepare the data, reconciliations and documentation behind that work.' },
      { q: 'Can you help us choose between a company and an LLP?', a: 'Yes. We prepare a comparison for your specific situation covering liability, taxation, compliance effort, funding plans and exit, and then coordinate the setup.' },
    ],
    qualifiedNote:
      'Return signing, certification, tax opinions and representation before tax authorities are carried out by appropriately qualified professionals. Smarkitals Strategist prepares and organises the underlying work and coordinates with them.',
  },
  {
    slug: 'business-strategy',
    number: 3,
    entity: 'strategist',
    title: 'Business Strategy',
    status: 'published',
    summary:
      'Market research, feasibility and business plans that turn an idea or expansion into a decision you can act on.',
    highlights: ['Market & competitor research', 'Feasibility studies', 'Pricing & expansion', 'Investor readiness'],
    metaTitle: 'Business Strategy Consulting | Feasibility, Pricing & Go-to-Market',
    metaDescription:
      'Market research, competitor analysis, feasibility studies, business plans, pricing, expansion and go-to-market strategy from Smarkitals Strategist LLP.',
    intro:
      'Strategy work is only useful if it changes a decision. We help founders and leadership teams answer a specific question — should we enter this market, at what price, with which partner, in what order — with research and numbers they can defend to their board, lender or family.',
    audience: [
      'Founders testing a new product, location or customer segment',
      'MSMEs planning expansion into a new state, channel or export market',
      'Family businesses deciding where the next generation should invest',
      'Companies preparing to raise capital or bring in a strategic partner',
    ],
    triggers: [
      'A new opportunity looks attractive but nobody has sized it',
      'Competitors are winning on price and you do not know their economics',
      'The board or lender has asked for a business plan',
      'Growth has stalled and the team disagrees about why',
    ],
    work: [
      { title: 'Market research', text: 'Desk research, customer and channel interviews and site visits to size demand and understand buying behaviour.' },
      { title: 'Competitor analysis', text: 'Offers, pricing, channels and likely unit economics of the players you compete with.' },
      { title: 'Feasibility studies', text: 'Demand, capacity, capital, regulatory and operating requirements, with a clear go / no-go view.' },
      { title: 'Business planning and pricing', text: 'Financial projections, pricing architecture and scenarios tied to explicit assumptions.' },
      { title: 'Expansion and go-to-market', text: 'Market entry sequence, channel choice, launch budget and the first 90-day plan.' },
      { title: 'Investor readiness and partnerships', text: 'Business plan, data room checklist and partner shortlists with evaluation criteria.' },
    ],
    deliverables: [
      { title: 'Feasibility report', text: 'Findings, financials and a recommendation with the conditions that would change it.' },
      { title: 'Five-year business plan and model', text: 'Linked revenue, cost, capex and funding model with scenarios.' },
      { title: 'Pricing architecture', text: 'Price points, discount rules and margin floors by product and channel.' },
      { title: 'Go-to-market plan', text: 'Target segments, channels, messages, budget and milestones.' },
      { title: 'Investor readiness checklist', text: 'Documents, metrics and governance items investors typically request.' },
    ],
    steps: [
      { title: 'Frame the decision', text: 'We agree the question, the options and what evidence would settle it.', duration: '1 week' },
      { title: 'Research', text: 'We gather market, competitor and internal data and test assumptions with customers and channel partners.', duration: '2–5 weeks' },
      { title: 'Model and recommend', text: 'We build the financial model and present options, risks and a recommendation.', duration: '1–3 weeks' },
      { title: 'Plan execution', text: 'We convert the decision into a launch or expansion plan with owners and a budget.', duration: '1–2 weeks' },
    ],
    related: ['marketing-sales', 'finance-accounts', 'taxation-business-structuring'],
    solutions: ['business-launch-desk', 'business-health-check'],
    faqs: [
      { q: 'How long does a feasibility study take?', a: 'Most feasibility studies take four to eight weeks, depending on how much primary research is needed and how quickly internal data is available.' },
      { q: 'Do you help after the strategy is agreed?', a: 'Yes. Our operations and finance teams can support setup and launch, and many clients move from a feasibility study straight into our Business Launch Desk.' },
    ],
  },
  {
    slug: 'marketing-sales',
    number: 4,
    entity: 'strategist',
    title: 'Marketing & Sales',
    status: 'published',
    summary:
      'Clear positioning, a repeatable sales process and a CRM your team actually uses.',
    highlights: ['Positioning & messaging', 'Sales playbooks', 'CRM adoption', 'Channel & account growth'],
    metaTitle: 'Marketing & Sales Consulting | Positioning, Sales Playbooks & CRM',
    metaDescription:
      'Positioning, messaging, marketing plans, lead generation, sales playbooks, CRM adoption, pipeline reviews and channel development from Smarkitals Strategist LLP.',
    intro:
      'In many founder-led businesses, sales depend on the founder’s relationships and a spreadsheet. We help you describe what you sell in a way buyers understand, build a pipeline that does not depend on one person, and review it with the discipline of any other operating number.',
    audience: [
      'Founder-led B2B businesses building their first sales team',
      'Manufacturers and distributors developing dealers or new channels',
      'Service firms that win work through referrals and want a steadier pipeline',
      'Teams that have bought a CRM but still forecast from memory',
    ],
    triggers: [
      'Revenue depends on a handful of customers or one salesperson',
      'The website and sales deck describe the business differently',
      'The CRM has data but nobody trusts the pipeline report',
      'Existing customers buy less each year and nobody knows why',
    ],
    work: [
      { title: 'Positioning and messaging', text: 'Target segments, the problems you solve for each, proof points and a message hierarchy for website, deck and proposals.' },
      { title: 'Marketing planning', text: 'Annual and quarterly plans with channel mix, budget, calendar and lead targets.' },
      { title: 'Lead generation', text: 'Campaign design for referral, outbound, events and digital channels, with tracking from first contact to order.' },
      { title: 'Sales playbooks', text: 'Qualification criteria, stage definitions, call scripts, proposal templates and objection handling.' },
      { title: 'CRM adoption and pipeline reviews', text: 'Configuring stages and fields, cleaning data, training the team and running weekly pipeline reviews.' },
      { title: 'Channels, retention and account growth', text: 'Dealer and distributor programmes, key account plans, renewal tracking and churn analysis.' },
    ],
    deliverables: [
      { title: 'Positioning document', text: 'Segments, value proposition, proof points and messaging by audience.' },
      { title: 'Sales playbook', text: 'Process stages, qualification, scripts and templates in one reference.' },
      { title: 'CRM stage and field design', text: 'Pipeline definitions and reports agreed with sales leadership.' },
      { title: 'Quarterly marketing plan', text: 'Campaigns, budget, owners and target leads per channel.' },
      { title: 'Key account plans', text: 'Account goals, stakeholders, opportunities and review cadence.' },
    ],
    steps: [
      { title: 'Audit', text: 'We review your customers, win/loss history, materials, CRM data and sales routines.', duration: '1–2 weeks' },
      { title: 'Design', text: 'We agree positioning, the sales process and the metrics leadership will review.', duration: '2–4 weeks' },
      { title: 'Implement', text: 'We set up the CRM, train the team and launch the first campaigns.', duration: '1–3 months' },
      { title: 'Review', text: 'We run pipeline and account reviews until the routine is self-sustaining.', duration: 'Ongoing' },
    ],
    related: ['business-strategy', 'human-resource-management', 'technology-consulting'],
    solutions: ['business-launch-desk', 'fractional-coo-founders-office'],
    faqs: [
      { q: 'Do you run advertising campaigns?', a: 'Our focus is positioning, planning, sales process and CRM. Where you need media buying or creative production, we brief and coordinate specialist agencies and hold them to the plan.' },
      { q: 'We already have a CRM. Can you work with it?', a: 'Yes. Most CRM problems are about stage definitions, data discipline and review routines rather than the software. We start with the system you have.' },
    ],
  },
  {
    slug: 'human-resource-management',
    number: 5,
    entity: 'strategist',
    title: 'Human Resource Management',
    status: 'published',
    summary:
      'The roles, hiring process, policies and HR operations a growing team needs.',
    highlights: ['Workforce planning & hiring', 'HR policies & onboarding', 'Payroll coordination & HRMS', 'Outsourced HR operations'],
    metaTitle: 'HR Consulting & Outsourced HR | Hiring, Policies, Payroll & HRMS',
    metaDescription:
      'Workforce planning, recruitment, role design, onboarding, HR policies, payroll coordination, HRMS implementation and outsourced HR operations from Smarkitals Strategist LLP.',
    intro:
      'Between ten and two hundred people, most organisations run HR informally — offers on WhatsApp, leave in a register, salary revisions by negotiation. We put in place the roles, processes and records that let you hire well and treat people consistently, and we can run HR operations for you.',
    audience: [
      'Businesses hiring their first managers or a second layer of leadership',
      'Organisations without a dedicated HR person',
      'Teams moving from spreadsheets to an HRMS',
      'Founders who want a fair, documented performance and pay process',
    ],
    triggers: [
      'Key hires leave within the first six months',
      'Nobody can say who reports to whom or what each role owns',
      'Attendance, leave and payroll inputs are reconciled by hand every month',
      'A dispute has exposed the lack of written policies',
    ],
    work: [
      { title: 'Workforce planning and role design', text: 'Organisation structure, role descriptions, reporting lines and a hiring plan linked to the budget.' },
      { title: 'Recruitment', text: 'Job descriptions, sourcing, structured interviews and scorecards, and offer management.' },
      { title: 'Onboarding and HR policies', text: 'Onboarding checklists, an employee handbook and policies for leave, attendance, conduct and expenses.' },
      { title: 'Payroll coordination', text: 'Monthly attendance and leave inputs, salary changes and statutory deduction data prepared for your payroll processor.' },
      { title: 'HRMS implementation', text: 'Selecting and configuring an HRMS, migrating employee records and training managers.' },
      { title: 'Performance management and outsourced HR', text: 'Goal setting, review cycles and pay frameworks, and a managed HR desk for day-to-day queries.' },
    ],
    deliverables: [
      { title: 'Organisation chart and role descriptions', text: 'Responsibilities, decision rights and reporting for every role.' },
      { title: 'Hiring scorecard', text: 'Competencies, interview questions and rating guide for each open role.' },
      { title: 'Employee handbook and HR policies', text: 'Plain-language policies ready for communication and acknowledgement.' },
      { title: 'Onboarding checklist', text: 'Pre-joining, day-one and first-90-days steps with owners.' },
      { title: 'Monthly payroll input pack', text: 'Verified attendance, leave and change data for payroll processing.' },
      { title: 'Performance review framework', text: 'Goals, review calendar, rating scale and link to pay decisions.' },
    ],
    steps: [
      { title: 'Assess', text: 'We review structure, roles, policies, records and the hiring pipeline.', duration: '1–2 weeks' },
      { title: 'Design', text: 'We draft structure, roles, policies and processes with leadership.', duration: '2–6 weeks' },
      { title: 'Implement', text: 'We communicate changes, configure the HRMS and run the first hiring and payroll cycles.', duration: '1–3 months' },
      { title: 'Operate', text: 'We continue as your HR operations team, or hand over to an in-house HR lead.', duration: 'Ongoing' },
    ],
    related: ['business-operations', 'finance-accounts', 'technology-consulting'],
    solutions: ['managed-back-office', 'family-business-professionalisation', 'fractional-coo-founders-office'],
    faqs: [
      { q: 'Do you process payroll?', a: 'We prepare and verify payroll inputs and coordinate with your payroll processor or software. Statutory registrations and filings are handled through the appropriate provider or professional.' },
      { q: 'Can you help us hire a specific senior role?', a: 'Yes. We can define the role, build the scorecard, run the process and support the final selection and offer.' },
    ],
  },
  {
    slug: 'business-operations',
    number: 6,
    entity: 'strategist',
    title: 'General Management & Business Operations',
    status: 'published',
    summary:
      'A Founder’s Office, fractional COO and documented processes that make execution predictable.',
    highlights: ['Founder’s Office & fractional COO', 'Process mapping & SOPs', 'Procurement & inventory workflows', 'Managed back office'],
    metaTitle: 'Business Operations Consulting | Fractional COO, SOPs & Founder’s Office',
    metaDescription:
      'Founder’s Office, fractional COO, operating model design, process mapping, SOPs, management reviews, procurement and inventory processes from Smarkitals Strategist LLP.',
    intro:
      'When a business grows faster than its routines, the founder becomes the operating system: every approval, follow-up and exception passes through one inbox. We design how work moves, document it, and provide the senior operating capacity to run it until your team can.',
    audience: [
      'Founders who are the bottleneck for most decisions',
      'Businesses opening a new plant, warehouse, branch or business line',
      'Management teams without a regular review rhythm',
      'Organisations with recurring stock, purchase or vendor problems',
    ],
    triggers: [
      'Projects start with energy and stall without an owner',
      'The same mistakes recur because processes live in people’s heads',
      'Purchase approvals, vendor payments or stock counts cause weekly friction',
      'Leadership meetings discuss updates but do not record decisions',
    ],
    work: [
      { title: 'Founder’s Office and fractional COO', text: 'A senior operator who runs the management calendar, tracks priorities and follows through on decisions.' },
      { title: 'Operating model design', text: 'Functions, decision rights, management forums and the metrics each function reports.' },
      { title: 'Process mapping and SOPs', text: 'Current and future-state process maps, controls and standard operating procedures written for the people who use them.' },
      { title: 'Management reviews', text: 'Weekly and monthly review formats, dashboards and a decision and action log.' },
      { title: 'Procurement, vendor and inventory workflows', text: 'Purchase requisition and approval, vendor onboarding, GRN, stock counts and reorder rules.' },
      { title: 'Managed back office and project execution', text: 'Running recurring administrative processes, and owning specific business projects end to end.' },
    ],
    deliverables: [
      { title: 'Process maps', text: 'Current and future-state flows with handoffs, systems and control points.' },
      { title: 'SOP library', text: 'Step-by-step procedures with owners, inputs, outputs and timelines.' },
      { title: 'Decision-rights matrix', text: 'Who decides, approves, is consulted and is informed for key decisions.' },
      { title: 'Operating dashboard', text: 'The weekly metrics leadership reviews, with targets and owners.' },
      { title: 'Management review pack and decision log', text: 'A standard agenda and a running record of decisions and actions.' },
      { title: 'Procurement and inventory policy', text: 'Approval limits, vendor rules, reorder levels and count frequency.' },
    ],
    steps: [
      { title: 'Observe', text: 'We sit with your teams, map how work actually flows and collect the data behind recurring problems.', duration: '1–3 weeks' },
      { title: 'Redesign', text: 'We agree the future process, roles and controls with the people who run them.', duration: '2–4 weeks' },
      { title: 'Install', text: 'We publish SOPs, set up dashboards and run the first review cycles.', duration: '1–2 months' },
      { title: 'Sustain', text: 'We stay on as Founder’s Office or fractional COO, or hand over to your operations lead.', duration: 'Ongoing' },
    ],
    related: ['human-resource-management', 'finance-accounts', 'technology-consulting'],
    solutions: ['fractional-coo-founders-office', 'managed-back-office', 'business-health-check', 'erp-implementation-process-redesign'],
    faqs: [
      { q: 'What is the difference between a Founder’s Office and a fractional COO?', a: 'A Founder’s Office supports the founder directly — preparing reviews, tracking priorities and driving cross-functional projects. A fractional COO takes formal responsibility for operations on a part-time basis. Many engagements begin as one and evolve into the other.' },
      { q: 'How much time does a fractional COO spend with us?', a: 'It is agreed upfront based on scope — typically a fixed number of days a month, plus a weekly review cadence and availability for escalations.' },
    ],
  },
  {
    slug: 'assurance-specialised-advisory',
    number: 7,
    entity: 'strategist',
    title: 'Assurance & Specialised Advisory',
    status: 'published',
    summary:
      'Internal audit, controls and risk reviews that show where the business is exposed and what to fix first.',
    highlights: ['Internal audit', 'Internal controls & risk', 'Due diligence & transaction readiness', 'Fraud risk & remediation'],
    metaTitle: 'Internal Audit, Risk & Controls Advisory | Due Diligence Support',
    metaDescription:
      'Internal audit, risk assessments, internal controls, process reviews, due diligence, transaction readiness and fraud risk assessments from Smarkitals Strategist LLP.',
    intro:
      'As businesses grow, more people can spend money, give discounts and change records. We review where those risks sit, test whether controls work in practice and track fixes until they are closed — without slowing down the business.',
    audience: [
      'Owners who want independent assurance over operations they no longer run personally',
      'Businesses preparing for investment, acquisition or a bank review',
      'Boards and audit committees that need an internal audit function',
      'Organisations that have found an irregularity and need to understand its extent',
    ],
    triggers: [
      'Margins or stock levels do not reconcile and the reason is unclear',
      'An investor or acquirer has started due diligence',
      'Approval limits exist on paper but are routinely bypassed',
      'A suspected fraud or policy breach needs a structured review',
    ],
    work: [
      { title: 'Internal audit', text: 'Risk-based audit plans and audits of purchase, sales, inventory, payroll, cash and IT access processes.' },
      { title: 'Risk assessment and internal controls', text: 'A risk register and a control matrix mapping each key risk to a control, owner and test.' },
      { title: 'Business process reviews', text: 'Reviews of how a process performs against its design, with efficiency and control findings.' },
      { title: 'Due diligence and transaction readiness', text: 'Financial and operational diligence support, and vendor-side preparation before investors or buyers arrive.' },
      { title: 'Fraud risk assessments', text: 'Identifying fraud scenarios, testing exposure and recommending preventive and detective controls.' },
      { title: 'Remediation tracking', text: 'An action tracker with owners and dates, and follow-up reviews until findings are closed.' },
    ],
    deliverables: [
      { title: 'Risk register', text: 'Key risks rated by likelihood and impact, with owners.' },
      { title: 'Control matrix', text: 'Risks, controls, owners, frequency and testing evidence in one view.' },
      { title: 'Internal audit report', text: 'Findings ranked by priority, root causes and agreed management actions.' },
      { title: 'Due diligence findings pack', text: 'Issues, quantified exposures and items for deal documents.' },
      { title: 'Remediation tracker', text: 'Status of every action, reported monthly to management or the board.' },
    ],
    steps: [
      { title: 'Scope', text: 'We agree the processes, entities and period in scope and the reporting line.', duration: '1 week' },
      { title: 'Fieldwork', text: 'We walk through processes, test samples and analyse transaction data.', duration: '2–6 weeks' },
      { title: 'Report', text: 'We present findings with management, agree actions and owners.', duration: '1–2 weeks' },
      { title: 'Follow up', text: 'We track remediation and re-test controls at agreed intervals.', duration: 'Quarterly' },
    ],
    related: ['finance-accounts', 'business-operations', 'taxation-business-structuring'],
    solutions: ['business-health-check', 'family-business-professionalisation'],
    faqs: [
      { q: 'Do you conduct statutory audits?', a: 'No. Statutory audits and other attest engagements are carried out only by appropriately qualified and registered audit firms. Our work is internal audit, controls advisory and diligence support, and we coordinate with your statutory auditor where useful.' },
      { q: 'Can internal audit be done quarterly rather than all at once?', a: 'Yes. Most clients prefer a rolling annual plan that covers high-risk processes each quarter and reports to management or the board.' },
    ],
    qualifiedNote:
      'Statutory audit, certification and other attest services are performed only by appropriately qualified and registered professionals. Where an engagement needs them, Smarkitals Strategist coordinates with such professionals and identifies their role in the engagement letter.',
  },
  {
    slug: 'wealth-family-office-support',
    number: 8,
    entity: 'strategist',
    title: 'Personal Wealth Planning & Family Office Support',
    status: 'published',
    summary:
      'Organised family financial records, net-worth reporting and liquidity planning for founders and business families.',
    highlights: ['Net-worth reporting', 'Family financial records', 'Liquidity planning', 'Succession documentation'],
    metaTitle: 'Family Office Support | Net-Worth Reporting & Family Financial Records',
    metaDescription:
      'Net-worth reporting, family financial records, cash-flow and liquidity planning and succession documentation coordination for founders, from Smarkitals Strategist LLP.',
    intro:
      'Founders often know their business numbers in detail and their family finances only roughly — assets spread across banks, demat accounts, properties and entities, with records in several people’s keeping. We organise those records, report the family’s position clearly and coordinate with the specialists who advise on investments and succession.',
    audience: [
      'Founders and promoters whose personal and business finances overlap',
      'Business families preparing for a generational transition',
      'Families that want one reliable view of assets, liabilities and commitments',
    ],
    triggers: [
      'Only one family member knows where everything is held',
      'Liquidity events, large purchases or loans require a clear view of available cash',
      'Succession planning has started but records are incomplete',
      'Several advisers each see only part of the picture',
    ],
    work: [
      { title: 'Net-worth reporting', text: 'A consolidated statement of family assets and liabilities across holders and entities, updated on an agreed cycle.' },
      { title: 'Family financial records', text: 'An organised, access-controlled register of accounts, policies, property papers, loans and nominations.' },
      { title: 'Cash-flow and liquidity planning', text: 'Projected family income, commitments and liquidity needs over the next one to three years.' },
      { title: 'Founder wealth records', text: 'Separating personal and business records, documenting loans and guarantees between them.' },
      { title: 'Succession documentation coordination', text: 'Preparing information for the lawyers and advisers who draft wills, trusts and family arrangements.' },
      { title: 'Adviser liaison', text: 'Coordinating with appropriately registered advisers for investment recommendations, and with tax and legal professionals.' },
    ],
    deliverables: [
      { title: 'Family net-worth statement', text: 'Assets, liabilities and contingent commitments by holder.' },
      { title: 'Family records register', text: 'Index of every account, document and nominee with storage location.' },
      { title: 'Liquidity plan', text: 'Expected inflows, outflows and buffers for the planning period.' },
      { title: 'Succession information pack', text: 'Organised records for the family’s legal and tax advisers.' },
    ],
    steps: [
      { title: 'Inventory', text: 'We collect and list accounts, assets, liabilities and documents with the family.', duration: '2–4 weeks' },
      { title: 'Organise', text: 'We reconcile and consolidate records into the register and net-worth statement.', duration: '2–4 weeks' },
      { title: 'Plan', text: 'We prepare liquidity projections and coordinate with the family’s advisers.', duration: '2–3 weeks' },
      { title: 'Maintain', text: 'We update reports on a quarterly or half-yearly cycle.', duration: 'Ongoing' },
    ],
    related: ['taxation-business-structuring', 'finance-accounts', 'business-operations'],
    solutions: ['family-business-professionalisation'],
    faqs: [
      { q: 'Do you recommend investments?', a: 'No. We do not provide investment advice or recommend specific securities or products. Where the family wants investment recommendations, we liaise with appropriately registered investment advisers and share the records they need, with the family’s consent.' },
      { q: 'How is confidentiality handled?', a: 'Access is limited to named team members, records are held in access-controlled storage agreed with the family, and confidentiality terms are part of the engagement letter.' },
    ],
    qualifiedNote:
      'Smarkitals Strategist does not provide investment advice. Investment recommendations are made only by appropriately registered advisers, and legal documents such as wills and trust deeds are prepared by qualified legal professionals.',
  },
  {
    slug: 'npo-services-management',
    number: 9,
    entity: 'strategist',
    title: 'NPO Services & Management',
    status: 'published',
    summary:
      'Professional setup, governance, fundraising, CSR programme and reporting support for nonprofits and corporate CSR teams.',
    highlights: ['NPO setup & governance', 'Grant proposals & fundraising strategy', 'CSR programme management', 'Impact measurement & donor reporting'],
    metaTitle: 'NPO Management & CSR Programme Services | Governance & Reporting',
    metaDescription:
      'Nonprofit setup support, governance, policies, fundraising strategy, grant proposals, CSR programmes, donor reporting and impact measurement from Smarkitals Strategist LLP.',
    intro:
      'Nonprofits and CSR teams are held to high standards of governance and reporting, often with small teams. Smarkitals Strategist provides professional services that help them set up properly, raise funds responsibly, run programmes in the field and report outcomes donors and boards can rely on.',
    audience: [
      'Founders and trustees setting up a trust, society or Section 8 company',
      'Small and mid-sized NGOs that need stronger systems to grow',
      'Corporate CSR teams designing, funding and monitoring programmes',
      'Foundations that want an outsourced programme or finance office',
    ],
    triggers: [
      'A funder has asked for policies, budgets or reports the organisation does not yet have',
      'Programme data lives in field notebooks and spreadsheets',
      'A CSR budget is approved but partners and monitoring are not in place',
      'Trustees want clearer governance and financial oversight',
    ],
    work: [
      { title: 'Setup and governance', text: 'Support with choosing the legal form, coordinating registrations through qualified professionals, board structures and governance calendars.' },
      { title: 'Policies and budgets', text: 'Finance, procurement, safeguarding, conflict-of-interest and HR policies, and programme and organisational budgets.' },
      { title: 'Fundraising and grant proposals', text: 'Fundraising strategy, donor research, concept notes and full proposals with logframes and budgets.' },
      { title: 'CSR programmes', text: 'Programme design, partner assessment, MoUs, fund-flow tracking and monitoring for corporate CSR teams.' },
      { title: 'Field operations and impact measurement', text: 'Field processes, data collection tools, indicators and baseline and endline studies.' },
      { title: 'Donor reporting and outsourced NPO management', text: 'Periodic narrative and financial reports, and managed programme or finance offices.' },
    ],
    deliverables: [
      { title: 'Governance calendar and policy set', text: 'Board meetings, filings and core policies ready for adoption.' },
      { title: 'Grant proposal', text: 'Problem statement, theory of change, logframe, budget and monitoring plan.' },
      { title: 'Partner assessment report', text: 'Due diligence on implementing NGOs against agreed criteria.' },
      { title: 'Monitoring and evaluation framework', text: 'Indicators, data sources, frequency and responsibilities.' },
      { title: 'Donor and CSR report', text: 'Activities, outputs, outcomes, spend against budget and lessons, for the reporting period.' },
    ],
    steps: [
      { title: 'Understand', text: 'We review the organisation or programme, funders’ requirements and current systems.', duration: '1–2 weeks' },
      { title: 'Build', text: 'We put in place policies, budgets, proposals or the programme framework.', duration: '2–8 weeks' },
      { title: 'Operate', text: 'We support or run field monitoring, finance and reporting cycles.', duration: 'Programme period' },
      { title: 'Report and learn', text: 'We prepare donor and board reports and adjust the programme from evidence.', duration: 'Each reporting period' },
    ],
    related: ['finance-accounts', 'assurance-specialised-advisory', 'human-resource-management'],
    solutions: ['csr-programme-management'],
    faqs: [
      { q: 'Is this the same as working with Mel Milap Foundation?', a: 'No. NPO Services & Management is a commercial professional service delivered by Smarkitals Strategist LLP under an engagement contract. Mel Milap Foundation is a separately governed nonprofit. If you want to explore a social impact partnership or support the Foundation’s work, please visit its official website.' },
      { q: 'Can you register our organisation?', a: 'We guide the choice of legal form and coordinate registrations. Filings that require a qualified professional are handled through one, and we identify that role at the outset.' },
    ],
    callout: {
      title: 'Looking to partner with or support a nonprofit instead?',
      text: 'Mel Milap Foundation is a social impact initiative of Smarkitals Group and a separately governed nonprofit working in education, meals and nutrition, and animal welfare. Partnerships and support are handled by the Foundation, not through this service inquiry.',
      href: '/impact/mel-milap-foundation/',
      label: 'Read about Mel Milap Foundation',
    },
  },

  // ─────────────────────── Smarkitals Technologies India Pvt. Ltd. ───────────────────────
  {
    slug: 'saas-software-products',
    number: 10,
    entity: 'technologies',
    title: 'SaaS & Software Products',
    status: 'published',
    summary:
      'Software products built by the group, led by Merceton — an e-commerce platform covering storefronts, orders, invoicing and ledgers.',
    highlights: ['Merceton e-commerce platform', 'Storefronts & order workflows', 'Invoicing & business ledgers', 'Product roadmap'],
    metaTitle: 'SaaS & Software Products | Merceton E-commerce Platform',
    metaDescription:
      'Software products from Smarkitals Technologies India Pvt. Ltd., including Merceton, an e-commerce platform for storefronts, order workflows, invoicing and business ledgers.',
    intro:
      'Smarkitals Technologies builds software for the operating problems our advisory teams see every day. Our first product, Merceton, connects selling online with the records a business needs behind every sale: orders, invoices and ledgers in one place.',
    audience: [
      'Brands and retailers launching or replatforming an online store',
      'Businesses that sell online but reconcile orders and invoices by hand',
      'Distributors and manufacturers adding direct-to-customer sales',
    ],
    triggers: [
      'Orders, invoices and accounts sit in separate tools that do not agree',
      'The storefront works but fulfilment and returns are tracked in spreadsheets',
      'A new brand or channel needs to go live without a long custom build',
    ],
    work: [
      { title: 'Product onboarding', text: 'Setting up Merceton for your catalogue, tax settings, users and workflows.' },
      { title: 'Configuration and data import', text: 'Importing products, customers and opening balances, and configuring order and invoice rules.' },
      { title: 'Integration', text: 'Connecting the platform to other systems you rely on, where integrations are available or can be built.' },
      { title: 'Training and support', text: 'Training for store, operations and finance users, and support after go-live.' },
    ],
    deliverables: [
      { title: 'Configured Merceton workspace', text: 'Storefront, order workflow, invoicing and ledger settings ready for use.' },
      { title: 'Data migration log', text: 'What was imported, from where, and how it was checked.' },
      { title: 'User guide and training session', text: 'Role-based guidance for your team.' },
      { title: 'Go-live checklist', text: 'Payment, tax, shipping and user checks completed before launch.' },
    ],
    steps: [
      { title: 'Fit check', text: 'We confirm the product fits your catalogue, workflows and integration needs.', duration: '1 week' },
      { title: 'Set up', text: 'We configure the workspace and import data.', duration: '1–4 weeks' },
      { title: 'Test and train', text: 'We run test orders end to end and train your team.', duration: '1–2 weeks' },
      { title: 'Go live and support', text: 'We launch and support the first operating cycles.', duration: 'Ongoing' },
    ],
    related: ['technology-consulting', 'digital-product-project-management', 'finance-accounts'],
    solutions: ['ecommerce-setup-operations'],
    faqs: [
      { q: 'What does Merceton cover today?', a: 'Merceton covers storefronts, order workflows, invoicing and business ledgers. Ask us for a walkthrough to confirm how its current features match your requirements.' },
      { q: 'Are other products available?', a: 'Additional products are listed here as their availability is confirmed. If you have a specific need, describe it in your inquiry and our team will tell you what is available today.' },
    ],
  },
  {
    slug: 'technology-consulting',
    number: 11,
    entity: 'technologies',
    title: 'Technology Consulting & Implementation',
    status: 'published',
    summary:
      'Independent technology assessments, ERP and custom implementations, integrations and automation that fit how your business works.',
    highlights: ['Technology assessments', 'ERP architecture & implementation', 'Custom apps, portals & integrations', 'Automation, AI & analytics'],
    metaTitle: 'Technology Consulting & ERP Implementation | Integrations & Automation',
    metaDescription:
      'Technology assessments, ERP architecture and implementation, custom applications, portals, integrations, data migration, automation and analytics from Smarkitals Technologies.',
    intro:
      'Technology projects fail most often for business reasons: unclear requirements, processes nobody agreed, data nobody cleaned. We start from how your organisation operates, recommend what to buy, build or integrate, and stay through implementation and adoption.',
    audience: [
      'MSMEs moving from accounting software and spreadsheets to an ERP',
      'Organisations whose systems do not talk to each other',
      'Leadership teams evaluating vendors and quotes they cannot compare',
      'Teams that want to automate approvals, reporting or data entry',
    ],
    triggers: [
      'Critical data is re-keyed between two or three systems',
      'An ERP project has stalled or gone live without adoption',
      'Customers or dealers want self-service access to orders and statements',
      'Leadership waits days for reports that should be instant',
    ],
    work: [
      { title: 'Technology assessments', text: 'Current systems, data flows, costs and risks reviewed against business needs, with a prioritised roadmap.' },
      { title: 'ERP architecture and implementation', text: 'Module scope, architecture, configuration, customisation control, testing and cut-over planning.' },
      { title: 'Custom applications and portals', text: 'Web applications and customer, dealer or vendor portals for needs packaged software does not cover.' },
      { title: 'Integrations and data migration', text: 'Connecting ERP, e-commerce, CRM, payment and logistics systems, and moving clean data into new platforms.' },
      { title: 'Workflow automation and AI-assisted processes', text: 'Automating approvals, document handling and routine data tasks, with human review where judgement is needed.' },
      { title: 'Analytics and vendor evaluation', text: 'Reporting models and dashboards, and structured evaluation of software vendors and implementation partners.' },
    ],
    deliverables: [
      { title: 'Technology assessment and roadmap', text: 'Findings, target architecture and a sequenced plan with budget ranges.' },
      { title: 'ERP implementation roadmap', text: 'Phases, modules, data, testing and cut-over milestones.' },
      { title: 'Solution architecture document', text: 'Systems, integrations, data ownership and security decisions.' },
      { title: 'Vendor evaluation scorecard', text: 'Weighted criteria and scored responses from shortlisted vendors.' },
      { title: 'Data migration plan', text: 'Source mapping, cleansing rules, trial loads and reconciliation sign-off.' },
      { title: 'Operational dashboards', text: 'Agreed metrics delivered from your source systems.' },
    ],
    steps: [
      { title: 'Assess', text: 'We understand business requirements, current systems and constraints.', duration: '2–4 weeks' },
      { title: 'Design', text: 'We define architecture, scope and the delivery plan, and select vendors if needed.', duration: '2–6 weeks' },
      { title: 'Implement', text: 'We configure, build, integrate, migrate and test in iterations.', duration: '2–9 months' },
      { title: 'Adopt', text: 'We train users, support go-live and stabilise the system.', duration: '1–3 months' },
    ],
    related: ['digital-product-project-management', 'saas-software-products', 'business-operations'],
    solutions: ['erp-implementation-process-redesign', 'ecommerce-setup-operations'],
    faqs: [
      { q: 'Are you tied to a particular ERP vendor?', a: 'Our assessments compare options against your requirements. If a recommendation involves a product in which the group has an interest, such as our own software, we say so clearly.' },
      { q: 'Can you take over a stalled implementation?', a: 'Yes. We start with a short review of scope, configuration, data and adoption, then propose a recovery plan.' },
      { q: 'How do you use AI in automation?', a: 'We use AI-assisted steps for tasks such as document extraction or classification where they are reliable, with human review for decisions and clear logs of what was automated.' },
    ],
  },
  {
    slug: 'digital-product-project-management',
    number: 12,
    entity: 'technologies',
    title: 'Digital Product & Technology Project Management',
    status: 'published',
    summary:
      'Discovery, scoping and delivery management that gets digital products launched and adopted.',
    highlights: ['Product discovery & user research', 'MVP scoping & roadmaps', 'Engineering & vendor coordination', 'Launch & adoption'],
    metaTitle: 'Digital Product & Technology Project Management | MVP to Launch',
    metaDescription:
      'Product discovery, user research, MVP scoping, roadmaps, backlog management, vendor coordination, testing, launch readiness and adoption from Smarkitals Technologies.',
    intro:
      'Many organisations have a good idea and a capable development partner, but nobody whose job is to turn one into the other. We provide that product and delivery ownership: deciding what to build first, keeping scope honest, coordinating the people building it and making sure it is adopted after launch.',
    audience: [
      'Founders building a first product with an external development team',
      'Businesses launching an app, portal or internal tool',
      'Organisations managing several technology vendors at once',
      'Product teams that need interim product or delivery leadership',
    ],
    triggers: [
      'Development is under way but nobody owns the backlog',
      'The project is late and each vendor blames another',
      'The product launched but few customers or staff use it',
      'An investor or board wants a credible product roadmap',
    ],
    work: [
      { title: 'Product discovery and user research', text: 'Interviews, journey mapping and problem validation before anything is built.' },
      { title: 'MVP scoping and roadmaps', text: 'The smallest useful release, the sequence that follows, and the measures of success for each.' },
      { title: 'Requirements and backlog management', text: 'User stories, acceptance criteria and a prioritised backlog that developers can estimate.' },
      { title: 'Engineering and vendor coordination', text: 'Sprint planning, status reporting, dependency management and commercial tracking across vendors.' },
      { title: 'Testing and launch readiness', text: 'Test planning, user acceptance testing, launch checklists and support readiness.' },
      { title: 'Adoption and post-launch improvement', text: 'Usage tracking, user feedback, training and an improvement backlog after go-live.' },
    ],
    deliverables: [
      { title: 'Discovery report', text: 'User needs, validated problems and product opportunities.' },
      { title: 'MVP scope document', text: 'Features in and out, success metrics and release criteria.' },
      { title: 'Product roadmap', text: 'Releases sequenced by value and dependency.' },
      { title: 'Prioritised backlog', text: 'User stories with acceptance criteria, ready for development.' },
      { title: 'Launch readiness checklist', text: 'Technical, operational, support and communication checks.' },
      { title: 'Adoption dashboard', text: 'Usage and outcome metrics tracked after launch.' },
    ],
    steps: [
      { title: 'Discover', text: 'We research users and define the problem worth solving.', duration: '2–4 weeks' },
      { title: 'Define', text: 'We agree the MVP, roadmap and delivery approach.', duration: '1–3 weeks' },
      { title: 'Deliver', text: 'We run delivery with your engineering team or vendors.', duration: 'Per roadmap' },
      { title: 'Launch and improve', text: 'We prepare the launch and run the post-launch improvement cycle.', duration: 'Ongoing' },
    ],
    related: ['technology-consulting', 'saas-software-products', 'business-strategy'],
    solutions: ['erp-implementation-process-redesign', 'business-launch-desk'],
    faqs: [
      { q: 'Do you also write the code?', a: 'Product and delivery management can be provided on its own, working with your developers or vendors. Where you need build capacity, Smarkitals Technologies can propose it as part of a technology implementation engagement.' },
      { q: 'How do you keep scope under control?', a: 'Every release has written success measures and a change process. New requests are estimated and prioritised against the roadmap rather than added silently.' },
    ],
  },
];

export const publishedCapabilities = capabilities.filter((c) => c.status === 'published');
export const getCapability = (slug: string) => capabilities.find((c) => c.slug === slug);
export const capabilitiesByEntity = (entity: 'strategist' | 'technologies') =>
  publishedCapabilities.filter((c) => c.entity === entity).sort((a, b) => a.number - b.number);

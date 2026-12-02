import type { Status } from './types';

/**
 * Editable records that are NOT published yet. Nothing in this file renders publicly until
 * its status is changed to "published" AND a page/section is wired to read it
 * (see MAINTENANCE.md → "Publishing a draft record").
 */

/** Future Strategist practices — publish each once its team and offering are approved. */
export const draftPractices: {
  slug: string;
  title: string;
  entity: 'strategist';
  status: Status;
  summary: string;
  indicativeScope: string[];
  approvalNeeded: string[];
}[] = [
  {
    slug: 'quality-operational-excellence',
    title: 'Quality & Operational Excellence',
    entity: 'strategist',
    status: 'draft',
    summary: 'Quality systems, lean process improvement and readiness for quality certifications.',
    indicativeScope: ['Quality management system design', 'Lean and waste-reduction projects', 'Certification readiness', 'Supplier quality audits'],
    approvalNeeded: ['Practice lead', 'Team credentials', 'Final scope', 'Pricing model'],
  },
  {
    slug: 'workplace-facilities-management',
    title: 'Workplace & Facilities Management',
    entity: 'strategist',
    status: 'draft',
    summary: 'Workplace setup, facilities contracts and service-level management for offices and plants.',
    indicativeScope: ['Workplace setup projects', 'Facilities vendor contracts and SLAs', 'Admin and facilities SOPs', 'Cost reviews'],
    approvalNeeded: ['Practice lead', 'Delivery model', 'Final scope'],
  },
  {
    slug: 'corporate-learning',
    title: 'Corporate Learning',
    entity: 'strategist',
    status: 'draft',
    summary: 'Learning needs analysis, programme design and delivery for managers and teams.',
    indicativeScope: ['Training needs analysis', 'Manager development programmes', 'Onboarding academies', 'Learning evaluation'],
    approvalNeeded: ['Practice lead', 'Faculty and partners', 'Programme catalogue'],
  },
  {
    slug: 'export-readiness',
    title: 'Export Readiness',
    entity: 'strategist',
    status: 'draft',
    summary: 'Market selection, documentation, pricing and operating readiness for first-time exporters.',
    indicativeScope: ['Export market selection', 'Export pricing and incoterms', 'Documentation and compliance coordination', 'Buyer and distributor search'],
    approvalNeeded: ['Practice lead', 'Qualified-professional coordination model', 'Final scope'],
  },
  {
    slug: 'sustainability-supplier-readiness',
    title: 'Sustainability & Supplier Readiness',
    entity: 'strategist',
    status: 'draft',
    summary: 'Sustainability baselines and supplier readiness for customer and regulatory requirements.',
    indicativeScope: ['Sustainability baseline and data collection', 'Customer supplier-questionnaire readiness', 'Policy and process gaps', 'Improvement roadmap'],
    approvalNeeded: ['Practice lead', 'Methodology', 'Reporting framework references', 'Final scope'],
  },
];

/**
 * Products. Merceton is published with its confirmed feature areas. Others stay unpublished
 * until availability is confirmed; change `status` to "published" to list them on the
 * SaaS & Software Products page.
 */
export const products: {
  name: string;
  status: Status;
  category: string;
  description: string;
  features: { name: string; status: 'available' | 'unconfirmed' }[];
}[] = [
  {
    name: 'Merceton',
    status: 'published',
    category: 'E-commerce platform',
    description: 'An e-commerce platform that connects online selling with the records behind every sale.',
    features: [
      { name: 'Storefronts', status: 'available' },
      { name: 'Order workflows', status: 'available' },
      { name: 'Invoicing', status: 'available' },
      { name: 'Business ledgers', status: 'available' },
    ],
  },
  { name: 'ERP product', status: 'draft', category: 'ERP', description: 'Pending confirmation of availability and scope.', features: [] },
  { name: 'Nonprofit management product', status: 'draft', category: 'Nonprofit management', description: 'Pending confirmation of availability and scope.', features: [] },
  { name: 'Business intelligence product', status: 'draft', category: 'Business intelligence', description: 'Pending confirmation of availability and scope.', features: [] },
  { name: 'Business risk analysis product', status: 'draft', category: 'Business risk analysis', description: 'Pending confirmation of availability and scope.', features: [] },
];

/** Leadership records now live in src/content/leadership.ts. */

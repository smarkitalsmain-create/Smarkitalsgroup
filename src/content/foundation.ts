import type { Status } from './types';

/**
 * Group-site profile of Mel Milap Foundation.
 * - Programme examples, locations, partners, stories, figures and photographs render ONLY when
 *   their status is "published" AND they carry the approval fields below.
 * - Every published figure must carry a reporting period.
 */
export interface FoundationProgramme {
  id: 'education' | 'meals-nutrition' | 'animal-welfare';
  title: string;
  need: string;
  work: string;
  /** Approved examples. Empty until approved. */
  examples: { text: string; status: Status; approvedBy?: string }[];
}

export const foundationIntro = {
  lede: 'Mel Milap Foundation is a social impact initiative of Smarkitals Group and a separately governed nonprofit. It works in three areas where steady, practical help changes everyday life: education, meals and nutrition, and animal welfare.',
  why: [
    '“Mel milap” describes coming together — people meeting, sharing and looking out for one another. The Foundation exists to put that idea into practice: to make it easier for people who want to help to reach children who need learning support, families who need a reliable meal and animals that depend on human care.',
    'Smarkitals Group’s businesses spend their days helping organisations run well. The Foundation brings the same seriousness about planning, records and follow-through to social impact work, while remaining independent in how it is governed and how it decides what to support.',
  ],
  relationship: [
    { title: 'An initiative of the group', text: 'Mel Milap Foundation is the social impact initiative of Smarkitals Group — the way the group directs its attention beyond client work to communities and animals in need.' },
    { title: 'Separately governed', text: 'The Foundation is a nonprofit with its own governance. Its decisions about programmes, partners and funds are its own, and it does not sell commercial services.' },
    { title: 'Separate from client work', text: 'Commercial advisory for nonprofits and CSR teams is provided by Smarkitals Strategist LLP under its own contracts. Working with Strategist does not involve the Foundation, and supporting the Foundation does not involve buying a service.' },
  ],
};

export const programmes: FoundationProgramme[] = [
  {
    id: 'education',
    title: 'Education',
    need: 'Many children attend school but lack the materials, encouragement and extra learning support that help them keep up. Gaps in foundational reading and arithmetic widen every year they are left unaddressed.',
    work: 'The Foundation’s education work focuses on helping children stay in learning — supporting access to learning materials and supplementary learning activities that reinforce what children are taught in school.',
    examples: [],
  },
  {
    id: 'meals-nutrition',
    title: 'Meals & nutrition',
    need: 'A child who is hungry finds it hard to learn, and a family under financial strain often cuts back on food first. Regular, nutritious meals are basic to health, attendance and dignity.',
    work: 'The Foundation’s meals and nutrition work aims to provide dependable access to food for people who need it, with attention to regularity and nutrition rather than one-off distribution alone.',
    examples: [],
  },
  {
    id: 'animal-welfare',
    title: 'Animal welfare',
    need: 'Community and stray animals depend on people for food, water, shelter and medical care, and are often the first to be neglected when resources are short.',
    work: 'The Foundation’s animal welfare work supports the care of animals in need, including feeding and help with access to treatment, and encourages compassionate attitudes towards animals in the community.',
    examples: [],
  },
];

/** Verified activities, locations and implementation partners. Publish only when approved. */
export const currentActivities: { text: string; location?: string; partner?: string; period: string; status: Status }[] = [];

/** Impact stories. Each needs consent for names, images and beneficiary details. */
export const impactStories: { title: string; text: string; period: string; consentRecorded: boolean; status: Status }[] = [];

/** Published figures. Every figure must state its reporting period and source. */
export const impactFigures: { value: string; label: string; period: string; source: string; status: Status }[] = [];

/** Disclosures and reporting links (annual reports, registrations) once approved. */
export const disclosures: { label: string; href: string; status: Status }[] = [];

export const waysToEngage = [
  { id: 'csr', title: 'Corporate CSR partnerships', text: 'Companies can explore aligning CSR programmes with the Foundation’s focus areas. Partnership terms, eligibility and documentation are handled directly by the Foundation.' },
  { id: 'ngo', title: 'NGO collaboration', text: 'Organisations working in education, nutrition or animal welfare can reach out to the Foundation about collaborating on programmes in their communities.' },
  { id: 'volunteer', title: 'Volunteering', text: 'Individuals who want to give time and skills can find out about volunteering opportunities through the Foundation’s official website.' },
  { id: 'support', title: 'Supporting programmes', text: 'Donation instructions, payment details and any tax benefit information are published only on the Foundation’s official website. Smarkitals Group does not collect donations on its behalf.' },
] as const;

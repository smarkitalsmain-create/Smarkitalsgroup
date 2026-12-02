/**
 * Shared content types. Every public record carries a `status`.
 * Only records with status "published" are rendered, linked or listed in the sitemap.
 */
export type Status = 'published' | 'draft' | 'awaiting-approval';

export type EntityId = 'strategist' | 'technologies' | 'foundation' | 'group';

export interface Entity {
  id: EntityId;
  legalName: string;
  shortName: string;
  /** Official external website. */
  website: string;
  websiteLabel: string;
  /** Profile on the group site (no trailing domain). */
  profilePath: string;
  kind: 'commercial' | 'nonprofit' | 'umbrella';
  tagline: string;
  summary: string;
  /** Longer original group-site profile copy (paragraphs). */
  profile: string[];
  /** Short list of what the entity is accountable for. */
  remit: string[];
  /** JSON-LD @id used on this site. */
  schemaId: string;
}

export interface TitledText {
  title: string;
  text: string;
}

export interface FAQ {
  q: string;
  a: string;
}

export interface Step {
  title: string;
  text: string;
  duration?: string;
}

export interface Capability {
  slug: string;
  number: number;
  entity: Extract<EntityId, 'strategist' | 'technologies'>;
  title: string;
  status: Status;
  /** One-line card summary. */
  summary: string;
  /** Short items shown in cards and the mega menu. */
  highlights: string[];
  metaTitle: string;
  metaDescription: string;
  intro: string;
  audience: string[];
  triggers: string[];
  work: TitledText[];
  deliverables: TitledText[];
  steps: Step[];
  related: string[];
  solutions: string[];
  faqs: FAQ[];
  /** Shown prominently where some work is coordinated through qualified professionals. */
  qualifiedNote?: string;
  /** Optional extra block (e.g. Foundation link on the NPO page). */
  callout?: { title: string; text: string; href: string; label: string; external?: boolean };
}

export interface DiagramPhase {
  phase: string;
  summary: string;
  strategist?: string;
  technologies?: string;
}

export interface Solution {
  slug: string;
  title: string;
  status: Status;
  summary: string;
  metaTitle: string;
  metaDescription: string;
  forWho: string[];
  problem: string;
  scope: TitledText[];
  deliverables: string[];
  lead: Extract<EntityId, 'strategist' | 'technologies'>;
  support?: { entity: Extract<EntityId, 'strategist' | 'technologies'>; role: string };
  steps: Step[];
  diagram?: DiagramPhase[];
  /** Clearly labelled illustrative scenario. Never a real client. */
  scenario?: { title: string; text: string };
  capabilities: string[];
  industries: string[];
  faqs: FAQ[];
  homepage?: { order: number; blurb: string };
  /** For CSR: separate route for Foundation partnership. */
  foundationNote?: boolean;
}

export interface Industry {
  slug: string;
  title: string;
  status: Status;
  summary: string;
  homeProblem: string;
  metaTitle: string;
  metaDescription: string;
  intro: string;
  challenges: (TitledText & { capability?: string; solution?: string })[];
  solutions: string[];
  capabilities: string[];
  foundationNote?: boolean;
}

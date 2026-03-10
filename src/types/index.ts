// ─────────────────────────────────────────────────────────────────────────────
// Shared TypeScript types
// ─────────────────────────────────────────────────────────────────────────────

export interface ProjectFrontmatter {
  title: string;
  slug: string;
  year: number;
  clientOrCompany: string;
  role: string;
  timeline: string;
  team?: string;
  tools?: string[];
  tags: string[];
  impact: string; // 1-line impact statement shown on cards and as hero subtitle
  thumbnail: string; // path relative to /public or remote URL
  seoDescription: string;
  featured?: boolean;
  order?: number;
  nextProject?: string; // slug of next case study
  /** Optional: small label above the hero subtitle (e.g. "Case Study") */
  contextLabel?: string;
  /** Optional: small label above the hero image (e.g. "Product ecosystem overview") */
  heroLabel?: string;
  /** Optional: structured impact bullets for the ImpactBlock component */
  impactPoints?: string[];
}

export interface ArticleFrontmatter {
  title: string;
  slug: string;
  date: string; // ISO string
  tags: string[];
  summary: string;
  canonicalUrl?: string; // for external articles (e.g. Medium)
  draft?: boolean;
}

export interface ProjectMeta extends ProjectFrontmatter {
  readingTime: string;
}

export interface ArticleMeta extends ArticleFrontmatter {
  readingTime: string;
}

export type WorkTag =
  | "All"
  | "Product"
  | "Design Systems"
  | "Research"
  | "Dev"
  | string;

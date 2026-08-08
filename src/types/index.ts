/**
 * Content types.
 *
 * Everything the site renders is typed here and authored in `src/content/`.
 * Components never hardcode copy — so updating the site is editing data
 * files, not hunting through JSX.
 */

export type SocialPlatform =
  | "linkedin"
  | "github"
  | "email"
  | "x"
  | "scholar"
  | "kaggle";

export interface SocialLink {
  platform: SocialPlatform;
  label: string;
  href: string;
  /** Shown in the footer's larger link list; hidden ones stay in metadata only. */
  featured?: boolean;
}

export interface NavItem {
  label: string;
  href: string;
}

/** A single headline number on a case study or the hero. */
export interface Metric {
  /** Keep short — "31%", "1.2M", "4 wks". The layout gives this display type. */
  value: string;
  label: string;
  /** Optional footnote for how the number was derived. Builds credibility. */
  note?: string;
}

export type WorkCategory =
  | "Machine Learning"
  | "Analytics"
  | "Visualization"
  | "Research"
  | "Experimentation";

export interface CaseStudySection {
  heading: string;
  /** Paragraphs. Kept as an array so the layout controls rhythm, not \n\n. */
  body: string[];
}

export interface CaseStudy {
  /** URL segment: /work/[slug] */
  slug: string;
  title: string;
  /** One line, recruiter-legible. Shown on the index and as the page lead. */
  summary: string;
  category: WorkCategory;
  year: string;
  /** Role + team shape. Recruiters read this before anything else. */
  role: string;
  /** Client, employer, course, or "Independent". */
  context: string;
  timeline?: string;
  stack: string[];
  /** 2–4 numbers. This is the single highest-signal element on the page. */
  metrics: Metric[];
  /** Narrative arc. Problem -> Approach -> Outcome is the default spine. */
  sections: CaseStudySection[];
  /** Path under /public, or omit for the placeholder plate. */
  coverImage?: string;
  coverAlt?: string;
  links?: { label: string; href: string }[];
  /** Surface on the homepage's Selected Work. */
  featured?: boolean;
  /** Hide from the index without deleting the file. */
  draft?: boolean;
}

export interface ExperienceEntry {
  organization: string;
  role: string;
  /** Display strings, not Dates — "2023" / "Jan 2023" / "Present". */
  start: string;
  end: string;
  location?: string;
  summary?: string;
  /** Lead with outcomes and numbers; each bullet should survive a 6-second scan. */
  highlights: string[];
  stack?: string[];
}

export interface EducationEntry {
  institution: string;
  credential: string;
  field?: string;
  start?: string;
  end: string;
  location?: string;
  notes?: string[];
}

export interface Certification {
  name: string;
  issuer: string;
  year: string;
  credentialUrl?: string;
}

export interface SpeakingEntry {
  title: string;
  venue: string;
  year: string;
  kind: "Talk" | "Panel" | "Workshop" | "Poster" | "Guest Lecture";
  href?: string;
}

export interface SkillGroup {
  /** Grouping title — "Modeling", "Data Engineering", "Communication". */
  title: string;
  /** Optional one-liner giving the group a point of view. */
  description?: string;
  items: string[];
}

export interface Testimonial {
  quote: string;
  name: string;
  title: string;
  organization: string;
  /** Where it came from — "LinkedIn recommendation", "Manager, 2024". */
  source?: string;
  avatar?: string;
}

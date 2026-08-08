import type {
  Certification,
  EducationEntry,
  SpeakingEntry,
  Testimonial,
} from "@/types";

export const education: EducationEntry[] = [
  {
    institution: "SUNY Buffalo State University",
    credential: "MS",
    field: "Data Science and Analytics",
    end: "TODO(alexis): year",
    location: "Buffalo, NY",
    notes: [
      "TODO(alexis): thesis or capstone title, GPA if strong, relevant coursework — or delete this array.",
    ],
  },
  {
    institution: "SUNY Buffalo State University",
    credential: "BS",
    field: "Fashion & Textile Technology — Merchandising",
    end: "TODO(alexis): year",
    location: "Buffalo, NY",
    notes: [
      "TODO(alexis): one line connecting this to the data work. Don't leave it standing alone — framed well it's an asset, unframed it reads as a detour.",
    ],
  },
];

/**
 * TODO(alexis): certifications.
 * Empty array = the section hides itself automatically. Better to show
 * nothing than to pad with a two-hour course completion badge.
 */
export const certifications: Certification[] = [
  {
    name: "TODO(alexis): Certification name",
    issuer: "TODO(alexis): Issuer",
    year: "2024",
    // credentialUrl: "https://...",
  },
];

/**
 * TODO(alexis): talks, panels, guest lectures, posters.
 * Empty array = section hides. Even one guest lecture is worth listing —
 * it's evidence you can explain the work, which is the thing hiring managers
 * are actually screening for.
 */
export const speaking: SpeakingEntry[] = [
  {
    title: "TODO(alexis): Talk title",
    venue: "TODO(alexis): Venue or event",
    year: "2024",
    kind: "Talk",
    // href: "https://...",
  },
];

/**
 * TODO(alexis): testimonials.
 * Pull these from LinkedIn recommendations you already have — with a quick
 * note to the author confirming they're happy to be quoted on your site.
 * Empty array = section hides. Two strong quotes beat five weak ones.
 */
export const testimonials: Testimonial[] = [
  {
    quote:
      "TODO(alexis): a real quote, trimmed to its sharpest two sentences. The best ones name a specific thing you did, not a general quality you have.",
    name: "TODO(alexis): Name",
    title: "TODO(alexis): Their title",
    organization: "TODO(alexis): Their organization",
    source: "LinkedIn recommendation",
  },
];

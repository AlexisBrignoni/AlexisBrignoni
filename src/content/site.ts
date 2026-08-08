import type { NavItem, SocialLink } from "@/types";

/**
 * ─────────────────────────────────────────────────────────────────────────
 *  START HERE.
 *  This file is the site's identity. Almost every stub elsewhere is marked
 *  TODO(alexis); this one is the only file you must edit before shipping.
 * ─────────────────────────────────────────────────────────────────────────
 */

export const site = {
  name: "Alexis Brignoni",

  /** Appears under the name in the hero and in the browser tab. */
  role: "Data Scientist & Analytics Professional",

  /**
   * The positioning line. This is the most valuable sentence on the site —
   * it's what a recruiter remembers 40 seconds after closing the tab.
   *
   * TODO(alexis): make this yours. The crossover between textiles/merchandising
   * and data science is genuinely rare — most DS portfolios are
   * interchangeable, and yours doesn't have to be. Something in the shape of:
   * "I came to data science from fashion merchandising, which means I learned
   * to read demand before I learned to model it."
   */
  tagline:
    "I turn messy data into decisions people actually make — with a merchandiser's instinct for what the numbers are really saying.",

  /**
   * 2–3 sentences for the About section. Written in first person.
   * TODO(alexis): rewrite. Say what you're good at, what you're looking for,
   * and one thing that isn't on anyone else's site.
   */
  bio: [
    "I'm a data scientist with a master's in Data Science and Analytics and an unusual first act: a degree in fashion and textile merchandising. That background taught me to read consumer behaviour, inventory, and taste as signals — the modelling came later, and it landed on top of real commercial intuition.",
    "Today I work across the full arc: acquisition and cleaning, statistical analysis and machine learning, and the part most pipelines skip — turning a result into a narrative a stakeholder can act on.",
  ],

  location: "Buffalo, New York",

  /** Availability chip in the header. Set to null to hide it entirely. */
  availability: "Open to data science & analytics roles" as string | null,

  email: "alexisbrignoni@gmail.com",

  /**
   * TODO(alexis): drop the PDF at public/resume/alexis-brignoni-resume.pdf.
   * Set to null to hide every résumé button on the site.
   */
  resumeUrl: "/resume/alexis-brignoni-resume.pdf" as string | null,

  /** TODO(alexis): your Cloudflare domain. Used for canonical URLs + JSON-LD. */
  url: "https://alexisbrignoni.com",

  /**
   * TODO(alexis): 1200×630 social card at public/og.png.
   * This is what shows when a recruiter pastes your link into Slack.
   */
  ogImage: "/og.png",
} as const;

export const nav: NavItem[] = [
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Contact", href: "/contact" },
];

/** Anchors for the homepage's section rail. Must match section ids in page.tsx. */
export const homeSections: NavItem[] = [
  { label: "Selected Work", href: "#work" },
  { label: "Capabilities", href: "#capabilities" },
  { label: "Experience", href: "#experience" },
  { label: "Credentials", href: "#credentials" },
];

export const socials: SocialLink[] = [
  {
    platform: "linkedin",
    label: "LinkedIn",
    href: "https://linkedin.com/in/alexisbrignoni",
    featured: true,
  },
  {
    platform: "github",
    label: "GitHub",
    href: "https://github.com/AlexisBrignoni",
    featured: true,
  },
  {
    platform: "email",
    label: "Email",
    href: `mailto:${site.email}`,
    featured: true,
  },
  // TODO(alexis): add Kaggle / Google Scholar / X if you keep them current.
  // A dead profile link costs more credibility than a missing one.
];

/**
 * Structured data for search results. Google uses this to build the
 * knowledge panel that appears when someone searches your name — worth
 * getting right, since that search is exactly what recruiters do.
 */
export function personJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.name,
    jobTitle: site.role,
    description: site.tagline,
    email: `mailto:${site.email}`,
    url: site.url,
    image: `${site.url}${site.ogImage}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: "Buffalo",
      addressRegion: "NY",
      addressCountry: "US",
    },
    alumniOf: [
      {
        "@type": "CollegeOrUniversity",
        name: "SUNY Buffalo State University",
      },
    ],
    sameAs: socials
      .filter((s) => s.platform !== "email")
      .map((s) => s.href),
  };
}

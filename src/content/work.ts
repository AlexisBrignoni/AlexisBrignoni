import type { CaseStudy } from "@/types";

/**
 * Case studies.
 *
 * Two are seeded from your README with the structure filled in and the
 * specifics left as TODO. A third is a blank template — copy it for each new
 * project.
 *
 * The rule that makes these work for recruiters: every case study should
 * answer "what decision changed because of this?" If it can't, it's a
 * homework assignment, not a case study — and it belongs in a smaller list
 * rather than a full page.
 */
export const caseStudies: CaseStudy[] = [
  {
    slug: "personalized-cosmetics-recommender",
    title: "Personalized Cosmetics Recommendation System",
    summary:
      "An AI recommender built on a custom customer-similarity metric, designed for a category where fit is subjective and returns are expensive.",
    category: "Machine Learning",
    year: "2024",
    role: "TODO(alexis): e.g. Sole author — problem framing through evaluation",
    context: "TODO(alexis): capstone / coursework / independent / client",
    timeline: "TODO(alexis): e.g. 10 weeks",
    stack: ["Python", "scikit-learn", "pandas", "NumPy"],

    /**
     * TODO(alexis): replace with real numbers. If you don't have business
     * metrics, offline metrics are fine — precision@k, coverage, cold-start
     * hit rate — as long as you say what the baseline was. A number without a
     * baseline reads as decoration.
     */
    metrics: [
      { value: "—", label: "Precision@10 vs. baseline", note: "TODO" },
      { value: "—", label: "Catalogue coverage", note: "TODO" },
      { value: "—", label: "Cold-start users served", note: "TODO" },
    ],

    sections: [
      {
        heading: "The problem",
        body: [
          "TODO(alexis): Who was stuck, and on what? Lead with the commercial stakes, not the algorithm. Cosmetics has a specific pain — shade and skin-type mismatch drives returns — and naming it shows you understand the domain, which is the part most candidates skip.",
        ],
      },
      {
        heading: "Approach",
        body: [
          "TODO(alexis): Describe the custom similarity metric and, more importantly, why the off-the-shelf options failed. Cosine similarity on purchase history is the obvious move; explaining why it wasn't enough here is what makes this yours.",
          "TODO(alexis): Note one thing you tried that didn't work. Interviewers consistently rate this higher than a clean success narrative — it's the fastest signal that you actually ran the experiment.",
        ],
      },
      {
        heading: "Outcome",
        body: [
          "TODO(alexis): What did the evaluation show, and what would you do with another month? Being specific about the limitation is a strength here, not a hedge.",
        ],
      },
    ],

    // TODO(alexis): 3:2 image at public/images/work/cosmetics-cover.jpg
    coverAlt:
      "TODO(alexis): describe the image for screen readers and when it fails to load",
    links: [
      // { label: "Repository", href: "https://github.com/..." },
      // { label: "Write-up", href: "https://..." },
    ],
    featured: true,
  },

  {
    slug: "food-product-clustering",
    title: "Food Product Clustering",
    summary:
      "Unsupervised classification of food products by nutritional profile, turning an unlabeled catalogue into a navigable structure.",
    category: "Machine Learning",
    year: "2023",
    role: "TODO(alexis)",
    context: "TODO(alexis)",
    timeline: "TODO(alexis)",
    stack: ["Python", "scikit-learn", "pandas", "Matplotlib"],
    metrics: [
      { value: "—", label: "Products clustered", note: "TODO" },
      { value: "—", label: "Silhouette score", note: "TODO" },
      { value: "—", label: "Clusters retained", note: "TODO" },
    ],
    sections: [
      {
        heading: "The problem",
        body: [
          "TODO(alexis): Why does an unlabeled nutritional catalogue matter to someone? Name the user — a retailer, a health app, a regulator — and the decision they couldn't make.",
        ],
      },
      {
        heading: "Approach",
        body: [
          "TODO(alexis): Feature engineering on nutrition panels, scaling choices, how you picked k, and how you validated that the clusters meant something to a human rather than just scoring well.",
        ],
      },
      {
        heading: "Outcome",
        body: [
          "TODO(alexis): What did the clusters reveal? A surprising grouping is the most memorable thing you can put here.",
        ],
      },
    ],
    coverAlt: "TODO(alexis)",
    featured: true,
  },

  /**
   * ── TEMPLATE ──────────────────────────────────────────────────────────
   * Copy this block for each new project. Set `draft: false` to publish.
   */
  {
    slug: "project-template",
    title: "Project title",
    summary: "One sentence a non-technical hiring manager would understand.",
    category: "Analytics",
    year: "2025",
    role: "Your role and the team shape",
    context: "Client, employer, or Independent",
    timeline: "Duration",
    stack: ["Tool", "Tool", "Tool"],
    metrics: [
      { value: "00%", label: "What moved", note: "Against what baseline" },
      { value: "00", label: "Scale of the data" },
    ],
    sections: [
      { heading: "The problem", body: ["Who was stuck, and on what."] },
      { heading: "Approach", body: ["What you did, and what you rejected."] },
      { heading: "Outcome", body: ["What changed. What you'd do next."] },
    ],
    draft: true,
  },
];

export const publishedCaseStudies = caseStudies.filter((c) => !c.draft);

export const featuredCaseStudies = publishedCaseStudies.filter(
  (c) => c.featured,
);

export function getCaseStudy(slug: string): CaseStudy | undefined {
  return publishedCaseStudies.find((c) => c.slug === slug);
}

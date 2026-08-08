import type { ExperienceEntry, SkillGroup } from "@/types";

/**
 * Experience.
 *
 * TODO(alexis): this is the section recruiters scan hardest and the one your
 * README doesn't cover, so it's fully stubbed. Two rules when you fill it in:
 *
 *   1. Every highlight starts with a verb and ends with a consequence.
 *      "Built a churn model" is a task. "Built a churn model that redirected
 *      retention spend toward the 12% of accounts driving 60% of churn" is a
 *      highlight.
 *   2. If a role isn't data-adjacent, keep it to one line and let the
 *      merchandising background do its job as range, not as filler.
 */
export const experience: ExperienceEntry[] = [
  {
    organization: "TODO(alexis): Organization",
    role: "TODO(alexis): Title",
    start: "2024",
    end: "Present",
    location: "TODO(alexis)",
    summary:
      "TODO(alexis): one line of scope — team size, domain, what you own.",
    highlights: [
      "TODO(alexis): outcome with a number in it.",
      "TODO(alexis): something you built that outlived the project.",
      "TODO(alexis): something that required convincing a non-technical stakeholder.",
    ],
    stack: ["Python", "SQL", "Tableau"],
  },
  {
    organization: "TODO(alexis): Previous organization",
    role: "TODO(alexis): Title",
    start: "2022",
    end: "2024",
    location: "TODO(alexis)",
    highlights: [
      "TODO(alexis)",
      "TODO(alexis)",
    ],
    stack: ["TODO"],
  },
];

/**
 * Capabilities.
 *
 * Grouped rather than listed, because an undifferentiated wall of logos reads
 * as "I have used these once". The group descriptions are doing the
 * persuasion; the items are just proof.
 */
export const skillGroups: SkillGroup[] = [
  {
    title: "Modeling & Statistics",
    description:
      "TODO(alexis): one line on how you choose a model — the constraint you optimise for.",
    items: [
      "Statistical Analysis",
      "Machine Learning",
      "Unsupervised Methods",
      "Recommendation Systems",
      "Experimental Design",
      "TODO(alexis): add or cut",
    ],
  },
  {
    title: "Data Engineering",
    description:
      "TODO(alexis): one line on the unglamorous half — acquisition, cleaning, reproducibility.",
    items: ["Python", "SQL", "pandas", "RStudio", "AWS", "SPSS"],
  },
  {
    title: "Communication & Visualization",
    description:
      "TODO(alexis): this is your differentiator — say so explicitly.",
    items: [
      "Data Storytelling",
      "Tableau",
      "Power BI",
      "Stakeholder Reporting",
      "HTML",
    ],
  },
  {
    title: "Domain",
    description:
      "TODO(alexis): the fashion/merchandising crossover. Frame it as commercial fluency, not as a former life.",
    items: [
      "Merchandising Analytics",
      "Consumer Behaviour",
      "Assortment & Inventory",
      "TODO(alexis)",
    ],
  },
];

/** Scrolling marquee under the hero. Short, punchy, no more than ~10. */
export const marqueeTerms = [
  "Machine Learning",
  "Statistical Analysis",
  "Python",
  "SQL",
  "Data Storytelling",
  "Tableau",
  "AWS",
  "Consumer Insight",
];

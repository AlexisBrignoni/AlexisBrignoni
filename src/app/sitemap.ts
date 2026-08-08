import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { publishedCaseStudies } from "@/content/work";

/** Required for `output: export` — emit sitemap.xml at build, not per request. */
export const dynamic = "force-static";

/** Emitted as a static sitemap.xml at build time. */
export default function sitemap(): MetadataRoute.Sitemap {
  const routes = ["/", "/work/", "/about/", "/contact/"].map((path) => ({
    url: `${site.url}${path}`,
    changeFrequency: "monthly" as const,
    priority: path === "/" ? 1 : 0.8,
  }));

  const work = publishedCaseStudies.map((study) => ({
    url: `${site.url}/work/${study.slug}/`,
    changeFrequency: "yearly" as const,
    priority: 0.7,
  }));

  return [...routes, ...work];
}

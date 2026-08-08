import type { MetadataRoute } from "next";
import { site } from "@/content/site";

/** Required for `output: export` — emit robots.txt at build, not per request. */
export const dynamic = "force-static";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${site.url}/sitemap.xml`,
  };
}

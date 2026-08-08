import type { Metadata } from "next";
import { site } from "@/content/site";

/**
 * Page metadata helper.
 *
 * SEO matters more than usual here: the highest-intent visit this site gets
 * is a recruiter typing the name into Google after reading a CV. The title
 * template, the JSON-LD in layout.tsx, and a real OG image are what decide
 * whether that search finds this page or a stale profile somewhere else.
 */
export function buildMetadata({
  title,
  description,
  path = "/",
  image,
}: {
  title?: string;
  description?: string;
  path?: string;
  image?: string;
} = {}): Metadata {
  const url = `${site.url}${path}`;
  const resolvedTitle = title ? `${title} — ${site.name}` : `${site.name} — ${site.role}`;
  const resolvedDescription = description ?? site.tagline;
  const resolvedImage = image ?? site.ogImage;

  return {
    title: resolvedTitle,
    description: resolvedDescription,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      siteName: site.name,
      title: resolvedTitle,
      description: resolvedDescription,
      url,
      images: [{ url: resolvedImage, width: 1200, height: 630, alt: site.name }],
    },
    twitter: {
      card: "summary_large_image",
      title: resolvedTitle,
      description: resolvedDescription,
      images: [resolvedImage],
    },
  };
}

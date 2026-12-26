import type { Metadata } from "next";
import { business } from "@/data/business";

export const siteName = business.shortName;

export function absoluteUrl(path: string) {
  return path === "/" ? business.domain : `${business.domain}${path}`;
}

/**
 * Title, description, canonical URL and social tags for one page.
 * Titles get " | The Timely Toolbox" added, so keep them under about 40
 * characters. Descriptions should stay under about 155.
 */
export function pageMeta({
  title,
  description,
  path,
  image,
  article
}: {
  title: string;
  description: string;
  path: string;
  image?: { url: string; alt: string };
  article?: { published: string; modified: string };
}): Metadata {
  const shared = {
    title: `${title} | ${siteName}`,
    description,
    url: path,
    siteName,
    locale: "en_US",
    images: [
      image ?? {
        url: "/opengraph-image.jpg",
        alt: "The Timely Toolbox, mobile auto repair in Maricopa, Arizona"
      }
    ]
  };

  return {
    title: { absolute: shared.title },
    description,
    alternates: { canonical: path },
    openGraph: article
      ? { ...shared, type: "article", publishedTime: article.published, modifiedTime: article.modified }
      : { ...shared, type: "website" },
    twitter: { card: "summary_large_image" }
  };
}

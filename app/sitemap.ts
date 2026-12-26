import type { MetadataRoute } from "next";
import { articles } from "@/data/articles";
import { locations } from "@/data/locations";
import { allServices } from "@/data/services";
import { absoluteUrl } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    "/",
    "/about",
    "/services",
    ...allServices.map((service) => service.href),
    "/fleet-services",
    "/specialty-services",
    "/service-areas",
    ...locations.map((location) => location.href),
    "/blog",
    "/contact"
  ];

  return [
    ...pages.map((path) => ({ url: absoluteUrl(path) })),
    ...articles.map((article) => ({
      url: absoluteUrl(`/blog/${article.slug}`),
      lastModified: article.modified
    }))
  ];
}

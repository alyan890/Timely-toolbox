import type { MetadataRoute } from "next";
import { business } from "@/data/business";
import { locations } from "@/data/locations";
import { mainServices } from "@/data/services";

export default function sitemap(): MetadataRoute.Sitemap {
  const pages = [
    "/",
    "/about",
    "/services",
    ...mainServices.map((service) => service.href),
    "/fleet-services",
    "/specialty-services",
    "/service-areas",
    ...locations.map((location) => location.href),
    "/contact"
  ];

  return pages.map((path) => ({
    url: `${business.domain}${path === "/" ? "" : path}`,
    changeFrequency: "monthly",
    priority: path === "/" ? 1 : 0.7
  }));
}

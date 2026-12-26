import { articles } from "@/data/articles";
import { locations } from "@/data/locations";
import { allServices } from "@/data/services";

export type NavLink = { label: string; href: string };
export type NavItem = NavLink & { children?: NavLink[] };

export const serviceLinks: NavLink[] = [
  ...allServices.map((service) => ({ label: service.title, href: service.href })),
  { label: "Specialty Services", href: "/specialty-services" }
];

/** Maricopa is the home base, so the homepage is its page. */
export const areaLinks: NavLink[] = [
  { label: "Maricopa, AZ", href: "/" },
  ...locations.map((location) => ({ label: location.area, href: location.href }))
];

export const articleLinks: NavLink[] = articles.map((article) => ({
  label: article.title,
  href: `/blog/${article.slug}`
}));

export const mainNavigation: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "About", href: "/about" },
  { label: "Services", href: "/services", children: [...serviceLinks, { label: "All Services", href: "/services" }] },
  { label: "Fleet Services", href: "/fleet-services" },
  {
    label: "Service Areas",
    href: "/service-areas",
    children: [...areaLinks, { label: "All Service Areas", href: "/service-areas" }]
  },
  { label: "Blog", href: "/blog", children: [...articleLinks, { label: "All Articles", href: "/blog" }] },
  { label: "Contact", href: "/contact" }
];

export const appointmentHref = "/contact#appointment";

/** Opens the request form with "Fleet Services" already selected. */
export const fleetRequestHref = "/contact?service=fleet#appointment";

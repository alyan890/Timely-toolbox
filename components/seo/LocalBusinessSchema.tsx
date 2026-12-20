import { business, toE164 } from "@/data/business";
import { fleetService, mainServices, specialtyServices } from "@/data/services";

/**
 * Structured data (schema.org JSON-LD) describing the business for Google
 * and AI answer engines. It is a mobile service-area business, so it lists
 * the areas served instead of a street address.
 */
export function LocalBusinessSchema() {
  const url = business.domain;
  const services = [
    ...mainServices.map((s) => ({ name: s.title, url: `${url}${s.href}` })),
    { name: "Mobile fleet and commercial vehicle maintenance", url: `${url}${fleetService.href}` },
    ...specialtyServices.map((s) => ({ name: s.title, url: `${url}/specialty-services#${s.slug}` }))
  ];

  const data = {
    "@context": "https://schema.org",
    "@type": "AutoRepair",
    "@id": `${url}/#business`,
    name: business.name,
    alternateName: business.shortName,
    description: `${business.serviceType}: an independently owned mobile auto repair business based in ${business.city}, ${business.stateCode}, focused on professional diagnostics, quality repairs and honest service.`,
    slogan: business.tagline,
    url,
    logo: `${url}/images/logo.png`,
    image: [`${url}/images/owner-at-work.webp`, `${url}/opengraph-image.jpg`],
    ...(business.phone ? { telephone: toE164(business.phone) } : {}),
    priceRange: "$$",
    founder: { "@type": "Person", name: business.owner, jobTitle: "Owner and Technician" },
    address: {
      "@type": "PostalAddress",
      addressLocality: business.city,
      addressRegion: business.stateCode,
      addressCountry: "US"
    },
    areaServed: [
      ...business.serviceAreas.map((area) => ({ "@type": "City", name: area })),
      { "@type": "State", name: "Arizona" }
    ],
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: business.openingHours.days,
        opens: business.openingHours.opens,
        closes: business.openingHours.closes
      }
    ],
    award: [`${business.awards.title} (${business.awards.years}), ${business.awards.source}`],
    knowsAbout: ["Mobile auto repair", "Automotive diagnostics", "Fleet maintenance", ...mainServices.map((s) => s.title)],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Mobile automotive services",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.name, url: s.url, areaServed: business.serviceAreas }
      }))
    },
    ...(business.social.length ? { sameAs: business.social.map((s) => s.href) } : {})
  };

  return (
    <script
      type="application/ld+json"
      // JSON-LD must be raw JSON; the content is built from our own data only.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

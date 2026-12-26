import { JsonLd } from "@/components/seo/JsonLd";
import { business, toE164 } from "@/data/business";
import { fleetService, allServices, specialtyServices } from "@/data/services";

/**
 * Structured data (schema.org JSON-LD) describing the business for Google
 * and AI answer engines. It is a mobile service-area business, so it lists
 * the areas served instead of a street address.
 */
export function LocalBusinessSchema() {
  const url = business.domain;
  const services = [
    ...allServices.map((s) => ({ name: s.title, url: `${url}${s.href}` })),
    { name: "Mobile fleet and commercial vehicle maintenance", url: `${url}${fleetService.href}` },
    ...specialtyServices.map((s) => ({ name: s.title, url: `${url}/specialty-services#${s.slug}` }))
  ];

  const data = {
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
    knowsAbout: ["Mobile mechanic", "Mobile auto repair", "Automotive diagnostics", "Fleet maintenance", ...allServices.map((s) => s.title)],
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
    <>
      <JsonLd data={data} />
      <JsonLd
        data={{
          "@type": "WebSite",
          "@id": `${url}/#website`,
          name: business.shortName,
          alternateName: business.name,
          url,
          publisher: { "@id": `${url}/#business` }
        }}
      />
    </>
  );
}

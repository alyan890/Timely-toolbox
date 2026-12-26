import { articles } from "@/data/articles";
import { business } from "@/data/business";
import { locations } from "@/data/locations";
import { allServices } from "@/data/services";
import { absoluteUrl } from "@/lib/seo";

export const dynamic = "force-static";

/** Plain-text summary of the business for AI assistants (llmstxt.org). */
export function GET() {
  const { pricing } = business;
  const link = (title: string, path: string, note: string) => `- [${title}](${absoluteUrl(path)}): ${note}`;

  const body = `# ${business.shortName}

> ASE certified mobile mechanic based in ${business.city}, ${business.state}, owned by ${business.owner}. Comes to homes, workplaces and job sites in Maricopa, Casa Grande, Chandler and surrounding communities, with travel throughout Arizona.

- Phone and text: ${business.phone}
- Hours: ${business.hours}
- Pricing: diagnostics from $${pricing.diagnosticsFrom} including a general inspection; labor $${pricing.laborRatePerHour} per hour; $${pricing.travelFeePerMile} per mile travel fee outside the primary service areas
- Mobile service by appointment, not a walk-in shop
- ${business.awards.title}, ${business.awards.years} (${business.awards.source})

## Services
${allServices.map((service) => link(service.title, service.href, service.description)).join("\n")}
${link("Fleet Services", "/fleet-services", "On-site maintenance, diagnostics and repair for business vehicles.")}
${link("Specialty Services", "/specialty-services", "Custom builds, welding, bolt extraction, motorcycles and tractors.")}

## Service areas
${locations.map((location) => link(`Mobile mechanic in ${location.area}`, location.href, location.intro)).join("\n")}
${link("All service areas", "/service-areas", "Coverage and travel fee.")}

## Articles
${articles.map((article) => link(article.title, `/blog/${article.slug}`, article.description)).join("\n")}

## Contact
${link("Request an appointment", "/contact", "Requests are confirmed personally.")}
`;

  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}

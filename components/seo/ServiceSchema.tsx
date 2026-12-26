import { JsonLd } from "@/components/seo/JsonLd";
import { business } from "@/data/business";
import { absoluteUrl } from "@/lib/seo";

/** Tells search engines which service a page is about, who provides it and where. */
export function ServiceSchema({
  name,
  serviceType,
  description,
  path,
  areas = [...business.serviceAreas]
}: {
  name: string;
  serviceType: string;
  description: string;
  path: string;
  areas?: string[];
}) {
  return (
    <JsonLd
      data={{
        "@type": "Service",
        name,
        serviceType,
        description,
        url: absoluteUrl(path),
        provider: { "@id": `${business.domain}/#business` },
        areaServed: areas.map((area) => ({ "@type": "City", name: area }))
      }}
    />
  );
}

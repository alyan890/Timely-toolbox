import Image from "next/image";
import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { business } from "@/data/business";
import { locations } from "@/data/locations";

/** Pin tips as a share of the map image (calculated from each city's coordinates). */
const mapPins = [
  { city: "Maricopa", left: "28.9%", top: "56.1%", primary: true, label: "" },
  { city: "Chandler", left: "58.9%", top: "13.5%", primary: false, label: "left-full ml-1" },
  { city: "Casa Grande", left: "71.1%", top: "87.1%", primary: false, label: "right-full mr-1" }
];

export function ServiceArea() {
  const [primaryArea, ...otherAreas] = business.serviceAreas;

  return (
    <section aria-labelledby="service-area-heading" className="bg-background py-20 sm:py-24">
      <div className="container-content grid items-center gap-12 lg:grid-cols-2">
        <Reveal>
          <p className="eyebrow">Service Area</p>
          <h2
            id="service-area-heading"
            className="heading-display mt-3.5 text-[2.5rem] sm:text-5xl lg:text-[3.5rem]"
          >
            Mobile Repair Across {business.city} and Beyond
          </h2>
          <p className="mt-5 max-w-lg font-body text-base leading-7 text-muted-foreground">
            Our mobile service comes to you across Maricopa, Casa Grande,
            Chandler {business.serviceAreaNote}. Outside our primary areas, a
            travel fee of ${business.pricing.travelFeePerMile} per mile applies.
          </p>
          <ul className="mt-6 flex flex-wrap gap-2.5">
            <li className="rounded-full border border-primary bg-primary px-3.5 py-2 font-body text-sm font-semibold text-white">
              {primaryArea}
            </li>
            {otherAreas.map((area) => {
              const location = locations.find((item) => item.area === area);
              const className =
                "block rounded-full border border-border bg-white px-3.5 py-2 font-body text-sm font-semibold text-foreground";

              return (
                <li key={area}>
                  {location ? (
                    <Link
                      href={location.href}
                      className={`${className} transition-colors hover:border-primary hover:text-primary`}
                    >
                      {area} <span aria-hidden="true">→</span>
                    </Link>
                  ) : (
                    <span className={className}>{area}</span>
                  )}
                </li>
              );
            })}
          </ul>
        </Reveal>

        <Reveal delay={120}>
          <figure className="relative mx-auto w-full max-w-[540px]">
            <div className="relative aspect-square overflow-hidden rounded-[10px] border border-border bg-white shadow-[0_18px_40px_rgb(23_23_23/0.14)]">
              <Image
                src="/images/service-area-map.webp"
                alt="Map of our mobile mechanic service area: Maricopa, Casa Grande and Chandler, Arizona"
                fill
                sizes="(max-width: 640px) 100vw, 540px"
                className="object-cover"
              />
              {mapPins.map((pin) => (
                <div
                  key={pin.city}
                  aria-hidden="true"
                  className={`absolute flex -translate-x-1/2 -translate-y-full flex-col items-center ${pin.primary ? "z-10" : ""}`}
                  style={{ left: pin.left, top: pin.top }}
                >
                  <span
                    className={`whitespace-nowrap rounded-md shadow-md ${
                      pin.primary
                        ? "bg-primary px-3 py-1.5 font-heading text-xl font-extrabold uppercase italic leading-none text-white sm:text-2xl"
                        : `absolute top-0 ${pin.label} bg-white px-2 py-1 font-body text-xs font-bold text-foreground sm:text-sm`
                    }`}
                  >
                    {pin.city}
                  </span>
                  <svg
                    viewBox="0 0 24 32"
                    className={`mt-1 drop-shadow-md ${pin.primary ? "w-9 text-primary sm:w-11" : "w-6 text-dark-surface sm:w-7"}`}
                  >
                    <path d="M12 0C5.4 0 0 5.3 0 11.9 0 20.5 12 32 12 32s12-11.5 12-20.1C24 5.3 18.6 0 12 0z" fill="currentColor" />
                    <circle cx="12" cy="12" r="4.5" fill="white" />
                  </svg>
                </div>
              ))}
              <p className="absolute bottom-3 left-3 rounded-full bg-dark-surface px-3 py-1.5 font-body text-xs font-semibold text-white">
                Outside area: ${business.pricing.travelFeePerMile}/mile
              </p>
            </div>
            {/* This credit is required by the map's licence. */}
            <figcaption className="mt-2 text-right font-body text-xs text-muted-foreground">
              Map ©{" "}
              <a
                href="https://www.openstreetmap.org/copyright"
                target="_blank"
                rel="noopener noreferrer"
                className="underline underline-offset-2 hover:text-primary"
              >
                OpenStreetMap contributors
              </a>
            </figcaption>
          </figure>
        </Reveal>
      </div>
    </section>
  );
}

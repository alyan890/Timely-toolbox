import Link from "next/link";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { areaLinks } from "@/data/navigation";
import type { ServiceGuide } from "@/data/serviceGuides";

/** Symptom table, short explainer sections and links to the areas we serve. */
export function ServiceGuideSection({ guide, serviceName }: { guide: ServiceGuide; serviceName: string }) {
  return (
    <section aria-labelledby="guide-heading" className="bg-white py-20 sm:py-24">
      <div className="container-content">
        <Reveal>
          <SectionHeading id="guide-heading" eyebrow="Quick Guide" title={guide.tableTitle} />
        </Reveal>
        <Reveal className="mt-12">
          <div className="overflow-hidden rounded-[10px] border border-border">
            <table className="w-full border-collapse text-left font-body text-[15px] leading-6">
              <thead className="sr-only bg-dark-surface text-white md:not-sr-only md:table-header-group">
                <tr>
                  <th scope="col" className="px-6 py-4 font-bold">What you notice</th>
                  <th scope="col" className="px-6 py-4 font-bold">What it can mean</th>
                  <th scope="col" className="px-6 py-4 font-bold">What to do</th>
                </tr>
              </thead>
              <tbody>
                {guide.rows.map((row) => (
                  <tr key={row.symptom} className="block border-b border-border px-5 py-4 last:border-b-0 even:bg-background md:table-row md:p-0">
                    <th scope="row" className="block font-bold text-foreground md:table-cell md:w-[30%] md:px-6 md:py-4">
                      {row.symptom}
                    </th>
                    <td className="mt-1 block text-graphite md:mt-0 md:table-cell md:px-6 md:py-4">{row.cause}</td>
                    <td className="mt-1 block font-semibold text-primary md:mt-0 md:table-cell md:w-[30%] md:px-6 md:py-4">
                      {row.action}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="mt-4 font-body text-sm leading-6 text-muted-foreground">
            This is a general guide. Vehicles differ, and only testing confirms the cause.
          </p>
        </Reveal>
        <div className="mt-14 grid gap-10 lg:grid-cols-3">
          {guide.sections.map((section) => (
            <Reveal key={section.title}>
              <h3 className="border-l-4 border-primary pl-4 font-heading text-[1.75rem] font-extrabold uppercase italic leading-none text-foreground">
                {section.title}
              </h3>
              <p className="mt-4 font-body text-base leading-7 text-muted-foreground">{section.text}</p>
            </Reveal>
          ))}
        </div>
        <nav
          aria-label={`${serviceName}: areas served`}
          className="mt-14 flex flex-wrap items-center gap-2.5 border-t border-border pt-8"
        >
          <p className="mr-2 font-body text-sm font-bold text-foreground">Where we come to you:</p>
          {[...areaLinks, { label: "All service areas", href: "/service-areas" }].map((area) => (
            <Link
              key={area.label}
              href={area.href}
              className="rounded-full border border-border bg-white px-3.5 py-2 font-body text-sm font-semibold text-foreground transition-colors hover:border-primary hover:text-primary"
            >
              {area.label}
            </Link>
          ))}
        </nav>
      </div>
    </section>
  );
}

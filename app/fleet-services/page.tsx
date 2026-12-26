import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArticlesSection } from "@/components/sections/ArticlesSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { ServiceSchema } from "@/components/seo/ServiceSchema";
import { CtaBand } from "@/components/ui/CtaBand";
import { CheckIcon } from "@/components/ui/Icons";
import { PageHero } from "@/components/ui/PageHero";
import { PricingNote } from "@/components/ui/PricingNote";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { getTextHref } from "@/data/business";
import { getArticle } from "@/data/articles";
import { fleetChecklist, fleetFaqs, fleetSteps, fleetVehicles, fleetWork } from "@/data/fleet";
import { fleetRequestHref } from "@/data/navigation";
import { fleetService } from "@/data/services";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Mobile Fleet Maintenance, Maricopa AZ",
  description:
    "On-site fleet maintenance, diagnostics and repair for work vans, trucks and company cars in Maricopa, Casa Grande and Chandler, AZ. We come to you.",
  path: "/fleet-services"
});

const fleetArticles = [
  "fleet-maintenance-schedule-work-trucks",
  "car-battery-life-arizona-heat",
  "what-can-a-mobile-mechanic-fix"
].flatMap((slug) => getArticle(slug) ?? []);

export default function FleetServicesPage() {
  const textHref = getTextHref();

  return (
    <main>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Fleet Services" }]}
        eyebrow="Keep your business moving"
        title={
          <>
            Mobile Fleet Maintenance <span className="text-primary">in Maricopa, AZ</span>
          </>
        }
        intro={fleetService.description}
        image={fleetService.image}
        imageAlt={fleetService.imageAlt}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link href={fleetRequestHref} className="button-primary group gap-2">
            Talk About Your Fleet
            <span className="transition-transform group-hover:translate-x-0.5" aria-hidden="true">→</span>
          </Link>
          {textHref ? (
            <a href={textHref} className="button-secondary">
              Text Us
            </a>
          ) : null}
        </div>
      </PageHero>

      <section aria-labelledby="fleet-offer-heading" className="bg-dark-surface py-20 text-white sm:py-24">
        <div className="container-content grid gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <Reveal>
            <SectionHeading
              id="fleet-offer-heading"
              align="left"
              tone="dark"
              eyebrow="Built for Business"
              title="Less Downtime. More Time on the Job."
              intro="Every vehicle that's off the road costs your business money. Fleet service focuses on keeping maintenance on schedule and catching problems early."
            />
            <ul className="mt-8 grid gap-3 sm:grid-cols-2">
              {fleetService.highlights.map((item) => (
                <li key={item} className="flex items-start gap-2.5 font-body text-[15px] font-medium text-white/90">
                  <span className="mt-1 h-3.5 w-3.5 shrink-0 -skew-x-[15deg] bg-primary" aria-hidden="true" />
                  {item}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={100}>
            <div className="rounded-[10px] border border-white/10 bg-graphite p-6 sm:p-7">
              <p className="font-heading text-[1.75rem] font-extrabold uppercase italic leading-none">Vehicles We Support</p>
              <ul className="mt-5 grid grid-cols-2 gap-3">
                {fleetVehicles.map((type) => (
                  <li key={type} className="flex items-center gap-2.5 font-body text-[15px] text-white/85">
                    <CheckIcon size={18} className="shrink-0 text-secondary" />
                    {type}
                  </li>
                ))}
              </ul>
              <p className="mt-5 border-t border-white/10 pt-5 font-body text-sm leading-6 text-white/70">
                Something larger or specialized? Send us the year, make and model and we&apos;ll confirm whether we can
                service it.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="fleet-work-heading" className="bg-background py-20 sm:py-24">
        <div className="container-content">
          <Reveal>
            <SectionHeading
              id="fleet-work-heading"
              eyebrow="What's Included"
              title="Service Your Vehicles Need"
              intro="Routine maintenance and repairs, handled where your vehicles are parked."
            />
          </Reveal>
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
            {fleetWork.map((item, index) => (
              <li key={item.title}>
                <Reveal className="h-full" delay={(index % 3) * 80}>
                  <Link
                    href={item.href}
                    className="group relative block h-full overflow-hidden rounded-[10px] border border-border bg-white p-6 transition-colors hover:border-primary"
                  >
                    <span
                      className={`absolute left-0 top-0 h-[5px] w-[70px] -translate-x-2 -skew-x-[35deg] ${
                        index % 2 ? "bg-secondary" : "bg-primary"
                      }`}
                      aria-hidden="true"
                    />
                    <h3 className="font-heading text-2xl font-extrabold uppercase italic leading-none text-foreground">
                      {item.title}{" "}
                      <span className="inline-block text-primary transition-transform group-hover:translate-x-0.5" aria-hidden="true">
                        →
                      </span>
                    </h3>
                    <p className="mt-3 font-body text-[15px] leading-6 text-graphite">{item.text}</p>
                  </Link>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section aria-labelledby="fleet-steps-heading" className="bg-white py-20 sm:py-24">
        <div className="container-content">
          <Reveal>
            <SectionHeading id="fleet-steps-heading" eyebrow="How It Works" title="Fleet Service, Step by Step" />
          </Reveal>
          <ol className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {fleetSteps.map((step, index) => (
              <li key={step.title}>
                <Reveal className="h-full" delay={index * 80}>
                  <div className="relative h-full overflow-hidden rounded-[10px] border border-border bg-white p-6">
                    <span className="outline-number font-heading text-[3.375rem] font-extrabold italic leading-none" aria-hidden="true">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <h3 className="mt-3 font-heading text-2xl font-extrabold uppercase italic leading-none text-foreground">
                      {step.title}
                    </h3>
                    <p className="mt-2 font-body text-sm leading-6 text-muted-foreground">{step.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section aria-labelledby="fleet-prepare-heading" className="bg-background py-20 sm:py-24">
        <div className="container-content grid gap-6 lg:grid-cols-3">
          <Reveal className="h-full">
            <div className="relative h-full min-h-[260px] overflow-hidden rounded-[10px]">
              <Image
                src="/images/owner-engine-work.webp"
                alt="The owner working on an engine"
                fill
                sizes="(max-width: 1023px) 100vw, 33vw"
                className="object-cover"
              />
            </div>
          </Reveal>
          <Reveal className="h-full" delay={80}>
            <div className="h-full rounded-[10px] bg-dark-surface p-6 text-white sm:p-7">
              <h2
                id="fleet-prepare-heading"
                className="font-heading text-[1.75rem] font-extrabold uppercase italic leading-none"
              >
                Helpful to Send Us
              </h2>
              <ul className="mt-5 space-y-3">
                {fleetChecklist.map((item) => (
                  <li key={item} className="flex gap-3 font-body text-[15px] leading-6 text-white/85">
                    <CheckIcon size={20} className="mt-0.5 shrink-0 text-secondary" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal className="h-full" delay={160}>
            <PricingNote className="h-full bg-white" />
          </Reveal>
        </div>
      </section>

      <FaqSection faqs={fleetFaqs} title="Fleet Questions" />

      <ArticlesSection articles={fleetArticles} title="Helpful Reading" />

      <CtaBand
        title="Let's Talk About Your Fleet"
        text="Send a request with your fleet details and we'll get back to you to plan the next step."
        requestHref={fleetRequestHref}
        requestLabel="Request Fleet Service"
      />
      <ServiceSchema
        name="Mobile fleet maintenance and repair"
        serviceType="Fleet maintenance"
        description={fleetService.description}
        path="/fleet-services"
      />
    </main>
  );
}

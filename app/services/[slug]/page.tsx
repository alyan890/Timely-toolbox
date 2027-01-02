import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticlesSection } from "@/components/sections/ArticlesSection";
import { ServiceGuideSection } from "@/components/sections/ServiceGuideSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { ServiceSchema } from "@/components/seo/ServiceSchema";
import { CtaBand } from "@/components/ui/CtaBand";
import { AlertIcon, CheckIcon } from "@/components/ui/Icons";
import { PageHero } from "@/components/ui/PageHero";
import { PricingNote } from "@/components/ui/PricingNote";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { articles } from "@/data/articles";
import { serviceFaqs } from "@/data/faqs";
import { appointmentHref } from "@/data/navigation";
import { serviceSeo } from "@/data/seo";
import { serviceDetails } from "@/data/serviceDetails";
import { serviceGuides } from "@/data/serviceGuides";
import { allServices, getService } from "@/data/services";
import { pageMeta } from "@/lib/seo";

const closestServices: Record<string, string[]> = {
  "engine-repair": ["automotive-diagnostics", "transmission-repair"],
  "electrical-repair": ["battery-starter-alternator", "automotive-diagnostics"],
  "general-automotive-repair": ["brake-services", "automotive-diagnostics"],
  "battery-starter-alternator": ["electrical-repair", "automotive-diagnostics"],
  "transmission-repair": ["automotive-diagnostics", "engine-repair", "general-automotive-repair"],
  "pre-purchase-inspection": ["automotive-diagnostics", "brake-services", "transmission-repair"]
};

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return allServices.map((service) => ({ slug: service.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  const seo = serviceSeo[slug];
  return service && seo
    ? pageMeta({
        title: seo.title,
        description: seo.description,
        path: service.href,
        image: { url: service.image, alt: service.imageAlt }
      })
    : {};
}

export default async function ServicePage({ params }: Params) {
  const { slug } = await params;
  const service = getService(slug);
  const details = serviceDetails[slug];
  const guide = serviceGuides[slug];

  if (!service || !details || !guide) {
    notFound();
  }

  const index = allServices.indexOf(service);
  // Closest services first, then the next ones in order, so every page gets links.
  const nextServices = [...allServices.slice(index + 1), ...allServices.slice(0, index)];
  const closest = (closestServices[slug] ?? []).flatMap((item) => getService(item) ?? []);
  const related = Array.from(new Set([...closest, ...nextServices])).slice(0, 3);

  return (
    <main>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Services", href: "/services" }, { label: service.title }]}
        eyebrow={`Service ${String(index + 1).padStart(2, "0")}`}
        title={serviceSeo[slug].h1}
        intro={details.intro}
        image={service.image}
        imageAlt={service.imageAlt}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link href={appointmentHref} className="button-primary group gap-2">
            Request an Appointment
            <span className="transition-transform group-hover:translate-x-0.5" aria-hidden="true">→</span>
          </Link>
          <Link href="/services" className="button-secondary">
            All Services
          </Link>
        </div>
      </PageHero>

      <section aria-label={`${service.title} details`} className="bg-background py-20 sm:py-24">
        <div className="container-content grid gap-6 lg:grid-cols-[1fr_1fr_0.9fr]">
          <Reveal className="h-full">
            <div className="h-full rounded-[10px] border border-border bg-white p-6 sm:p-7">
              <h2 className="font-heading text-[1.75rem] font-extrabold uppercase italic leading-none text-foreground">
                {details.signsTitle ?? "Signs to Watch For"}
              </h2>
              <ul className="mt-5 space-y-3">
                {details.signs.map((sign) => (
                  <li key={sign} className="flex gap-3 font-body text-[15px] leading-6 text-graphite">
                    <AlertIcon size={20} className="mt-0.5 shrink-0 text-primary" />
                    {sign}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal className="h-full" delay={80}>
            <div className="h-full rounded-[10px] bg-dark-surface p-6 text-white sm:p-7">
              <h2 className="font-heading text-[1.75rem] font-extrabold uppercase italic leading-none">What We Do</h2>
              <ul className="mt-5 space-y-3">
                {details.work.map((item) => (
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

      <ServiceGuideSection guide={guide} serviceName={service.title} />

      <FaqSection faqs={serviceFaqs[slug] ?? []} />

      <HowItWorks />

      <section aria-labelledby="related-heading" className="bg-white py-20 sm:py-24">
        <div className="container-content">
          <Reveal>
            <SectionHeading id="related-heading" eyebrow="More Services" title="Other Ways We Can Help" />
          </Reveal>
          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {related.map((item) => (
              <Reveal key={item.slug} className="h-full">
                <ServiceCard service={item} index={allServices.indexOf(item)} />
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ArticlesSection articles={articles.filter((article) => article.relatedServices.includes(slug))} title="Helpful Reading" />

      <CtaBand />
      <ServiceSchema
        name={service.title}
        serviceType={serviceSeo[slug].serviceType}
        description={serviceSeo[slug].description}
        path={service.href}
      />
    </main>
  );
}

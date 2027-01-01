import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticlesSection } from "@/components/sections/ArticlesSection";
import { FaqSection } from "@/components/sections/FaqSection";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { ServiceGuideSection } from "@/components/sections/ServiceGuideSection";
import { ServiceSchema } from "@/components/seo/ServiceSchema";
import { CtaBand } from "@/components/ui/CtaBand";
import { CheckIcon } from "@/components/ui/Icons";
import { PageHero } from "@/components/ui/PageHero";
import { PricingNote } from "@/components/ui/PricingNote";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ServiceCard } from "@/components/ui/ServiceCard";
import { getArticle } from "@/data/articles";
import { getTextHref } from "@/data/business";
import { getLocation, locations } from "@/data/locations";
import { appointmentHref } from "@/data/navigation";
import { mainServices } from "@/data/services";
import { pageMeta } from "@/lib/seo";

type Params = { params: Promise<{ city: string }> };

export function generateStaticParams() {
  return locations.map((location) => ({ city: location.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const location = getLocation((await params).city);
  return location
    ? pageMeta({
        title: `Mobile Mechanic in ${location.area}`,
        description: location.metaDescription,
        path: location.href,
        image: { url: location.image, alt: location.imageAlt }
      })
    : {};
}

export default async function LocationPage({ params }: Params) {
  const location = getLocation((await params).city);

  if (!location) {
    notFound();
  }

  const textHref = getTextHref();
  const articles = location.articles.flatMap((slug) => getArticle(slug) ?? []);
  const services = mainServices
    .filter((service) => location.services.includes(service.slug))
    .sort((a, b) => location.services.indexOf(a.slug) - location.services.indexOf(b.slug));

  return (
    <main>
      <PageHero
        crumbs={[
          { label: "Home", href: "/" },
          { label: "Service Areas", href: "/service-areas" },
          { label: location.city }
        ]}
        eyebrow={location.area}
        title={`Mobile Mechanic in ${location.area}`}
        intro={location.intro}
        image={location.image}
        imageAlt={location.imageAlt}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Link href={appointmentHref} className="button-primary group gap-2">
            Request an Appointment
            <span className="transition-transform group-hover:translate-x-0.5" aria-hidden="true">→</span>
          </Link>
          {textHref ? (
            <a href={textHref} className="button-secondary">
              Text Us
            </a>
          ) : null}
        </div>
      </PageHero>

      <section aria-labelledby="about-area-heading" className="bg-background py-20 sm:py-24">
        <div className="container-content grid gap-6 lg:grid-cols-[1.2fr_1fr_0.9fr]">
          <Reveal className="h-full">
            <div className="h-full rounded-[10px] border border-border bg-white p-6 sm:p-7">
              <h2
                id="about-area-heading"
                className="font-heading text-[1.75rem] font-extrabold uppercase italic leading-none text-foreground"
              >
                {location.aboutTitle}
              </h2>
              {location.about.map((paragraph) => (
                <p key={paragraph} className="mt-4 font-body text-[15px] leading-7 text-graphite">
                  {paragraph}
                </p>
              ))}
            </div>
          </Reveal>
          <Reveal className="h-full" delay={80}>
            <div className="h-full rounded-[10px] bg-dark-surface p-6 text-white sm:p-7">
              <h2 className="font-heading text-[1.75rem] font-extrabold uppercase italic leading-none">
                {location.helpTitle}
              </h2>
              <ul className="mt-5 space-y-3">
                {location.help.map((item) => (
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

      {location.guide ? <ServiceGuideSection guide={location.guide} serviceName={`Mobile mechanic in ${location.city}`} /> : null}

      <section
        aria-labelledby="area-services-heading"
        className={`py-20 sm:py-24 ${location.guide ? "bg-background" : "bg-white"}`}
      >
        <div className="container-content">
          <Reveal>
            <SectionHeading
              id="area-services-heading"
              eyebrow="Services"
              title={`Mobile Repair in ${location.city}`}
            />
          </Reveal>
          <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {services.map((service, index) => (
              <Reveal key={service.slug} className="h-full">
                <ServiceCard service={service} index={index} />
              </Reveal>
            ))}
          </div>
          <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
            <Link href="/services" className="button-secondary">
              All Services
            </Link>
            <Link href="/fleet-services" className="button-secondary">
              Fleet Services
            </Link>
          </div>
        </div>
      </section>

      <HowItWorks />

      <FaqSection faqs={location.faqs} title={`${location.city} Questions`} />

      <ArticlesSection articles={articles} title="Helpful Reading" />

      <CtaBand />
      <ServiceSchema
        name={`Mobile mechanic in ${location.area}`}
        serviceType="Mobile auto repair"
        description={location.metaDescription}
        path={location.href}
        areas={[location.area]}
      />
    </main>
  );
}

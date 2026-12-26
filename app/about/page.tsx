import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { CtaBand } from "@/components/ui/CtaBand";
import { CalendarCheckIcon, ChatIcon, CheckIcon, PulseIcon } from "@/components/ui/Icons";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { business } from "@/data/business";
import { appointmentHref } from "@/data/navigation";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Joshua Corona, ASE Certified Mechanic",
  description:
    "Meet Joshua Corona, owner of The Timely Toolbox: an ASE certified mobile mechanic in Maricopa, AZ with 25+ certifications, voted Top 3 by the community.",
  path: "/about"
});

const approach = [
  {
    title: "Diagnose First",
    text: "The real cause is found before parts are replaced, so you only pay for the repairs your vehicle needs.",
    Icon: PulseIcon
  },
  {
    title: "Talk to Your Technician",
    text: "No service desk and no hand-offs. You deal directly with Joshua, the technician working on your vehicle.",
    Icon: ChatIcon
  },
  {
    title: "We Come to You",
    text: "A mobile service by appointment: we bring the tools to your home, workplace or fleet yard and give each vehicle dedicated time.",
    Icon: CalendarCheckIcon
  },
  {
    title: "Estimates Before Work",
    text: "You know what's being done and why before any repair begins. No surprise work.",
    Icon: CheckIcon
  }
];

export default function AboutPage() {
  return (
    <main>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "About" }]}
        eyebrow="About The Timely Toolbox"
        title="Mobile Auto Repair You Can Trust in Maricopa, AZ."
        intro="The Timely Toolbox LLC is an independently owned mobile automotive repair business focused on professional diagnostics, quality repairs and honest service."
        image="/images/owner-engine-work.webp"
        imageAlt="Joshua Corona working on an engine with tools laid out on the fender"
      >
        <Link href={appointmentHref} className="button-primary group gap-2">
          Request an Appointment
          <span className="transition-transform group-hover:translate-x-0.5" aria-hidden="true">→</span>
        </Link>
      </PageHero>

      <section aria-labelledby="story-heading" className="bg-background py-20 sm:py-24">
        <div className="container-content grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:items-start">
          <Reveal>
            <SectionHeading
              id="story-heading"
              align="left"
              eyebrow="Meet the Owner"
              title="Hi, I'm Joshua Corona."
            />
            <figure className="mt-8 max-w-md">
              <div className="relative aspect-[4/5] overflow-hidden rounded-[10px] bg-graphite">
                <Image
                  src="/images/award-creme-de-la-copa-2025.webp"
                  alt="Crème de la Copa 2025 plaque: The Timely Toolbox LLC voted Top 3 Best Automotive Repair by the Maricopa community"
                  fill
                  sizes="(max-width: 1023px) 100vw, 28rem"
                  className="object-cover"
                />
              </div>
              <figcaption className="mt-3 font-body text-sm text-muted-foreground">
                {business.awards.title}, {business.awards.years}. {business.awards.source}.
              </figcaption>
            </figure>
          </Reveal>
          <Reveal delay={100}>
            <div className="space-y-5 font-body text-base leading-8 text-muted-foreground">
              <p>
                I own and run The Timely Toolbox LLC, an independently owned mobile automotive repair business based in
                Maricopa, Arizona. Instead of a traditional shop, I bring professional diagnostics and repairs to you,
                at your home, your workplace or your fleet yard.
              </p>
              <p>
                My background is in technical training: I hold ASE credentials and more than 25 certifications,
                including Ford and Lincoln dealer training. The Maricopa community has also voted The Timely Toolbox one
                of the Top 3 auto repair businesses in town.
              </p>
              <p>
                Every job starts with finding the real cause, explaining it clearly and giving you an estimate before
                any work begins. Alongside everyday repairs, I work with fleet and commercial vehicles and take on
                specialty work, from custom builds and fabrication to broken bolt extractions.
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      <section aria-labelledby="approach-heading" className="bg-white py-20 sm:py-24">
        <div className="container-content">
          <Reveal>
            <SectionHeading id="approach-heading" eyebrow="Our Approach" title="How We Take Care of You" />
          </Reveal>
          <ul className="mt-12 grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
            {approach.map(({ title, text, Icon }, index) => (
              <li key={title}>
                <Reveal className="h-full" delay={index * 70}>
                  <div className="relative h-full overflow-hidden rounded-[10px] border border-border bg-white p-6">
                    <span
                      className={`absolute left-0 top-0 h-[5px] w-[70px] -translate-x-2 -skew-x-[35deg] ${
                        index % 2 === 0 ? "bg-primary" : "bg-secondary"
                      }`}
                      aria-hidden="true"
                    />
                    <span className="grid h-[52px] w-[52px] -skew-x-[10deg] place-items-center rounded-lg bg-foreground text-white">
                      <Icon className="skew-x-[10deg]" />
                    </span>
                    <h3 className="mt-5 font-heading text-2xl font-extrabold uppercase italic leading-none text-foreground">
                      {title}
                    </h3>
                    <p className="mt-2 font-body text-sm leading-6 text-muted-foreground">{text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <HowItWorks />
      <WhyChooseUs />
      <CtaBand />
    </main>
  );
}

import type { Metadata } from "next";
import { AboutPreview } from "@/components/sections/AboutPreview";
import { ArticlesSection } from "@/components/sections/ArticlesSection";
import { ContactSection } from "@/components/sections/ContactSection";
import { DetailedServices } from "@/components/sections/DetailedServices";
import { FaqSection } from "@/components/sections/FaqSection";
import { FleetPreview } from "@/components/sections/FleetPreview";
import { Hero } from "@/components/sections/Hero";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { ServiceArea } from "@/components/sections/ServiceArea";
import { Services } from "@/components/sections/Services";
import { SpecialtyPreview } from "@/components/sections/SpecialtyPreview";
import { WhyChooseUs } from "@/components/sections/WhyChooseUs";
import { articles } from "@/data/articles";
import { homeFaqs } from "@/data/faqs";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Mobile Mechanic in Maricopa, AZ",
  description:
    "ASE certified mobile mechanic in Maricopa, AZ. Diagnostics and auto repair at your home or work, also in Casa Grande and Chandler. Voted Top 3 in Maricopa.",
  path: "/"
});

export default function HomePage() {
  return (
    <main>
      <Hero />
      {/* Six-icon overview bar stays directly below the Hero. */}
      <Services />
      {/* Separate detailed service cards. */}
      <DetailedServices />
      {/* Fleet work is a priority for the business: it comes right after the core services. */}
      <FleetPreview />
      <HowItWorks />
      <AboutPreview />
      <SpecialtyPreview />
      <WhyChooseUs />
      <ServiceArea />
      <FaqSection faqs={homeFaqs} title="Mobile Mechanic Questions" />
      <ArticlesSection articles={articles} />
      <ContactSection />
    </main>
  );
}

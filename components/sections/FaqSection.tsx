import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Faq } from "@/data/faqs";

/** Questions with the answers always visible, plus matching FAQPage structured data. */
export function FaqSection({ faqs, title = "Common Questions" }: { faqs: Faq[]; title?: string }) {
  const schema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: { "@type": "Answer", text: faq.answer }
    }))
  };

  return (
    <section aria-labelledby="faq-heading" className="bg-white py-20 sm:py-24">
      <div className="container-content">
        <Reveal>
          <SectionHeading id="faq-heading" eyebrow="FAQ" title={title} />
        </Reveal>
        <div className="mt-12 grid gap-5 md:grid-cols-2">
          {faqs.map((faq, index) => (
            <Reveal key={faq.question} className="h-full" delay={(index % 2) * 80}>
              <div className="relative h-full overflow-hidden rounded-[10px] border border-border bg-background p-6 sm:p-7">
                <span
                  className={`absolute left-0 top-0 h-[5px] w-[70px] -translate-x-2 -skew-x-[35deg] ${
                    index % 2 ? "bg-secondary" : "bg-primary"
                  }`}
                  aria-hidden="true"
                />
                <h3 className="font-body text-lg font-bold leading-6 text-foreground">{faq.question}</h3>
                <p className="mt-3 font-body text-[15px] leading-7 text-graphite">{faq.answer}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
      <script
        type="application/ld+json"
        // Built from our own data only.
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }}
      />
    </section>
  );
}

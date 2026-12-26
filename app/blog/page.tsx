import type { Metadata } from "next";
import { ArticleCard } from "@/components/ui/ArticleCard";
import { CtaBand } from "@/components/ui/CtaBand";
import { PageHero } from "@/components/ui/PageHero";
import { Reveal } from "@/components/ui/Reveal";
import { articles } from "@/data/articles";
import { pageMeta } from "@/lib/seo";

export const metadata: Metadata = pageMeta({
  title: "Car Care Tips for Arizona Drivers",
  description:
    "Plain-language car care advice from a mobile mechanic in Maricopa, AZ: repair costs, no-starts, batteries in the heat, warning lights and choosing a mechanic.",
  path: "/blog"
});

export default function BlogPage() {
  return (
    <main>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Blog" }]}
        eyebrow="Blog"
        title="Car Care Tips for Arizona Drivers"
        intro="Straight answers to common car questions, from a mobile mechanic in Maricopa."
      />
      <section aria-label="Articles" className="bg-background py-20 sm:py-24">
        <div className="container-content grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {articles.map((article) => (
            <Reveal key={article.slug} className="h-full">
              <ArticleCard article={article} />
            </Reveal>
          ))}
        </div>
      </section>
      <CtaBand />
    </main>
  );
}

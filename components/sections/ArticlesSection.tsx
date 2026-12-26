import Link from "next/link";
import { ArticleCard } from "@/components/ui/ArticleCard";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import type { Article } from "@/data/articles";

/** Up to three article cards with a link to all articles. */
export function ArticlesSection({
  articles,
  title = "Car Care Tips",
  tone = "gray"
}: {
  articles: Article[];
  title?: string;
  tone?: "gray" | "white";
}) {
  if (articles.length === 0) return null;

  return (
    <section
      aria-labelledby="articles-heading"
      className={`py-20 sm:py-24 ${tone === "white" ? "bg-white" : "bg-background"}`}
    >
      <div className="container-content">
        <Reveal>
          <SectionHeading id="articles-heading" eyebrow="From the Blog" title={title} />
        </Reveal>
        <div className="mt-12 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {articles.slice(0, 3).map((article) => (
            <Reveal key={article.slug} className="h-full">
              <ArticleCard article={article} />
            </Reveal>
          ))}
        </div>
        <div className="mt-10 text-center">
          <Link href="/blog" className="button-secondary">
            All Articles
          </Link>
        </div>
      </div>
    </section>
  );
}

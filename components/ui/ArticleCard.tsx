import Image from "next/image";
import Link from "next/link";
import type { Article } from "@/data/articles";

export function ArticleCard({ article }: { article: Article }) {
  return (
    <article className="card-sweep group relative flex h-full flex-col overflow-hidden rounded-[10px] border border-border bg-card transition duration-300 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgb(23_23_23/0.10)]">
      <div className="service-card-media relative aspect-[16/10] overflow-hidden bg-dark-surface">
        <Image
          src={article.image}
          alt={article.imageAlt}
          fill
          sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 400px"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
        />
      </div>
      <div className="flex flex-1 flex-col px-6 pb-6 pt-4">
        <p className="font-body text-xs font-bold uppercase tracking-[0.12em] text-primary">{article.topic}</p>
        <h3 className="mt-2 font-heading text-[1.75rem] font-extrabold uppercase italic leading-[0.95] text-foreground">
          {article.title}
        </h3>
        <p className="mt-3 flex-1 font-body text-sm leading-6 text-muted-foreground">{article.description}</p>
        <Link
          href={`/blog/${article.slug}`}
          className="stretched-link mt-5 inline-flex w-fit items-center gap-1.5 font-body text-sm font-bold text-primary"
        >
          Read Article
          <span className="sr-only">: {article.title}</span>
          <span className="transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true">
            →
          </span>
        </Link>
      </div>
    </article>
  );
}

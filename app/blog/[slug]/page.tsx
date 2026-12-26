import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArticlesSection } from "@/components/sections/ArticlesSection";
import { JsonLd } from "@/components/seo/JsonLd";
import { CtaBand } from "@/components/ui/CtaBand";
import { PageHero } from "@/components/ui/PageHero";
import { articles, formatDate, getArticle } from "@/data/articles";
import { business, getTextHref } from "@/data/business";
import { appointmentHref } from "@/data/navigation";
import { getService } from "@/data/services";
import { absoluteUrl, pageMeta } from "@/lib/seo";

type Params = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const article = getArticle((await params).slug);
  return article
    ? pageMeta({
        title: article.seoTitle,
        description: article.description,
        path: `/blog/${article.slug}`,
        image: { url: article.image, alt: article.imageAlt },
        article: { published: article.published, modified: article.modified }
      })
    : {};
}

export default async function ArticlePage({ params }: Params) {
  const article = getArticle((await params).slug);

  if (!article) {
    notFound();
  }

  const path = `/blog/${article.slug}`;
  const textHref = getTextHref();
  const services = article.relatedServices.flatMap((slug) => getService(slug) ?? []);

  return (
    <main>
      <PageHero
        crumbs={[{ label: "Home", href: "/" }, { label: "Blog", href: "/blog" }, { label: article.title }]}
        eyebrow={article.topic}
        title={article.title}
        intro={
          <>
            By {business.shortName} · <time dateTime={article.modified}>{formatDate(article.modified)}</time>
          </>
        }
        image={article.image}
        imageAlt={article.imageAlt}
      />

      <section className="bg-white py-16 sm:py-20">
        <div className="container-content grid gap-12 lg:grid-cols-[minmax(0,1fr)_300px]">
          <article className="min-w-0 max-w-3xl">
            <div className="relative overflow-hidden rounded-[10px] border border-border bg-background p-6 sm:p-7">
              <span
                className="absolute left-0 top-0 h-[5px] w-[70px] -translate-x-2 -skew-x-[35deg] bg-primary"
                aria-hidden="true"
              />
              <h2 className="font-heading text-2xl font-extrabold uppercase italic leading-none text-foreground">
                Quick Answer
              </h2>
              <p className="mt-3 font-body text-base leading-7 text-foreground">{article.answer}</p>
            </div>
            <div className="article-body mt-8">{article.body}</div>
            <div className="mt-10 rounded-[10px] border border-border p-6 sm:p-7">
              <p className="font-heading text-2xl font-extrabold uppercase italic leading-none text-foreground">
                About {business.shortName}
              </p>
              <p className="mt-3 font-body text-[15px] leading-7 text-muted-foreground">
                We&apos;re a mobile auto repair business based in {business.city}, {business.state}, owned by{" "}
                <Link href="/about" className="font-semibold text-primary">
                  {business.owner}
                </Link>
                , an ASE certified technician with 25+ technical certifications. The Maricopa community voted us a Top 3
                automotive repair business in {business.awards.years.replace("&", "and")}.
              </p>
            </div>
            <p className="mt-10 border-t border-border pt-6 font-body text-sm leading-6 text-muted-foreground">
              This article is general information. Vehicles differ, so follow your owner&apos;s manual and have a
              qualified technician check any safety concern.
            </p>
          </article>

          <aside className="space-y-5 lg:sticky lg:top-28 lg:self-start">
            <div className="rounded-[10px] bg-dark-surface p-6 text-white">
              <p className="font-heading text-2xl font-extrabold uppercase italic leading-none">Need a Hand?</p>
              <p className="mt-3 font-body text-sm leading-6 text-white/75">
                We come to you in Maricopa, Casa Grande, Chandler and surrounding communities.
              </p>
              <div className="mt-5 flex flex-col gap-3">
                <Link href={appointmentHref} className="button-primary">
                  Request an Appointment
                </Link>
                {textHref ? (
                  <a href={textHref} className="button-on-dark">
                    Text Us
                  </a>
                ) : null}
              </div>
            </div>
            <nav aria-label="Related services" className="rounded-[10px] border border-border p-6">
              <p className="font-heading text-2xl font-extrabold uppercase italic leading-none text-foreground">
                Related Services
              </p>
              <ul className="mt-4 space-y-2.5">
                {services.map((service) => (
                  <li key={service.slug}>
                    <Link
                      href={service.href}
                      className="font-body text-sm font-semibold text-foreground transition-colors hover:text-primary"
                    >
                      {service.title} <span className="text-primary" aria-hidden="true">→</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          </aside>
        </div>
      </section>

      <ArticlesSection articles={articles.filter((item) => item.slug !== article.slug)} title="More Car Care Tips" />
      <CtaBand />

      <JsonLd
        data={{
          "@type": "BlogPosting",
          headline: article.title,
          description: article.description,
          image: absoluteUrl(article.image),
          datePublished: article.published,
          dateModified: article.modified,
          mainEntityOfPage: absoluteUrl(path),
          author: { "@type": "Organization", name: business.shortName, url: business.domain },
          publisher: { "@id": `${business.domain}/#business` }
        }}
      />
    </main>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ChevronLeft } from "@/components/icons";
import { articles, formatNewsDate } from "@/data/news";
import { blur } from "@/lib/blur";
import { sizes } from "@/lib/image-sizes";

type Props = PageProps<"/news/[slug]">;

/** Stops a score such as 0-15 from splitting over two lines. */
const keepScores = (text: string) => text.replace(/(\d)-(?=\d)/g, "$1\u2060-\u2060");

export function generateStaticParams() {
  return articles.map(({ id }) => ({ slug: id }));
}

async function getArticle(params: Props["params"]) {
  const { slug } = await params;
  return articles.find((a) => a.id === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const article = await getArticle(params);
  return { title: article.title, description: article.summary };
}

async function ArticleBody({ params }: Props) {
  const article = await getArticle(params);
  const others = articles.filter((a) => a.id !== article.id);
  const related = [
    ...others.filter((a) => a.category === article.category),
    ...others.filter((a) => a.category !== article.category),
  ].slice(0, 4);

  return (
    <>
      <article className="wrap py-10 lg:py-16">
        <Link href="/news" className="inline-flex items-center gap-1.5 font-semibold text-brand hover:underline">
          <ChevronLeft className="size-4" />
          All news
        </Link>
        <p className="mt-8 font-bold text-brand">{article.category}</p>
        <h1 className="heading mt-3 text-4xl lg:text-6xl">{article.title}</h1>
        <time dateTime={article.date} className="mt-4 block text-muted">
          {formatNewsDate(article.date)}
        </time>
        <figure className="mt-8">
          <Image
            src={article.image}
            alt=""
            width={1600}
            height={900}
            sizes={sizes.article}
            {...blur(article.image)}
            loading="eager"
            className="aspect-video w-full lg:aspect-[21/9] object-cover object-[50%_30%]"
          />
          <figcaption className="mt-2 text-sm text-muted">{article.caption}</figcaption>
        </figure>
        <div className="mt-10 grid gap-6 text-lg leading-relaxed lg:grid-cols-[1fr_2fr] lg:gap-14">
          <div>
            <p className="text-xl leading-snug font-bold lg:text-2xl">{keepScores(article.summary)}</p>
            <dl className="mt-8 border-t-4 border-brand bg-mist px-6 py-2 text-base">
              {article.facts.map(([label, value]) => (
                <div key={label} className="border-b border-line py-4 last:border-0">
                  <dt className="text-sm text-muted">{label}</dt>
                  <dd className="mt-1 leading-snug font-semibold">{keepScores(value)}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="space-y-6">
            {article.body.map((part) =>
              typeof part === "string" ? (
                <p key={part}>{keepScores(part)}</p>
              ) : (
                <h2 key={part.heading} className="pt-3 text-2xl leading-snug font-bold">
                  {part.heading}
                </h2>
              ),
            )}
            {article.lineup && (
              <div className="border-t border-line pt-6 text-base">
                <h2 className="text-lg font-bold">Louth team</h2>
                <p className="mt-2">{article.lineup}</p>
              </div>
            )}
          </div>
        </div>
      </article>
      <section aria-labelledby="more-news" className="bg-mist py-12 lg:py-16">
        <div className="wrap">
          <h2 id="more-news" className="heading text-3xl lg:text-4xl">
            More News
          </h2>
          <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((a) => (
              <li key={a.id} className="group relative">
                <div className="relative aspect-[16/10] overflow-hidden bg-night">
                  <Image
                    src={a.image}
                    alt=""
                    fill
                    sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover object-[50%_30%] transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <p className="mt-4 text-sm font-bold text-brand">{a.category}</p>
                <h3 className="mt-1 text-lg leading-snug font-bold">
                  <Link href={`/news/${a.id}`} className="after:absolute after:inset-0 group-hover:underline">
                    {a.title}
                  </Link>
                </h3>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

export default function ArticlePage(props: Props) {
  return (
    <Suspense fallback={<div className="min-h-dvh" />}>
      <ArticleBody {...props} />
    </Suspense>
  );
}

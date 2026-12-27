import Image from "next/image";
import Link from "next/link";
import { formatNewsDate, type Article } from "@/data/news";
import { Slider } from "../slider";
import { ArrowRight } from "../icons";

export function LatestNews({ articles }: { articles: Article[] }) {
  const [featured, ...rest] = articles;
  return (
    <section
      aria-labelledby="latest-news"
      className="on-dark overflow-hidden bg-linear-to-br from-brand-dark to-brand-deep py-14 text-white lg:py-20"
    >
      <div className="wrap">
        <div className="flex items-end justify-between gap-6">
          <h2 id="latest-news" className="heading text-4xl lg:text-5xl">
            Latest News
          </h2>
          <Link href="/news" className="flex shrink-0 items-center gap-2 pb-1 font-semibold hover:underline">
            All news <ArrowRight className="size-4" />
          </Link>
        </div>

        <article className="group relative mt-8 bg-white/10 p-2">
          <div className="relative aspect-[16/10] overflow-hidden lg:aspect-[21/9]">
            <Image
              src={featured.image}
              alt=""
              fill
              sizes="100vw"
              className="object-cover object-[50%_20%] transition-transform duration-500 group-hover:scale-[1.02]"
            />
          </div>
          <div className="crest-cut bg-white p-6 text-ink lg:absolute lg:right-6 lg:bottom-6 lg:w-md lg:p-8">
            <p className="text-sm">Featured</p>
            <p className="mt-3 text-sm font-bold text-brand">{featured.category}</p>
            <h3 className="heading mt-2 text-2xl lg:text-3xl">
              <Link href={`/news/${featured.id}`} className="after:absolute after:inset-0 group-hover:text-brand">
                {featured.title}
              </Link>
            </h3>
            <time dateTime={featured.date} className="mt-3 block text-sm text-muted">
              {formatNewsDate(featured.date)}
            </time>
          </div>
        </article>

        <Slider label="More news">
          {rest.map((a) => (
            <article key={a.id} className="group relative">
              <div className="relative aspect-[4/3] overflow-hidden bg-night">
                <Image
                  src={a.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 25vw, 80vw"
                  className="object-cover object-[50%_30%] transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <p className="mt-4 text-sm font-medium">{a.category}</p>
              <h3 className="mt-1.5 text-xl leading-snug font-bold text-balance">
                <Link href={`/news/${a.id}`} className="after:absolute after:inset-0 group-hover:underline">
                  {a.title}
                </Link>
              </h3>
              <time dateTime={a.date} className="mt-2 block text-sm">
                {formatNewsDate(a.date)}
              </time>
            </article>
          ))}
        </Slider>
      </div>
    </section>
  );
}

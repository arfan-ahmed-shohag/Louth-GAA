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
      className="on-dark overflow-hidden bg-linear-to-br from-brand-dark to-brand-deep py-16 text-white lg:py-20"
    >
      <div className="wrap">
        <div className="flex items-end justify-between gap-6">
          <h2 id="latest-news" className="heading text-4xl lg:text-5xl">
            Latest News
          </h2>
          <Link href="/news" className="hidden shrink-0 items-center gap-2 pb-1 font-semibold hover:underline lg:flex">
            All news <ArrowRight className="size-4" />
          </Link>
        </div>

        <article className="group relative mt-6 px-2 lg:mt-8 lg:bg-white/10 lg:p-2">
          <div className="relative aspect-video overflow-hidden rounded-xs lg:aspect-[21/9] lg:rounded-none">
            <Image
              src={featured.image}
              alt=""
              fill
              sizes="100vw"
              className="object-cover object-[50%_20%] lg:object-[50%_6%] transition-transform duration-500 group-hover:scale-[1.02]"
            />
            <div className="absolute inset-0 bg-linear-to-b from-night/60 to-transparent to-35% lg:hidden" />
            <p className="absolute top-4 left-4 text-sm font-bold tracking-wide uppercase lg:hidden">Featured</p>
          </div>
          <div className="mt-4 lg:crest-cut lg:mt-0 lg:bg-white lg:text-ink lg:absolute lg:right-6 lg:bottom-6 lg:w-md lg:p-8">
            <p className="hidden text-sm lg:block">Featured</p>
            <p className="text-xs font-bold tracking-wide uppercase lg:mt-3 lg:text-sm lg:tracking-normal lg:text-brand lg:normal-case">{featured.category}</p>
            <h3 className="mt-2 text-base leading-5 font-bold uppercase lg:heading lg:text-3xl lg:leading-[1.15] lg:font-normal">
              <Link href={`/news/${featured.id}`} className="after:absolute after:inset-0 lg:group-hover:text-brand">
                {featured.title}
              </Link>
            </h3>
            <time dateTime={featured.date} className="mt-2 block text-xs lg:mt-3 lg:text-sm lg:text-muted">
              {formatNewsDate(featured.date)}
            </time>
          </div>
        </article>

        <Slider label="More news">
          {rest.map((a) => (
            <article key={a.id} className="group relative">
              <div className="relative aspect-[9/5] overflow-hidden rounded-xs bg-night lg:aspect-[4/3] lg:rounded-none">
                <Image
                  src={a.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 25vw, 80vw"
                  className="object-cover object-[50%_30%] transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <p className="mt-4 text-xs font-bold tracking-wide uppercase lg:text-sm lg:font-medium lg:tracking-normal lg:normal-case">{a.category}</p>
              <h3 className="mt-2 text-base leading-5 font-bold lg:mt-1.5 lg:text-xl lg:leading-snug lg:text-balance">
                <Link href={`/news/${a.id}`} className="after:absolute after:inset-0 group-hover:underline">
                  {a.title}
                </Link>
              </h3>
              <time dateTime={a.date} className="mt-2 block text-xs lg:text-sm">
                {formatNewsDate(a.date)}
              </time>
            </article>
          ))}
        </Slider>
        <Link
          href="/news"
          className="mt-10 flex items-center justify-end gap-3 text-sm font-bold tracking-wide uppercase hover:underline lg:hidden"
        >
          View more <ArrowRight className="size-4" />
        </Link>
      </div>
    </section>
  );
}

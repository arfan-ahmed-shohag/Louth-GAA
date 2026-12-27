"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { formatNewsDate, type Article } from "@/data/news";
import { ArrowRight, ChevronLeft, ChevronRight } from "../icons";

const arrow =
  "grid size-11 shrink-0 place-items-center self-center bg-brand text-white transition-colors hover:bg-brand-dark";

/**
 * Shows the articles marked `featured`, and moves on by itself when the red
 * line on the active card fills up. Hovering the cards or tabbing into the
 * hero pauses it. With reduced motion on, it only moves when clicked.
 */
export function Hero({ articles }: { articles: Article[] }) {
  const [index, setIndex] = useState(0);
  const current = articles[index];
  // Screen readers hear a change only when the visitor asked for it.
  const [announce, setAnnounce] = useState(false);
  const show = (next: number, byVisitor = true) => {
    setAnnounce(byVisitor);
    setIndex((next + articles.length) % articles.length);
  };

  return (
    <section
      aria-label="Top stories"
      className="group/hero on-dark relative isolate flex min-h-[36rem] flex-col justify-end overflow-hidden bg-night text-white lg:min-h-[min(50rem,calc(100dvh-11.25rem))]"
    >
      {articles.map((a, i) => (
        <Image
          key={a.id}
          src={a.image}
          alt=""
          fill
          sizes="100vw"
          loading="eager"
          fetchPriority={i === 0 ? "high" : "low"}
          className={`-z-20 object-cover object-[65%_50%] transition-opacity duration-700 ${i === index ? "opacity-100" : "opacity-0"}`}
        />
      ))}
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-night/90 via-night/45 to-night/10 lg:bg-linear-to-r lg:from-night/90 lg:via-night/50 lg:to-transparent" />

      <div className="wrap flex flex-1 flex-col justify-end pt-16 pb-10 lg:justify-center lg:pb-12">
        <div aria-live={announce ? "polite" : "off"} className="max-w-xl lg:ml-10">
          <p className="text-xs font-bold tracking-wider uppercase">{current.category}</p>
          <h1 className="heading mt-3 text-4xl sm:text-5xl lg:text-6xl">
            {current.title}
          </h1>
          <p className="mt-5 text-xs font-bold tracking-wider uppercase">
            <time dateTime={current.date}>{formatNewsDate(current.date)}</time>
          </p>
        </div>
        <Link
          href={`/news/${current.id}`}
          className="mt-10 inline-flex h-11 items-center gap-3 self-start rounded-xs bg-brand-bright px-4.5 text-sm font-bold tracking-wide uppercase transition-colors hover:bg-brand lg:ml-10"
        >
          Read
          <span className="sr-only">: {current.title}</span>
          <ArrowRight />
        </Link>
      </div>

      <div className="group/cards wrap flex">
        <button type="button" aria-label="Previous story" onClick={() => show(index - 1)} className={arrow}>
          <ChevronLeft />
        </button>
        <ul className="grid min-w-0 flex-1 md:grid-cols-3">
          {articles.map((a, i) => (
            <li key={a.id} className={i === index ? "" : "hidden md:block"}>
              <button
                type="button"
                aria-current={i === index}
                onClick={() => show(i)}
                className={`relative flex h-full min-h-32 w-full flex-col px-4 py-4 text-left transition-colors lg:min-h-36 ${
                  i === index
                    ? "bg-white text-ink"
                    : "bg-night hover:bg-brand-deep"
                }`}
              >
                {i === index && (
                  <span
                    onAnimationEnd={() => show(index + 1, false)}
                    className="absolute top-0 left-0 h-1 w-full origin-left animate-story bg-brand group-hover/cards:[animation-play-state:paused] group-has-focus-visible/hero:[animation-play-state:paused] motion-reduce:w-16 motion-reduce:animate-none"
                  />
                )}
                <span className={`block text-xs font-bold tracking-wider uppercase ${i === index ? "text-brand" : ""}`}>
                  {a.category}
                </span>
                <span className="mt-3 line-clamp-2 text-sm leading-relaxed">
                  {a.title}
                </span>
              </button>
            </li>
          ))}
        </ul>
        <button type="button" aria-label="Next story" onClick={() => show(index + 1)} className={arrow}>
          <ChevronRight />
        </button>
      </div>
    </section>
  );
}

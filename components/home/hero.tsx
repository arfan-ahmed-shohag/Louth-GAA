"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef, useState } from "react";
import { formatNewsDate, type Article } from "@/data/news";
import { ArrowRight, ChevronLeft, ChevronRight } from "../icons";
import { blur } from "@/lib/blur";
import { sizes } from "@/lib/image-sizes";

const arrow =
  "hidden size-11 shrink-0 place-items-center self-center bg-brand text-white transition-colors hover:bg-brand-dark md:grid";

/**
 * Shows the articles marked `featured`, and moves on by itself when the red
 * line on the active card fills up. Hovering the cards or tabbing into the
 * hero pauses it. Phones show one card with the next peeking in, and swipe. With reduced motion on, it only moves when clicked.
 */
export function Hero({ articles }: { articles: Article[] }) {
  const [index, setIndex] = useState(0);
  const current = articles[index];
  // Screen readers hear a change only when the visitor asked for it.
  const [announce, setAnnounce] = useState(false);
  const touchStart = useRef(0);
  const show = (next: number, byVisitor = true) => {
    setAnnounce(byVisitor);
    setIndex((next + articles.length) % articles.length);
  };

  return (
    <section
      aria-label="Top stories"
      className="group/hero on-dark relative isolate flex min-h-[45.5rem] flex-col justify-end overflow-clip bg-night text-white lg:min-h-[min(50rem,calc(100dvh-9rem))]"
    >
      {articles.map((a, i) => (
        <Image
          key={a.id}
          src={a.image}
          alt=""
          fill
          sizes={sizes.full}
          {...blur(a.image)}
          loading="eager"
          fetchPriority={i === 0 ? "high" : "low"}
          style={{ "--focus": a.phoneFocus, "--zoom": a.phoneZoom } as React.CSSProperties}
          className={`-z-20 origin-bottom object-cover max-md:scale-(--zoom,1) object-[var(--focus,65%)_50%] md:object-[65%_12%] transition-opacity duration-700 ${i === index ? "opacity-100" : "opacity-0"}`}
        />
      ))}
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-night/90 via-night/45 to-night/0 lg:bg-linear-to-r lg:from-night/90 lg:via-night/50 lg:to-transparent" />

      <div className="wrap flex flex-1 flex-col justify-end pt-16 pb-21 lg:justify-center lg:pb-12">
        <div aria-live={announce ? "polite" : "off"} className="max-w-xl lg:ml-10">
          <p className="text-xs font-bold tracking-wider uppercase">{current.category}</p>
          <h1 className="heading mt-3 text-4xl text-pretty sm:text-5xl lg:text-6xl lg:text-balance">
            {current.title}
          </h1>
          <p className="mt-4 text-xs lg:mt-5 font-bold tracking-wider uppercase">
            <time dateTime={current.date}>{formatNewsDate(current.date)}</time>
          </p>
        </div>
        <Link
          href={`/news/${current.id}`}
          className="mt-4 inline-flex lg:mt-10 h-11 items-center gap-3 self-start rounded-xs bg-brand-bright px-4.5 text-sm font-bold tracking-wide uppercase transition-colors hover:bg-brand lg:ml-10"
        >
          Read
          <span className="sr-only">: {current.title}</span>
          <ArrowRight />
        </Link>
      </div>

      <div className="group/cards wrap flex pb-2 md:pb-0">
        <button type="button" aria-label="Previous story" onClick={() => show(index - 1)} className={arrow}>
          <ChevronLeft />
        </button>
        <ul
          style={{ "--story": index } as React.CSSProperties}
          onTouchStart={(e) => {
            touchStart.current = e.changedTouches[0].clientX;
          }}
          onTouchEnd={(e) => {
            const moved = e.changedTouches[0].clientX - touchStart.current;
            if (Math.abs(moved) > 40) show(index + (moved < 0 ? 1 : -1));
          }}
          className="flex min-w-0 flex-1 touch-pan-y transition-transform duration-500 max-md:translate-x-[calc(var(--story)*-100%)] md:grid md:grid-cols-3"
        >
          {articles.map((a, i) => (
            <li key={a.id} className="w-full shrink-0 md:w-auto">
              <button
                type="button"
                aria-current={i === index}
                onClick={() => show(i)}
                onFocus={() => show(i)}
                className={`relative flex h-full min-h-28 w-full flex-col px-4 py-4 text-left transition-colors lg:min-h-36 lg:px-7 lg:pt-8 lg:pb-6 ${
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
                <span className="mt-2 line-clamp-3 text-base leading-snug font-semibold text-balance lg:mt-2.5 lg:text-lg xl:text-xl">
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

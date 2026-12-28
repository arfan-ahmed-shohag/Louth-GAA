"use client";

import Image from "next/image";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import { articles, formatNewsDate, newsCategories, type NewsCategory } from "@/data/news";
import { CloseIcon, SearchIcon } from "./icons";
import { PageHero } from "./page-hero";
import { Pills } from "./pills";
import { Select } from "./select";
import { heroes } from "@/data/heroes";
import { blur } from "@/lib/blur";
import { sizes } from "@/lib/image-sizes";

type Filter = "All News" | NewsCategory;

const options = (["All News", ...newsCategories] as const).map((c) => ({ value: c, label: c }));

/** Reads ?category= so links such as "Club news" open the right list. */
export function NewsBrowser() {
  const param = useSearchParams().get("category");
  const category = newsCategories.find((c) => c === param) ?? "All News";
  return (
    <NewsView
      category={category}
      onCategory={(c) =>
        window.history.replaceState(
          null,
          "",
          c === "All News" ? "/news" : `/news?category=${encodeURIComponent(c)}`,
        )
      }
    />
  );
}

export function NewsView({
  category,
  onCategory = () => {},
}: {
  category: Filter;
  onCategory?: (category: Filter) => void;
}) {
  const [searching, setSearching] = useState(false);
  const [query, setQuery] = useState("");
  const term = query.trim().toLowerCase();
  const shown = articles.filter(
    (a) =>
      (category === "All News" || a.category === category) &&
      `${a.title} ${a.summary}`.toLowerCase().includes(term),
  );

  return (
    <>
      <PageHero title="Latest News" {...heroes["/news"]}>
        <Pills label="News category" options={options} value={category} onChange={onCategory} />
      </PageHero>
      <section aria-label="Articles" className="py-10 lg:bg-mist lg:py-14">
        {/* On phones the filter sits between the featured story and the rest. */}
        <div className="wrap grid grid-cols-1 gap-x-6 gap-y-10 sm:grid-cols-2 lg:block">
          <div className="order-2 sm:col-span-2">
            <div className="flex items-end justify-between gap-4">
              <Select label="Filter" options={options} value={category} onChange={onCategory} />
              <button
                type="button"
                aria-label={searching ? "Close news search" : "Search news"}
                aria-expanded={searching}
                onClick={() => {
                  setSearching(!searching);
                  setQuery("");
                }}
                className="grid size-11 shrink-0 lg:size-12 place-items-center bg-brand text-white transition-colors hover:bg-brand-dark"
              >
                {searching ? <CloseIcon /> : <SearchIcon />}
              </button>
            </div>
            {searching && (
              <input
                type="search"
                aria-label="Search news"
                autoFocus
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by team, club or competition"
                className="mt-4 h-12 w-full border border-line bg-white px-4"
              />
            )}
          </div>
          <p role="status" className="sr-only">
            {shown.length} articles
          </p>
          {shown.length === 0 && (
            <p className="order-3 sm:col-span-2 lg:mt-10">
              No articles match “{query.trim()}”. Try a shorter word or choose All News.
            </p>
          )}
          <ul className="contents lg:mt-8 lg:grid lg:grid-cols-4 lg:gap-x-6 lg:gap-y-10">
            {shown.map((a, i) => (
              <li key={a.id} className={i === 0 ? "order-1 sm:col-span-2 lg:row-span-2" : "order-3"}>
                <article className="group relative flex h-full flex-col px-2 lg:bg-white lg:px-0 lg:shadow-card">
                  <div className={`relative aspect-[9/5] overflow-hidden rounded-xs bg-night lg:rounded-none ${i === 0 ? "lg:aspect-auto lg:flex-1" : "lg:aspect-[16/10]"}`}>
                    <Image
                      src={a.image}
                      alt=""
                      fill
                      sizes={i === 0 ? sizes.newsLead : sizes.newsCard}
                      {...blur(a.image)}
                      loading={i === 0 ? "eager" : "lazy"}
                      className="object-cover object-[50%_30%] transition-transform duration-500 group-hover:scale-105"
                    />
                    {i === 0 && (
                      <>
                        <div className="absolute inset-0 bg-linear-to-b from-night/60 to-transparent to-35% lg:hidden" />
                        <p className="absolute top-4 left-4 text-sm font-bold tracking-wide text-white uppercase lg:hidden">Featured</p>
                      </>
                    )}
                  </div>
                  <div className="pt-4 lg:p-6">
                    <p className="text-xs font-bold tracking-wide text-brand uppercase lg:text-sm lg:tracking-normal lg:normal-case">{a.category}</p>
                    <h2 className={i === 0 ? "mt-2 text-base leading-5 font-bold uppercase lg:heading lg:text-4xl lg:leading-[1.25] lg:font-normal" : "mt-2 text-base leading-5 font-bold lg:text-xl lg:leading-snug lg:text-balance"}>
                      <Link href={`/news/${a.id}`} className="after:absolute after:inset-0 group-hover:text-brand">
                        {a.title}
                      </Link>
                    </h2>
                    <time dateTime={a.date} className="mt-2 block text-xs lg:mt-3 lg:text-sm lg:text-muted">
                      {formatNewsDate(a.date)}
                    </time>
                  </div>
                </article>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

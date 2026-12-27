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
      <PageHero title="Latest News" image="/images/history/2025-crowd.jpg">
        <Pills label="News category" options={options} value={category} onChange={onCategory} />
      </PageHero>
      <section aria-label="Articles" className="bg-mist py-10 lg:py-14">
        <div className="wrap">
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
              className="grid size-12 shrink-0 place-items-center bg-brand text-white transition-colors hover:bg-brand-dark"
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
          <p role="status" className="sr-only">
            {shown.length} articles
          </p>
          {shown.length === 0 && (
            <p className="mt-10">
              No articles match “{query.trim()}”. Try a shorter word or choose All News.
            </p>
          )}
          <ul className="mt-8 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
            {shown.map((a, i) => (
              <li key={a.id} className={i === 0 ? "sm:col-span-2 lg:row-span-2" : ""}>
                <article className="group relative flex h-full flex-col bg-white shadow-card">
                  <div className={`relative overflow-hidden bg-night ${i === 0 ? "aspect-[16/10] lg:aspect-auto lg:flex-1" : "aspect-[16/10]"}`}>
                    <Image
                      src={a.image}
                      alt=""
                      fill
                      sizes={i === 0 ? "(min-width: 1024px) 45vw, 100vw" : "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"}
                      loading={i === 0 ? "eager" : "lazy"}
                      className="object-cover object-[50%_30%] transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-5 lg:p-6">
                    <p className="text-sm font-bold text-brand">{a.category}</p>
                    <h2 className={i === 0 ? "heading mt-2 text-2xl lg:text-4xl" : "mt-2 text-xl leading-snug font-bold text-balance"}>
                      <Link href={`/news/${a.id}`} className="after:absolute after:inset-0 group-hover:text-brand">
                        {a.title}
                      </Link>
                    </h2>
                    <time dateTime={a.date} className="mt-3 block text-sm text-muted">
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

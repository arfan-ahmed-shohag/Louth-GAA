"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { crestFor, formatShortDate, nextMatch } from "@/data/fixtures";
import { articles } from "@/data/news";
import { accountLinks, nav, topLinks, type NavItem } from "@/data/site";
import { teams } from "@/data/teams";
import {
  ArrowRight,
  ChevronDown,
  CloseIcon,
  ExternalIcon,
  MenuIcon,
  SearchIcon,
} from "./icons";
import { TeamCards } from "./team-cards";

const iconButton =
  "grid size-12 place-items-center text-ink transition-colors hover:text-brand lg:size-11";

const drawerLink = "heading flex h-14 items-center text-xl";

const searchable = [
  ...nav.filter((i) => !i.external).map((i) => ({ ...i, type: "Page" })),
  ...teams.map((t) => ({
    label: t.name,
    href: `/teams/${t.slug}`,
    type: "Team",
  })),
  ...articles.map((a) => ({ label: a.title, href: `/news/${a.id}`, type: "News" })),
];

const opponent = nextMatch.home === "Louth" ? nextMatch.away : nextMatch.home;

function BarLink({ item }: { item: NavItem }) {
  const className = "hover:underline";
  return item.external ? (
    <a href={item.href} target="_blank" rel="noopener noreferrer" className={className}>
      {item.label}
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  ) : (
    <Link href={item.href} className={className}>
      {item.label}
    </Link>
  );
}

/** White menu and red next-match bar. The menu sticks on desktop only, as on the reference. */
export function Header() {
  const pathname = usePathname();
  const [panel, setPanel] = useState<"teams" | "search" | null>(null);
  const [query, setQuery] = useState("");
  const drawer = useRef<HTMLDialogElement>(null);
  const header = useRef<HTMLElement>(null);

  const close = () => {
    setPanel(null);
    setQuery("");
  };

  useEffect(() => {
    if (!panel) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setPanel(null);
      header.current
        ?.querySelector<HTMLElement>(`[aria-controls="${panel}-panel"]`)
        ?.focus();
    };
    const onPointer = (e: PointerEvent) => {
      if (!header.current?.contains(e.target as Node)) setPanel(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onPointer);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onPointer);
    };
  }, [panel]);

  const isActive = (href: string) =>
    pathname === href || pathname.startsWith(`${href}/`);

  const term = query.trim().toLowerCase();
  const results = term
    ? searchable.filter((i) => i.label.toLowerCase().includes(term)).slice(0, 6)
    : [];

  return (
    <>
    <header
      ref={header}
      onMouseLeave={() => setPanel((p) => (p === "teams" ? null : p))}
      className="relative z-40 bg-white lg:sticky lg:top-0"
    >
      <div className="wrap flex h-15 items-center justify-between gap-6 lg:grid lg:h-22 lg:grid-cols-[1fr_auto_1fr]">
        <Link href="/" onClick={close} className="shrink-0 justify-self-start">
          <Image
            src="/crests/louth.png"
            alt="Louth GAA home"
            width={287}
            height={315}
            className="h-12 w-auto lg:h-18"
            loading="eager"
          />
        </Link>

        <nav aria-label="Main" className="hidden self-stretch lg:block">
          <ul className="relative flex h-full items-stretch px-6 after:absolute after:inset-x-0 after:bottom-5.5 after:h-px after:bg-ink/20">
            {nav.map((item) => {
              const isTeams = item.href === "/teams";
              const lit =
                isActive(item.href) || (isTeams && panel === "teams");
              const linkClass = `relative flex items-center text-sm tracking-wide whitespace-nowrap uppercase transition-colors after:absolute after:inset-x-0 after:bottom-5.5 after:z-10 after:h-0.5 after:bg-brand after:transition-opacity hover:text-brand hover:after:opacity-100 ${
                lit ? "text-brand" : "after:opacity-0"
              }`;
              return (
                <li
                  key={item.label}
                  className="relative flex not-first:ml-5 xl:not-first:ml-12"
                  onMouseEnter={() =>
                    setPanel((p) =>
                      isTeams ? "teams" : p === "teams" ? null : p,
                    )
                  }
                >
                  {item.external ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={linkClass}
                    >
                      {item.label}
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  ) : (
                    <Link
                      href={item.href}
                      onClick={close}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      className={linkClass}
                    >
                      {item.label}
                    </Link>
                  )}
                  {isTeams && (
                    <button
                      type="button"
                      aria-label="Show teams menu"
                      aria-expanded={panel === "teams"}
                      aria-controls="teams-panel"
                      onClick={() =>
                        setPanel((p) => (p === "teams" ? null : "teams"))
                      }
                      className="absolute top-1/2 left-full grid h-6 w-5 -translate-y-1/2 place-items-center opacity-0 focus-visible:opacity-100"
                    >
                      <ChevronDown
                        className={`size-3.5 transition-transform ${panel === "teams" ? "rotate-180" : ""}`}
                      />
                    </button>
                  )}
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex shrink-0 divide-x divide-ink/20 justify-self-end lg:-mr-2.5 lg:divide-x-0">
          <button
            type="button"
            aria-label={panel === "search" ? "Close search" : "Search"}
            aria-expanded={panel === "search"}
            aria-controls="search-panel"
            onClick={() => setPanel((p) => (p === "search" ? null : "search"))}
            className={iconButton}
          >
            {panel === "search" ? <CloseIcon /> : <SearchIcon />}
          </button>
          <button
            type="button"
            aria-label="Open menu"
            aria-haspopup="dialog"
            onClick={() => {
              close();
              drawer.current?.showModal();
            }}
            className={iconButton}
          >
            <MenuIcon />
          </button>
        </div>
      </div>

      <div
        id="teams-panel"
        hidden={panel !== "teams"}
        className="on-dark absolute inset-x-0 top-full bg-linear-to-br from-brand-dark to-brand-deep shadow-panel"
      >
        <div className="wrap py-8">
          <TeamCards onNavigate={close} />
        </div>
      </div>

      <div
        id="search-panel"
        hidden={panel !== "search"}
        className="absolute inset-x-0 top-full border-t border-line bg-white shadow-panel"
      >
        {panel === "search" && (
          <div role="search" className="wrap py-8">
            <label htmlFor="site-search" className="text-sm font-semibold">
              Search news, teams and pages
            </label>
            <input
              id="site-search"
              type="search"
              autoFocus
              autoComplete="off"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              className="mt-2 w-full border-b-3 border-brand bg-mist px-4 py-3 text-lg outline-none"
            />
            <ul className="mt-3">
              {results.map((r) => (
                <li key={r.type + r.label}>
                  <Link
                    href={r.href}
                    onClick={close}
                    className="flex items-baseline justify-between gap-6 border-b border-line py-3 font-medium hover:text-brand"
                  >
                    {r.label}
                    <span className="text-sm font-normal text-muted">
                      {r.type}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <p role="status" className="mt-3 text-sm text-muted">
              {term && results.length === 0
                ? `Nothing found for “${query.trim()}”. Try a team or competition name.`
                : ""}
            </p>
          </div>
        )}
      </div>

      <dialog
        ref={drawer}
        aria-label="Menu"
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
        className="on-dark mr-0 ml-auto h-dvh max-h-none w-full max-w-md bg-linear-to-b from-brand-dark to-brand-deep text-white backdrop:bg-night/70"
      >
        <div className="flex min-h-full flex-col px-8 pb-10">
          <div className="flex h-18 items-center justify-end lg:h-22 lg:justify-between">
            <Image
              src="/crests/louth-white.png"
              alt=""
              width={287}
              height={315}
              className="hidden h-12 w-auto lg:block"
            />
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => drawer.current?.close()}
              className="-mr-2.5 grid size-11 place-items-center"
            >
              <CloseIcon />
            </button>
          </div>
          <nav aria-label="Full menu">
            <ul>
              {nav.map((item) => (
                <li key={item.label} className="border-b border-white/20">
                  {item.external ? (
                    <a
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={drawerLink}
                    >
                      {item.label}
                      <span className="sr-only">(opens in a new tab)</span>
                      <ExternalIcon className="ml-auto size-4" />
                    </a>
                  ) : (
                    <Link
                      href={item.href}
                      onClick={() => drawer.current?.close()}
                      aria-current={isActive(item.href) ? "page" : undefined}
                      className={drawerLink}
                    >
                      {item.label}
                      <ArrowRight className="ml-auto size-4" />
                    </Link>
                  )}
                  {item.href === "/teams" && (
                    <ul className="pb-4">
                      {teams.map((t) => (
                        <li key={t.slug}>
                          <Link
                            href={`/teams/${t.slug}`}
                            onClick={() => drawer.current?.close()}
                            className="flex items-center justify-between py-2.5 font-medium"
                          >
                            {t.name}
                            <ArrowRight className="size-4" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  )}
                </li>
              ))}
            </ul>
            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-3 font-bold">
              {[...topLinks, ...accountLinks].map((item) => (
                <li key={item.label} onClick={() => drawer.current?.close()}>
                  <BarLink item={item} />
                </li>
              ))}
            </ul>
          </nav>
        </div>
      </dialog>
    </header>
    <div className="on-dark match-bar text-white">
      <div className="wrap flex flex-wrap items-center justify-between gap-x-4 pt-3 pb-2 text-sm font-bold tracking-wide uppercase lg:h-14 lg:flex-nowrap lg:py-0">
        <div className="flex w-full min-w-0 items-center gap-1 lg:w-auto lg:gap-9">
          <span className="hidden lg:block">Next match</span>
          <Image src={crestFor(opponent)} alt="" width={80} height={80} className="size-10 shrink-0 object-contain" />
          <div className="min-w-0 flex-1">
            <div className="flex justify-between gap-3 leading-5">
              <p className="text-base leading-5">
                <span className="sr-only lg:hidden">Next match: </span>
                {opponent} ({nextMatch.home === "Louth" ? "H" : "A"})
              </p>
              <p className="shrink-0 lg:hidden">Senior football</p>
            </div>
            <time dateTime={nextMatch.dateTime} className="mt-1 block leading-5 lg:hidden">
              {nextMatch.time} {formatShortDate(nextMatch.dateTime)}
            </time>
          </div>
        </div>
        <p className="hidden lg:ml-auto lg:block">Senior football</p>
        <time dateTime={nextMatch.dateTime} className="hidden lg:block">
          {nextMatch.time} {formatShortDate(nextMatch.dateTime)}
        </time>
        <div className="mt-2 w-full border-t border-white/80 pt-2 lg:mt-0 lg:ml-4 lg:w-auto lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
          <Link href="/fixtures-results" className="inline-flex h-8 items-center gap-2 hover:underline">
            Match centre
            <ArrowRight className="size-4" />
          </Link>
        </div>
      </div>
    </div>
    </>
  );
}

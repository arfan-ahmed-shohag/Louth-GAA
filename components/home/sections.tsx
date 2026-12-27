import Image from "next/image";
import Link from "next/link";
import { fixtures } from "@/data/fixtures";
import { SHOP_URL, shopCards, usefulLinks } from "@/data/site";
import { MatchRow } from "../match-row";
import { ArrowRight, ExternalIcon, socials } from "../icons";

const title = "heading text-4xl lg:text-5xl";

export function UpcomingMatches() {
  return (
    <section aria-labelledby="upcoming" className="bg-mist py-14 lg:py-20">
      <div className="wrap">
        <div className="flex flex-wrap items-end justify-between gap-x-6 gap-y-3">
          <h2 id="upcoming" className={title}>
            Upcoming Matches
          </h2>
          <Link
            href="/fixtures-results"
            className="flex items-center gap-2 pb-1 font-semibold text-brand hover:underline"
          >
            All fixtures and results <ArrowRight className="size-4" />
          </Link>
        </div>
        <ul className="mt-8 space-y-9">
          {fixtures.slice(0, 4).map((f) => (
            <li key={f.id}>
              <MatchRow match={f} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function OnlineShop() {
  return (
    <section aria-labelledby="shop" className="py-14 lg:py-20">
      <div className="wrap">
        <h2 id="shop" className={`${title} text-brand`}>
          Online Shop
        </h2>
        <ul className="mt-8 grid gap-5 md:grid-cols-3 lg:gap-8">
          {shopCards.map((card) => (
            <li key={card.title}>
              <a
                href={SHOP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="crest-cut group relative block aspect-[4/3] overflow-hidden bg-night md:aspect-square"
              >
                <Image
                  src={card.image}
                  alt=""
                  fill
                  sizes="(min-width: 768px) 33vw, 100vw"
                  className="object-cover object-[50%_35%] transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute inset-0 bg-linear-to-t from-night via-night/40 via-30% to-transparent to-60%" />
                <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 text-white">
                  <span className="heading text-2xl lg:text-3xl">{card.title}</span>
                  <span className="grid size-11 shrink-0 place-items-center bg-brand transition-colors group-hover:bg-brand-dark">
                    <ExternalIcon />
                  </span>
                  <span className="sr-only">at O’Neills (opens in a new tab)</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

export function UsefulLinks() {
  return (
    <section aria-labelledby="useful-links" className="bg-mist py-14 lg:py-20">
      <div className="wrap">
        <h2 id="useful-links" className={title}>
          Useful Links
        </h2>
        <ul className="mt-8 grid gap-5 lg:grid-cols-3 lg:grid-rows-2">
          {usefulLinks.map((link, i) => {
            const body = (
              <>
                <Image
                  src={link.image}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 66vw, 100vw"
                  className="object-cover object-[50%_20%] transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute inset-0 bg-linear-to-t from-night/95 via-night/40 to-transparent" />
                <span className="absolute inset-x-0 bottom-0 p-6 text-white">
                  <span className={`heading block text-2xl ${i === 0 ? "lg:text-4xl" : ""}`}>
                    {link.title}
                  </span>
                  <span className="mt-1.5 flex items-center gap-2 font-medium">
                    {link.text}
                    <ArrowRight className="size-4 shrink-0 transition-transform group-hover:translate-x-1" />
                  </span>
                </span>
              </>
            );
            return (
              <li key={link.title} className={i === 0 ? "lg:col-span-2 lg:row-span-2 lg:min-h-[28rem]" : ""}>
                <Link
                  href={link.href}
                  className="group relative block h-full min-h-52 overflow-hidden border-b-4 border-brand bg-night"
                >
                  {body}
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

export function FollowUs() {
  return (
    <section aria-labelledby="follow-us" className="bg-white py-14 text-center lg:py-16">
      <div className="wrap">
        <h2 id="follow-us" className="heading text-3xl lg:text-4xl">
          Follow Us
        </h2>
        <ul className="mt-7 flex flex-wrap justify-center gap-x-6 gap-y-6 sm:gap-x-9 lg:gap-x-14">
          {socials.map((s) => (
            <li key={s.name}>
              <a
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                className="grid size-11 place-items-center transition-colors hover:text-brand"
              >
                <svg viewBox="0 0 24 24" aria-hidden="true" fill="currentColor" fillRule="evenodd" className="size-8">
                  <path d={s.path} />
                </svg>
                <span className="sr-only">{s.name} (opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

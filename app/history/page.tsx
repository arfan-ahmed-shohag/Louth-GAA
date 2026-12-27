import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "@/components/icons";
import { PageHero } from "@/components/page-hero";
import { heroes } from "@/data/heroes";

export const metadata: Metadata = { title: "History" };

const cards = [
  {
    title: "Louth GAA through the decades",
    href: "/history/louth-gaa",
    image: "/images/history/1957.jpg",
  },
  {
    title: "Inter-County Roll of Honour",
    href: "/history/roll-of-honour",
    image: "/images/history/2025-cup.jpg",
  },
];

export default function HistoryPage() {
  return (
    <>
      <PageHero title="History" {...heroes["/history"]} />
      <section aria-label="Explore" className="bg-mist py-12 lg:py-20">
        <ul className="wrap grid gap-6 md:grid-cols-2 lg:gap-8">
          {cards.map((c) => (
            <li key={c.href}>
              <Link
                href={c.href}
                className="group relative block aspect-[4/3] overflow-hidden border-b-4 border-brand bg-night"
              >
                <Image
                  src={c.image}
                  alt=""
                  fill
                  sizes="(min-width: 768px) 50vw, 100vw"
                  className="object-cover object-[50%_30%] transition-transform duration-500 group-hover:scale-105"
                />
                <span className="absolute inset-0 bg-linear-to-t from-night/95 via-night/30 to-transparent" />
                <span className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 p-6 text-white">
                  <span className="heading text-2xl lg:text-4xl">{c.title}</span>
                  <span className="grid size-11 shrink-0 place-items-center bg-brand transition-colors group-hover:bg-brand-dark">
                    <ArrowRight />
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

import type { Metadata } from "next";
import { ExternalIcon } from "@/components/icons";
import { PageHero } from "@/components/page-hero";
import { resources } from "@/data/site";
import { heroes } from "@/data/heroes";

export const metadata: Metadata = { title: "Resources" };

export default function ResourcesPage() {
  return (
    <>
      <PageHero title="Resources" {...heroes["/resources"]} />
      <section aria-label="Resources" className="bg-mist py-12 lg:py-16">
        <ul className="wrap grid gap-6 md:grid-cols-2">
          {resources.map((r) => (
            <li key={r.id} id={r.id} className="scroll-mt-28">
              <a
                href={r.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full items-start justify-between gap-5 border-l-4 border-brand bg-white p-6 shadow-card lg:p-8"
              >
                <span>
                  <span className="block text-xl font-bold group-hover:text-brand">{r.title}</span>
                  <span className="mt-2 block text-muted">{r.text}</span>
                </span>
                <ExternalIcon className="mt-1 size-5 shrink-0 text-brand" />
                <span className="sr-only">(opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </>
  );
}

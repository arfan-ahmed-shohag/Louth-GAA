import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { footballHonours, hurlingHonours, type Honour } from "@/data/history";
import { heroes } from "@/data/heroes";

export const metadata: Metadata = { title: "Inter-County Roll of Honour" };

function Honours({ title, honours }: { title: string; honours: Honour[] }) {
  return (
    <section>
      <h2 className="heading text-3xl lg:text-4xl">{title}</h2>
      <ul className="mt-6 border-t-4 border-brand bg-white shadow-card">
        {honours.map((h) => (
          <li
            key={h.competition}
            className="flex items-center gap-5 border-b border-line px-5 py-4 last:border-b-0 lg:gap-8 lg:px-8 lg:py-5"
          >
            <span className="heading w-12 shrink-0 text-center text-4xl text-brand lg:w-16 lg:text-5xl">
              {h.count}
            </span>
            <div>
              <h3 className="text-lg leading-snug font-bold lg:text-xl">{h.competition}</h3>
              <p className="mt-1 text-muted">{h.years}</p>
            </div>
          </li>
        ))}
      </ul>
    </section>
  );
}

export default function RollOfHonourPage() {
  return (
    <>
      <PageHero title="Inter-County Roll of Honour" {...heroes["/history/roll-of-honour"]} />
      <div className="bg-mist py-12 lg:py-16">
        <div className="wrap grid items-start gap-14 lg:grid-cols-2 lg:gap-8">
          <Honours title="Football" honours={footballHonours} />
          <Honours title="Hurling" honours={hurlingHonours} />
        </div>
      </div>
    </>
  );
}

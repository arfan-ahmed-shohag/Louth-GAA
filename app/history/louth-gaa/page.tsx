import type { Metadata } from "next";
import { EraSlider } from "@/components/era-slider";
import { ChevronDown } from "@/components/icons";
import { PageHero } from "@/components/page-hero";
import { eras } from "@/data/history";
import { heroes } from "@/data/heroes";

export const metadata: Metadata = { title: "Louth GAA through the decades" };

export default function LouthHistoryPage() {
  return (
    <>
      <PageHero title="Louth GAA through the decades" {...heroes["/history/louth-gaa"]} />
      <section aria-label="Timeline" className="bg-mist py-12 lg:py-16">
        <div className="wrap space-y-4">
          {eras.map((era, i) => (
            <details key={era.title} open={i === 0} className="group border-l-4 border-brand bg-white shadow-card">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 hover:text-brand lg:px-8 lg:py-6 [&::-webkit-details-marker]:hidden">
                <span>
                  <span className="block font-bold text-brand">{era.years}</span>
                  <span className="heading mt-1 block text-2xl lg:text-3xl">{era.title}</span>
                </span>
                <ChevronDown className="size-6 shrink-0 transition-transform group-open:rotate-180" />
              </summary>
              <div className="px-5 pb-6 lg:px-8 lg:pb-8">
                <div className="space-y-4 text-lg leading-relaxed">
                  {era.text.map((t) => (
                    <p key={t}>{t}</p>
                  ))}
                </div>
                {era.slides && <EraSlider label={era.title} slides={era.slides} />}
              </div>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}

import type { Metadata } from "next";
import { ClubDirectory } from "@/components/club-directory";
import { PageHero } from "@/components/page-hero";
import { heroes } from "@/data/heroes";

export const metadata: Metadata = { title: "Clubs" };

export default function ClubsPage() {
  return (
    <>
      <PageHero title="Clubs" {...heroes["/clubs"]} />
      <section aria-label="Club directory" className="bg-mist py-10 lg:py-14">
        <div className="wrap">
          <ClubDirectory />
          <p className="mt-12 text-sm text-muted">
            Club and pitch location data from GAA Pitch Finder by Ryan McGuinness:{" "}
            <a
              href="https://gaapitchfinder.com"
              target="_blank"
              rel="noopener noreferrer"
              className="underline hover:text-brand"
            >
              https://gaapitchfinder.com
              <span className="sr-only"> (opens in a new tab)</span>
            </a>
          </p>
        </div>
      </section>
    </>
  );
}

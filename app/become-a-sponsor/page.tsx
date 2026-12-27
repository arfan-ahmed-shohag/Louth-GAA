import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { SponsorForm } from "@/components/sponsor-form";
import { heroes } from "@/data/heroes";

export const metadata: Metadata = { title: "Become a Sponsor" };

export default function BecomeASponsorPage() {
  return (
    <>
      <PageHero title="Become a Sponsor" {...heroes["/become-a-sponsor"]} />
      <section aria-label="Sponsorship enquiry" className="bg-mist py-12 lg:py-16">
        <div className="wrap grid items-start gap-8 lg:grid-cols-[1fr_2fr] lg:gap-14">
          <div>
            <h2 className="heading text-3xl lg:text-4xl">Partner with Louth GAA</h2>
            <p className="mt-4 text-lg">
              Tell us a little about your business and how you would like to support Louth GAA.
            </p>
          </div>
          <SponsorForm />
        </div>
      </section>
    </>
  );
}

import type { Metadata } from "next";
import { ButtonLink } from "@/components/button-link";
import { PageHero } from "@/components/page-hero";
import { PartnerLogo } from "@/components/partner-logo";
import { kitSponsor, officialPartners, officialSponsor } from "@/data/partners";
import { heroes } from "@/data/heroes";

export const metadata: Metadata = { title: "Partners & Sponsors" };

const title = "heading text-center text-3xl lg:text-4xl";

export default function PartnersPage() {
  return (
    <>
      <PageHero title="Partners & Sponsors" {...heroes["/partners"]}>
        <ButtonLink href="/become-a-sponsor">Become a Sponsor</ButtonLink>
      </PageHero>
      <section aria-labelledby="sponsors" className="py-14 lg:py-20">
        <div className="wrap">
          <h2 id="sponsors" className={title}>
            Official Sponsor and Kit Sponsor
          </h2>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:gap-6">
            {[officialSponsor, kitSponsor].map((p, i) => (
              <li key={p.name} className="text-center">
                <PartnerLogo partner={p} className="h-48 border-b-4 border-brand p-10 shadow-card" />
                <h3 className="mt-4 text-lg font-bold">{p.name}</h3>
                <p className="text-muted">{i === 0 ? "Official Sponsor" : "Kit Sponsor"}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section aria-labelledby="partners" className="bg-mist py-14 lg:py-20">
        <div className="wrap">
          <h2 id="partners" className={title}>
            Official Partners
          </h2>
          <ul className="mt-10 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5 lg:gap-6">
            {officialPartners.map((p) => (
              <li key={p.name}>
                <PartnerLogo partner={p} className="h-32 p-5 shadow-card lg:h-36" />
              </li>
            ))}
          </ul>
        </div>
      </section>
      <section aria-labelledby="become" className="py-14 text-center lg:py-20">
        <div className="wrap">
          <h2 id="become" className="heading text-3xl lg:text-5xl">
            Become A Partner
          </h2>
          <p className="mt-4 text-lg text-muted">
            Put your business alongside Louth football and hurling, from the county teams to clubs
            in every parish.
          </p>
          <ButtonLink href="/become-a-sponsor">Get in touch</ButtonLink>
        </div>
      </section>
    </>
  );
}

import Image from "next/image";
import { kitSponsor, officialPartners, officialSponsor } from "@/data/partners";
import { PartnerLogo } from "./partner-logo";

/** Sits above the footer on every page. */
export function PartnersStrip() {
  return (
    <section
      aria-labelledby="our-partners"
      className="on-dark bg-linear-to-b from-brand to-brand-dark py-14 text-white lg:py-18"
    >
      <div className="wrap">
        <div className="flex items-center gap-6 lg:gap-10">
          <span className="h-px flex-1 bg-white/50" />
          <Image
            src="/crests/louth-white.png"
            alt=""
            width={287}
            height={315}
            className="h-20 w-auto lg:h-24"
          />
          <span className="h-px flex-1 bg-white/50" />
        </div>
        <h2 id="our-partners" className="heading mt-6 text-center text-3xl lg:text-4xl">
          Our Partners
        </h2>
        <ul className="mt-10 grid gap-3 sm:grid-cols-2">
          {[officialSponsor, kitSponsor].map((p) => (
            <li key={p.name}>
              <PartnerLogo partner={p} className="h-32 p-7 lg:h-40 lg:p-9" />
            </li>
          ))}
        </ul>
        <ul className="mt-3 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-5 xl:grid-cols-10">
          {officialPartners.map((p) => (
            <li key={p.name}>
              <PartnerLogo partner={p} className="h-24 p-3.5" />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

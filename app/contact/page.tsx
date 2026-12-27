import type { Metadata } from "next";
import { PageHero } from "@/components/page-hero";
import { contact } from "@/data/site";
import { heroes } from "@/data/heroes";

export const metadata: Metadata = { title: "Contact" };

const card = "border-t-4 border-brand bg-white p-6 shadow-card";
const link = "break-all underline hover:text-brand";

export default function ContactPage() {
  return (
    <>
      <PageHero title="Contact" {...heroes["/contact"]} />
      <section aria-label="Contact details" className="bg-mist py-12 lg:py-16">
        <div className="wrap grid gap-6 md:grid-cols-3">
          <div className={card}>
            <h2 className="text-xl font-bold">Visit</h2>
            <address className="mt-3 not-italic">
              {contact.address.map((l) => (
                <span key={l} className="block">
                  {l}
                </span>
              ))}
            </address>
            <a
              href={contact.map}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-4 inline-block font-bold text-brand hover:underline"
            >
              Open in Google Maps<span className="sr-only"> (opens in a new tab)</span>
            </a>
          </div>
          <div className={card}>
            <h2 className="text-xl font-bold">County secretary</h2>
            <p className="mt-3">
              <a href={`mailto:${contact.secretary}`} className={link}>
                {contact.secretary}
              </a>
            </p>
          </div>
          <div className={card}>
            <h2 className="text-xl font-bold">Operations and sponsorship</h2>
            <p className="mt-3">
              <a href={`mailto:${contact.operations}`} className={link}>
                {contact.operations}
              </a>
            </p>
          </div>
        </div>
      </section>
    </>
  );
}

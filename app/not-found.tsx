import type { Metadata } from "next";
import { ButtonLink } from "@/components/button-link";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <section className="bg-mist py-20 lg:py-32">
      <div className="wrap">
        <h1 className="heading text-4xl lg:text-6xl">Page not found</h1>
        <p className="mt-4 text-lg">The link may be old, or the address may have a typo.</p>
        <ButtonLink href="/">Go to the homepage</ButtonLink>
      </div>
    </section>
  );
}

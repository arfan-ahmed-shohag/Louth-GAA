import type { Metadata } from "next";
import { TextPage } from "@/components/text-page";

export const metadata: Metadata = { title: "Cookies" };

export default function CookiesPage() {
  return (
    <TextPage title="Cookies">
      <p>Louth GAA does not set any cookies on this site, so there is nothing to accept or reject.</p>
      <h2>Club maps</h2>
      <p>
        Opening a club loads a map from Google Maps, which may set its own cookies.
      </p>
      <h2>Other websites</h2>
      <p>
        Ticketing, membership, the online shop and social media run on separate websites that set
        their own cookies.
      </p>
    </TextPage>
  );
}

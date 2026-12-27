import type { Metadata } from "next";
import { Suspense } from "react";
import { MatchBrowser, MatchView } from "@/components/match-browser";

export const metadata: Metadata = { title: "Fixtures & Results" };

export default function FixturesResultsPage() {
  return (
    <Suspense fallback={<MatchView initial="fixtures" />}>
      <MatchBrowser />
    </Suspense>
  );
}

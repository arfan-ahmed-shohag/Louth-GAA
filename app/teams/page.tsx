import type { Metadata } from "next";
import { TeamCards } from "@/components/team-cards";

export const metadata: Metadata = { title: "Teams" };

export default function TeamsPage() {
  return (
    <section className="on-dark bg-linear-to-br from-brand-dark to-brand-deep py-12 text-white lg:py-20">
      <div className="wrap">
        <h1 className="heading mb-8 text-4xl lg:text-6xl">Teams</h1>
        <TeamCards />
      </div>
    </section>
  );
}

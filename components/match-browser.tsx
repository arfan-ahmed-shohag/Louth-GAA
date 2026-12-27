"use client";

import Image from "next/image";
import { useSearchParams } from "next/navigation";
import { useState } from "react";
import {
  crestFor,
  fixtures,
  results,
  tables,
  type Code,
  type Grade,
  type LeagueTable,
  type Match,
} from "@/data/fixtures";
import { MatchRow } from "./match-row";
import { PageHero } from "./page-hero";
import { Pills } from "./pills";
import { Select } from "./select";
import { heroes } from "@/data/heroes";

const codes = [
  { value: "football", label: "Inter-County Football" },
  { value: "hurling", label: "Inter-County Hurling" },
  { value: "club", label: "Club" },
] as const;

const views = [
  { value: "fixtures", label: "Fixtures" },
  { value: "results", label: "Results" },
  { value: "table", label: "Table" },
] as const;
type View = (typeof views)[number]["value"];

const grades = [
  { value: "All", label: "All" },
  { value: "Senior", label: "Senior" },
  { value: "Under 20", label: "Under 20" },
  { value: "Minor", label: "Minor" },
] as const;

/** Reads ?view= so the footer can link straight to results. */
export function MatchBrowser() {
  const view = useSearchParams().get("view");
  return <MatchView initial={views.find((v) => v.value === view)?.value ?? "fixtures"} key={view} />;
}

export function MatchView({ initial }: { initial: View }) {
  const [code, setCode] = useState<Code>("football");
  const [view, setView] = useState<View>(initial);
  const [grade, setGrade] = useState<Grade | "All">("All");

  const wanted = (m: { code: Code; grade: Grade }) =>
    m.code === code && (grade === "All" || m.grade === grade);
  const matches: Match[] = (view === "fixtures" ? fixtures : results).filter(wanted);
  const shownTables = tables.filter(wanted);
  const empty = view === "table" ? shownTables.length === 0 : matches.length === 0;

  return (
    <>
      <PageHero title="Fixtures & Results" {...heroes["/fixtures-results"]}>
        <Pills label="Code" options={codes} value={code} onChange={setCode} />
      </PageHero>
      <section aria-label="Matches" className="bg-mist pb-14 lg:pb-20">
        <div className="border-b border-line bg-white">
          <div role="group" aria-label="View" className="wrap flex justify-center gap-8 sm:gap-14">
            {views.map((v) => (
              <button
                key={v.value}
                type="button"
                aria-pressed={view === v.value}
                onClick={() => setView(v.value)}
                className={`border-b-4 px-1 pt-5 pb-4 font-bold transition-colors hover:text-brand sm:text-lg ${
                  view === v.value ? "border-brand text-brand" : "border-transparent"
                }`}
              >
                {v.label}
              </button>
            ))}
          </div>
        </div>
        <div className="wrap pt-10">
          <Select label="Competition" options={grades} value={grade} onChange={setGrade} />
          {empty && (
            <div className="mt-10 border-t-4 border-brand bg-white p-8 text-center shadow-card">
              <p className="text-lg font-bold">
                {view === "fixtures"
                  ? "No upcoming fixtures here yet"
                  : view === "results"
                    ? "No results for this competition"
                    : "This competition has no league table"}
              </p>
              {view !== "results" && (
                <button
                  type="button"
                  onClick={() => setView("results")}
                  className="mt-4 min-h-11 bg-brand px-6 font-bold text-white transition-colors hover:bg-brand-dark"
                >
                  See results
                </button>
              )}
            </div>
          )}
          {view === "table" ? (
            <div className="mt-10 space-y-12">
              {shownTables.map((t) => (
                <Standings key={t.title} table={t} />
              ))}
            </div>
          ) : (
            <ul className="mt-10 space-y-9">
              {matches.map((m) => (
                <li key={m.id}>
                  <MatchRow match={m} />
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>
    </>
  );
}

const columns = [
  ["P", "Played"],
  ["W", "Won"],
  ["D", "Drawn"],
  ["L", "Lost"],
  ["SD", "Score difference"],
  ["Pts", "Points"],
];

function Standings({ table }: { table: LeagueTable }) {
  return (
    <table className="w-full bg-white shadow-card">
      <caption className="pb-4 text-left">
        <span className="block text-xl font-bold">{table.title}</span>
        <span className="text-sm text-muted">{table.note}</span>
      </caption>
      <thead>
        <tr className="bg-brand text-sm text-white">
          <th scope="col" className="py-3 pr-2 pl-3 text-left sm:pl-5">
            Team
          </th>
          {columns.map(([short, long]) => (
            <th
              key={short}
              scope="col"
              className={`px-1.5 py-3 text-center sm:px-4 ${short === "D" || short === "L" || short === "W" ? "hidden sm:table-cell" : ""}`}
            >
              <abbr title={long} className="no-underline">
                {short}
              </abbr>
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {table.rows.map((r, i) => (
          <tr key={r.team} className={`border-b border-line ${r.team === "Louth" ? "bg-brand/10 font-bold" : ""}`}>
            <th scope="row" className="py-2.5 pr-2 pl-3 text-left font-semibold sm:pl-5">
              <span className="flex items-center gap-3">
                <span className="w-5 text-right text-sm text-muted">{i + 1}</span>
                <Image src={crestFor(r.team)} alt="" width={36} height={36} className="size-9 shrink-0 object-contain" />
                {r.team}
              </span>
            </th>
            {[r.played, r.won, r.drawn, r.lost, r.diff > 0 ? `+${r.diff}` : r.diff, r.points].map((n, c) => (
              <td
                key={columns[c][0]}
                className={`px-1.5 text-center tabular-nums sm:px-4 ${c >= 1 && c <= 3 ? "hidden sm:table-cell" : ""} ${c === 5 ? "font-bold" : ""}`}
              >
                {n}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

import Image from "next/image";
import { crestFor, formatMatchDate, type Match } from "@/data/fixtures";

function Side({ team, score, away }: { team: string; score?: string; away?: boolean }) {
  return (
    <div
      className={`flex min-w-0 flex-1 flex-col items-center gap-3 sm:gap-6 ${away ? "sm:flex-row" : "sm:flex-row-reverse"}`}
    >
      <span className="relative size-14 shrink-0 lg:size-20">
        <Image src={crestFor(team)} alt="" fill sizes="80px" className="object-contain" />
      </span>
      <span className={`text-center font-bold sm:flex-1 lg:text-2xl ${away ? "sm:text-left" : "sm:text-right"}`}>
        {team}
      </span>
      {score && <span className="text-2xl font-bold whitespace-nowrap tabular-nums sm:order-first lg:text-4xl">{score}</span>}
    </div>
  );
}

/** One horizontal fixture or result. Used on the homepage and Fixtures & Results. */
export function MatchRow({ match: m }: { match: Match }) {
  const played = m.homeScore !== undefined;
  const detail = [m.competition, m.dateTime && m.round, m.code !== "club" && m.grade]
    .filter(Boolean)
    .join(", ");
  return (
    <article>
      <h3 className="text-lg font-bold">
        <span className="sr-only">
          {m.home} v {m.away},{" "}
        </span>
        {m.dateTime ? formatMatchDate(m.dateTime) : m.round}
      </h3>
      <p className="mt-0.5 text-sm text-muted">{detail}</p>
      <div className="relative mt-3 border-t-4 border-brand bg-white px-4 pt-14 pb-6 shadow-card">
        <p className="absolute top-0 left-1/2 -translate-x-1/2 bg-brand px-9 pt-1 pb-2 text-lg font-bold whitespace-nowrap text-white [clip-path:polygon(0_0,100%_0,calc(100%-1rem)_100%,1rem_100%)]">
          {played ? "Full time" : <time dateTime={m.dateTime}>{m.time}</time>}
        </p>
        <div className="flex items-start justify-center sm:items-center">
          <Side team={m.home} score={m.homeScore} />
          <span
            aria-hidden="true"
            className="flex items-center gap-3 self-center px-2 font-semibold text-muted sm:px-5 lg:px-8"
          >
            {played ? "" : <span className="hidden h-px w-8 bg-line sm:block" />}
            {played ? "–" : "v"}
            {played ? "" : <span className="hidden h-px w-8 bg-line sm:block" />}
          </span>
          <Side team={m.away} score={m.awayScore} away />
        </div>
        {m.venue && <p className="mt-5 text-center text-sm font-medium">{m.venue}</p>}
      </div>
    </article>
  );
}

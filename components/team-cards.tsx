import Image from "next/image";
import Link from "next/link";
import { teams } from "@/data/teams";
import { ArrowRight } from "./icons";
import { blur } from "@/lib/blur";
import { sizes } from "@/lib/image-sizes";

/** Shared by the header menu and the Teams page. */
export function TeamCards({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <ul className="grid gap-5 sm:grid-cols-3 lg:gap-8">
      {teams.map((team) => (
        <li key={team.slug}>
          <Link
            href={`/teams/${team.slug}`}
            onClick={onNavigate}
            className="crest-cut group relative block aspect-[4/3] overflow-hidden bg-night sm:aspect-[3/4] lg:aspect-[4/3]"
          >
            <Image
              src={team.image}
              alt=""
              fill
              sizes={sizes.teamCard}
              {...blur(team.image)}
              className="object-cover object-[50%_30%] transition-transform duration-500 group-hover:scale-105"
            />
            <span className="absolute inset-0 bg-linear-to-t from-night via-night/50 via-30% to-transparent to-65%" />
            <span className="absolute inset-x-0 bottom-0 p-5 text-white lg:p-6">
              <span className="heading block text-2xl lg:text-3xl">
                {team.name}
              </span>
              <span className="mt-2 flex items-center gap-2 text-sm font-semibold">
                View squad
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
              </span>
            </span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { PageHero } from "@/components/page-hero";
import { teams, type Player } from "@/data/teams";
import { sizes } from "@/lib/image-sizes";

type Props = PageProps<"/teams/[slug]">;

export function generateStaticParams() {
  return teams.map(({ slug }) => ({ slug }));
}

async function getTeam(params: Props["params"]) {
  const { slug } = await params;
  return teams.find((t) => t.slug === slug) ?? notFound();
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return { title: (await getTeam(params)).name };
}

/** Photo fading into a dark base, with the name on top. */
function PlayerCard({ player: p }: { player: Player }) {
  const [first, ...rest] = p.name.split(" ");
  return (
    <article className="relative isolate flex aspect-[5/7] flex-col justify-end overflow-hidden bg-white text-white shadow-card">
      {p.image ? (
        <Image
          src={p.image}
          alt=""
          fill
          sizes={sizes.player}
          className="-z-20 object-cover object-top"
        />
      ) : (
        <div className="absolute inset-0 -z-20 grid justify-items-center bg-linear-to-b from-brand to-brand-dark pt-[18%]">
          <Image
            src="/crests/louth-white.png"
            alt=""
            width={287}
            height={315}
            className="h-auto w-1/2"
          />
        </div>
      )}
      <div className="absolute inset-0 -z-10 bg-linear-to-t from-night from-34% to-transparent to-62% lg:from-26% lg:to-50%" />
      <div className="p-3 sm:p-4 lg:p-5">
        {p.number && <p className="heading text-3xl drop-shadow-lg lg:text-5xl">{p.number}</p>}
        <h3 className="mt-1.5">
          <span className="block text-sm lg:text-lg">{first} </span>
          <span className="block font-wide text-base leading-tight font-extrabold break-words sm:text-lg lg:text-2xl">
            {rest.join(" ")}
            {p.captain && (
              <>
                {" "}
                <abbr title="Captain" className="no-underline">
                  (C)
                </abbr>
              </>
            )}
          </span>
        </h3>
        <p className="mt-1 text-xs font-bold text-brand-bright lg:text-sm">{p.club}</p>
      </div>
    </article>
  );
}

async function Squad({ params }: Props) {
  const team = await getTeam(params);
  return (
    <>
      <PageHero title={team.name} image={team.hero} focus={team.heroFocus} crest="/crests/louth-white.png" />
      <section aria-labelledby="squad" className="bg-mist py-12 lg:py-16">
        <div className="wrap">
          <h2 id="squad" className="heading text-3xl lg:text-4xl">
            Squad
          </h2>
          <p className="mt-2 text-muted">
            {team.season}. {team.management}
          </p>
          <ul className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4 lg:gap-6">
            {team.players.map((p) => (
              <li key={p.name}>
                <PlayerCard player={p} />
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}

export default function TeamPage(props: Props) {
  return (
    <Suspense fallback={<div className="min-h-80 bg-night lg:min-h-[28rem]" />}>
      <Squad {...props} />
    </Suspense>
  );
}

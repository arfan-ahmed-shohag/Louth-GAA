import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { PageHero } from "@/components/page-hero";
import { teams, type Player } from "@/data/teams";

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

function PlayerCard({ player: p }: { player: Player }) {
  return (
    <article className="h-full border-b-4 border-brand bg-white shadow-card">
      {p.image ? (
        <div className="relative aspect-[454/592]">
          <Image
            src={p.image}
            alt={p.name}
            fill
            sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
            className="object-cover object-top"
          />
        </div>
      ) : (
        p.number && (
          <div className="on-dark relative grid aspect-[5/4] place-items-center overflow-hidden bg-linear-to-br from-brand to-brand-deep">
            <Image
              src="/crests/louth-white.png"
              alt=""
              width={287}
              height={315}
              className="absolute -right-6 -bottom-8 h-4/5 w-auto opacity-15"
            />
            <span className="heading relative text-6xl text-white lg:text-7xl">{p.number}</span>
          </div>
        )
      )}
      <div className="p-4 lg:p-5">
        <h3 className="text-lg leading-tight font-bold lg:text-xl">{p.name}</h3>
        <p className="mt-1 text-sm text-muted">{p.club}</p>
        {p.captain && <p className="mt-2 text-sm font-bold text-brand">Captain</p>}
      </div>
    </article>
  );
}

async function Squad({ params }: Props) {
  const team = await getTeam(params);
  return (
    <>
      <PageHero title={team.name} image={team.hero} crest="/crests/louth-white.png" />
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

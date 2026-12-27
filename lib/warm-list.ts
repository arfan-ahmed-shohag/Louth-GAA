import { clubs } from "@/data/clubs";
import { heroes } from "@/data/heroes";
import { articles } from "@/data/news";
import { teams } from "@/data/teams";
import { sizes } from "./image-sizes";

export type WarmImage = { src: string; sizes?: string };

const page = (href: keyof typeof heroes): WarmImage => ({ src: heroes[href].image, sizes: sizes.full });

/** Pages fetched in the background once the first page is ready, most visited first. */
export const mainPages: Record<string, WarmImage[]> = {
  "/news": [
    page("/news"),
    ...articles.slice(0, 5).map((a, i) => ({ src: a.image, sizes: i === 0 ? sizes.newsLead : sizes.newsCard })),
  ],
  "/fixtures-results": [page("/fixtures-results")],
  "/teams": teams.map((t) => ({ src: t.image, sizes: sizes.teamCard })),
  "/clubs": [page("/clubs"), ...clubs.slice(0, 15).map((c) => ({ src: c.crest }))],
  "/partners": [page("/partners")],
  "/history": [page("/history")],
  ...Object.fromEntries(
    teams.map((t) => [
      `/teams/${t.slug}`,
      [
        { src: t.hero, sizes: sizes.full },
        ...t.players.slice(0, 12).flatMap((p) => (p.image ? [{ src: p.image, sizes: sizes.player }] : [])),
      ],
    ]),
  ),
  "/history/louth-gaa": [page("/history/louth-gaa")],
  "/history/roll-of-honour": [page("/history/roll-of-honour")],
  "/contact": [page("/contact")],
  "/become-a-sponsor": [page("/become-a-sponsor")],
  "/resources": [page("/resources")],
  "/": articles.filter((a) => a.featured).map((a) => ({ src: a.image, sizes: sizes.full })),
};

/** Pages fetched when a visitor points at a link to them. */
export const articlePages: Record<string, WarmImage[]> = Object.fromEntries(
  articles.map((a) => [`/news/${a.id}`, [{ src: a.image, sizes: sizes.article }]]),
);

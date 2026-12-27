@AGENTS.md

# Louth GAA website: first design mockup

A clickable design for Louth GAA (Ireland), built to show the client before the full site.
All content sits in files under `data/`. There is no CMS, database or login.
The full client brief and page plan, in Bangla, is in `docs/PLAN.bn.md`.

**Keep this file up to date.** When you add a page, change a rule or replace content, edit the matching section here.

## Commands

```
pnpm dev                # http://localhost:3000
pnpm lint               # also fails on hard-coded colours
pnpm exec tsc --noEmit
pnpm build
```

After adding a dynamic route, run `pnpm dev` or `pnpm build` once so `PageProps<"/route/[slug]">` gets its types.

## Rules

1. **Colours live in `app/globals.css` only.** Tailwind's stock palette is off, so `bg-red-500` does nothing. Use `brand`, `brand-bright`, `brand-dark`, `brand-deep`, `night`, `ink`, `muted`, `mist`, `line`, `white`. ESLint rejects hex, rgb, hsl and oklch values in `.ts` and `.tsx`.
2. **Client colours are red and white.** The client asked for no yellow and no Brentford maroon. The top bar uses our own dark red, `night`.
3. **One width everywhere.** Every section uses the `wrap` utility, which lines up with the header (116px each side at 1905px). Do not put `max-w-*` on a section. Split wide text into columns instead.
4. **Four cards per row on desktop** for news and squads. Clubs are five on desktop and two on phones, as the client asked.
5. **Real photos only.** No drawn placeholders, and never name a person in a photo unless the source names them.
6. **No dead links.** If something has no destination, leave it out.
7. Read the guide in `node_modules/next/dist/docs/` before using a Next.js API. This version differs from older ones.

## Where things are

| Path | What |
|---|---|
| `app/globals.css` | Colours, shadows, `wrap`, `heading`, `match-bar`, `crest-cut` |
| `app/layout.tsx` | Fonts (Anton headings, Karla text), header, partner strip, footer |
| `components/header.tsx` | Dark top bar, white menu (sticky), red next-match bar, Teams menu, search, side menu |
| `components/home/` | Homepage sections. The hero moves to the next story every 6 seconds (`--animate-story` in `globals.css`) |
| `components/page-hero.tsx` | Photo and title at the top of inner pages |
| `components/match-row.tsx` | One fixture or result |
| `components/news-browser.tsx`, `match-browser.tsx`, `club-directory.tsx` | Filters, tabs, club popup |
| `data/site.ts` | Menus, footer, contact details, resources |
| `data/news.ts` | Articles. `featured: true` puts one in the homepage hero |
| `data/fixtures.ts` | Fixtures, results, tables, crest lookup. The first fixture feeds the next-match bar |
| `data/teams.ts`, `clubs.ts`, `partners.ts`, `history.ts` | Squads, clubs, sponsors, history and honours |

Pages: `/`, `/news`, `/news/[slug]`, `/fixtures-results`, `/teams`, `/teams/[slug]`, `/clubs`, `/partners`, `/become-a-sponsor`, `/history`, `/history/louth-gaa`, `/history/roll-of-honour`, `/contact`, `/resources`, `/privacy`, `/cookies`.

Links that open a filtered view: `/news?category=Club`, `/fixtures-results?view=results`.

## Design references from the client

| Part | Reference |
|---|---|
| Header, hero, news page | Brentford FC. The header must match it exactly in layout and size |
| Fixture rows | St Kilda |
| Squad grid | Shelbourne |

## Next.js notes for this project

- `cacheComponents` is on. `params`, `searchParams` and `useSearchParams` must sit inside `<Suspense>`.
- Do not call `new Date()` without arguments or `Math.random()` while rendering.
- For the first image on a page use `loading="eager"`. `priority` is deprecated.

## Content sources

louthgaa.ie blocks automated requests, so its pages and photos were read from Wayback Machine copies.

| Content | Source |
|---|---|
| Fixtures | Client brief |
| News, results, sponsor list and logos | louthgaa.ie |
| News wording | Written for this site from those reports |
| Senior football squad and headshots | @officiallouthgaa on Instagram, 2026 panel post (photos: Sportsfile) |
| U20 squad and headshots | @louthgaa on X, 6 May 2026 (photos credited there to @cul7) |
| Hurling squad | Louth GAA team sheet v Sligo, 18 April 2026. No headshots found, so cards show squad numbers |
| Club map points and X accounts | GAA Pitch Finder, CC BY 4.0. **The credit on `/clubs` must stay** |
| Club founding years, colours, grounds | Wikipedia and club websites |
| History and honours | *The GAA in Louth* by Fr John Mulligan, and Wikipedia |
| Shop photos | O'Neills product pages |

## To settle before launch

- **Photo rights.** Get permission from Louth GAA, Sportsfile, Ciaran Culligan and other photographers, O'Neills and the sponsors.
- **Pearse Óg** is missing from the club list. No crest or details were found.
- **St Nicholas crest** came from the club's X account. Ask the club to confirm it.
- **Club emails.** Only St Bride's, Geraldines and Lann Léire have one that a source confirmed.
- **Sign in and Register** open Louth GAA's Clubspot page. The client has not chosen this.
- **YouTube, LinkedIn and TikTok** accounts were not found. Add them to `socials` in `components/icons.tsx`.
- **Sponsor form** checks the fields but sends nothing. It needs a backend.
- **Privacy and Cookies** text describes the mockup and needs the client's own policy.
- **Fixtures and results** are typed in by hand until the GAA plugin is connected.

## Change log

- **2026-12-27** Hero stories slide by themselves. Header rebuilt to the Brentford layout. All sections moved to one width. All pages built with real content and photos. Colours moved to global tokens.

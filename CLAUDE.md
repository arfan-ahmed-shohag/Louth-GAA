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
docker compose up --build   # production build in Docker, PORT=8080 to change the port
```

After adding a dynamic route, run `pnpm dev` or `pnpm build` once so `PageProps<"/route/[slug]">` gets its types.

## Rules

1. **Colours live in `app/globals.css` only.** Tailwind's stock palette is off, so `bg-red-500` does nothing. Use `brand`, `brand-bright`, `brand-dark`, `brand-deep`, `night`, `ink`, `muted`, `mist`, `line`, `white`. ESLint rejects hex, rgb, hsl and oklch values in `.ts` and `.tsx`.
2. **Client colours are red and white.** The client asked for no yellow and no Brentford maroon. Dark areas use our own dark red, `night`.
3. **One width everywhere.** Every section uses the `wrap` utility, which lines up with the header (116px each side at 1905px, 32px on phones). Do not put `max-w-*` on a section. Split wide text into columns instead.
4. **Four cards per row on desktop** for news and squads. Clubs are five on desktop and two on phones, as the client asked.
5. **Real photos only.** No drawn placeholders, and never name a person in a photo unless the source names them.
6. **Hero photos at least 1366px wide, ideally 2400px.** Check sharpness at full size too: some phone photos are large but smeared. Page heroes run the full window width, so smaller files look blurry. Set `focus` in `data/heroes.ts` (0 top, 100 bottom) so heads are not cut off. `images/history/` holds small copies for cards and galleries only.
7. **No dead links.** If something has no destination, leave it out.
8. Read the guide in `node_modules/next/dist/docs/` before using a Next.js API. This version differs from older ones.

## Where things are

| Path | What |
|---|---|
| `app/globals.css` | Colours, shadows, `wrap`, `heading`, `match-bar`, `crest-cut`, `dropdown` (put it on every `<select>`) |
| `app/layout.tsx` | Fonts (Anton headings, Karla text, Archivo for player surnames), header, partner strip, footer |
| `app/favicon.ico`, `icon.png`, `apple-icon.png` | The official red and gold crest, unchanged (`public/crests/louth.png`). Keep the original logo here, not a recoloured one. Replace all three together |
| `components/header.tsx` | White menu (sticky on desktop only), red next-match bar, Teams menu, search, side menu. The dark top bar was removed on request; its links sit at the bottom of the side menu |
| `components/home/` | Homepage sections. The hero moves to the next story every 6 seconds (`--animate-story` in `globals.css`). On phones it shows one card and swipes |
| `components/back-to-top.tsx` | Floating button, phones only |
| `components/page-hero.tsx` | Photo and title at the top of inner pages |
| `scripts/optimize-images.mjs`, `lib/image-loader.ts`, `lib/image-widths.mjs` | `pnpm build` first makes a WebP copy of every photo and crest in every width, in `public/optimized/` (not in git). The server never resizes images, because that took up to 11 seconds on Render. Add photos as normal `.jpg` or `.png` files in `public/images`, `crests` or `partners`; a new folder must be added to the script and to `next.config.ts`. Always build with `pnpm build`, not `next build` |
| `components/warm-pages.tsx`, `lib/warm-list.ts` | After the first page loads, fetches the other pages and their first photos in the background (about 2.5 MB on a desktop), so later pages open at once. News articles are fetched when a visitor points at their link. Off when saving data, on slow connections and in `pnpm dev`. Add new pages to `warm-list.ts` |
| `data/heroes.ts` | Photo and `focus` for each page title, used by the pages and by `warm-list.ts` |
| `lib/image-sizes.ts` | `sizes` values shared by the pages and `warm-list.ts`. If they differ, photos download twice |
| `lib/blur.ts`, `lib/blur.json` | Tiny blurred previews shown while a photo loads. `blur.json` is written by `pnpm build`; commit it when photos change |
| `components/match-row.tsx` | One fixture or result |
| `components/news-browser.tsx`, `match-browser.tsx`, `club-directory.tsx` | Filters, tabs, club popup |
| `Dockerfile`, `compose.yaml` | Production image. `BUILD_STANDALONE` switches on standalone output in `next.config.ts`, only in Docker |
| `data/site.ts` | Menus, footer, contact details, resources |
| `data/news.ts` | Articles: `summary`, `facts` (side panel), `body` (paragraphs and `{ heading }`), optional `lineup`. Use only facts a report gives, and never invent quotes. `featured: true` puts one in the homepage hero, and `phoneFocus` centres its player on phones and `phoneZoom` trims empty space above |
| `data/fixtures.ts` | Fixtures, results, tables, crest lookup. `fixtures` holds Louth matches only: football in date order, then hurling in date order. Keep football first, because the first feeds the next-match bar and the first four show on the homepage |
| `data/teams.ts`, `clubs.ts`, `partners.ts`, `history.ts` | Squads, clubs, sponsors, history and honours |

Pages: `/`, `/news`, `/news/[slug]`, `/fixtures-results`, `/teams`, `/teams/[slug]`, `/clubs`, `/partners`, `/become-a-sponsor`, `/history`, `/history/louth-gaa`, `/history/roll-of-honour`, `/contact`, `/resources`, `/privacy`, `/cookies`.

Links that open a filtered view: `/news?category=Club`, `/fixtures-results?view=results`.

## Design references from the client

| Part | Reference |
|---|---|
| Header, hero, news page | Brentford FC, on desktop and on phones. Layout and sizes must match exactly, except the top bar, which is left out. Phone styles are the unprefixed classes, desktop starts at `lg:` |
| Fixture rows | St Kilda |
| Player cards | Shelbourne: photo fading into a dark base, squad number, first name, wide surname, small red line. Ours shows the club there, and "(C)" for the captain |

## Next.js notes for this project

- `cacheComponents` is on. `params`, `searchParams` and `useSearchParams` must sit inside `<Suspense>`.
- Do not call `new Date()` without arguments or `Math.random()` while rendering.
- For the first image on a page use `loading="eager"`. `priority` is deprecated.

## Content sources

louthgaa.ie blocks automated requests, so its pages and photos were read from Wayback Machine copies.

| Content | Source |
|---|---|
| Fixtures | Louth’s seven 2027 league matches, as published on 24 November 2026: the42.ie, balls.ie and Irish Examiner, which all agree. The six hurling matches come from the42.ie and Irish Examiner, which agree; neither lists a round 7. The brief’s sample list was mostly Dublin matches, replaced on request |
| News, results, sponsor list and logos | louthgaa.ie |
| News wording | Written for this site from those reports |
| Senior football squad and headshots | @officiallouthgaa on Instagram, 2026 panel post (photos: Sportsfile) |
| U20 squad and headshots | @louthgaa on X, 6 May 2026 (photos credited there to @cul7) |
| Senior football numbers | Team named for the All-Ireland semi-final v Mayo, 11 July 2026 (the42.ie). GAA numbers change per match |
| U20 numbers | @louthgaa team sheet on X v Dublin, 1 April 2026 |
| Hurling squad | Louth GAA team sheet v Sligo, 18 April 2026. No headshots found, so cards show squad numbers |
| Club map points and X accounts | GAA Pitch Finder, CC BY 4.0. **The credit on `/clubs` must stay** |
| Club founding years, colours, grounds | Wikipedia and club websites |
| History and honours | *The GAA in Louth* by Fr John Mulligan, and Wikipedia |
| Leinster 2025 hero photos (`images/site/leinster-2025-*.jpg`) | Irish Times (cup lift) and Irish Echo (two players). Found through image search, press photos |
| Shop photos | O'Neills product pages |

## To settle before launch

- **Photo rights.** Get permission from Louth GAA, Sportsfile, the Irish Times, the Irish Echo, Ciaran Culligan and other photographers, O'Neills and the sponsors.
- **Pearse Óg** is missing from the club list. No crest or details were found.
- **St Nicholas crest** came from the club's X account. Ask the club to confirm it.
- **Cúchulainn Gaels and Naomh Máirtín crests** are cut at the edge in the only copies found. Ask the clubs for full versions.
- **Club emails.** Only St Bride's, Geraldines and Lann Léire have one that a source confirmed.
- **Sign in and Register** open Louth GAA's Clubspot page. The client has not chosen this.
- **YouTube, LinkedIn and TikTok** accounts were not found. Add them to `socials` in `components/icons.tsx`.
- **Footer credit** says only "Website by Tonn Digital", as the client asked. Do not add another credit unless the client agrees.
- **Sponsor form** checks the fields but sends nothing. It needs a backend.
- **Privacy and Cookies** text describes the mockup and needs the client's own policy.
- **The final site will be built in WordPress.** This Next.js project is the design mockup, so do not build live integrations here.
- **Fixtures and results** are typed in by hand in this mockup. On the WordPress site they can come from the GAA's official Foireann Open Data API (`https://api.foireann.ie/open-data/`, guide: https://gmssupport.zendesk.com/hc/en-gb/articles/14473705878812). A Louth GAA administrator on the executive committee must request the key from Foireann Support. Keys only show the units they are approved for, so ask that it covers inter-county and club matches. Not confirmed yet: whether this is the "plugin" the client mentioned.

## Change log

- **2026-12-27** Dublin fixtures replaced with Louth’s own 2027 league fixtures. Down crest added.
- **2026-12-27** Louth’s 2027 hurling league fixtures added. Longford crest added.
- **2026-12-27** Other pages and their photos are fetched in the background. Blurred previews added. Fewer fonts loaded up front.
- **2026-12-27** Images are now made in all sizes at build time, for faster loading. New photo on Clubs. Eleven photos saved again from their larger originals. Page heroes reframed so heads and lettering are not cut off.
- **2026-12-27** Blurry hero photos on Latest News, Become a Sponsor and Louth GAA through the decades replaced with larger ones.
- **2026-12-27** Docker setup added.
- **2026-12-27** All 14 news stories written out in full, with subheadings, a match facts panel and team lists. Hero card text enlarged. Overlapping featured headline fixed.
- **2026-12-27** St Patrick's crest: the clipped round backdrop was completed, artwork unchanged. Stray line removed from the Westerns crest.
- **2026-12-27** Top bar removed. Phone layout of the header, hero, latest news and news page rebuilt to match Brentford's phone site.
- **2026-12-27** Default Next.js favicon replaced with the Louth crest.
- **2026-12-27** Jersey numbers added to both football squads, cards ordered by number. Players outside those matchday 26s have none.
- **2026-12-27** Player cards changed to the Shelbourne style the client chose.
- **2026-12-27** Hero stories slide by themselves. Header rebuilt to the Brentford layout. All sections moved to one width. All pages built with real content and photos. Colours moved to global tokens.

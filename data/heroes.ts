/**
 * Photo behind each page title. `focus` is the part that stays in view:
 * 0 is the top, 100 the bottom. Squad pages keep theirs in data/teams.ts.
 */
export const heroes = {
  "/news": { image: "/images/site/leinster-2025-lift.jpg" },
  "/fixtures-results": { image: "/images/site/league-night.jpg" },
  "/clubs": { image: "/images/news/st-mochtas-semi.jpg", focus: 52 },
  "/partners": { image: "/images/site/bus.jpg", focus: 55 },
  "/history": { image: "/images/site/mulroy-croker.jpg" },
  "/history/louth-gaa": { image: "/images/site/leinster-2025-players.jpg" },
  "/history/roll-of-honour": { image: "/images/site/mulroy-croker.jpg" },
  "/become-a-sponsor": { image: "/images/site/leinster-2025-lift.jpg" },
  "/contact": { image: "/images/site/darver.jpg", focus: 60 },
  "/resources": { image: "/images/site/ball-hurley.jpg" },
} satisfies Record<string, { image: string; focus?: number }>;

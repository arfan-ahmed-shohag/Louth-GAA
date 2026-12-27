/**
 * `sizes` shared by the pages and by lib/warm-list.ts. They must match, or the
 * browser downloads a second copy in another width.
 */
export const sizes = {
  full: "100vw",
  article: "(min-width: 1024px) 88vw, 100vw",
  newsLead: "(min-width: 1024px) 45vw, 100vw",
  newsCard: "(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw",
  player: "(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw",
  teamCard: "(min-width: 640px) 33vw, 100vw",
};

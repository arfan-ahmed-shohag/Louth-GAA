/**
 * Points next/image at the files made by scripts/optimize-images.mjs.
 * `pnpm dev` skips that step and shows the originals.
 */
export default function imageLoader({ src, width }: { src: string; width: number }) {
  return process.env.NODE_ENV === "development"
    ? `${src}?w=${width}`
    : `/optimized/${width}${src}.webp?v=${process.env.IMAGE_VERSION}`;
}

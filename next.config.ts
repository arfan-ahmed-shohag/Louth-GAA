import { createHash } from "node:crypto";
import { readdirSync, readFileSync } from "node:fs";
import type { NextConfig } from "next";
import { deviceSizes, imageSizes } from "./lib/image-widths.mjs";

/** Changes when any source image changes, so browsers can keep images for a year. */
function imageVersion() {
  const hash = createHash("sha256");
  for (const folder of ["crests", "images", "partners"]) {
    for (const file of readdirSync(`public/${folder}`, { recursive: true, encoding: "utf8" }).sort()) {
      if (/\.(jpe?g|png)$/.test(file)) hash.update(file).update(readFileSync(`public/${folder}/${file}`));
    }
  }
  return hash.digest("hex").slice(0, 8);
}

const nextConfig: NextConfig = {
  // The Docker image runs from a self-contained server folder. Set in Dockerfile.
  output: process.env.BUILD_STANDALONE ? "standalone" : undefined,
  env: { IMAGE_VERSION: imageVersion() },
  images: { loader: "custom", loaderFile: "./lib/image-loader.ts", deviceSizes, imageSizes },
  headers: async () => [
    {
      source: "/optimized/:path*",
      headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
    },
  ],
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;

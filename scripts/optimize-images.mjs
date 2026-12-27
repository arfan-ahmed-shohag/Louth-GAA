// Makes a WebP copy of every photo and crest in each width next/image asks for.
// Runs before `next build`, so the server never has to resize while a visitor waits.
import { copyFile, mkdir, readdir, rm, writeFile } from "node:fs/promises";
import { availableParallelism } from "node:os";
import path from "node:path";
import sharp from "sharp";
import { widths } from "../lib/image-widths.mjs";

const out = "public/optimized";
const folders = ["crests", "images", "partners"];

const files = [];
for (const folder of folders) {
  for (const entry of await readdir(`public/${folder}`, { recursive: true, withFileTypes: true })) {
    if (entry.isFile() && /\.(jpe?g|png)$/.test(entry.name)) {
      files.push(path.relative("public", path.join(entry.parentPath, entry.name)));
    }
  }
}

// Tiny previews shown while a large photo loads. This file is in git, so `pnpm dev` has it too.
const previews = {};
for (const file of files.map((f) => f.replaceAll("\\", "/")).sort()) {
  if (!/^images\/(news|site)\//.test(file)) continue;
  const tiny = await sharp(`public/${file}`).resize({ width: 10 }).webp({ quality: 40 }).toBuffer();
  previews[`/${file}`] = `data:image/webp;base64,${tiny.toString("base64")}`;
}
await writeFile("lib/blur.json", `${JSON.stringify(previews, null, 2)}\n`);

await rm(out, { recursive: true, force: true });

async function optimise(file) {
  const source = sharp(`public/${file}`);
  const { width: full } = await source.metadata();
  let largest;
  for (const width of widths) {
    const target = path.join(out, String(width), `${file}.webp`);
    await mkdir(path.dirname(target), { recursive: true });
    // Never enlarge. Widths past the original share one full-size copy.
    if (largest) {
      await copyFile(largest, target);
      continue;
    }
    await source.clone().resize({ width, withoutEnlargement: true }).webp({ quality: 75, effort: 5 }).toFile(target);
    if (width >= full) largest = target;
  }
}

const total = files.length;
await Promise.all(
  Array.from({ length: Math.min(availableParallelism(), 4) }, async () => {
    for (let file = files.pop(); file; file = files.pop()) await optimise(file);
  }),
);
console.log(`Optimised ${total} images in ${widths.length} widths.`);

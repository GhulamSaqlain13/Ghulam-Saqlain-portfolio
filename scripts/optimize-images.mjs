// Converts the source PNGs in original-assets/ into the optimised files the site serves.
// Run with: node scripts/optimize-images.mjs
// Uses `sharp`, which ships with Next.js (no extra dependency needed).
import { mkdir, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = path.resolve(import.meta.dirname, "..");
const src = (p) => path.join(root, "original-assets", p);
const out = (p) => path.join(root, p);

const caseStudies = [
  "kingdom-revival",
  "forge-nutrition",
  "viikko-nro",
  "numero-semanas",
  "weeknr-date",
  "quanto-prendo-netto",
];

const jobs = [];
for (const name of caseStudies) {
  const input = src(`case-studies/${name}.png`);
  // Full-size cover (case study hero) — original width, never upscaled.
  jobs.push([
    input,
    out(`public/case-studies/${name}.webp`),
    (s) => s.webp({ quality: 78, effort: 6 }),
  ]);
  // Card / mobile size.
  jobs.push([
    input,
    out(`public/case-studies/${name}-800.webp`),
    (s) => s.resize({ width: 800, withoutEnlargement: true }).webp({ quality: 75, effort: 6 }),
  ]);
  // Social share image (Open Graph / JSON-LD) — JPEG for widest crawler support.
  jobs.push([
    input,
    out(`public/case-studies/${name}-og.jpg`),
    (s) =>
      s
        .resize({ width: 1200, withoutEnlargement: true })
        .flatten({ background: "#ffffff" })
        .jpeg({ quality: 78, mozjpeg: true }),
  ]);
}
// Portrait (transparent background) — keep alpha, keep native size (it is already small).
jobs.push([
  src("assets/me-Photoroom.png"),
  out("src/assets/me-Photoroom.webp"),
  (s) => s.webp({ quality: 80, alphaQuality: 90, effort: 6 }),
]);

for (const [input, output, transform] of jobs) {
  await mkdir(path.dirname(output), { recursive: true });
  const info = await transform(sharp(input)).toFile(output);
  const before = (await stat(input)).size;
  console.log(
    `${path.relative(root, output).padEnd(45)} ${info.width}x${info.height}  ${(before / 1024).toFixed(0)} KB → ${(info.size / 1024).toFixed(1)} KB`,
  );
}

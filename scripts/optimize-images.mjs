// ============================================================================
// IMAGE OPTIMIZER — run with:  npm run images
//
// 1. Put original photos (any size, .jpg / .jpeg / .png / .webp) in /photos
// 2. Run `npm run images`
// 3. Small, fast WebP versions appear in /public/images:
//      <name>.webp     (longest side max 1600px — used on large screens)
//      <name>-sm.webp  (longest side max 800px — used on phones)
//    and their sizes are written to src/data/imageManifest.json
// 4. Refer to the photo in code by its name only, e.g.  <Photo name="classroom" />
//
// Originals in /photos are NOT published to the website (they are too big).
// ============================================================================

import sharp from "sharp";
import { readdir, mkdir, writeFile, stat } from "node:fs/promises";
import path from "node:path";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "..");
const SRC = path.join(ROOT, "photos");
const OUT = path.join(ROOT, "public", "images");
const MANIFEST = path.join(ROOT, "src", "data", "imageManifest.json");

const SIZES = [
  { suffix: "", width: 1600, quality: 68 },
  { suffix: "-sm", width: 800, quality: 70 },
];

await mkdir(OUT, { recursive: true });
const files = (await readdir(SRC)).filter((f) => /\.(jpe?g|png|webp)$/i.test(f)).sort();
const manifest = {};

for (const file of files) {
  const name = path.parse(file).name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  const input = sharp(path.join(SRC, file)).rotate(); // .rotate() respects phone camera orientation
  let finalMeta;

  for (const s of SIZES) {
    const target = path.join(OUT, `${name}${s.suffix}.webp`);
    const info = await input
      .clone()
      .resize({ width: s.width, height: s.width, fit: "inside", withoutEnlargement: true })
      .webp({ quality: s.quality })
      .toFile(target);
    if (s.suffix === "") finalMeta = info;
  }

  // The logo also gets PNG copies for the favicon / social sharing
  if (name === "logo") {
    await input.clone().resize(512, 512, { fit: "cover" }).png().toFile(path.join(ROOT, "src", "app", "icon.png"));
    await input.clone().resize(180, 180, { fit: "cover" }).png().toFile(path.join(ROOT, "src", "app", "apple-icon.png"));
  }
  // The main cover photo also becomes the social-media preview image (WhatsApp / Facebook)
  if (name === "school-family") {
    await input.clone().resize(1200, 630, { fit: "cover" }).jpeg({ quality: 78 }).toFile(path.join(OUT, "og-cover.jpg"));
  }

  manifest[name] = { w: finalMeta.width, h: finalMeta.height };
  const kb = Math.round((await stat(path.join(OUT, `${name}.webp`))).size / 1024);
  console.log(`✓ ${file.padEnd(32)} → ${name}.webp (${finalMeta.width}×${finalMeta.height}, ${kb} KB)`);
}

await writeFile(MANIFEST, JSON.stringify(manifest, null, 2) + "\n");
console.log(`\nDone. ${files.length} photos optimized. Manifest: src/data/imageManifest.json`);

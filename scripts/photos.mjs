// Checks (or fixes) everything in src/photos.
//   npm run photos:check   fails if a photo has metadata, is too big, or is misfiled
//   npm run photos:fix     strips metadata (including GPS location) and shrinks big photos
import { readdir, readFile, writeFile, stat } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ROOT = "src/photos";
const MAX_SIDE = 2400;
const MAX_BYTES = 3 * 1024 * 1024;
const EXTENSIONS = [".jpg", ".jpeg", ".png", ".webp"];
const fix = process.argv[2] === "fix";

const categories = JSON.parse(await readFile("src/categories.json", "utf8")).map((c) => c.folder);
const captions = JSON.parse(await readFile("src/captions.json", "utf8"));
const problems = [];
const photos = new Set();

const entries = await readdir(ROOT, { recursive: true, withFileTypes: true });
for (const entry of entries) {
  if (!entry.isFile() || entry.name === ".DS_Store") continue;
  const file = path.join(entry.parentPath, entry.name);
  const key = path.relative(ROOT, file).split(path.sep).join("/");
  const [folder, ...rest] = key.split("/");

  if (rest.length !== 1 || !categories.includes(folder)) {
    problems.push(`${key}: must be directly inside one of: ${categories.join(", ")}`);
    continue;
  }
  if (!EXTENSIONS.includes(path.extname(key))) {
    problems.push(`${key}: use a lowercase .jpg, .jpeg, .png or .webp file (convert HEIC to JPG first)`);
    continue;
  }
  photos.add(key);

  try {
    let needsFix = await inspect(file);
    if (needsFix && fix) {
      // sharp drops all metadata on output; rotate() applies the phone's orientation first.
      const output = await sharp(await readFile(file))
        .rotate()
        .resize({ width: MAX_SIDE, height: MAX_SIDE, fit: "inside", withoutEnlargement: true })
        .toBuffer();
      await writeFile(file, output);
      console.log(`fixed ${key}`);
      needsFix = await inspect(file);
    }
    if (needsFix) problems.push(`${key}: ${needsFix}${fix ? "" : " (run: npm run photos:fix)"}`);
  } catch (error) {
    problems.push(`${key}: not a readable image (${error.message})`);
  }
}

// "x-before.jpg" and "x-after.jpg" are shown as one pair, captioned as "folder/x".
const sides = { before: [], after: [] };
for (const key of photos) {
  const match = key.match(/^(.*)-(before|after)\.\w+$/);
  if (match) sides[match[2]].push(match[1]);
}
for (const [side, other] of [["before", "after"], ["after", "before"]]) {
  for (const name of sides[side]) {
    if (!sides[other].includes(name)) problems.push(`${name}-${side}: needs a matching "${name}-${other}" photo`);
  }
}

for (const key of Object.keys(captions)) {
  if (/-(before|after)\.\w+$/.test(key)) {
    problems.push(`src/captions.json: caption the pair as "${key.replace(/-(before|after)\.\w+$/, "")}"`);
  } else if (!photos.has(key) && !sides.before.includes(key)) {
    problems.push(`src/captions.json: no photo named "${key}"`);
  }
}

if (problems.length) {
  console.error(`\n${problems.length} photo problem(s):\n- ${problems.join("\n- ")}\n`);
  process.exit(1);
}
console.log(`${photos.size} photos OK`);

async function inspect(file) {
  const meta = await sharp(await readFile(file)).metadata();
  if (meta.exif || meta.xmp || meta.iptc) return "contains metadata, which can include the home's GPS location";
  if (Math.max(meta.width, meta.height) > MAX_SIDE) return `larger than ${MAX_SIDE}px`;
  if ((await stat(file)).size > MAX_BYTES) return "larger than 3 MB";
  return "";
}

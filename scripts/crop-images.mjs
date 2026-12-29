// Cuts the site's framed images to its fixed shapes, so every photo in a row matches:
//   people → 4:5, heads at one size · scenes → 4:3 · client logos → 2:1, equal visual weight
// Output: public/media/crop/<original name>.webp. Run with: bun run images
import { mkdir, readFile } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const root = path.resolve("public/media");
const out = path.join(root, "crop");
await mkdir(out, { recursive: true });

const target = (rel) => path.join(out, `${rel.replace(/[/.]/g, "_")}.webp`);
const clamp = (v, max) => Math.round(Math.max(0, Math.min(v, max)));

// [head centre x, top of head, chin], as fractions of the photo
const heads = {
  "Essa-Abdullah-Bin-Mahfouz.webp": [0.43, 0.057, 0.38],
  "CCEO.png": [0.484, 0.046, 0.475],
  "image-9.webp": [0.5, 0.066, 0.52],
  "image-removebg-preview.png": [0.52, 0.045, 0.37],
  "Ehab-Sultan-Senan.webp": [0.47, 0.066, 0.37],
  "Salem-Ibrahim-AlQuzi.webp": [0.58, 0.086, 0.434],
  "Omar-Abdullah-AlSayari.webp": [0.516, 0.1, 0.475],
  "Abeer-AbdulBasit-Bukhari.webp": [0.456, 0.06, 0.4],
  "Fares-Mohammed-Sayer.webp": [0.49, 0.1, 0.41],
  "Omar-Ali-Aljohi.webp": [0.53, 0.053, 0.414],
};

async function person(rel, [cx, top, chin]) {
  const src = sharp(path.join(root, rel));
  const { width: W, height: H } = await src.metadata();
  const head = (chin - top) * H;
  const w = Math.round(Math.min(W, head / (0.42 * 1.25), H / 1.25));
  const h = Math.round(w * 1.25);
  await src
    .extract({
      left: clamp(cx * W - w / 2, W - w),
      top: clamp(top * H - h * 0.08, H - h),
      width: w,
      height: h,
    })
    .resize(640, 800, { kernel: "lanczos3" })
    .flatten({ background: "#bea874" })
    .webp({ quality: 86 })
    .toFile(target(rel));
}

// Scenes default to a centred 4:3 cut. Exceptions: [x, y, width] of the cut as fractions.
const scenes = {
  "alwasl-office.jpg": [0.006, 0.0, 0.994],
  "IMG_2079.JPG-scaled.jpeg": [0.1, 0.268, 0.8],
  "events/c6a6716a_16-819x1024.jpg": [0.1, 0.264, 0.8],
  "events/38a7fb6b_13-819x1024.jpg": [0.1, 0.264, 0.8],
  "events/90028788_WhatsApp-Image-2026-05-06-at-2.57.05-PM-576x1024.jpeg": [0, 0.2, 1],
  "events/7df66cf5_IMG_2079.JPG-819x1024.jpeg": [0.1, 0.268, 0.8],
  "events/baab3c2f_IMG-20250601-WA0018-781x1024.jpg": [0, 0.27, 1],
  "events/8a2f9f42_IMG-20241127-WA0033_edit_1211577818112520.jpg": [0.05, 0.32, 0.9],
  "events/01bc1b69_IMG-20241002-WA0032-1024x989.jpg": [0, 0.23, 1],
  "events/19acb0a2______-_______-3-1024x1024.jpg": [0, 0.12, 1],
  "events/20bbed18_IMG-20240221-WA0030-768x1024.jpg": [0, 0.42, 1],
};

async function scene(rel) {
  // decode upright first: EXIF-turned photos would otherwise be cut sideways
  const { data, info } = await sharp(path.join(root, rel))
    .rotate()
    .flatten({ background: "#fff" })
    .toBuffer({ resolveWithObject: true });
  const { width: W, height: H } = info;
  let w = Math.min(W, (H * 4) / 3);
  let left = (W - w) / 2;
  let top = (H - (w * 3) / 4) / 2;
  if (scenes[rel]) {
    const [x, y, fw] = scenes[rel];
    w = Math.min(fw * W, (H * 4) / 3);
    left = x * W;
    top = y * H;
  }
  w = Math.floor(w);
  const h = Math.floor((w * 3) / 4);
  await sharp(data)
    .extract({ left: clamp(left, W - w), top: clamp(top, H - h), width: w, height: h })
    .resize(1200, 900, { kernel: "lanczos3" })
    .webp({ quality: 80 })
    .toFile(target(rel));
}

async function logo(rel) {
  const flat = await sharp(path.join(root, rel)).flatten({ background: "#fff" }).png().toBuffer();
  const { data, info } = await sharp(flat)
    .trim({ background: "#fff", threshold: 24 })
    .png()
    .toBuffer({ resolveWithObject: true });
  // solid badges read heavier than wordmarks, so they get less area
  const { channels } = await sharp(data).stats();
  const ink = 1 - channels.slice(0, 3).reduce((s, c) => s + c.mean, 0) / 3 / 255;
  const side = ink > 0.4 ? 118 : 148;
  const k = Math.min(
    side / Math.sqrt(info.width * info.height),
    250 / info.width,
    112 / info.height,
  );
  const art = await sharp(data)
    .resize(Math.round(info.width * k * 2), Math.round(info.height * k * 2), { fit: "fill" })
    .toBuffer();
  await sharp({ create: { width: 640, height: 320, channels: 3, background: "#fff" } })
    .composite([{ input: art, gravity: "centre" }])
    .webp({ quality: 90 })
    .toFile(target(rel));
}

const site = await readFile("src/data/site.ts", "utf8");
const events = await readFile("src/data/events.ts", "utf8");
const listed = (name) => {
  const at = site.indexOf(`export const ${name}`);
  return [...site.slice(at, site.indexOf("];", at)).matchAll(/\$\{M\}\/([^`]+)`/g)].map(
    (m) => m[1],
  );
};
const covers = [
  ...events.matchAll(/cover: "\/media\/([^"]+)",\s*gallery: \[(?:"\/media\/([^"]+)")?/g),
]
  .map(([, cover, first]) => (cover === "LOGO03.png" ? first : cover))
  .filter(Boolean);

const jobs = [
  ...Object.entries(heads).map(([f, box]) => person(f, box)),
  ...new Set([
    ...listed("officeImages"),
    ...listed("achievements"),
    ...covers,
    "events/c6a6716a_16-819x1024.jpg",
  ]),
].map((j) => (typeof j === "string" ? scene(j) : j));
await Promise.all([...jobs, ...listed("clients").map(logo)]);
console.log(`${jobs.length} photos, ${listed("clients").length} logos`);

import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const UPLOAD_DIR =
  "C:/Users/anura/.gemini/antigravity/brain/9370fc2b-6b58-4305-b8dc-d1e3c490b565/.user_uploaded";
const OUT_DIR = path.resolve(process.cwd(), "public/images");

fs.mkdirSync(OUT_DIR, { recursive: true });

async function processHeroPortrait() {
  const src = path.join(UPLOAD_DIR, "media_1797895617196_21a09ede.png");
  const trimmed = sharp(src)
    .trim({ threshold: 4 })
    .ensureAlpha()
    // Subtle studio micro-contrast keeping real facial features untouched
    .modulate({ brightness: 1.02 })
    .linear(1.06, -6);

  const meta = await trimmed.toBuffer({ resolveWithObject: true });
  console.log("Hero trimmed dimensions:", meta.info.width, meta.info.height);

  // Full crisp WebP with full alpha channel (max width 1200px)
  await sharp(meta.data)
    .resize({ width: 1200, withoutEnlargement: true })
    .webp({ quality: 88, alphaQuality: 92, effort: 6 })
    .toFile(path.join(OUT_DIR, "anurag-hero.webp"));

  // Compact PNG for OpenGraph/Twitter image fallback (composites cleanly on obsidian)
  await sharp(meta.data)
    .resize({ width: 900, withoutEnlargement: true })
    .png({ compressionLevel: 9, palette: false })
    .toFile(path.join(OUT_DIR, "anurag-hero.png"));

  const heroWebpInfo = await sharp(path.join(OUT_DIR, "anurag-hero.webp")).metadata();
  const stat = fs.statSync(path.join(OUT_DIR, "anurag-hero.webp"));
  console.log(
    `anurag-hero.webp: ${heroWebpInfo.width}x${heroWebpInfo.height} (${(stat.size / 1024).toFixed(1)} KB)`
  );
}

async function processAboutPortrait() {
  const src = path.join(UPLOAD_DIR, "media_1797895679801_81ba81b0.jpg");
  // Original is 960x1280. Subject stands right-of-center against black curtain with light flare top-left.
  // Crop out the grass/ground on bottom-left and white curtain seam on the far left.
  const out = path.join(OUT_DIR, "anurag-about.webp");
  await sharp(src)
    .extract({ left: 262, top: 155, width: 650, height: 812 }) // 4:5 editorial portrait without left curtain seam
    .resize({ width: 960, height: 1200, fit: "cover" })
    // Subtle silver-monochrome editorial grade preserving exact likeness
    .grayscale()
    .linear(1.12, -10)
    .modulate({ brightness: 1.0 })
    .webp({ quality: 84, effort: 6 })
    .toFile(out);

  const info = await sharp(out).metadata();
  const stat = fs.statSync(out);
  console.log(
    `anurag-about.webp: ${info.width}x${info.height} (${(stat.size / 1024).toFixed(1)} KB)`
  );
}

async function processProfileEditorial() {
  const src = path.join(UPLOAD_DIR, "media_1797895762835_775f5975.jpg");
  // Original is 960x1280. Side profile in black leather jacket under night light.
  // Crop tightly to remove bottom watermark ("motorola edge 60 pro" / date) and street clutter right/bottom.
  const out = path.join(OUT_DIR, "anurag-profile.webp");
  await sharp(src)
    .extract({ left: 170, top: 430, width: 520, height: 650 }) // 4:5 tight editorial profile
    .resize({ width: 800, height: 1000, fit: "cover" })
    .grayscale()
    .linear(1.16, -16)
    .webp({ quality: 82, effort: 6 })
    .toFile(out);

  const info = await sharp(out).metadata();
  const stat = fs.statSync(out);
  console.log(
    `anurag-profile.webp: ${info.width}x${info.height} (${(stat.size / 1024).toFixed(1)} KB)`
  );
}

async function processOgImage() {
  // Generate clean static OG image (1200x630) on #050505 obsidian with real monochrome cutout portrait
  const heroBuf = await sharp(path.join(OUT_DIR, "anurag-hero.png"))
    .resize({ height: 590, withoutEnlargement: true })
    .toBuffer();

  const svgOverlay = Buffer.from(`
    <svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="chromeGlow" cx="76%" cy="48%" r="42%">
          <stop offset="0%" stop-color="#FF2A3C" stop-opacity="0.18"/>
          <stop offset="55%" stop-color="#B81224" stop-opacity="0.09"/>
          <stop offset="100%" stop-color="#050505" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="rim" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stop-color="#CFD4DA" stop-opacity="0.0"/>
          <stop offset="50%" stop-color="#CFD4DA" stop-opacity="0.48"/>
          <stop offset="100%" stop-color="#FF2A3C" stop-opacity="0.65"/>
        </linearGradient>
      </defs>
      <rect width="1200" height="630" fill="#050505"/>
      <rect width="1200" height="630" fill="url(#chromeGlow)"/>
      <circle cx="910" cy="315" r="215" fill="none" stroke="#CFD4DA" stroke-opacity="0.2" stroke-width="1"/>
      <circle cx="910" cy="315" r="245" fill="none" stroke="#FF2A3C" stroke-opacity="0.24" stroke-width="1" stroke-dasharray="4 10"/>
      <line x1="72" y1="88" x2="1128" y2="88" stroke="#25272B" stroke-width="1"/>
      <line x1="72" y1="548" x2="1128" y2="548" stroke="url(#rim)" stroke-width="1"/>
      <text x="72" y="138" fill="#CFD4DA" font-family="Consolas, 'Courier New', monospace" font-size="15" letter-spacing="3">ANNII / GREATER NOIDA, INDIA</text>
      <text x="72" y="290" fill="#E8ECF0" font-family="'Segoe UI', Arial, sans-serif" font-weight="700" font-size="78" letter-spacing="-1">ANURAG</text>
      <text x="72" y="368" fill="#CFD4DA" font-family="'Segoe UI', Arial, sans-serif" font-weight="700" font-size="78" letter-spacing="-1">PANDEY</text>
      <text x="72" y="426" fill="#CFD4DA" font-family="'Segoe UI', Arial, sans-serif" font-size="22" opacity="0.9">B.Tech CSE (Core) · KCC Institute of Technology</text>
      <text x="72" y="462" fill="#FF2A3C" font-family="Consolas, 'Courier New', monospace" font-size="14" letter-spacing="2">PYTHON · WEB DEVELOPMENT · AI · CLOUD</text>
      <text x="72" y="582" fill="#9CA3AB" font-family="Consolas, 'Courier New', monospace" font-size="13" letter-spacing="2">ANNII · DARK TECH PORTFOLIO</text>
    </svg>
  `);

  const heroMeta = await sharp(heroBuf).metadata();
  const leftPos = Math.round(1155 - (heroMeta.width ?? 500));

  await sharp(svgOverlay)
    .composite([{ input: heroBuf, left: Math.max(leftPos, 620), top: 40 }])
    .jpeg({ quality: 88 })
    .toFile(path.join(OUT_DIR, "og-image.jpg"));

  const stat = fs.statSync(path.join(OUT_DIR, "og-image.jpg"));
  console.log(`og-image.jpg: 1200x630 (${(stat.size / 1024).toFixed(1)} KB)`);
}

await processHeroPortrait();
await processAboutPortrait();
await processProfileEditorial();
await processOgImage();

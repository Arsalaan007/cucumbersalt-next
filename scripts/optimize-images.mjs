// Usage: node scripts/optimize-images.mjs
// Reads originals from assets-src/, writes responsive WebP + blur placeholders to public/, and data manifests to src/data/.
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = path.resolve(import.meta.dirname, '..');
const SRC = path.join(ROOT, 'assets-src');
const PUB = path.join(ROOT, 'public');
const DATA = path.join(ROOT, 'src', 'data');
fs.mkdirSync(DATA, { recursive: true });

const slug = (s) => s.replace(/\.[^.]+$/, '').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

async function dhash(buf) {
  const { data } = await sharp(buf).greyscale().resize(9, 8, { fit: 'fill' }).raw().toBuffer({ resolveWithObject: true });
  let bits = '';
  for (let y = 0; y < 8; y++) for (let x = 0; x < 8; x++) bits += data[y * 9 + x] > data[y * 9 + x + 1] ? '1' : '0';
  return bits;
}
const hamming = (a, b) => [...a].reduce((n, c, i) => n + (c !== b[i] ? 1 : 0), 0);

async function makeVariants(file, outDir, id, widths, quality) {
  const img = sharp(file, { failOn: 'none' }).rotate();
  const meta = await img.metadata();
  const w0 = meta.width, h0 = meta.height;
  const made = [];
  for (const w of widths) {
    const target = Math.min(w, w0);
    if (made.includes(target)) continue;
    await sharp(file, { failOn: 'none' }).rotate().resize({ width: target, withoutEnlargement: true })
      .webp({ quality, effort: 5 }).toFile(path.join(outDir, `${id}-${target}.webp`));
    made.push(target);
  }
  const blurBuf = await sharp(file, { failOn: 'none' }).rotate().resize({ width: 16 }).blur(0.6).webp({ quality: 40 }).toBuffer();
  return { w: w0, h: h0, widths: made, blur: 'data:image/webp;base64,' + blurBuf.toString('base64') };
}

// ---------- PRINT ----------
const pm = JSON.parse(fs.readFileSync(path.join(SRC, 'print', 'manifest.json'), 'utf8')).sort((a, b) => a.order - b.order);
const seen = [];
const print = [];
let dropped = 0;
for (const item of pm) {
  const file = path.join(SRC, 'print', item.file);
  const hash = await dhash(file);
  const dup = seen.find((s) => hamming(s.hash, hash) <= 2);
  if (dup) { dropped++; console.log('duplicate dropped:', item.file, '≈', dup.id); continue; }
  const id = slug(item.file);
  seen.push({ hash, id });
  const v = await makeVariants(file, path.join(PUB, 'print'), id, [400, 800, 1600], 76);
  print.push({ id, cat: item.cat, ...v });
}
fs.writeFileSync(path.join(DATA, 'print.json'), JSON.stringify(print));
console.log(`print: ${print.length} images (${dropped} duplicates dropped)`);

// ---------- HOME (selected work) ----------
const hm = JSON.parse(fs.readFileSync(path.join(SRC, 'home', 'manifest.json'), 'utf8'));
const home = [];
for (const item of hm) {
  const file = path.join(SRC, 'home', path.basename(item.src));
  const id = slug(path.basename(item.src));
  const v = await makeVariants(file, path.join(PUB, 'home'), id, [640, 1280, 1920], 80);
  home.push({ id, cat: item.cat, title: item.title, ...v });
}
fs.writeFileSync(path.join(DATA, 'home.json'), JSON.stringify(home));
console.log(`home: ${home.length} images`);

// ---------- HERO POSTER ----------
const heroFile = path.join(SRC, 'home', 'hero-poster.jpg');
const hero = await makeVariants(heroFile, path.join(PUB, 'home'), 'hero-poster', [640, 1280], 72);
fs.writeFileSync(path.join(DATA, 'hero.json'), JSON.stringify(hero));

// ---------- BRAND ----------
await sharp(path.join(SRC, 'brand', 'cucumbersalt-logo-full.png')).resize({ width: 480 }).webp({ quality: 90, alphaQuality: 100 }).toFile(path.join(PUB, 'brand', 'logo.webp'));
await sharp(path.join(SRC, 'brand', 'cucumber-icon.png')).resize(256, 256, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toFile(path.join(ROOT, 'src', 'app', 'icon.png'));
console.log('brand done');

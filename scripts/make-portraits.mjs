// Crops leadership portraits from brand-source/people/ to a consistent 4:5 ratio and writes
// web versions (WebP + JPEG) to public/people/. Run: npm run portraits
//
// To add a person: put the original in brand-source/people/ and add an entry below with a
// crop box (left, top, width, height in source pixels; keep width:height = 4:5).
import sharp from 'sharp';
import { mkdirSync, writeFileSync } from 'node:fs';

const SRC = 'brand-source/people';
const OUT = 'public/people';
const MAX_W = 720; // never upscale beyond the source crop

const people = [
  { id: 'sanket-kulshrestha', file: 'sanket-kulshrestha.webp', crop: { left: 0, top: 150, width: 768, height: 960 } },
  { id: 'anugrah-kulshrestha', file: 'anugrah-kulshrestha.webp', crop: { left: 278, top: 0, width: 1444, height: 1805 } },
  { id: 'rakhi-kulshrestha', file: 'rakhi-kulshrestha.webp', crop: { left: 300, top: 50, width: 600, height: 750 } },
  { id: 'gopali-verma', file: 'gopali-verma.webp', crop: { left: 0, top: 0, width: 384, height: 480 } },
];

mkdirSync(OUT, { recursive: true });
const sizes = {};
for (const p of people) {
  const width = Math.min(MAX_W, p.crop.width);
  const height = Math.round((width * 5) / 4);
  const img = sharp(`${SRC}/${p.file}`).extract(p.crop).resize(width, height, { fit: 'cover' });
  await img.clone().webp({ quality: 82 }).toFile(`${OUT}/${p.id}.webp`);
  await img.clone().jpeg({ quality: 82, mozjpeg: true }).toFile(`${OUT}/${p.id}.jpg`);
  sizes[p.id] = { width, height };
}
writeFileSync('src/content/portraits.json', JSON.stringify(sizes, null, 2) + '\n');
console.log('Portraits written:', sizes);

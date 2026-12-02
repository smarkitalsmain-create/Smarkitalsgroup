// Builds web-ready logo files from the approved sources in brand-source/.
//   Smarkitals PNG wordmarks (navy + black + yellow on white) → transparent, trimmed
//   PNG/WebP in normal and reverse (for dark backgrounds) colourways.
//   Mel Milap Foundation SVGs → copied as-is, plus raster icons for schema/social.
// Run: npm run brand   (then npm run og)
import sharp from 'sharp';
import { mkdirSync, copyFileSync, readdirSync, writeFileSync } from 'node:fs';

const OUT = 'public/brand';
mkdirSync(OUT, { recursive: true });
mkdirSync(`${OUT}/mmf`, { recursive: true });

// Brand colours sampled from the approved artwork.
const NAVY = [8, 51, 77];
const BLACK = [0, 0, 0];
const YELLOW = [244, 195, 3];
const REVERSE = { navy: [247, 243, 236], black: [198, 205, 216], yellow: YELLOW };

/** Un-blend a logo drawn on white into RGBA by matching each pixel to its source ink. */
function unblend(data, channels, reverse) {
  const out = Buffer.alloc((data.length / channels) * 4);
  const inks = [['navy', NAVY], ['black', BLACK], ['yellow', YELLOW]];
  for (let i = 0, j = 0; i < data.length; i += channels, j += 4) {
    const p = [data[i], data[i + 1], data[i + 2]];
    if (p[0] > 250 && p[1] > 250 && p[2] > 250) { out[j + 3] = 0; continue; }
    let best = null;
    for (const [name, c] of inks) {
      // alpha estimated from each channel; consistency = spread between them
      const as = [0, 1, 2].map((k) => (c[k] === 255 ? null : (255 - p[k]) / (255 - c[k]))).filter((x) => x !== null);
      const a = Math.min(1, Math.max(0, as.reduce((s, x) => s + x, 0) / as.length));
      const err = [0, 1, 2].reduce((s, k) => s + Math.abs(a * c[k] + (1 - a) * 255 - p[k]), 0);
      if (!best || err < best.err) best = { name, c, a, err };
    }
    const col = reverse ? REVERSE[best.name] : best.c;
    out[j] = col[0]; out[j + 1] = col[1]; out[j + 2] = col[2];
    out[j + 3] = Math.round(best.a * 255);
  }
  return out;
}

const sizes = {};
for (const name of ['smarkitals-group', 'smarkitals-strategist', 'smarkitals-technologies']) {
  const src = `brand-source/smarkitals/${name}.png`;
  const { data, info } = await sharp(src).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  for (const reverse of [false, true]) {
    const rgba = unblend(data, info.channels, reverse);
    const base = sharp(rgba, { raw: { width: info.width, height: info.height, channels: 4 } }).png();
    const trimmed = await sharp(await base.toBuffer()).trim({ threshold: 1 }).toBuffer();
    const file = `${OUT}/${name}${reverse ? '-reverse' : ''}`;
    const img = sharp(trimmed).resize({ width: 880, withoutEnlargement: true });
    const { width, height } = await img.clone().png({ compressionLevel: 9 }).toFile(`${file}.png`);
    await img.clone().webp({ quality: 92, alphaQuality: 100 }).toFile(`${file}.webp`);
    sizes[name] = { width, height };
  }
}

// Favicon / app icon: the K-and-dot detail of the approved wordmark on an ivory tile.
{
  const { data, info } = await sharp('brand-source/smarkitals/smarkitals-group.png').removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const rgba = unblend(data, info.channels, false);
  const k = await sharp(rgba, { raw: { width: info.width, height: info.height, channels: 4 } })
    .extract({ left: 618, top: 440, width: 226, height: 230 }).png().toBuffer();
  const kTrim = await sharp(k).trim({ threshold: 1 }).resize({ height: 360, width: 360, fit: 'inside' }).toBuffer();
  const tile = (size, radius) => Buffer.from(`<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}"><rect width="${size}" height="${size}" rx="${radius}" fill="#F7F3EC"/></svg>`);
  const icon512 = await sharp(tile(512, 112)).composite([{ input: kTrim, gravity: 'center' }]).png().toBuffer();
  await sharp(icon512).toFile(`${OUT}/smarkitals-icon-512.png`);
  await sharp(icon512).resize(180, 180).flatten({ background: '#F7F3EC' }).toFile(`${OUT}/apple-touch-icon.png`);
  const png32 = await sharp(icon512).resize(32, 32).png().toBuffer();
  const png48 = await sharp(icon512).resize(48, 48).png().toBuffer();
  // ICO with 32 and 48 px PNG images
  const imgs = [[32, png32], [48, png48]];
  const header = Buffer.alloc(6 + 16 * imgs.length);
  header.writeUInt16LE(0, 0); header.writeUInt16LE(1, 2); header.writeUInt16LE(imgs.length, 4);
  let offset = header.length;
  imgs.forEach(([s, buf], n) => {
    const o = 6 + n * 16;
    header.writeUInt8(s, o); header.writeUInt8(s, o + 1); header.writeUInt16LE(1, o + 4); header.writeUInt16LE(32, o + 6);
    header.writeUInt32LE(buf.length, o + 8); header.writeUInt32LE(offset, o + 12); offset += buf.length;
  });
  writeFileSync('public/favicon.ico', Buffer.concat([header, ...imgs.map(([, b]) => b)]));
  const b64 = (await sharp(icon512).resize(96, 96).png().toBuffer()).toString('base64');
  writeFileSync('public/favicon.svg', `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 96 96"><image width="96" height="96" href="data:image/png;base64,${b64}"/></svg>\n`);
  // Square logo for structured data (wordmark centred on white)
  const word = await sharp(`${OUT}/smarkitals-group.png`).resize({ width: 440 }).toBuffer();
  await sharp({ create: { width: 512, height: 512, channels: 4, background: '#FFFFFF' } })
    .composite([{ input: word, gravity: 'center' }]).png().toFile(`${OUT}/logo-512.png`);
}

// Mel Milap Foundation: copy approved SVGs; rasterise icon for schema/social.
for (const f of readdirSync('brand-source/mel-milap-foundation')) copyFileSync(`brand-source/mel-milap-foundation/${f}`, `${OUT}/mmf/${f}`);
await sharp('brand-source/mel-milap-foundation/mmf-icon-square.svg', { density: 300 }).resize(512, 512).png().toFile(`${OUT}/mmf/mmf-logo-512.png`);

writeFileSync('src/content/brand-sizes.json', JSON.stringify(sizes, null, 2) + '\n');
console.log('Brand assets written:', sizes);

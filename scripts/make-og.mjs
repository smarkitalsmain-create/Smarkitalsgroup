// Generates the default 1200×630 share image using the approved reverse wordmark.
// Run after `npm run brand`:  npm run og
import sharp from 'sharp';
import { mkdirSync } from 'node:fs';

mkdirSync('public/og', { recursive: true });

const og = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#08334d"/>
  <g stroke="rgba(247,243,236,0.07)">${Array.from({ length: 16 }, (_, i) => `<line x1="${i * 80}" y1="0" x2="${i * 80}" y2="630"/>`).join('')}${Array.from({ length: 9 }, (_, i) => `<line x1="0" y1="${i * 80}" x2="1200" y2="${i * 80}"/>`).join('')}</g>
  <circle cx="1010" cy="330" r="230" fill="none" stroke="rgba(244,195,3,0.35)"/>
  <circle cx="1010" cy="330" r="140" fill="none" stroke="rgba(143,211,203,0.3)" stroke-dasharray="4 8"/>
  <circle cx="1010" cy="330" r="12" fill="#f4c303"/>
  <text x="80" y="330" font-family="Georgia, 'Times New Roman', serif" font-size="62" fill="#f7f3ec">Business advisory, operations</text>
  <text x="80" y="405" font-family="Georgia, 'Times New Roman', serif" font-size="62" fill="#f7f3ec">and technology <tspan font-style="italic" fill="#8fd3cb">under one group.</tspan></text>
  <text x="80" y="530" font-family="Helvetica, Arial, sans-serif" font-size="24" fill="#b7c3cc">Smarkitals Strategist · Smarkitals Technologies · Mel Milap Foundation</text>
</svg>`;
const logo = await sharp('public/brand/smarkitals-group-reverse.png').resize({ height: 96 }).toBuffer();
await sharp(Buffer.from(og)).composite([{ input: logo, left: 80, top: 80 }]).png().toFile('public/og/default.png');
console.log('Share image written.');

// Leadership share image
const lead = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#08334d"/>
  <rect x="0" y="0" width="14" height="630" fill="#f4c303"/>
  <g fill="none" stroke="rgba(247,243,236,0.12)">${[0, 1, 2].map((i) => `<rect x="${760 + i * 120}" y="${190 + (i % 2) * 40}" width="100" height="125" rx="14"/>`).join('')}</g>
  <circle cx="1030" cy="170" r="10" fill="#f4c303"/>
  <text x="80" y="330" font-family="Georgia, 'Times New Roman', serif" font-size="76" fill="#f7f3ec">Leadership</text>
  <text x="80" y="400" font-family="Georgia, 'Times New Roman', serif" font-size="40" font-style="italic" fill="#8fd3cb">at Smarkitals Group</text>
  <text x="80" y="530" font-family="Helvetica, Arial, sans-serif" font-size="24" fill="#b7c3cc">Smarkitals Strategist · Smarkitals Technologies · Mel Milap Foundation</text>
</svg>`;
await sharp(Buffer.from(lead)).composite([{ input: logo, left: 80, top: 80 }]).png().toFile('public/og/leadership.png');
console.log('Leadership share image written.');

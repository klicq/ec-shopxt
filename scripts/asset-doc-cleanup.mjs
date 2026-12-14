import { readFile, writeFile } from 'node:fs/promises';
import sharp from 'sharp';
let text = await readFile('docs/asset-sources.md', 'utf8');
text = text.replaceAll('?????? ???', 'Pexels contributor (see source credit)').replace(/(\d+) \? (\d+)/g, '$1 × $2');
await writeFile('docs/asset-sources.md', text);
const manifest = JSON.parse(await readFile('docs/asset-manifest.json', 'utf8'));
for (const row of manifest) if (row.author?.includes('???')) row.author = 'Pexels contributor (see source credit)';
await writeFile('docs/asset-manifest.json', JSON.stringify(manifest, null, 2) + '\n');
const cells = [];
for (let i = 1; i <= 24; i++) {
  const image = await sharp(`public/images/products/p${String(i).padStart(2, '0')}.webp`).resize(160, 200).toBuffer();
  cells.push({ input: image, left: ((i - 1) % 6) * 160, top: Math.floor((i - 1) / 6) * 200 });
}
await sharp({ create: { width: 960, height: 800, channels: 3, background: '#f8f6f1' } }).composite(cells).webp({ quality: 85 }).toFile('public/images/product-contact-sheet.webp');

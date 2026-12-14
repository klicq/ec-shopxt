import sharp from 'sharp';
import { readFile, writeFile, copyFile } from 'node:fs/promises';

// Reframe already licensed sources. No new remote dependencies or invented angles.
const source = 'public/images/contemporary.webp';
await sharp(source).extract({ left: 0, top: 280, width: 960, height: 920 }).resize(800, 1000).webp({ quality: 88 }).toFile('public/images/products/p01.webp');
await sharp(source).resize(1000, 1250, { fit: 'contain', background: '#eeeae2' }).webp({ quality: 88 }).toFile('public/images/products/p01-alt.webp');
await copyFile('public/images/products/p01.webp', 'public/images/category-1.webp');
await copyFile('public/images/products/p09.webp', 'public/images/category-2.webp');
const records = JSON.parse(await readFile('docs/asset-manifest.json', 'utf8'));
const base = records.find((r) => r.file === source);
const chair = records.find((r) => r.file.endsWith('/p09.webp'));
for (const file of ['public/images/products/p01.webp', 'public/images/products/p01-alt.webp', 'public/images/category-1.webp']) {
  const index = records.findIndex((r) => r.file === file);
  records[index] = { ...base, file, dimensions: file.includes('-alt') ? [1000,1250] : [800,1000], placement: 'Modulo seating / category', temporary: true, note: 'Crop of the contemporary interior; not a separate camera angle.' };
}
records[records.findIndex((r) => r.file === 'public/images/category-2.webp')] = { ...chair, file: 'public/images/category-2.webp', placement: 'Tables and chairs category' };
await writeFile('docs/asset-manifest.json', JSON.stringify(records, null, 2) + '\n');
let docs = await readFile('docs/asset-sources.md', 'utf8');
docs = docs.replace('The 24 primary images use 24 distinct source photographs.', 'The 24 primary images use 23 distinct source photographs; Modulo and Orbita share the same licensed room source.');
for (const row of records.filter((r) => ['public/images/products/p01.webp','public/images/products/p01-alt.webp','public/images/category-1.webp','public/images/category-2.webp'].includes(r.file))) {
  const previous = docs.split('\n').find((line) => line.startsWith(`| \`${row.file}\``));
  if (previous) docs = docs.replace(previous, `| \`${row.file}\` | [${row.author}](${row.source}) | ${row.placement} | ${row.dimensions.join(' × ')} | Illustrative licensed crop |`);
}
docs += '\nFinal composition pass: the split homepage hero uses `contemporary.webp`. Modulo is a closer crop of that same licensed room, replacing the unrelated wide room photograph. Category seating/chairs use object-focused crops. Run `node scripts/finish-imagery.mjs` after the earlier asset preparation scripts to reproduce these changes.\n';
await writeFile('docs/asset-sources.md', docs);

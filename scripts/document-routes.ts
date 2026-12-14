import { writeFile } from 'node:fs/promises';
import { routes, pageMeta } from '../src/lib/routes';
const rows = ['', ...routes].map((path) => `| \`/${path}${path ? '/' : ''}\` | ${pageMeta(path).title.replace(' | SHOPXT', '').replaceAll('|', '—')} |`);
await writeFile('docs/routes.md', `# Application routes\n\nAll 52 application routes are statically exported. Italian is the default; the language selector provides English on the same path. Unknown paths use the branded 404.\n\n| Path | Default title |\n| --- | --- |\n${rows.join('\n')}\n`);

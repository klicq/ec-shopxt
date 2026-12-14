import { createGzip } from 'node:zlib';
import http from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { resolve, extname, sep } from 'node:path';
const root = resolve('out');
const port = Number(process.env.PORT || 3000);
const mime = {
  '.html': 'text/html; charset=utf-8',
  '.js': 'application/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.webp': 'image/webp',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
  '.txt': 'text/plain',
};
http
  .createServer(async (req, res) => {
    try {
      let path = resolve(
        root,
        '.' + decodeURIComponent(new URL(req.url, 'http://localhost').pathname),
      );
      if (path !== root && !path.startsWith(root + sep)) {
        res.writeHead(403);
        res.end();
        return;
      }
      try {
        if ((await stat(path)).isDirectory())
          path = resolve(path, 'index.html');
      } catch {
        if (!extname(path)) path = resolve(path, 'index.html');
      }
      const bytes = await readFile(path);
      res.setHeader(
        'Content-Type',
        mime[extname(path)] || 'application/octet-stream',
      );
      res.setHeader('X-Robots-Tag', 'noindex, nofollow');
      res.setHeader('Vary', 'Accept-Encoding');
      if (
        bytes.length > 1024 &&
        ['.html', '.js', '.css', '.svg', '.json', '.txt'].includes(
          extname(path),
        ) &&
        /\bgzip\b/.test(req.headers['accept-encoding'] || '') &&
        !/gzip\s*;\s*q=0(?:\.0*)?(?:,|$)/.test(req.headers['accept-encoding'])
      ) {
        res.setHeader('Content-Encoding', 'gzip');
        const stream = createGzip();
        stream.on('error', () => res.destroy());
        stream.pipe(res);
        stream.end(bytes);
      } else res.end(bytes);
    } catch {
      res.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' });
      res.end(
        await readFile(resolve(root, '404.html')).catch(() => 'Not found'),
      );
    }
  })
  .listen(port, process.env.PREVIEW_HOST || '0.0.0.0', () =>
    console.log(`SHOPXT static preview: http://localhost:${port}`),
  );

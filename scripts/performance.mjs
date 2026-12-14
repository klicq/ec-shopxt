import lighthouse from 'lighthouse';
import { launch } from 'chrome-launcher';
import { mkdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';

await mkdir('qa/lighthouse-profile', { recursive: true });
const chrome = await launch({
  chromeFlags: ['--headless=new', '--no-first-run', '--disable-extensions'],
  userDataDir: resolve('qa/lighthouse-profile'),
});
const summary = {};
try {
  for (const mode of ['mobile', 'desktop']) {
    const result = await lighthouse('http://localhost:3000/', {
      port: chrome.port,
      output: ['html', 'json'],
      logLevel: 'error',
      onlyCategories: ['performance', 'accessibility', 'best-practices', 'seo'],
      ...(mode === 'desktop' ? { preset: 'desktop' } : {}),
    });
    await writeFile(`qa/lighthouse-${mode}.html`, result.report[0]);
    await writeFile(`qa/lighthouse-${mode}.json`, result.report[1]);
    summary[mode] = {
      scores: Object.fromEntries(
        Object.entries(result.lhr.categories).map(([key, value]) => [
          key,
          Math.round(value.score * 100),
        ]),
      ),
      metrics: Object.fromEntries(
        [
          'first-contentful-paint',
          'largest-contentful-paint',
          'total-blocking-time',
          'cumulative-layout-shift',
        ].map((key) => [key, result.lhr.audits[key].displayValue]),
      ),
      findings: Object.entries(result.lhr.audits)
        .filter(([, a]) => a.score !== null && a.score < 0.9)
        .map(([id, a]) => ({ id, title: a.title, value: a.displayValue })),
    };
  }
  await writeFile(
    'qa/performance-summary.json',
    JSON.stringify(summary, null, 2),
  );
  console.log(JSON.stringify(summary, null, 2));
} finally {
  await chrome.kill();
}

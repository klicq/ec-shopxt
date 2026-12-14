import { chromium } from '@playwright/test';
import { writeFile } from 'node:fs/promises';
import { routes } from '../src/lib/routes';
const browser = await chromium.launch({ channel: 'chrome', headless: true });
const findings: { locale: string; route: string; matches: string[] }[] = [];
const banned =
  /\b(demo|demonstration|dimostrativ[oaie]|simulazione|simulation|simulated|fictional|imaginary|immaginari[oaie]|portfolio|illustrative|illustrativ[oaie])\b/gi;
try {
  for (const locale of ['it', 'en']) {
    const context = await browser.newContext({
      viewport: { width: 1440, height: 1000 },
    });
    await context.addInitScript(
      (value) =>
        localStorage.setItem('casa-velora:v1:language', JSON.stringify(value)),
      locale,
    );
    const page = await context.newPage();
    for (const route of ['', ...routes]) {
      await page.goto(`http://localhost:3000/${route}${route ? '/' : ''}`);
      await page.waitForFunction(
        (value) => document.documentElement.lang === value,
        locale,
      );
      const content = await page.evaluate(() =>
        [
          document.body.innerText,
          document.title,
          ...Array.from(
            document.querySelectorAll(
              'details, [aria-label], meta[name="description"]',
            ),
          ).map(
            (node) =>
              node.getAttribute('aria-label') ||
              node.getAttribute('content') ||
              node.textContent,
          ),
        ].join('\n'),
      );
      const matches = content.match(banned);
      if (matches) findings.push({ locale, route, matches });
      if (['', 'product/modulo-sofa', 'contact'].includes(route)) {
        await page.evaluate(async () => {
          document
            .querySelectorAll('img')
            .forEach((i) => (i.loading = 'eager'));
          await Promise.all(
            [...document.images].map((i) => i.decode().catch(() => {})),
          );
          await document.fonts.ready;
        });
        await page.screenshot({
          path: `qa/screenshots/storefront-${route.replaceAll('/', '-') || 'home'}-${locale}.png`,
          fullPage: true,
        });
      }
    }
    await context.close();
  }
  await writeFile(
    'qa/storefront-copy.json',
    JSON.stringify(
      {
        routesPerLanguage: routes.length + 1,
        languages: ['it', 'en'],
        findings,
      },
      null,
      2,
    ),
  );
  console.log(
    JSON.stringify({ pagesChecked: (routes.length + 1) * 2, findings }),
  );
  if (findings.length) process.exitCode = 1;
} finally {
  await browser.close();
}

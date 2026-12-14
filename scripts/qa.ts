import { chromium } from '@playwright/test';
import { mkdir, writeFile } from 'node:fs/promises';
import { routes } from '../src/lib/routes';
const base = process.env.PLAYWRIGHT_BASE_URL || 'http://localhost:3000';
const browser = await chromium.launch({ channel: 'chrome', headless: true });
await mkdir('qa/screenshots', { recursive: true });
const context = await browser.newContext({
  viewport: { width: 1440, height: 1000 },
});
await context.addInitScript(() => {
  localStorage.setItem(
    'casa-velora:v1:cart',
    JSON.stringify([{ productId: 'p01', variantId: 'warm', quantity: 1 }]),
  );
  localStorage.setItem(
    'casa-velora:v1:wishlist',
    JSON.stringify(['p02', 'p19']),
  );
});
const page = await context.newPage();
const errors: string[] = [];
const missing: string[] = [];
const external: string[] = [];
page.on('pageerror', (e) => errors.push(e.message));
page.on('response', (r) => {
  if (r.status() >= 400 && !r.url().includes('/not-a-real-page'))
    missing.push(`${r.status()} ${r.url()}`);
});
page.on('request', (r) => {
  if (!r.url().startsWith(base) && !r.url().startsWith('data:'))
    external.push(r.url());
});
const loadImages = async () => {
  await page.evaluate(async () => {
    document.querySelectorAll('img').forEach((img) => (img.loading = 'eager'));
    await Promise.all(
      [...document.images].map((img) => img.decode().catch(() => {})),
    );
    await document.fonts.ready;
  });
};
const routeResults = [];
for (const route of ['', ...routes]) {
  const response = await page.goto(`${base}/${route}${route ? '/' : ''}`);
  await page.waitForSelector('main h1');
  const data = await page.evaluate(() => ({
    h1: document.querySelector('main h1')?.textContent,
    title: document.title,
    noindex: document
      .querySelector('meta[name="robots"]')
      ?.getAttribute('content')
      ?.includes('noindex'),
    links: [...document.querySelectorAll<HTMLAnchorElement>('a[href]')]
      .map((a) => a.getAttribute('href'))
      .filter(Boolean),
  }));
  routeResults.push({
    route: `/${route}`,
    status: response?.status(),
    ...data,
  });
}
const screenshots = [
  ['home', '/'],
  ['shop', '/shop/'],
  ['product', '/product/modulo-sofa/'],
  ['wishlist', '/wishlist/'],
  ['cart', '/cart/'],
  ['checkout', '/checkout/'],
  ['collection', '/collections/materia-naturale/'],
  ['journal', '/journal/'],
  ['contact', '/contact/'],
];
const imageFailures: string[] = [];
for (const [device, width, height] of [
  ['desktop', 1440, 1000],
  ['mobile', 390, 844],
] as const) {
  await page.setViewportSize({ width, height });
  for (const [name, path] of screenshots) {
    await page.goto(base + path);
    await page.waitForTimeout(150);
    await loadImages();
    if (name === 'checkout')
      for (const [label, value] of Object.entries({
        Nome: 'Alex',
        Cognome: 'Esempio',
        Email: 'alex@example.com',
        Indirizzo: 'Via Esempio 12',
        Città: 'Milano',
        'Codice postale': '20100',
      }))
        await page.getByLabel(label, { exact: true }).fill(value);
    imageFailures.push(
      ...(await page.evaluate(() =>
        [...document.images]
          .filter((i) => !i.complete || i.naturalWidth === 0)
          .map((i) => i.src),
      )),
    );
    await page.screenshot({
      path: `qa/screenshots/${name}-${device}.png`,
      fullPage: true,
    });
    if (name === 'home')
      await page.screenshot({ path: `qa/screenshots/home-${device}-fold.png` });
  }
}
const responsive = [];
for (const width of [1920, 1440, 1280, 1024, 768, 430, 390, 360]) {
  await page.setViewportSize({ width, height: 1000 });
  for (const path of ['/', '/shop/', '/product/modulo-sofa/', '/checkout/']) {
    await page.goto(base + path);
    await loadImages();
    const overflow = await page.evaluate(() => ({
      width: innerWidth,
      documentWidth: document.documentElement.scrollWidth,
      offenders: [
        ...document.querySelectorAll<HTMLElement>('main *,header *,footer *'),
      ]
        .filter((el) => {
          const r = el.getBoundingClientRect();
          return r.width > 0 && (r.right > innerWidth + 1 || r.left < -1);
        })
        .slice(0, 8)
        .map((el) => ({ tag: el.tagName, class: el.className })),
    }));
    responsive.push({ path, ...overflow });
  }
  if ([1920, 1280, 1024, 768, 430, 360].includes(width)) {
    await page.goto(base);
    await loadImages();
    await page.screenshot({ path: `qa/screenshots/home-${width}.png` });
  }
}
await page.goto(base + '/not-a-real-page/');
const notFound = await page.locator('h1').innerText();
const known = new Set(['/', ...routes.map((r) => `/${r}/`)]);
const deadLinks = [...new Set(routeResults.flatMap((r) => r.links))].filter(
  (href) => href?.startsWith('/') && !known.has(href.split('?')[0]),
);
const report = {
  date: '2026-12-12',
  base,
  routeResults,
  responsive,
  errors: [...new Set(errors)],
  missing: [...new Set(missing)],
  external: [...new Set(external)],
  imageFailures: [...new Set(imageFailures)],
  deadLinks,
  notFound,
  screenshots: screenshots.map(([name]) => name),
};
await writeFile('qa/browser-report.json', JSON.stringify(report, null, 2));
console.log(
  JSON.stringify(
    {
      routes: routeResults.length,
      non200: routeResults.filter((r) => r.status !== 200),
      overflow: responsive.filter((r) => r.documentWidth > r.width),
      errors: report.errors,
      missing: report.missing,
      external: report.external,
      brokenImages: report.imageFailures,
      deadLinks,
      notFound,
    },
    null,
    2,
  ),
);
await browser.close();
if (
  report.errors.length ||
  report.missing.length ||
  report.imageFailures.length ||
  deadLinks.length ||
  responsive.some((r) => r.documentWidth > r.width)
)
  process.exitCode = 1;

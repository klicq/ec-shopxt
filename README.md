# SHOPXT

An Italian-first furniture marketplace portfolio demonstration, with 12 language choices. Warm ivory, olive, Cormorant Garamond and Manrope frame an editorial catalogue of 24 fictional objects.

**This is not an active store. No orders, payments, accounts, messages or subscriptions are transmitted.** Products, designers, prices, stock and delivery information are fictional. Photography is licensed illustrative stock, with documented replacement requirements.

![SHOPXT desktop homepage](qa/screenshots/home-desktop-fold.png)

## Run locally

Requirements: Node.js 22 LTS and npm. No environment variables or API keys are required. From this folder:

```powershell
npm ci
npm run dev
```

Open http://localhost:3000. For a production preview:

```powershell
npm run build
npm run preview
```

Stop the server with Ctrl+C. Use `npm run preview`, not `next start`, because this project exports static files.

## Implemented experience

- Ten-section editorial homepage, desktop mega menus, mobile drawer and three accessible shop-the-look hotspots.
- Exactly 24 typed products, three collections, four fictional designers and three bilingual journal articles.
- Search across both languages, recent queries, combined filters, URL state, sorting and incremental product loading.
- Product gallery and lightbox, finish selection, availability, related items, quick view and wishlist.
- Basket drawer/page with validated quantities, variant-aware rows, coupon `SHOPXT10` and integer-cent calculations.
- Three-step simulated checkout, sample-data fill, shipping selection and an in-memory demonstration confirmation.
- Contact and newsletter validation with local confirmation and no transmission or personal-data persistence.
- Language switching on the same route; versioned browser storage for basket, wishlist, language and recent searches; confirmed demo reset.
- Keyboard navigation, native dialogs, focus restoration, reduced motion, local fonts, optimized WebP assets and no tracking.

## Commands and validation

```powershell
npm run lint
npm run typecheck
npm run test:unit
npm run build
npm run test:e2e
```

Playwright uses an installed Google Chrome (`channel: chrome`) and starts the static preview when port 3000 is free. Build first. For the route/viewport screenshot audit, keep `npm run preview` running in a second terminal:

```powershell
npm run test:visual
node scripts/performance.mjs
```

`npm run format` formats source, tests and documentation. Browser test output is in `playwright-report/`, `qa/playwright-results.json` and `test-results/`; visual evidence is in `qa/screenshots/`. See [the actual verification report](docs/qa-report.md).

## Structure and implementation

Next.js 16.5.1 App Router, React 19, strict TypeScript, Tailwind CSS 4 with semantic CSS, Lucide React, React Context, native browser APIs, ESLint, Prettier and Playwright. Versions are pinned by `package-lock.json`; `npm ci` reproduces them. There was no existing CattoCraft application to reuse.

`src/data/` contains business content; `src/components/` contains reusable views; `src/services/` holds catalogue, basket and checkout rules; `src/store/` owns demo state; `src/lib/` contains localization, persistence, formatting and route metadata. All known detail routes are generated at build time. [Architecture and future integration points](docs/architecture.md) · [all routes](docs/routes.md).

Italian is rendered in the static HTML. Language changes preserve the current URL and basket. The shared English and Italian content uses typed messages. The additional dictionaries under `src/lib/locales/` load on demand. Review translated descriptions with native speakers before publication.

## Assets and limitations

All runtime images and fonts are local. Cormorant Garamond and Manrope use the SIL Open Font License, included in `public/fonts/`. Pexels photography is credited file by file in [asset sources](docs/asset-sources.md) and the machine-readable manifest. Some gallery alternates are wider crops of the same photograph, not another angle; finishes do not alter the stock image. The exact missing original photography is listed in that document.

See [demo limitations](docs/demo-limitations.md) before presenting this as commerce software. There is no backend, security boundary for prices, cross-device state, real inventory, email, tax engine, payment or order service.

## Static hosting and Vercel

Nothing has been deployed or pushed. When you choose to publish the portfolio demo:

1. Set `metadataBase` in `src/app/layout.tsx` to your actual HTTPS origin; it currently uses localhost for this local delivery. Rebuild. Retain the noindex policy and truthful portfolio notices unless intentionally changing that policy.
2. Run all checks above, then `npm run build`. Upload the contents of `out/` to a static host that serves `directory/index.html` and uses `404.html` for missing paths. Preserve `_next/`, fonts and images. No server runtime or environment secrets are needed.
3. For Vercel, import a repository only when authorized, choose the **Other** framework preset, use install command `npm ci`, build command `npm run build`, and output directory `out`. Match the Node.js major version used here. Do not enable SPA fallback rewriting every path to `/`; each route has its own exported HTML.
4. Verify direct deep links, 404 responses, assets, metadata and the shopping demo on the selected host. Add host-level compression, HTTPS and long immutable cache lifetimes for hashed `_next/static` assets.

These are handover instructions; hosting configuration has not been exercised against a live deployment. A real commercial launch requires a separate backend, legal/content review, original product imagery, trusted price/stock calculation and hosted payment integration. Keep those future concerns behind the existing service interfaces and preserve the demo as an independent mode.

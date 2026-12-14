# SHOPXT handover

1. **Implementation:** a complete local portfolio marketplace with a revised architectural editorial composition and responsive shopping flows.
2. **Features:** 24 products, search, combined filters, sorting, quick view, variants, galleries, wishlist, basket, coupon, simulated checkout, sample-data fill, three collections, four fictional studios, three bilingual articles, contact/newsletter demos and reset.
3. **CattoCraft reuse:** none. The workspace inspection found no existing application or customer assets. The rejected first visual approach has been revised; no claim of originality is based merely on changing assets.
4. **Architecture:** Next.js App Router static export, React, strict TypeScript, local typed business data, reusable UI, Context state and pure commerce services. See `architecture.md`.
5. **Routes:** all 52 paths are enumerated in `routes.md`, including 24 products, collection/designer/article detail pages and all requested information/commerce routes. A branded 404 handles unknown paths.
6. **Testing:** final results are in `qa-report.md`, `qa/browser-report.json` and `qa/playwright-results.json`.
7. **Build:** `npm run build` produces `out/`, including normalized Windows RSC segment filenames. There are no mandatory environment variables or API keys.
8. **Screenshots:** `qa/screenshots/{home,shop,product,wishlist,cart,checkout,collection,journal,contact}-{desktop,mobile}.png`, plus homepage fold/width captures.
9. **Temporary assets:** licensed Pexels stock illustrates the fictional objects. Some specifications and finishes differ from the photograph, and alternate views are crops. The precise source/replacement manifest is in `asset-sources.md`.
10. **Limits:** no real commerce, payments, accounts, inventory, transmitted forms or durable orders. Personal form data is never persisted. English is client localization on shared URLs. Physical-device and non-Chrome verification remain outside completed coverage. See `demo-limitations.md`.
11. **Run:** from the project folder, `npm ci`, then `npm run dev`. For the static production preview use `npm run build`, then `npm run preview`. Open http://localhost:3000. Stop with Ctrl+C.
12. **Hosting:** no deployment was performed. Set `metadataBase` to the eventual origin, retain portfolio disclosures, build and serve `out/` with directory index support and `404.html`. Vercel settings and verification steps are in `README.md`; publishing requires the user's explicit instruction.

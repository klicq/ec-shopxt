# Final verification — 12 December 2026

The final visual pass replaces the original overlaid room hero with an ivory typographic panel and walnut-room photograph. Categories use a staggered two-column composition; the eight-product selection has its own material-colored ground; Materia uses an olive editorial spread; journal image sizes and the footer wordmark establish a stronger hierarchy. Product names use the display face, the product gallery has a more balanced desktop proportion, filter price controls align at their bottom edge, and mobile layouts have their own explicit rules.

## Evidence

- Production static export: successful, 52 application routes plus framework not-found output. The build normalizes the Windows segment filenames needed by Next.js client prefetching.
- Route/responsive browser audit: all 52 routes returned 200; no JavaScript errors, missing assets, broken internal links, broken images, external runtime requests or horizontal overflow in the tested matrix.
- Widths: 1920, 1440, 1280, 1024, 768, 430, 390 and 360 pixels. Homepage, catalogue, product and checkout were measured at each width.
- Screenshots: nine pages at desktop 1440 × 1000 and mobile 390 × 844, plus homepage fold captures and additional responsive captures. All in `qa/screenshots/`.
- Unit checks cover 24 unique products, references, eight featured items, exact shipping threshold, discount arithmetic, storage validation, bilingual search, combined filters, message parity, article word counts and local order-data boundaries.
- Browser journeys cover the complete shopping flow, wishlist/reset, search/focus restoration, mobile navigation/filtering, local form submission, corrupt/blocked storage, gallery/hotspots and automated WCAG scans.

Machine-readable results: `qa/browser-report.json` and `qa/playwright-results.json`. The latest command results are recorded in the handover below.

## Visual review

Direction: split-stage, original seed 239163021; user-specified ivory/olive palette and Cormorant Garamond/Manrope retained. The latest user feedback authorized changing the original hero composition. The idea is a furniture journal that moves between inhabited rooms, objects and material stories. The interactive shop-the-look remains the principal room-to-product interaction.

The final desktop/mobile homepage, catalogue and product screenshots were reviewed. The earlier ornate look image, distant Modulo room framing, tiny product names and uniform section rhythm were corrected. The remaining visual constraint is inconsistent stock photography across some catalogue items. Original matching product photography is still needed; this is explicitly disclosed, not represented as completed commissioned imagery.

The earlier `qa/taste/` and Lighthouse reports concern a previous design and are **historical**, not scores for this final revision. No accessibility certification or final performance score is claimed. The requested 12–13px labels, uppercase collection captions and restrained control borders intentionally differ from the design skill's house defaults. Photographs and font licenses are fully recorded in `asset-sources.md`.

## Coverage limits

Browsers tested: installed Chrome through Playwright. Physical mobile devices, Safari and Firefox were not tested. English switching and checkout are covered by the journey suite; the full viewport matrix uses Italian. Hosting behavior is verified locally against the exported `out/` files, not a deployed service. No deployment or push occurred.

## Final command results

Storefront copy revision: all 52 routes were checked in both Italian and English (104 page visits), including visible text, accessibility labels and page descriptions. No demo, simulation, fictional or portfolio labels remain in the audited content. The updated checkout and form journeys pass: 8 browser tests, 0 failures or skips (21.4 seconds). Lint, strict types, all 7 unit tests and the production build pass. Evidence: `qa/storefront-copy.json`, `qa/playwright-results.json` and `qa/screenshots/storefront-*.png`. Implementation limitations remain in repository documentation; confirmations do not claim an order, payment or email was processed.

Lint: pass. Strict type check: pass. Unit tests: 7 passed. Browser tests: 8 passed, 0 failures or skips (14.8 seconds). Production build: successful. Route audit: all 52 pass, no overflow at eight viewport widths. The final accessibility run includes the corrected newsletter contrast and reports no violations for the tested WCAG tags and routes. The only code change after the viewport audit darkens newsletter text and does not change geometry or navigation.

# Architecture

## Rendering and routing

The application uses Next.js App Router with `output: 'export'`, trailing-slash routes and unoptimized image handling for already optimized local assets. The root layout loads local variable fonts, global CSS, `DemoProvider` and `Shell`. `app/page.tsx` renders the homepage; `app/[...path]/page.tsx` exports all known paths through `generateStaticParams`, emits route-specific metadata and renders `PageView`. `app/not-found.tsx` supplies the branded 404. The static build needs no runtime server.

The central route registry is `src/lib/routes.ts`. It combines the 17 non-home index/information routes with 24 product, three collection, four designer and three article routes: 52 application routes including `/`. Unknown paths are handled by the host's 404 page. See `routes.md` for the full list.

## Component hierarchy

`RootLayout → DemoProvider → Shell → PageView → route view`. Shell owns header navigation, search, basket drawer, footer and live notifications. Domain views are grouped in `components/home`, `catalogue`, `product`, `cart`, `checkout` and `editorial`. Shared UI supplies `Dialog`, `ConfirmDialog`, `Photo`, section headings, text links, empty states and quantity controls. Product cards and grids share quick-view/wishlist interactions across home, search and catalogue pages.

Native `dialog.showModal()` handles top-layer semantics and focus isolation. The common wrapper adds keyboard cycling, focus restoration, backdrop dismissal and scroll locking. CSS controls responsive composition and restrained feedback. Once-only homepage entrances use Web Animations, never hide content before scripting, and cancel for reduced-motion changes. Forms use labeled controls and local validation.

## Domain data and services

`src/types/index.ts` defines `Localized`, `Product`, `Variant`, `CartItem`, `Totals`, `DemoOrder`, collection, designer and article types. Business content lives separately in `src/data/`; prices are integer EUR cents, IDs stable, slugs readable and related-product references explicit. The 24 product names/prices match the brief. Stock, finishes and delivery estimates are demonstration data.

- `catalogue-service.ts`: accent-insensitive bilingual search, combined filtering and sorting. Catalogue query state is reflected in URL parameters.
- `cart-service.ts`: validates product/variant/quantity references, merges duplicate rows and computes totals. Quantities are 1–10 per variant. Standard shipping is €49, free only when the pre-discount subtotal exceeds €1,500; express shipping is €89. `SHOPXT10` applies a rounded 10% discount to merchandise only.
- `checkout-service.ts`: validates supported sample postal formats and returns a local order summary with a `SHOPXT-` reference. It accepts no personal fields and has no network transport.
- `lib/format.ts`: locale-aware currency formatting through `Intl.NumberFormat`.

## State and storage

React Context owns locale, basket, wishlist, recent search queries, coupon, drawer state, announcement and current demonstration order. Validated storage hydration occurs once before interactive updates can overwrite it. Persistence is gated until hydration finishes.

Only `casa-velora:v1:cart`, `wishlist`, `recent` and `language` are stored. Unknown IDs, unavailable combinations, malformed JSON, invalid language and out-of-range quantities are rejected. Browser storage exceptions fall back to memory. Empty lists and default Italian remove their keys. Reset removes only SHOPXT's namespace, then clears corresponding memory state after confirmation. The coupon and order are memory-only. Reloading the confirmation page loses the order summary by design.

Contact, newsletter and checkout personal fields stay in component memory, are never sent to a service and are never written to local/session storage. Search history may contain whatever the visitor types; it is visible, limited to five queries and can be cleared separately or through reset. No analytics, cookie identifiers or remote font/image calls are installed. State is local to one browser and does not synchronize between devices/tabs.

## Localization

`messages/it.json` and `en.json` have matching typed keys. Content models contain `it` and `en` values. Italian is the static/default language; a stored English preference hydrates in the client. Switching preserves URLs and basket, updates document language and route title/description/Open Graph text, and formats prices consistently. Dates and reading times are locale-aware. This is not a multilingual SEO routing implementation; server-rendered English and hreflang routes would be a separate enhancement.

## Performance and metadata

Local compressed WebP, explicit image dimensions, eager/high-priority hero and lazy secondary images limit layout shifts and requests. Fonts use local WOFF2 with swap. CSS uses transform/opacity for motion and includes reduced-motion fallbacks. Known routes are pre-rendered; no API waterfall or database is required. The current route dispatcher shares the full small catalogue/client module across routes; future large catalogues should split route bundles and paginate server-side.

Metadata is route-specific with noindex/nofollow, favicon and social image. `metadataBase` is explicitly localhost for local delivery and must be changed to the chosen origin before publishing. There are no real-commerce structured claims. `scripts/serve.mjs` is a convenience static preview with path containment and proper missing-path responses, not a production HTTP service.

## Future integration boundaries

Replace local catalogue reads behind the service interface; map remote DTOs into the existing typed domain. A production basket must ask a trusted server to reprice and verify inventory, tax, promotions and shipping. Replace simulated order creation with a durable order API and hosted payment provider under a separate production requirement. Add authentication only if needed, privacy/consent controls before collecting personal data, and operational monitoring without silently changing this demo. Commission consistent imagery and verify every public commercial statement before launch.

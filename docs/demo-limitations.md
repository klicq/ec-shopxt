# Demonstration boundaries

SHOPXT is a fictional portfolio project, not an active commercial store.

## Working interactions

Navigation and all known detail routes; bilingual search and content; filters/sorting; product galleries, finish selection and mock availability; wishlist; variant-aware basket; quantity controls; the SHOPXT10 calculation; shipping selection; local form validation; simulated checkout confirmation; versioned browser persistence; clearing/reset; keyboard dialogs and responsive mobile navigation all run locally.

## Guided tour

The 35-step tour uses the current language and the storefront’s own pages. A feature menu on the introduction and each step lets visitors jump between chapters. Search, wishlist, basket and checkout examples use temporary values. The confirmation screen shows a fictional reference. The walkthrough does not submit an order or write sample values into the visitor’s saved data.

The lower-left Guided tour control restarts the walkthrough. The browser remembers dismissal or completion under `casa-velora.tour.v1` in local storage. A reload in the same tab can resume an active step from session storage. If browser storage is blocked, the tour still works for the current page session, but the invitation may appear again.

## Simulated commerce

All product names, designers, dimensions, prices, availability and delivery terms are illustrative. No actual stock is reserved. No order, payment, invoice, subscription, enquiry or email is created or sent. Checkout collects no card data. Its summary contains only product IDs, variants, quantities, totals and a random demonstration reference. Personal form fields are not persisted. The summary disappears on reload. No accounts or authentication are present.

Browser state is editable by its owner and is not a security boundary. Prices and totals must never be trusted for real transactions. Postal validation covers five-digit formats for Italy, France and Germany only; it does not validate an actual address. Tax, carrier rates, refunds, fraud checks, order tracking, email deliverability and consumer-contract workflows are outside the demonstration.

## Content and assets

The complete stock-photo source and license manifest is in `asset-sources.md`. Photographs are illustrative and do not show manufactured SHOPXT products. Alternate images for the first eight products are wider crops, not distinct camera angles; remaining products have one stock image. Finish selection changes state and descriptive labels, not photography. Some representative objects differ materially from catalogue specifications. Replace the 24 primary images, eight alternates and exact room compositions with commissioned work for a cohesive original catalogue. Studio photographs do not depict real employees or premises of fictional designers.

The homepage follows the exact requested section order and identity. English uses the same URLs as Italian with client localization. English is not a separately crawlable static locale; noindex is intentional. Social metadata currently uses a localhost base and must be set to the eventual host before sharing published links.

## Verification scope

See `qa-report.md` for actual results, screenshots and any outstanding findings. Automated accessibility scans and keyboard browser journeys are evidence, not an accessibility certification. Responsive Chrome emulation does not substitute for testing physical iOS/Android devices or Safari/Firefox. Performance measurements are local lab runs, not field Core Web Vitals. No public deployment was performed.


## Storefront copy update

At the user’s request, public demo labels, fictional-product notices, repeated checkout disclaimers and sample-fill controls have been removed in both languages. Implementation limitations remain documented here. Selection confirmations do not claim a payment or order was processed; form confirmations do not claim an email was sent. No backend or payment integration was added.

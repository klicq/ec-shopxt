# Asset sources and replacement requirements

All site images are local WebP files. Sources were checked on 10 December 2026. No inherited assets, paid photo credits, retailer scraping, or remote runtime image dependencies are used. No image is presented as the real employees of a fictional studio.

## Photography license

The supplied images are licensed stock downloaded from [Pexels](https://www.pexels.com/license/). That license allows free use and modification, including on websites, subject to its restrictions on endorsement, redistribution as stock, and other uses. Attribution is not mandatory, but every source and photographer is recorded below and in `asset-manifest.json`. Images remain the work of their credited photographers; SHOPXT does not claim authorship or an association with them.

## Important representation limits

These are **temporary representative stock images**, not manufactured SHOPXT products or original product renders. The fiction is in the catalogue names, specifications, designers and prices. Stock furniture does not exactly match those specifications or selectable variants. Variant changes update the shopping state, not the photographed object. Material names and dimensions must not be inferred from these stock photographs.

The 24 primary images use 23 distinct source photographs; Modulo and Orbita share the same licensed room source. Images may be reused in related category/editorial contexts. The first eight alternate files contain a wider framing of the corresponding primary stock image; they are not independent camera angles. The hero is a licensed contemporary interior with cream modular seating; it does not reproduce every material in the requested art direction. The studio image shows an unoccupied pottery workshop as design inspiration, not a real Studio Forma location. Shop-the-look stock depicts a sofa, table and floor lamp but is a conceptual arrangement rather than exact catalogue pieces.

## Missing final asset requirements

Before treating the presentation as a finished original brand catalogue, replace all `p01.webp`–`p24.webp` with original or commissioned images of the corresponding invented designs, using a consistent warm neutral studio background and 4:5 composition. Produce at least eight genuine matching alternate views to replace `p01-alt.webp`–`p08-alt.webp`. Selectable finishes need matching renders if visual variant previews are desired. In particular, the stock lounge chair is not the specified chaise design; the dining-table stock is timber rather than the requested stone concept; the rug image is a textile detail rather than a full rug shot. A bespoke hero and shop-the-look image would make the depicted products consistent with the catalogue. Current imagery remains suitable for clearly disclosed interaction/layout demonstration only.

## File manifest

Dimensions below are the final local dimensions. Product primaries are 800 × 1000, alternates are 1000 × 1250. Main editorial imagery is optimized at 1200–1920 px wide. `hero-mobile.webp` is an intentional portrait crop. Collection artwork uses `materia.webp`, `journal-2.webp` and `contemporary.webp` as related editorial imagery.

| Local file | Source / photographer | Intended placement | Size | Status |
| --- | --- | --- | --- | --- |
| `public/images/hero.webp` | [S3T Koncepts](https://www.pexels.com/photo/28853362/) | hero: Contemporary living room with cream sofas | 1920 × 1080 | Licensed editorial stock |
| `public/images/hero-mobile.webp` | [S3T Koncepts](https://www.pexels.com/photo/28853362/) | hero-mobile: Contemporary living room with cream sofas, mobile crop | 860 × 1200 | Licensed editorial stock |
| `public/images/materia.webp` | [X IIY](https://www.pexels.com/photo/10888428/) | materia: Light-filled interior with arched windows and neutral textures | 1400 × 1200 | Licensed editorial stock |
| `public/images/look.webp` | [Martin Lang](https://www.pexels.com/photo/27459769/) | Grey sofa, round coffee table and adjustable floor lamp | 1200 × 1800 | Licensed editorial stock |
| `public/images/studio.webp` | [Rachel Claire](https://www.pexels.com/photo/5490165/) | studio: Unoccupied pottery workspace with handmade clayware | 1200 × 1400 | Licensed editorial stock |
| `public/images/journal-1.webp` | [PNW Production](https://www.pexels.com/photo/8251758/) | journal-1: Clay vase and woven textile on natural wood | 1200 × 800 | Licensed editorial stock |
| `public/images/journal-2.webp` | [Nicholas Derio Palacios](https://www.pexels.com/photo/13806238/) | journal-2: A room corner illuminated by layered warm lamps | 1200 × 800 | Licensed editorial stock |
| `public/images/journal-3.webp` | [Alex Tyson](https://www.pexels.com/photo/19966784/) | journal-3: Spacious interior with natural timber and light | 1200 × 800 | Licensed editorial stock |
| `public/images/category-1.webp` | [Wilcle Nunes](https://www.pexels.com/photo/26988002/) | Modulo seating / category | 800 × 1000 | Illustrative licensed crop |
| `public/images/category-2.webp` | [Ksenia Chernaya](https://www.pexels.com/photo/11112732/) | Tables and chairs category | 800 × 1000 | Illustrative licensed crop |
| `public/images/category-3.webp` | [Andrea De Santis](https://www.pexels.com/photo/15258325/) | category-3: Sculptural glass pendant light | 800 × 1000 | Licensed editorial stock |
| `public/images/category-4.webp` | [Mathilde Langevin](https://www.pexels.com/photo/18278184/) | category-4: Sculptural ceramic vessels | 800 × 1000 | Licensed editorial stock |
| `public/images/products/p01.webp` | [Wilcle Nunes](https://www.pexels.com/photo/26988002/) | Modulo seating / category | 800 × 1000 | Illustrative licensed crop |
| `public/images/products/p01-alt.webp` | [Wilcle Nunes](https://www.pexels.com/photo/26988002/) | Modulo seating / category | 1000 × 1250 | Illustrative licensed crop |
| `public/images/products/p02.webp` | [Pușcaș Adryan](https://www.pexels.com/photo/25857376/) | Beige contemporary armchair in a neutral studio setting | 800 × 1000 | Representative product stock |
| `public/images/products/p02-alt.webp` | [Pușcaș Adryan](https://www.pexels.com/photo/25857376/) | Alternate framing of the same stock chair | 1000 × 1250 | Wider crop; separate angle still required |
| `public/images/products/p03.webp` | [Sasha Pshenkov](https://www.pexels.com/photo/11273655/) | p03: Soft white upholstered sofa detail | 800 × 1000 | Representative product stock |
| `public/images/products/p03-alt.webp` | [Sasha Pshenkov](https://www.pexels.com/photo/11273655/) | p03 gallery alternate: Soft white upholstered sofa detail | 1000 × 1250 | Wider crop; separate angle still required |
| `public/images/products/p04.webp` | [Mikhail Nilov](https://www.pexels.com/photo/6707630/) | p04: Beige upholstered armchair and knitted throw | 800 × 1000 | Representative product stock |
| `public/images/products/p04-alt.webp` | [Mikhail Nilov](https://www.pexels.com/photo/6707630/) | p04 gallery alternate: Beige upholstered armchair and knitted throw | 1000 × 1250 | Wider crop; separate angle still required |
| `public/images/products/p05.webp` | [Katrine Skrebele](https://www.pexels.com/photo/11433088/) | p05: Lounge chair in warm contemporary interior | 800 × 1000 | Representative product stock |
| `public/images/products/p05-alt.webp` | [Katrine Skrebele](https://www.pexels.com/photo/11433088/) | p05 gallery alternate: Lounge chair in warm contemporary interior | 1000 × 1250 | Wider crop; separate angle still required |
| `public/images/products/p06.webp` | [Max Vakhtbovych](https://www.pexels.com/photo/6265938/) | p06: Upholstered pouf beside dressing table | 800 × 1000 | Representative product stock |
| `public/images/products/p06-alt.webp` | [Max Vakhtbovych](https://www.pexels.com/photo/6265938/) | p06 gallery alternate: Upholstered pouf beside dressing table | 1000 × 1250 | Wider crop; separate angle still required |
| `public/images/products/p07.webp` | [Max Vakhtbovych](https://www.pexels.com/photo/7005449/) | p07: Contemporary dining table and chairs | 800 × 1000 | Representative product stock |
| `public/images/products/p07-alt.webp` | [Max Vakhtbovych](https://www.pexels.com/photo/7005449/) | p07 gallery alternate: Contemporary dining table and chairs | 1000 × 1250 | Wider crop; separate angle still required |
| `public/images/products/p08.webp` | [Pexels contributor (see source credit)](https://www.pexels.com/photo/27103680/) | p08: Wooden coffee table with beige sofa | 800 × 1000 | Representative product stock |
| `public/images/products/p08-alt.webp` | [Pexels contributor (see source credit)](https://www.pexels.com/photo/27103680/) | p08 gallery alternate: Wooden coffee table with beige sofa | 1000 × 1250 | Wider crop; separate angle still required |
| `public/images/products/p09.webp` | [Ksenia Chernaya](https://www.pexels.com/photo/11112732/) | p09: Wooden dining chair with upholstered seat | 800 × 1000 | Representative product stock |
| `public/images/products/p10.webp` | [Max Vakhtbovych](https://www.pexels.com/photo/8135270/) | p10: Wooden console table | 800 × 1000 | Representative product stock |
| `public/images/products/p11.webp` | [Anna Tarazevich](https://www.pexels.com/photo/5598305/) | p11: Wooden side table with lamp | 800 × 1000 | Representative product stock |
| `public/images/products/p12.webp` | [Porapak Apichodilok](https://www.pexels.com/photo/346733/) | p12: Wooden bar stool in warm natural light | 800 × 1000 | Representative product stock |
| `public/images/products/p13.webp` | [Nicholas Derio Palacios](https://www.pexels.com/photo/13806238/) | p13: Tall floor lamp in softly lit corner | 800 × 1000 | Representative product stock |
| `public/images/products/p14.webp` | [Tavarruk](https://www.pexels.com/photo/2416877/) | p14: Hanging pendant light | 800 × 1000 | Representative product stock |
| `public/images/products/p15.webp` | [Wilcle Nunes](https://www.pexels.com/photo/26988002/) | White dome table lamp on a natural wood surface | 800 × 1000 | Representative product stock |
| `public/images/products/p16.webp` | [Jan van der Wolf](https://www.pexels.com/photo/37311125/) | p16: Minimal wall light and its shadow | 800 × 1000 | Representative product stock |
| `public/images/products/p17.webp` | [Andrea De Santis](https://www.pexels.com/photo/15258325/) | p17: Glowing glass pendant light | 800 × 1000 | Representative product stock |
| `public/images/products/p18.webp` | [Kaboompics](https://www.pexels.com/photo/8092317/) | p18: White adjustable desk lamp and plants | 800 × 1000 | Representative product stock |
| `public/images/products/p19.webp` | [PNW Production](https://www.pexels.com/photo/8251758/) | p19: Matte ceramic vase on timber shelf | 800 × 1000 | Representative product stock |
| `public/images/products/p20.webp` | [Anna Tarazevich](https://www.pexels.com/photo/5598306/) | p20: Round mirror and natural home accessories | 800 × 1000 | Representative product stock |
| `public/images/products/p21.webp` | [Alejandra Montenegro](https://www.pexels.com/photo/18738893/) | Plain woven cushion on a contemporary sofa | 800 × 1000 | Representative product stock |
| `public/images/products/p22.webp` | [Magda Ehlers](https://www.pexels.com/photo/3575850/) | p22: Close-up detail of grey woven rug | 800 × 1000 | Representative product stock |
| `public/images/products/p23.webp` | [Eva Bronzini](https://www.pexels.com/photo/6474375/) | p23: Dark ceramic bowl on textured surface | 800 × 1000 | Representative product stock |
| `public/images/products/p24.webp` | [Marina M](https://www.pexels.com/photo/8356902/) | p24: Ceramic and natural sculptural still life | 800 × 1000 | Representative product stock |

## Fonts

| Local file | Source | License | Usage |
| --- | --- | --- | --- |
| `public/fonts/cormorant-garamond.woff2` | [Google Fonts: Cormorant Garamond](https://fonts.google.com/specimen/Cormorant+Garamond) | SIL Open Font License 1.1; full text in `cormorant-garamond-OFL.txt` | Variable 400?700, Latin subset; editorial headings |
| `public/fonts/manrope.woff2` | [Google Fonts: Manrope](https://fonts.google.com/specimen/Manrope) | SIL Open Font License 1.1; full text in `manrope-OFL.txt` | Variable 400?700, Latin subset; body and controls |

The Latin subsets include Italian accented characters and Euro symbols. The `*-source.css` files preserve Google Fonts response metadata for provenance and are not imported by the application. Runtime font requests are local only. The local typographic wordmark is text, not a copied logo.

## Reproduction and inspection

`python scripts/assets-download.py` downloads the recorded image sources, produces optimized local images, and refreshes `asset-manifest.json`. Pillow is required only for this optional asset preparation script, not to build or run the application. `public/images/product-contact-sheet.webp` is a visual asset QA sheet, not application content. Every selected product and the hero/look compositions were visually inspected; a search result that incorrectly described a projector as a lamp was removed and replaced with an actual desk-lamp image.

| `public/images/contemporary.webp` | [Wilcle Nunes](https://www.pexels.com/photo/26988002/) | Neutral modular sofa and sculptural table lamp against natural wood | 1600 × 1200 | Licensed editorial stock |

Refinement pass: `scripts/assets-refine.mjs` replaces the ornate shop-the-look photograph, the leather chair, traditional table lamp and crocheted cushion with the more restrained sources above. `contemporary.webp` is used for contemporary collection/about imagery; the same source supplies its related table-lamp crop. All catalogue imagery remains illustrative.

Final composition pass: the split homepage hero uses `contemporary.webp`. Modulo is a closer crop of that same licensed room, replacing the unrelated wide room photograph. Category seating/chairs use object-focused crops. Run `node scripts/finish-imagery.mjs` after the earlier asset preparation scripts to reproduce these changes.

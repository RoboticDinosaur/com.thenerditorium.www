# Storefront Design Specification — Approved Direction
Version: 1.0 · 5 December 2026

## Source of truth

**The user has approved a specific website image**, not merely the idea of a retro theme. It is embedded in [The Nerditorium — Store Strategy & Approved Website Design](https://app.notion.com/p/419c478aa590813ebe23e796709d0671) in Notion. Codex must obtain and visually compare that exact image while implementing; textual specifications are supplementary, not a licence to substitute a generic ecommerce template. Dropbox also contains `/thenerditorium/Design/Website/homepage-concept.png`, but verify it matches the Notion-approved image before treating it as the master.

The website design is independent of the **old Hugo implementation**. Do not reuse its layout, theme, design tokens, copy, images or content.

## Concept to reproduce

- Rich print-inspired ecommerce homepage; sophisticated vintage computing shop, not a blog.
- Warm cream / beige paper-textured outer canvas, charcoal typography and panels, muted photographic assets.
- Header with crisp `N.` emblem and **THE NERDITORIUM** wordmark, useful navigation, search/cart reserved for when functionality exists.
- Large split hero: strong dark typographic message on one side, evocative retro-computing still life on the other. Shop-oriented copy: **“Curiosities for curious minds.”**
- Rounded, labelled product and collection tiles with restrained borders and clear hierarchy.
- Brand colour rule: red → orange → yellow → blue from the existing SVG family, not a loud rainbow gradient behind every component.
- Editorial/archive flavour only as a visual device; do not introduce article sections or publications. A tiny `Object Study` or brand-culture statement is optional **if it supports the products**, not a blog link.
- Clean product detail pages that prioritise images, materials, sizing, variants, delivery and purchases.
- Responsive, intentional mobile composition; avoid horizontal page overflow or tiny hard-to-read print-effect lettering.

## Canonical visual tokens

Dropbox: `/thenerditorium/Design/Grid covers/Brand kit.md` and SVG masters.
- Ink: `#272033`; cream: `#FFF0CF` (current production reference).
- Stripe, in order: `#FA795D`, `#F7AD52`, `#EECF65`, `#77B8CA`.
- Headline reference: Nimbus Sans Bold. Accent/wordmark reference: DejaVu Sans Bold.
- The **social card's 118 px and 76 px positioning values do NOT map directly to CSS web typography**. Translate the proportions via fluid sizing and responsive spacing rather than blindly reusing pixel values.
- Use licensed or system-supplied font fallbacks if canonical files cannot be loaded legally. Do not commit font binaries without rights.
- Tokens are a starting point: check perceived match with the approved mockup and existing SVG outputs. Document any proposed deviations for review.

## Layout components

1. Utility strip only if useful; avoid gratuitous placeholders.
2. Accessible header/logo/nav, mobile menu; initially `Home`, `Shop`, `About`. `New Arrivals` and `Collections` only when meaningful.
3. Split hero with short honest copy, shop CTA only if it leads to real browseable sample items; use `Explore the collection` for prototype.
4. Featured merchandising grid: 4 sample items (mug, cap, shirt, sticker) with *Preview item* labels and no fake prices.
5. Distinctive collection/brand information strip, product discovery and trust cues without unsupported claims.
6. Simple footer with contact/policies and social links when verified.
7. Product card, product image gallery, variant picker (render disabled variants if not actually saleable), stock/availability state.
8. 404 and policy layout consistent with storefront.

## Media and quality

- Seek approved and permissioned photography. Never present AI-generated product mockups as actual photographs of finished merchandise.
- For prototype, image placeholders must be labelled as mockups and never suggest an item is available to buy.
- Product imagery should feel tactile: clothing fabric, ceramic, embroidery, objects on a desk; avoid sloppy retro hardware anatomy.
- Real products require accurate artwork/print area, colour variants and proof sample photos before publishing.
- Use `<picture>`, explicit sizes, modern formats, descriptive alt text and lazy loading below the fold.
- No intrusive flashing, excessive parallax or artificially noisy retro effects. Honour `prefers-reduced-motion`.
- Verify on desktop, tablet and mobile; compare screenshots of implemented homepage with approved mockup as a required design check.

## Tone

Knowledgeable peer, concise British English; some understated humour when organic. Commercial copy must be factual, clear and human, not hype-driven (“Limited!” / “Only true nerds…” / artificial scarcity are out). No founder personal persona or fake testimonials.

## Design sign-off

The first rendered page is **a prototype for human visual review**. Do not declare the design approved solely because HTML builds; compare actual render with the master image and invite correction. No new design direction may supersede the approved one without explicit approval.

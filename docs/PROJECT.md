# Product Requirements — The Nerditorium Shop
Version: 1.0 (draft implementation specification) · 5 December 2026

## Product vision

Build a small, distinctive merch storefront and brand home for **The Nerditorium**, a British nerd-culture brand. The long-term ambition is a ThinkGeek-like curated shop combining legitimate third-party resale and original merchandise, with a permanent catalogue and occasional special releases. **Phase one** is a low-effort merch-only prototype: mugs, caps, T-shirts and stickers, with print-on-demand as the likely production model subject to supplier validation.

Instagram and Facebook are audience/community channels; **the website is not a content publication**. The founder does not want article-writing obligations, a CMS or a local development/hosting stack. The project must be buildable in Codex Cloud and hosted as static assets.

## Approved, proposed, out of scope

**Approved direction**
- Complete replacement of the previous Hugo implementation; repository history may remain but Hugo source/design/content is irrelevant.
- Reuse the existing GitHub repo: `RoboticDinosaur/com.thenerditorium.www`.
- Approved retro-inspired storefront mockup (embedded in [Notion strategy](https://app.notion.com/p/419c478aa590813ebe23e796709d0671)).
- Merch-only initial catalogue, not a blog or magazine.
- Eleventy static generation, GitHub source, Cloudflare Workers Static Assets target, Snipcart considered for basket/checkout, all initially test-only.
- No Cloudflare configuration until the working site is reviewed.

**Implementation proposals (adjust when demonstrably necessary)**
- Eleventy 3.x, Node LTS, accessible HTML, modest vanilla JavaScript, CSS custom properties, build output `_site/`.
- Product content in structured files versioned with Git, not a runtime database.
- Four sample product families: classic mug, embroidered cap, T-shirt and sticker sheet/pack. Illustrative items only; no verified supplier, artwork, prices or stock.

**Not approved**
- Real product launch, live checkout, supplier choice, prices, fees, shipping claims, personalisation or automated fulfilment.

## Visitors and core journeys

1. **Discover:** Land on a polished hero, understand what the shop is and browse a small featured collection.
2. **Browse:** Visit `/shop/`, see product imagery and categories and select a product.
3. **Inspect:** Open `/products/:slug/`; see useful product-specific details, variants, availability and fulfilment disclosures.
4. **Purchase later:** Once explicitly enabled and connected to a real supplier/payment account, add to Snipcart basket and buy securely. During prototype show *Coming soon / Preview item* and never offer real checkout.
5. **Trust:** Find `/about/`, `/contact/`, `/delivery-returns/`, `/privacy/`, `/terms/` readily. In prototype, incomplete policy sections must be clearly marked as drafts and never falsely presented as compliant production policies.

## Proposed sitemap

- `/`: brand-forward storefront home (approved layout), hero, featured products, small collection finder, socials and footer.
- `/shop/`: complete item grid, simple category grouping; no empty collection navigation.
- `/products/:slug/`: one detail page per product record.
- `/about/`: concise founder-faceless brand purpose and commercial philosophy.
- `/contact/`: clear contact information when supplied; no fake address/phone.
- `/delivery-returns/`, `/privacy/`, `/terms/`: clearly labelled legal/policy placeholders until legally reviewed.
- `/404.html`: useful, brand-consistent fallback.
- `/robots.txt`, `/sitemap.xml`: appropriate for staging vs production; no indexation of premature checkout/sample product listings.

No `/blog/`, `/stories/`, `/news/`, `/archive/` or publication-related routes.

## Non-functional requirements

- Responsive at 320 px phone width through desktop; mobile navigation and image layouts must be genuinely usable.
- Meet WCAG 2.2 AA where feasible (keyboard navigation, visible focus, reduced motion, contrast, form labels, alt text).
- Static HTML should render useful content without client JavaScript; client JS only for necessary interaction.
- Optimise raster images using responsive sizes and modern formats when supported, with proper attribution/licence documentation.
- No analytics, cookies, third-party embeds or marketing scripts by default. Consent and privacy review before adding non-essential tracking.
- Brand copy in natural British English, no fake urgency, fake reviews, misleading stock or customer-count claims.
- Security headers suitable for static hosting; checkout third-party allowances to be reviewed when Snipcart is enabled.
- Dependable builds with package lockfile, formatter/linter as appropriate, and tests or scripted smoke checks.

## Acceptance criteria for the first Codex build

- `npm ci && npm run build` completes and outputs `_site/` with every planned route.
- Approved storefront aesthetic visibly represented without reusing Hugo files.
- Product records generate clean listing and detail pages and support future categories/variants.
- Example merch is unmistakably illustrative and **cannot be purchased**.
- No production secrets, Snipcart live keys, Cloudflare account IDs or personal data are committed.
- Mobile, keyboard, contrast, image and broken-link checks completed and results summarised.
- Works in Codex environment or cloud preview without requiring the founder's computer.
- Site is reviewable before any production-domain routing or real commerce integration.

## Next decision gates

1. Review actual design against the approved visual reference.
2. Approve original merchandise artwork, sample product specifications and legitimate supplier imagery.
3. Confirm print-on-demand supplier and order processing approach (manual vs custom automation).
4. Confirm VAT/tax, pricing, delivery, returns, customer-contact and UK consumer obligations before payments.
5. Approve Cloudflare setup/domain linking, then separately approve live checkout.

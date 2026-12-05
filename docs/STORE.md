# Merch Catalogue & Commerce Specification
Version: 1.0 · 5 December 2026

## Scope and separation of responsibilities

**Phase 1: non-purchasable demonstration catalogue.** Four families (mug, cap, T-shirt, sticker pack) show the approved storefront design and reusable product templates. All sample details, mockups and prices are unverified and cannot be marketed as available. Future intended model includes original products and curated licensed resale, but phase 1 focuses on simple originals.

**Phase 2 (separate approval):** first real items, supplier/samples, UK-only shipping and payment/checkout. No checkout activation as an incidental side-effect of deploying a site.

## Product data model

Use Git-versioned JSON, YAML or JS data rather than hardcoding products into templates. Suggested normalised fields:

```json
{
  "id": "nrd-mug-001",
  "slug": "classic-mug",
  "name": "The Nerditorium Mug",
  "category": "mugs",
  "source_type": "original",
  "status": "concept",
  "summary": "Illustrative product — not for sale.",
  "description": "",
  "images": [
    {
      "src": "/assets/products/mug-concept.webp",
      "alt": "Concept mockup of a branded ceramic mug",
      "kind": "concept"
    }
  ],
  "variants": [
    {
      "id": "nrd-mug-001-default",
      "label": "Standard",
      "sku": "NRD-MUG-001",
      "attributes": {},
      "currency": "GBP",
      "price_minor": null,
      "saleable": false,
      "supplier_variant_id": null
    }
  ],
  "lead_time_text": null,
  "delivery_profile": null,
  "licence_provenance": "",
  "featured": true
}
```

Accepted `status` values: `concept`, `sample`, `ready`, `live`, `retired`. **Only `live` products with approved saleable variants, stock/availability evidence and fully configured commerce may render Add to Basket.** `price_minor` (integer pence) keeps pricing precise; format to GBP in the UI, avoid JavaScript floats for money.

Product details to support when available: materials, sizes, colours, print technique, dimensions/capacity, care, relevant safety warnings, manufacturer or responsible operator details, origin, delivery country and lead times. Never infer specifics from blank templates.

## Initial merchandise candidates

| Family | Example design treatment | Initially saleable? |
| --- | --- | --- |
| Ceramic mug | `N.` wordmark + restrained brand stripe | No |
| Embroidered cap | Small `N.` embroidery | No |
| T-shirt | Original nerd-culture artwork; not simply a giant logo | No |
| Sticker pack | Brand/culture motifs in original art | No |

These are examples for frontend layout, **not approved product designs**. Unlicensed third-party game/computer logos, copied artwork, fake licensing badges and unsupported performance claims are forbidden. Product print files need separate artwork approval.

## Snipcart integration boundary

- Build a small, removable Snipcart adapter; do not spread commerce-specific data attributes across arbitrary templates.
- Use the current supported Snipcart v3 setup instructions at implementation time.
- Store only *public* test-mode identifiers in browser code; **never** place secret API keys in the repository or browser.
- Explicit feature gate e.g. `SHOP_CHECKOUT_ENABLED=false` **by default** and `SHOP_ENV=test`. An unconfigured site must render no active purchase actions.
- Staging/preview should clearly indicate checkout is unavailable; do not present a working purchase CTA that fails later.
- Use server/API validation and Snipcart's documented product verification where applicable before live launch; don't assume client-side product prices are authoritative.
- Confirm Snipcart's live fees, tax, shipping, country limits and supported payment gateway directly before launch.
- Do not collect, process or store payment card details in our application.

## Print-on-demand / order handling

Printful is an *option*, not yet adopted. Snipcart-to-Printful order forwarding is **not assumed to be automatic**. Before launching real sales, separately decide and test:
- manual order transfer vs webhook/API integration;
- mapping Snipcart line item variants to actual production SKU/variant IDs;
- shipping addresses, tax, delivery estimates, order status, refunds, replacements and error handling;
- privacy/security of supplier data shared for order fulfilment;
- what happens when a supplier SKU is unavailable after purchase.

No automated order submission, supplier purchases or fulfilment webhooks in Phase 1.

## Fulfilment / trust / compliance gates

UK market first. For sale-ready pages, require accurate business identity/contact details, terms, returns and cancellation policy, delivery/dispatch information, product safety and labelling as applicable, compliance with UK consumer law and UK GDPR, and treatment of any VAT obligations. Check current legal requirements rather than copying generic policy text.

Do not promise free shipping, dispatch times, environmental credentials, durability, returns exemptions or product certifications without evidence. Personalised-product return exceptions (if relevant later) require specific review.

## Functional acceptance checks

- Concept products generate listing and detail pages but cannot trigger a purchase or open a live basket.
- All product links resolve and exhibit coherent image/variant/availability state.
- Price appears only after explicitly approved product data; currency displayed as GBP.
- Invalid/missing product variant data causes safe failure during build.
- Newly added category/product data requires no duplicated hand-coded page markup.
- Future activation is a deliberate, documented release gate with test transactions, order validation and a manual fulfilment dry run.

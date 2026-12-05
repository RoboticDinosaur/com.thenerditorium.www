# The Nerditorium — Codex Project Instructions

This repository is being **completely rebuilt** as The Nerditorium's shop-only Eleventy storefront. The old Hugo website is legacy code and must NOT be consulted, copied, preserved, migrated or used as the visual/content baseline. The existing repository is reused solely for its identity and history.

## Required reading before coding

1. [docs/PROJECT.md](docs/PROJECT.md) — approved scope, user journeys, deliverables.
2. [docs/DESIGN.md](docs/DESIGN.md) — approved visual direction and brand references.
3. [docs/STORE.md](docs/STORE.md) — catalogue model, Snipcart test-mode boundaries.
4. [docs/DEPLOYMENT.md](docs/DEPLOYMENT.md) — Cloudflare target and deferred setup.

**Precedence:** latest explicit user approvals > canonical Dropbox brand profile and design masters > approved Notion store strategy and image > these implementation specifications > any proposed example. If a conflict changes visuals, pricing, product claims or checkout safety, flag it for approval. Never infer brand identity from legacy Hugo files.

Canonical references:
- [Dropbox brand profile](https://www.dropbox.com/home/thenerditorium/brand-profile.md), voice.md and Design/Grid covers/Brand kit.md.
- [Approved store strategy with embedded mockup](https://app.notion.com/p/419c478aa590813ebe23e796709d0671).
- Dropbox /thenerditorium/Design/Website/homepage-concept.png is an available candidate visual asset; **verify against the approved Notion mockup before using**, rather than assuming they are identical.

## Working rules

- British English; commercially honest, quietly witty, not AI-sounding, no hype or invented scarcity.
- Shop and brand-home only. **No blog, magazine, editorial feed or content migration.**
- Start with a pure static Eleventy 3 site. Progressive enhancement, minimal dependencies, no React, CMS, customer accounts, databases or self-hosted checkout.
- Illustrative merch products only until supplier assets, costings, sale eligibility and policy pages are approved. No fabricated testimonials, reviews, real inventory claims or misleading mock pricing.
- Snipcart must be gated by an explicit configuration flag and test credentials; no live payments, no actual fulfilment or real orders during prototype.
- Accessibility, responsive operation and clear ecommerce information matter more than decorative details.
- Do not create or configure Cloudflare resources, change DNS, publish the production domain, activate checkout, buy credits or spend money without a separate explicit request.
- Produce a working preview for review with meaningful build and UI checks before requesting a merge.
- A future Codex coding task may **replace all Hugo-related application files**, but preserve Git history and these specifications. Never treat unrelated existing source files as a reference implementation.

# Build & Cloudflare Deployment Specification
Version: 1.0 · 5 December 2026

## Current decision and boundary

**Deployment is deferred.** The founder will prepare Cloudflare when a functioning design is ready. This document describes the target without creating resources, changing DNS, connecting Git integrations or publishing the old Hugo site.

Target: Codex Cloud development → existing GitHub repo (`RoboticDinosaur/com.thenerditorium.www`) → Cloudflare Workers Static Assets on a Cloudflare-provided staging address → later custom domain after approval. Hosting must not depend on the founder's local computer. Netlify and Vercel are not chosen.

## Repository strategy

- Existing Hugo code is disposable and must be entirely superseded in the implementation phase (not used as source material).
- Keep Git commit history for traceability, but the clean Eleventy scaffold defines the new site's architecture.
- These docs and `AGENTS.md` are the authoritative instructions. Branch/PR workflow is recommended for implementation and design review before changing production.
- Avoid committing `node_modules/`, output `_site/`, API tokens or personal information.
- Include `.gitignore`, `package-lock.json`, minimal production dependencies and a README when implementing.

## Expected build contract

- Generator: Eleventy 3.x.
- `npm ci`: install locked dependencies.
- `npm run build`: produce static HTML/CSS/JS/image assets in `_site/`.
- Fail the build for invalid product data or broken internal links.
- No Node runtime, database, CMS or backend server needed to serve normal pages.
- Keep routes as actual generated HTML files; use normal static 404 routing, not SPA catch-all semantics.

## Cloudflare later: setup contract

1. Once the site builds and passes design review, sign in to the Cloudflare account.
2. Create a **Workers Static Assets** project, initially served on a Cloudflare-provided `workers.dev` preview/staging address.
3. Connect the existing GitHub repository for builds, and specify the clean Eleventy build command/output. Use the Cloudflare-supported build/deploy workflow active at deployment time.
4. Provide the configuration required by the chosen Cloudflare CLI; **verify current documentation first**. The current Cloudflare skill recommends `cf` for a fresh project rather than adding Wrangler automatically. If development explicitly elects Wrangler for compatibility, document that exception and ensure no simultaneous conflicting configuration.
5. Confirm the correct branch, build environment and non-secret runtime/build settings. Generate a custom 404 for static assets.
6. Test preview output: navigation, assets, no real checkout, responsive layout, security headers, 404s, no secrets, no broken pages, no accidental search indexing of prototype.
7. **Only after approval**, link the actual domain, configure DNS and manage HTTPS. Do not change nameservers or DNS in the prototype phase.

Cloudflare Workers Builds and its integration are account-level actions the user will configure at a later explicit deployment step. Do not presume this account already has a deployment or a GitHub installation linked.

## Secrets and environments

- Production, test and demo use explicitly separate keys and configuration.
- No secret Snipcart keys, supplier credentials, API access tokens, Cloudflare tokens or GitHub credentials in source or generated client assets.
- A separate explicit commerce release gate is needed even after the static website is deployed.
- Browser-enforced CSP and headers must be tested with the *actual* Snipcart resources once its script is enabled, rather than guessed.
- Keep demo products flagged as unavailable and avoid misleading live purchase calls on a public preview.

## Build / deploy verification checklist

- [ ] All Hugo application files removed/replaced by clean Eleventy scaffold in implementation PR.
- [ ] Fresh install and build pass in Codex environment.
- [ ] Design screenshots compared with the approved Notion image.
- [ ] Routes, assets, status codes, accessibility, keyboard interaction, mobile layout and redirects checked.
- [ ] Samples cannot be purchased and no checkout keys exposed.
- [ ] Cloudflare connection and deployment explicitly approved.
- [ ] Test domain and then real domain deliberately configured; DNS untouched until then.
- [ ] UK shop disclosures, actual supplier/fulfilment and payment testing signed off separately before any live orders.

## Documentation references

- Cloudflare developer guidance: https://developers.cloudflare.com/workers/static-assets/
- GitHub-connected builds: https://developers.cloudflare.com/workers/ci-cd/builds/
- Eleventy documentation: https://www.11ty.dev/docs/
- Approved design and strategy: https://app.notion.com/p/419c478aa590813ebe23e796709d0671

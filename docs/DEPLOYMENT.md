# Build and future hosting

Use the version in `.node-version`. Run `npm ci`, then `npm run dev` for development or `npm run check` to build and validate the static output. `npm run preview` locally serves `dist/` after a build. Cloud tasks can use the existing checkout and the configured npm registry.

The eventual hosting target is Cloudflare Workers Static Assets, serving `dist/` with a custom 404 and directory index routes. Deployment, account configuration, DNS and Cloudflare resources are deferred. Review the prototype from the development branch before approving a separate hosting change.

The prototype publishes a robots file, sitemap and page-level noindex directives. Revisit indexing and production canonical URLs upon release. Review routing, headers, metadata and real 404 responses in the eventual hosting environment. Keep credentials out of source, generated assets and browser code.

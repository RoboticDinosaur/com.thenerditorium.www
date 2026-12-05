# The Nerditorium

Static Astro prototype for a British brand and its demonstration shop.

Use the Node version in `.node-version`, then run:

```sh
npm ci
npm run dev
npm run check
```

To run browser checks against a production preview, start `npm run preview`, then use `npm run check:browser`. The browser check uses Chromium at `/usr/bin/chromium` by default. Set `CHROMIUM_PATH` or `SITE_URL` to use another local executable or preview address.

See [project scope](docs/PROJECT.md), [design references](docs/DESIGN.md), [catalogue boundaries](docs/STORE.md) and [build and hosting](docs/DEPLOYMENT.md).

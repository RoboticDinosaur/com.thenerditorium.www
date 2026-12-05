import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';

const output = resolve('dist');
const titles = new Set();
const files = readdirSync(output, { recursive: true }).filter((file) => file.endsWith('.html'));
const expected = ['index.html', 'shop/index.html', 'shop/mug/index.html', 'shop/keyring/index.html',
  'shop/beanie/index.html', 'shop/hoodie/index.html', 'about/index.html', 'contact/index.html',
  'delivery-returns/index.html', 'privacy/index.html', 'terms/index.html', 'accessibility/index.html', '404.html'];
const origin = 'https://www.thenerditorium.com';

for (const file of expected) assert(files.includes(file), `Missing route ${file}`);
for (const file of files) {
  const html = readFileSync(resolve(output, file), 'utf8');
  const pagePath = '/' + file.replace(/index\.html$/, '');
  const title = html.match(/<title>([^<]+)<\/title>/)?.[1];
  assert(title && !titles.has(title), `Missing or duplicate title in ${file}`);
  titles.add(title);
  assert.match(html, /<html lang="en-GB">/);
  assert.match(html, /name="robots" content="noindex, nofollow"/);
  assert.match(html, /name="description" content="[^"]+"/);
  assert.match(html, /property="og:title" content="[^"]+"/);
  assert.equal((html.match(/<h1[ >]/g) ?? []).length, 1, file);
  if (file !== '404.html') assert(html.includes(`rel="canonical" href="${origin}${pagePath}"`), file);

  for (const [, link] of html.matchAll(/(?:href|src)="([^"]+)"/g)) {
    const url = new URL(link, origin + pagePath);
    if (url.origin !== origin) continue;
    const target = resolve(output, '.' + url.pathname + (url.pathname.endsWith('/') ? 'index.html' : ''));
    assert(existsSync(target), `Broken internal URL ${link} in ${file}`);
    if (url.hash) {
      const document = readFileSync(target, 'utf8');
      assert(document.includes(`id="${decodeURIComponent(url.hash.slice(1))}"`), `Broken fragment ${link} in ${file}`);
    }
  }
  assert.doesNotMatch(html, /snipcart|<form[ >]|<script[^>]+src=|itemprop="offers"/i, file);
  if (file === 'index.html') assert.match(html, /type="application\/ld\+json"/);
  for (const [, data] of html.matchAll(/<script type="application\/ld\+json">([^<]+)<\/script>/g)) {
    assert.equal(JSON.parse(data)['@type'], 'Organization', file);
  }
}

const robots = readFileSync(resolve(output, 'robots.txt'), 'utf8');
assert.match(robots, /^Disallow: *$/m);
assert(robots.includes(`Sitemap: ${origin}/sitemap-index.xml`));
const sitemap = readFileSync(resolve(output, 'sitemap-0.xml'), 'utf8');
for (const file of expected.filter((name) => name !== '404.html')) {
  assert(sitemap.includes(`<loc>${origin}/${file.replace(/index\.html$/, '')}</loc>`), `Missing sitemap entry for ${file}`);
}
console.log(`Verified ${files.length} static pages, internal links, metadata, sitemap and disabled commerce.`);

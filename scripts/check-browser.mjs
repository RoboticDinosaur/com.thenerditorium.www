import assert from 'node:assert/strict';
import { chromium } from 'playwright-core';
import { AxeBuilder } from '@axe-core/playwright';

const baseURL = process.env.SITE_URL ?? 'http://127.0.0.1:4321';
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH ?? '/usr/bin/chromium' });
const paths = ['/', '/shop/', '/shop/mug/', '/shop/keyring/', '/shop/beanie/', '/shop/hoodie/', '/about/',
  '/contact/', '/delivery-returns/', '/privacy/', '/terms/', '/accessibility/', '/not-a-page/'];

try {
  const context = await browser.newContext({ baseURL });
  const page = await context.newPage();
  for (const path of paths) {
    const response = await page.goto(path);
    assert.equal(response?.status(), path === '/not-a-page/' ? 404 : 200, path);
    const { violations } = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa']).analyze();
    assert.deepEqual(violations.map(({ id, nodes }) => ({ id, targets: nodes.map(({ target }) => target) })), [], path);
  }

  for (const [width, height] of [[320, 568], [390, 844], [844, 390], [768, 1024], [1280, 900], [2560, 1080]]) {
    await page.setViewportSize({ width, height });
    for (const path of paths) {
      await page.goto(path);
      assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `Horizontal overflow at ${width} × ${height} on ${path}`);
    }
  }

  await page.setViewportSize({ width: 320, height: 568 });
  for (const path of paths) {
    await page.goto(path);
    await page.addStyleTag({ content: 'html { font-size: 200%; }' });
    assert(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `Overflow with enlarged text on ${path}`);
  }
  await page.goto('/');
  await page.keyboard.press('Tab');
  assert.equal(await page.locator(':focus').textContent(), 'Skip to content');
  await page.keyboard.press('Enter');
  assert.equal(await page.locator(':focus').getAttribute('id'), 'main');
  await page.getByRole('link', { name: 'Explore the collection' }).focus();
  await page.keyboard.press('Enter');
  await page.waitForURL('**/shop/');

  const noScript = await browser.newPage({ baseURL, javaScriptEnabled: false });
  await noScript.goto('/');
  await noScript.getByRole('link', { name: 'Explore the collection' }).click();
  for (const path of paths.filter((path) => path.startsWith('/shop/') && path !== '/shop/')) {
    const product = noScript.locator(`main a[href="${path}"]`);
    await product.click();
    assert(await noScript.getByText('Unavailable to buy.', { exact: false }).isVisible());
    assert(await noScript.locator('main img').isVisible());
    assert(await noScript.locator('main img').evaluate(async (img) => { await img.decode(); return img.naturalWidth > 0; }));
    await noScript.getByRole('navigation', { name: 'Breadcrumb' }).getByRole('link', { name: 'Shop' }).click();
  }
  await noScript.getByRole('link', { name: 'Delivery and returns' }).click();
  assert(await noScript.getByRole('heading', { name: 'Delivery and returns' }).isVisible());

  console.log(`Passed axe on ${paths.length} routes, six viewports, enlarged text, keyboard and JavaScript-disabled catalogue browsing.`);
} finally {
  await browser.close();
}

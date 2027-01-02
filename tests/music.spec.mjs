import { expect } from '@playwright/test';
import { readFileSync } from 'node:fs';
import { test } from './browser.mjs';

const music = JSON.parse(readFileSync(new URL('../_src/vgmdb/music.json', import.meta.url), 'utf8'));
const albums = music.items;

test('VGMdb Music uses the local snapshot, folder filters, search and catalogue order', async ({ page }) => {
  const requests = [];
  page.on('request', request => {
    if (['xhr', 'fetch'].includes(request.resourceType())) requests.push(request.url());
  });
  await page.goto('/otaku/');
  await page.locator('.directory').getByRole('link', { name: 'Music' }).click();
  await expect(page.locator('.gallery-source')).toHaveAttribute('href',
    'https://vgmdb.net/db/collection.php?do=view&userid=47276');
  await expect(page.locator('.sync')).toContainText(music.captured);
  await expect(page.locator('.refresh, [name=score], [name=tag]')).toHaveCount(0);
  const titles = page.locator('.work-title');
  await expect(titles).toHaveText(albums.map(item => item.name));
  const search = page.locator('[name=query]');
  for (const folder of new Set(albums.map(item => item.folder))) {
    await page.getByRole('button', { name: folder, exact: false }).click();
    const items = albums.filter(item => item.folder === folder);
    await expect(titles).toHaveText(items.map(item => item.name));
    await search.fill(items[0].catalog.toLowerCase());
    await expect(titles).toHaveText([items[0].name]);
    await search.clear();
  }
  await page.locator('.clear').click();
  await search.fill('ｔｐｚｒｅｍａｋｅ chs-0041');
  await expect(titles).toHaveText(['#TPZREMAKE 01 / t+pazolite']);
  await search.fill('nonexistent album number');
  await expect(page.locator('.empty')).toBeVisible();
  await page.locator('.clear').click();
  await page.locator('[name=order]').selectOption('catalog');
  const codes = await page.locator('.original-name').allTextContents();
  expect(codes[0]).toContain('AECD-045');
  expect(codes.at(-1)).toContain('N/A');
  await page.locator('.clear').click();
  await expect(titles.first()).toHaveText(albums[0].name);
  expect(requests).toEqual([]);
});

test('VGMdb Music uses external section links and keeps all three views usable without covers', async ({ page }) => {
  await page.route('https://medium-media.vgm.io/**', route => {
    if (route.request().url() !== albums[0].image) return route.abort();
    return route.fulfill({
      contentType: 'image/svg+xml',
      body: '<svg xmlns="http://www.w3.org/2000/svg" width="80" height="80"><circle r="35" cx="40" cy="40"/></svg>',
    });
  });
  await page.goto('/otaku/music/');
  const cards = page.locator('.work');
  await expect(cards.first().locator('img')).toHaveJSProperty('naturalWidth', 80);
  await expect(cards.nth(1).locator('img')).toHaveCount(0);
  const destinations = await cards.evaluateAll(items => items.map(item =>
    Array.from(item.querySelectorAll('a'), a => a.href)));
  expect(destinations).toEqual(albums.map(({ id }) => ['', '#album_infobit_large', '#collapse_credits', '#tracklist']
    .map(anchor => 'https://vgmdb.net/album/' + id + anchor)));
  for (const width of [1440, 390, 320]) {
    await page.setViewportSize({ width, height: 844 });
    for (const mode of ['tiles', 'list', 'columns']) {
      await page.locator('[data-mode=' + mode + ']').click();
      await expect(page.locator('.covers')).toHaveAttribute('data-view', mode);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
      const poster = await cards.first().locator('.poster').boundingBox();
      expect(Math.abs(poster.width - poster.height)).toBeLessThan(1);
      for (const link of await cards.first().locator('.album-links a').all()) await link.click({ trial: true });
    }
  }
  await page.reload();
  await expect(page.locator('.covers')).toHaveAttribute('data-view', 'columns');
});

import { expect } from '@playwright/test';
import { pathToFileURL } from 'node:url';
import { join } from 'node:path';
import { test } from './browser.mjs';
import { root } from './site.mjs';
import { home, profile } from '../_src/content.mjs';
import { render } from '../_src/layout.mjs';
import { example } from '../_src/blocks.mjs';

test('keyboard navigation, search focus and motion preferences', async ({ page }) => {
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/');
  const nav = page.getByRole('navigation', { name: 'Main' });
  await expect(nav.getByRole('link')).toHaveText(['Home', 'Academy', 'Idea', 'Utilities', 'Extension', 'Otaku']);
  await expect(page.locator('.cursor')).toHaveCSS('animation-name', 'none');
  await page.keyboard.press('Tab');
  await expect(page.locator('.skip')).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('main:target')).toHaveId('main');

  const open = page.getByRole('button', { name: 'Search pages' });
  await open.focus();
  await page.keyboard.press('/');
  const search = page.getByRole('dialog');
  const query = search.getByRole('textbox');
  await expect(query).toBeFocused();
  await query.fill('no-match-for-this-page');
  await expect(search.getByRole('status')).toBeVisible();
  await query.fill('academy comp');
  await query.press('ArrowDown');
  await expect(search.getByRole('link').first()).toBeFocused();
  await page.keyboard.press('ArrowUp');
  await expect(query).toBeFocused();
  await page.keyboard.press('Escape');
  await expect(search).toBeHidden();
  await expect(open).toBeFocused();
});

test.describe('phone navigation', () => {
  test.use({ viewport: { width: 390, height: 844 }, hasTouch: true, isMobile: true });

  test('menu can be dismissed, rotated and reused on a touch screen', async ({ page }) => {
    await page.goto('/');
    const menu = page.getByRole('button', { name: 'Menu' });
    const nav = page.locator('#navigation');
    await menu.tap();
    await expect(menu).toHaveAttribute('aria-expanded', 'true');
    await page.keyboard.press('Escape');
    await expect(menu).toBeFocused();
    await expect(nav).toBeHidden();
    await menu.tap();
    await page.locator('.intro h1').tap();
    await expect(nav).toBeHidden();
    await menu.tap();
    await page.setViewportSize({ width: 844, height: 390 });
    await expect(menu).toBeHidden();
    await expect(nav).toBeVisible();
    await page.setViewportSize({ width: 390, height: 844 });
    await expect(menu).toHaveAttribute('aria-expanded', 'false');
    await menu.tap();
    await nav.getByText('Academy').tap();
    await page.getByRole('link', { name: 'COMP', exact: true }).tap();
    await page.getByRole('link', { name: /COMP2711/ }).tap();
    await page.locator('.contents summary').tap();
    await page.locator('.note-filter input').fill('shortest route with a queue');
    await page.locator('.matches a[href^="#graphs-"]').tap();
    await expect(page.locator('.contents')).toHaveJSProperty('open', false);
    await page.locator('.breadth').getByRole('button', { name: 'Next' }).tap();
    await expect(page.locator('.breadth output')).toContainText('Queue: B C');
  });
});

// Exercise populated states with the real templates without publishing sample entries.
async function preview(page, section, props) {
  const parent = home.children.find(item => item.title === section);
  const template = props.works ? { title: 'Collection' } : parent.children.find(child => 'html' in child);
  const body = render({ ...template, ...props, root: '../../', ancestors: [home, parent] });
  await page.route('**/preview/index.html', route => route.fulfill({ contentType: 'text/html', body }));
  await page.goto('/preview/index.html');
}

test('Idea pager, click-to-run example and Extension profile link', async ({ page }) => {
  await page.goto('/idea/');
  await page.locator('.directory a').first().click();
  await page.locator('a[rel=next]').click();
  await page.locator('a[rel=prev]').click();
  await expect(page).toHaveURL(/idea-1\/index.html$/);
  const source = '<script>document.body.append(6 * 7)</script>';
  await preview(page, 'Idea', { html: example('Multiply', source) });
  const frame = page.locator('article iframe');
  await expect(frame).toBeHidden();
  await expect(frame).not.toHaveAttribute('srcdoc');
  await page.getByRole('button', { name: 'Run example' }).click();
  await expect(frame).toHaveAttribute('sandbox', 'allow-scripts');
  await expect(frame).toHaveAttribute('srcdoc', '<!doctype html><body>' + source);
  await expect(page.frameLocator('article iframe').locator('body')).toHaveText('42', { useInnerText: true });
  await page.goto('/extension/');
  await expect(page.locator('main').getByRole('link', { name: 'GitHub' })).toHaveAttribute('href', profile.github);
});

const works = [
  { title: 'Sky 10', year: 2020, rating: 7.5 },
  { title: 'Echo & Light', year: 2023, rating: 9, href: 'https://example.org/' },
  { title: 'Sky 2', year: 2021, rating: 8 },
  { title: 'Unknown' },
];

test('Otaku handles empty lists, missing values, numeric titles, filters and reset', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await preview(page, 'Otaku', { works: [] });
  await expect(page.getByRole('status')).toHaveText('No works yet.');
  await preview(page, 'Otaku', { works });
  const titles = page.locator('.works li span:first-child');
  const order = page.locator('[name=order]');
  const rating = page.locator('[name=rating]');
  const query = page.locator('[name=query]');
  await expect(titles).toHaveText(works.map(w => w.title));
  await expect(page.locator('.works a')).toHaveAttribute('href', works[1].href);
  await order.selectOption('title');
  await expect(titles).toHaveText(['Echo & Light', 'Sky 2', 'Sky 10', 'Unknown']);
  await order.selectOption('oldest');
  await expect(titles).toHaveText(['Sky 10', 'Sky 2', 'Echo & Light', 'Unknown']);
  for (const option of ['newest', 'rating']) {
    await order.selectOption(option);
    await expect(titles).toHaveText(['Echo & Light', 'Sky 2', 'Sky 10', 'Unknown']);
  }
  await query.fill(' SKY ');
  await rating.selectOption('8');
  await expect(titles).toHaveText(['Sky 2']);
  await rating.selectOption('9');
  await expect(page.getByRole('status')).toHaveText('No matches.');
  await page.getByRole('button', { name: 'Reset list' }).click();
  await expect(titles).toHaveText(works.map(w => w.title));
  await expect(query).toBeFocused();
  await expect(query).toHaveValue('');
  await expect(order).toHaveValue('original');
  await expect(rating).toHaveValue('');
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
});

test.describe('static reading', () => {
  test.use({ javaScriptEnabled: false });
  test('a populated collection remains readable without controls', async ({ page }) => {
    await preview(page, 'Otaku', { works });
    await expect(page.locator('#collection form')).toBeHidden();
    await expect(page.locator('.works li span:first-child')).toHaveText(works.map(w => w.title));
  });
});

test('local files support navigation and search without a server or clipboard permission', async ({ browser }) => {
  const page = await browser.newPage();
  const errors = [];
  page.on('pageerror', error => errors.push(error.message));
  await page.route('**/*', route => {
    const url = route.request().url();
    if (url.startsWith('file:')) return route.continue();
    errors.push(url);
    return route.abort();
  });
  try {
    await page.addInitScript(() => Object.defineProperty(navigator, 'clipboard', { value: undefined }));
    await page.goto(pathToFileURL(join(root, 'index.html')).href);
    await page.keyboard.press('/');
    await page.locator('#search input').fill('comp1021 puzzle');
    await page.keyboard.press('Enter');
    await expect(page.locator('article:target')).toHaveId('files');
    const sample = page.locator('#files div.sourceCode').first();
    await sample.getByRole('button', { name: 'Copy' }).click();
    await expect(sample.getByRole('button')).toHaveText('Selected');
    expect(await page.evaluate(() => getSelection().toString())).toBe(await sample.locator('code').textContent());
    await page.locator('#files footer a').click();
    await expect(page.locator('main:target')).toHaveId('main');
    expect(errors).toEqual([]);
  } finally {
    await page.context().close();
  }
});

import { expect } from '@playwright/test';
import { test } from './browser.mjs';

const api = 'https://api.bgm.tv/v0/users/1261017/collections';
const cdn = 'https://lain.bgm.tv/r/400/pic/';
const title = '夜の星';
function subject(id, type, name = '作品 ' + id, score = 7) {
  return {
    subject_id: id, subject_type: type, tags: ['收藏'], private: false,
    rate: 1, comment: '不要显示', type: 3,
    subject: {
      id, name, name_cn: id === 1 ? '夜空之星' : '', score,
      images: { common: cdn + id, large: cdn + 'large' },
      tags: [{ name: '收藏' }, { name: '原创' }, { name: id === 1 ? '奇幻' : '日常' }],
    },
  };
}

async function simulate(page, get) {
  const calls = [];
  await page.route('https://lain.bgm.tv/**', route => route.fulfill({
    contentType: 'image/svg+xml',
    body: '<svg xmlns="http://www.w3.org/2000/svg" width="100" height="140"><rect width="100" height="140"/></svg>',
  }));
  await page.route(api + '**', route => {
    const request = route.request();
    const url = new URL(request.url());
    const offset = Number(url.searchParams.get('offset'));
    const type = Number(url.searchParams.get('subject_type')) || 'characters';
    calls.push([url.pathname, type, offset, request.method(), request.headers().authorization]);
    const rows = get(type);
    return route.fulfill({
      headers: { 'Access-Control-Allow-Origin': '*' },
      json: { offset, total: rows.length, limit: 50, data: rows.slice(offset, offset + 50) },
    });
  });
  return calls;
}

test('Bangumi combines animation and TV, paginates, searches both names and filters tags and public scores', async ({ page }) => {
  const animation = [subject(1, 2, title, 8.6), ...Array.from({ length: 50 }, (_, i) => subject(i + 2, 2))];
  const calls = await simulate(page, type => type === 2 ? animation : [subject(90, 6, '电视剧', 9.2)]);
  await page.goto('/otaku/anime/');
  await expect(page.locator('.sync')).toContainText('已同步');
  const path = new URL(api).pathname;
  expect(calls).toEqual([2, 2, 6].map((type, i) => [path, type, i === 1 ? 50 : 0, 'GET', undefined]));
  const titles = page.locator('.work-title');
  const first = page.locator('.work').first();
  await expect(titles).toHaveCount(36);
  await expect(first.locator('img')).toHaveAttribute('src', cdn + '1');
  await expect(first.locator('img')).toHaveJSProperty('naturalWidth', 100);
  await expect(first.locator('.chip')).toHaveText(['收藏', '原创']);
  await expect(titles.first()).toHaveAttribute('href', 'https://bangumi.tv/subject/1');
  await expect(first.locator('.public-score')).toHaveText('★ 8.6');
  await page.getByText('下一页').click();
  await expect(titles).toHaveCount(16);
  await page.getByText('我的电视剧', { exact: false }).click();
  await expect(titles).toHaveText(['电视剧']);
  await page.locator('[data-type=""]').click();
  const query = page.locator('[name=query]');
  for (const term of [title, '夜空', '奇幻 ８.６']) {
    await query.fill(term);
    await expect(titles).toHaveText(['夜空之星']);
  }
  await query.clear();
  await first.locator('.more-tags').click();
  await page.getByRole('button', { name: '奇幻', exact: true }).click();
  await page.locator('[name=tag]').selectOption('原创');
  await expect(titles).toHaveText(['夜空之星']);
  await expect(page.locator('.remove-tag')).toHaveCount(2);
  await page.locator('[name=score]').selectOption('9');
  await expect(page.locator('.empty')).toBeVisible();
  await page.getByText('重置').click();
  await page.locator('[name=order]').selectOption('high');
  await expect(titles.first()).toHaveText('电视剧');
  await page.locator('[name=score]').selectOption('8');
  await expect(titles).toHaveText(['电视剧', '夜空之星']);
  expect(calls).toHaveLength(3);
});

test('Bangumi retains complete public data on failed refresh, then picks up edits and removals', async ({ page }) => {
  let data = [subject(1, 4, '游戏'), subject(2, 4, '第二作')];
  const calls = await simulate(page, () => data);
  await page.goto('/otaku/game/');
  const status = page.locator('.sync');
  const titles = page.locator('.work-title');
  await expect(status).toContainText('已同步');
  await expect(titles).toHaveCount(2);
  expect(calls[0][1]).toBe(4);
  const refresh = page.locator('.refresh');
  for (const invalid of [[data[0], data[0]], [{ ...data[0], private: true }]]) {
    data = invalid;
    await refresh.click();
    await expect(refresh).toBeEnabled();
    await expect(status).toContainText('同步失败');
    await expect(titles).toHaveCount(2);
  }
  data = [subject(2, 4, '更新 <img src=x>', 0)];
  data[0].subject.images.common = 'https://example.org/untrusted';
  await refresh.click();
  await expect(status).toContainText('已同步');
  await expect(titles).toHaveText(['更新 <img src=x>']);
  await expect(page.locator('.work img, .public-score')).toHaveCount(0);
  await page.locator('[name=score]').selectOption('none');
  await expect(titles).toHaveCount(1);
  expect(await page.evaluate(() => JSON.stringify(localStorage))).not.toContain('不要显示');
  await page.reload();
  await expect(titles).toHaveText(['更新 <img src=x>']);
  await expect(status).toContainText('已同步');
  expect(calls).toHaveLength(4);
});

test('Bangumi books and characters use their own controls, thumbnail sizes and persistent responsive views', async ({ page }) => {
  const book = subject(10, 1, '小説');
  book.subject.tags = [{ name: 'R18' }];
  const calls = await simulate(page, type => type === 1 ? [book, subject(11, 1, '漫画')] :
    [{ id: 4, name: 'アキ', images: { medium: cdn + 'portrait' } }, { id: 5, name: '冬', images: null }]);
  await page.goto('/otaku/');
  await page.getByRole('link', { name: 'Manga & Novel' }).click();
  await expect(page).toHaveURL(/otaku\/manga\/index.html$/);
  await expect(page.locator('.sync')).toContainText('已同步');
  await expect(page.locator('.work-title')).toHaveText(['小説', '漫画']);
  const first = page.locator('.work').first();
  await expect(first.locator('img')).toHaveCount(0);
  await first.locator('.reveal').click();
  await expect(first.locator('img')).toHaveAttribute('src', cdn + '10');
  await page.locator('[data-mode=list]').click();
  await page.locator('.crumbs').getByText('Otaku').click();
  await page.locator('.directory').getByText('Others').click();
  await page.getByText('Characters', { exact: true }).click();
  await expect(page.locator('.sync')).toContainText('已同步');
  expect(calls.map(([path, type]) => [path, type])).toEqual([
    [new URL(api).pathname, 1], [new URL(api).pathname + '/-/characters', 'characters'],
  ]);
  await expect(page.locator('.covers')).toHaveAttribute('data-view', 'list');
  await expect(page.locator('.work img')).toHaveAttribute('src', cdn + 'portrait');
  await expect(page.locator('.chip, .chips, [name=tag], [name=score]')).toHaveCount(0);
  await page.locator('[name=query]').fill('ｱｷ');
  await expect(page.locator('.work-title')).toHaveText(['アキ']);
  await expect(page.locator('.work-title')).toHaveAttribute('href', 'https://bangumi.tv/character/4');
  await page.locator('.clear').click();
  for (const width of [1440, 390, 320]) {
    await page.setViewportSize({ width, height: 840 });
    for (const mode of ['tiles', 'list', 'columns']) {
      await page.locator('[data-mode=' + mode + ']').click();
      await expect(page.locator('.covers')).toHaveAttribute('data-view', mode);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(width);
    }
  }
});

test('Bangumi checked-in lists stay usable at 320px when the API and image host fail', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 700 });
  await page.route(api + '**', route => route.fulfill({ json: {}, headers: { 'Access-Control-Allow-Origin': '*' } }));
  for (const directory of ['anime', 'manga', 'game', 'others/characters']) {
    await page.goto('/otaku/' + directory + '/');
    await expect(page.locator('.sync')).toContainText('同步失败');
    const count = await page.locator('#snapshot').evaluate(el => JSON.parse(el.textContent).items.length);
    await expect(page.locator('.work')).toHaveCount(Math.min(36, count));
    for (const mode of ['tiles', 'list', 'columns']) {
      await page.locator('[data-mode=' + mode + ']').click();
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
    }
  }
});

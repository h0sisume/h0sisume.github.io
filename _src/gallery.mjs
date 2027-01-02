import { readFileSync } from 'node:fs';
import { escapeHTML as esc } from './blocks.mjs';
import { icon } from './icons.mjs';

function select(name, label, options) {
  return `<span class="control">
    <select name="${name}" aria-label="${label}">
      ${options.map(([value, text]) => `<option value="${value}">${text}</option>`).join('\n      ')}
    </select>${icon('down')}
  </span>`;
}

export function galleryView({ gallery, title }, breadcrumbs) {
  const music = gallery === 'music';
  const provider = music ? 'VGMdb' : 'Bangumi';
  const file = new URL(`./${provider.toLowerCase()}/${gallery}.json`, import.meta.url);
  const data = JSON.parse(readFileSync(file, 'utf8'));
  if (data.key !== gallery || !/^\d+$/.test(data.user)) throw new Error('Check gallery snapshot ' + gallery);
  const character = gallery === 'characters';
  const labels = { manga: '我的书籍', game: '我的游戏', characters: '收藏的角色' };
  const sorts = [['original', '收藏顺序'], ['name', '按名称']];
  if (music) sorts.push(['catalog', '按目录编号']);
  else if (!character) sorts.push(['high', '评分从高到低'], ['low', '评分从低到高']);
  const modes = [['tiles', '平铺'], ['list', '列表'], ['columns', '分栏']];
  const categories = music
    ? [['', '全部'], ...Array.from(new Set(data.items.map(item => item.folder)), name => [name, name])]
    : [['', '全部'], ['2', '我的动画'], ['6', '我的电视剧']];
  const search = music ? '搜索专辑、目录编号或文件夹' : character ? '搜索角色名' : '搜索名称、标签或评分';
  const url = music ? 'https://vgmdb.net/db/collection.php?do=view&userid=' : 'https://bangumi.tv/user/';
  const source = `<a href="${esc(url + data.user)}" class="gallery-source">${provider} ${icon('external')}</a>`;
  // Escape '<' even in inert JSON so an API string cannot end the script element.
  return `<main id="main" class="section gallery" data-gallery="${gallery}">
    ${breadcrumbs}
    <div class="gallery-heading">
      <h1>${esc(title)}</h1>
      ${source}
    </div>
    <div lang="zh-Hans">
      <noscript><p class="empty">请启用 JavaScript 浏览收藏，或通过上方链接前往 ${provider}。</p></noscript>
      <div class="shelf" hidden>
        <div class="gallery-bar">
          ${music || gallery === 'anime' ? `<div role="group" aria-label="${music ? '文件夹' : '类型'}" class="categories">
            ${categories.map(([type, label]) => `<button type="button" data-type="${esc(type)}" aria-pressed="${!type}">${esc(label)} <span></span></button>`).join('\n            ')}
          </div>` : `<div class="shelf-title">${labels[gallery]} <span></span></div>`}
          <div class="view-switch" role="group" aria-label="显示方式">
            ${modes.map(([mode, text]) => `<button type="button" data-mode="${mode}" aria-label="${text}" title="${text}" aria-pressed="${mode === 'tiles'}">${icon(mode)}<span>${text}</span></button>`).join('\n            ')}
          </div>
        </div>
        <form role="search" aria-label="收藏">
          <span class="control">${icon('search')}<input type="search" name="query" autocomplete="off" placeholder="${search}" aria-label="${search}"></span>${character || music ? '' :
          '\n          ' + select('tag', '添加标签', [['', '全部标签']]) + select('score', 'Bangumi 评分', [
            ['', '全部评分'], ['9', '9 分及以上'], ['8', '8 分及以上'], ['7', '7 分及以上'],
            ['6', '6 分及以上'], ['below', '低于 6 分'], ['none', '暂无评分'],
          ])}
          ${select('order', '排序', sorts)}
        </form>
        <div class="selection" hidden></div>
        <div class="gallery-info">
          <span class="result-count" role="status"></span>
          <button class="clear" type="button" hidden>重置</button>
          ${music ? `<span class="sync">快照 ${esc(data.captured)}</span>` : `<span class="sync" role="status"></span>
          <button class="refresh" type="button" aria-label="刷新收藏" title="刷新收藏">${icon('refresh')}</button>`}
        </div>
        <ul class="covers" data-view="tiles" tabindex="-1" aria-label="${esc(title)}"></ul>
        <p class="empty" hidden>没有符合条件的收藏</p>
        <nav class="gallery-pages" aria-label="收藏分页" hidden>
          <button type="button" data-step="-1">上一页</button>
          <select aria-label="跳至页码"></select>
          <button type="button" data-step="1">下一页</button>
        </nav>
      </div>
    </div>
    <script type="application/json" id="snapshot">${JSON.stringify(data).replaceAll('<', '\\u003c')}</script>
  </main>`;
}

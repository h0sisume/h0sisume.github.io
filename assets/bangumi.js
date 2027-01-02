// Shared by the public browser reader and the optional Node snapshot command.
const bangumi = (() => {
  const user = '1261017';
  const feeds = { anime: [2, 6], manga: [1], game: [4], characters: ['characters'] };
  const base = 'https://api.bgm.tv/v0/users/' + user + '/collections';
  const pause = ms => new Promise(resolve => setTimeout(resolve, ms));

  function picture(url) {
    return typeof url === 'string' && /^https:\/\/lain\.bgm\.tv\/(?:r\/\d+\/)?pic\//.test(url) ? url : '';
  }

  // Only carry public display fields across the boundary. Never copy whole API records.
  function entry(row, type) {
    const character = type === 'characters';
    const item = character ? row : row.subject;
    if (!Number.isSafeInteger(item?.id) || item.id <= 0 || typeof item.name !== 'string' ||
        (!character && (row.private !== false || row.subject_type !== type || row.subject_id !== item.id))) {
      throw new Error('Unexpected collection entry');
    }
    const { id, name, images } = item;
    if (character) return { id, name, image: picture(images?.common || images?.medium) };
    const cn = item.name_cn || '';
    const tags = [...new Set([...(row.tags ?? []), ...(item.tags ?? []).map(tag => tag.name)]
      .filter(tag => typeof tag === 'string' && tag.trim()))];
    const score = Number.isFinite(item.score) && item.score > 0 && item.score <= 10 ? item.score : null;
    return { id, type, name, cn, image: picture(images?.common), tags, score };
  }

  async function request(url, headers) {
    for (let attempt = 0; ; attempt++) {
      let response;
      try {
        response = await fetch(url, {
          headers, credentials: 'omit', cache: 'no-store', referrerPolicy: 'no-referrer',
          signal: AbortSignal.timeout(25000),
        });
        if (response.ok) return await response.json();
      } catch (error) {
        if (attempt >= 2) throw error;
      }
      const status = response?.status;
      if (attempt >= 2 || (status && status < 500 && status !== 429 && status !== 408)) {
        throw new Error('Bangumi HTTP ' + status);
      }
      const delay = Number(response?.headers.get('Retry-After')) || 2 ** attempt;
      if (delay > 60) throw new Error('Try Bangumi later');
      await pause(1000 * delay);
    }
  }

  // An edit during pagination can shift the offsets. Reject partial or duplicated
  // results rather than replacing a complete snapshot with a truncated list.
  async function read(key, headers = {}) {
    const items = [];
    const ids = new Set();
    for (const type of feeds[key]) {
      const route = type === 'characters' ? '/-/characters?' : '?subject_type=' + type + '&';
      let total;
      for (let offset = 0; ; offset += 50) {
        const page = await request(base + route + 'limit=50&offset=' + offset, headers);
        total ??= page.total;
        if (!Number.isSafeInteger(total) || total < 0 || total !== page.total || page.offset !== offset ||
            !Array.isArray(page.data) || page.data.length !== Math.min(50, total - offset)) {
          throw new Error('Incomplete Bangumi page for ' + type + ' at offset ' + offset);
        }
        for (const row of page.data) {
          const item = entry(row, type);
          if (ids.has(item.id)) throw new Error('Duplicate Bangumi entry');
          ids.add(item.id);
          items.push(item);
        }
        if (offset + 50 >= total) break;
        await pause(200);
      }
    }
    return { user, key, time: Date.now(), items };
  }

  return { user, feeds, read, picture };
})();

if (typeof module !== 'undefined') module.exports = bangumi;

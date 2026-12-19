// Only use author-written markup for a page's html field.
export function escapeHTML(value) {
  return String(value).replaceAll('&', '&amp;').replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#39;');
}

export function embed(title, url, height = 360) {
  if (new URL(url).protocol !== 'https:') throw new Error('Use an HTTPS embed URL');
  return `<iframe title="${escapeHTML(title)}" src="${escapeHTML(url)}"
    height="${escapeHTML(height)}" referrerpolicy="no-referrer" loading="lazy" allowfullscreen></iframe>`;
}

// Show the source immediately, then run it only when the reader clicks Run.
export function example(title, source, height = 240) {
  return `<section class="example">
    <h2>${escapeHTML(title)}</h2>
    <pre><code>${escapeHTML(source)}</code></pre>
    <button type="button" hidden>Run example</button>
    <iframe title="${escapeHTML(title)}" height="${escapeHTML(height)}" sandbox="allow-scripts" hidden></iframe>
  </section>`;
}

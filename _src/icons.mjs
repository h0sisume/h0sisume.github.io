// Stroke icons share a 24-unit grid. The GitHub mark uses a solid silhouette.
const icons = {
  languages: '<path d="M3 4h13v10H9l-5 4v-4H3zM16 9h5v10h-2v3l-4-3h-4v-5M7 9h5"/>',
  markup: '<path d="m7 7-5 5 5 5m10-10 5 5-5 5M14 4l-4 16"/>',
  javascript: '<rect x="2" y="2" width="20" height="20" rx="3"/><path d="M10 10v6a2.5 2.5 0 0 1-5 0m13-5c-2-2.4-6-.5-4.6 1.9.8 1.4 5.2.9 4.9 3.6-.2 2.3-3.7 2.7-5.3.8"/>',
  react: '<circle cx="12" cy="12" r="1.8" fill="currentColor" stroke="none"/><g stroke-width="1.4"><ellipse cx="12" cy="12" rx="11" ry="4.2"/><ellipse cx="12" cy="12" rx="11" ry="4.2" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="11" ry="4.2" transform="rotate(-60 12 12)"/></g>',
  next: '<circle cx="12" cy="12" r="10"/><path d="M8 16V8l10 12m-2-12v5"/>',
  vue: '<path d="M2 4h5l5 8 5-8h5L12 21zM7 4h3l2 3 2-3h3"/>',
  spring: '<path d="M21 3c-5 5-13 0-17 8a7 7 0 0 0 9 10c8-3 8-10 8-18ZM2 22c3-5 10-4 15-11"/>',
  node: '<path d="m12 2 9 5v10l-9 5-9-5V7zM9 16V8l6 8V8"/>',
  layers: '<path d="m2 7 10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5"/>',
  prism: '<path d="m14 2 7 16-12 4-6-7zM9 22l5-20"/>',
  typescript: '<rect x="2" y="2" width="20" height="20" rx="3"/><path d="M5 10h6m-3 0v8m10-7c-2-2.4-6-.5-4.6 1.9.8 1.4 5.2.9 4.9 3.6-.2 2.3-3.7 2.7-5.3.8"/>',
  vercel: '<path d="M12 4 22 20H2z"/>',
  git: '<path d="m12 2 10 10-10 10L2 12zM9 5l6 6m-4-3v7"/><circle cx="11" cy="8" r="1.3"/><circle cx="16" cy="12" r="1.3"/><circle cx="11" cy="16" r="1.3"/>',
  docker: '<path d="M2 13h14c2 0 3-2 3-4 2 1 3 3 3 4l-2 1c-2 5-6 7-11 7-4 0-7-3-7-8ZM4 13V9h12v4M7 9V6h6v7M10 13V3h3v3"/>',
  android: '<path d="M2 17a10 10 0 0 1 20 0zM7 8 4 3m13 5 3-5"/><path d="M7.5 13h.1m8.8 0h.1" stroke-width="2.6"/>',
  download: '<path d="M12 3v12m-5-5 5 5 5-5M4 15v5h16v-5"/>',
  search: '<circle cx="10.5" cy="10.5" r="7.5"/><path d="m16 16 5 5"/>',
  close: '<path d="m5 5 14 14M5 19 19 5"/>',
  menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
  arrow: '<path d="M4 12h16m-7-7 7 7-7 7"/>',
  external: '<path d="M6 18 18 6M6 6h12v12"/>',
  down: '<path d="m6 9 6 6 6-6"/>',
  book: '<path d="M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5Q17 3 12 6v14"/>',
  folder: '<path d="M2 7a2 2 0 0 1 2-2h5l2 2h9a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2zM2 10h20"/>',
  terminal: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="m6 9 3 3-3 3m6 0h5"/>',
  sigma: '<path d="M19 7V4H5l8 8-8 8h14v-3"/>',
  bulb: '<path d="M9 18c0-4-4-4.5-4-9a7 7 0 0 1 14 0c0 4.5-4 5-4 9zM10 22h4M12 18v-6l2-2m-2 2-2-2"/>',
  browser: '<rect x="2" y="4" width="20" height="16" rx="2"/><path d="M2 9h20M6 6.5h.1m3 0h.1"/>',
  server: '<rect x="2" y="3" width="20" height="7" rx="2"/><rect x="2" y="14" width="20" height="7" rx="2"/><path d="M6 6.5h.1M6 17.5h.1"/>',
  database: '<ellipse cx="12" cy="5" rx="9" ry="3"/><path d="M3 5v14a9 3 0 0 0 18 0V5M3 12a9 3 0 0 0 18 0"/>',
  film: '<rect x="2" y="3" width="20" height="18" rx="2"/><path d="M7 3v18m10-18v18M2 9h5m10 0h5M2 15h5m10 0h5M7 12h10"/>',
  game: '<path d="M8 6h8q4 0 5 5l1 6q0 4-3 2l-4-4H9l-4 4q-3 2-3-2l1-6q1-5 5-5zM6 11h4m-2-2v4m7-1h.1m2.9-2h.1"/>',
  music: '<path d="M9 17V5l12-2v12M9 9l12-2"/><ellipse cx="6" cy="17.5" rx="3" ry="2.5"/><ellipse cx="18" cy="15.5" rx="3" ry="2.5"/>',
  link: '<path d="m9 15 6-6m-5-3 2-2a5.7 5.7 0 0 1 8 8l-2 2m-4 4-2 2a5.7 5.7 0 0 1-8-8l2-2"/>',
  github: '<path fill="currentColor" stroke="none" d="M12 .7a11.6 11.6 0 0 0-3.67 22.6c.58.11.79-.25.79-.56v-2.17c-3.23.7-3.91-1.37-3.91-1.37-.53-1.34-1.29-1.7-1.29-1.7-1.05-.72.08-.71.08-.71 1.17.08 1.78 1.2 1.78 1.2 1.03 1.77 2.72 1.26 3.38.96.11-.75.41-1.26.74-1.55-2.57-.29-5.28-1.28-5.28-5.73 0-1.27.45-2.31 1.19-3.12-.12-.3-.52-1.48.11-3.08 0 0 .97-.31 3.19 1.19a11.1 11.1 0 0 1 5.81 0c2.22-1.5 3.19-1.19 3.19-1.19.63 1.6.23 2.78.11 3.08a4.5 4.5 0 0 1 1.19 3.12c0 4.46-2.71 5.43-5.3 5.72.42.36.79 1.07.79 2.16v3.18c0 .31.21.68.8.56A11.6 11.6 0 0 0 12 .7Z"/>',
};

export function icon(name) {
  if (!Object.hasOwn(icons, name)) throw new Error('Unknown icon ' + name);
  return `<svg aria-hidden="true" class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${icons[name]}</svg>`;
}

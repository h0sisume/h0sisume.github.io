import { test as base, expect } from '@playwright/test';
import { once } from 'node:events';
import { readFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join } from 'node:path';
import { files, root } from './site.mjs';

const publicFiles = new Set(files.filter(path => !path.startsWith('_src/')));
const mime = {
  '.html': 'text/html', '.js': 'text/javascript', '.css': 'text/css', '.md': 'text/markdown',
  '.svg': 'image/svg+xml', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.woff2': 'font/woff2',
};

export function localPath(url) {
  const path = decodeURIComponent(url.pathname.slice(1));
  return url.pathname.endsWith('/') ? path + 'index.html' : path;
}

export const test = base.extend({
  // An ephemeral loopback port lets multiple runs coexist without an external server.
  baseURL: async ({}, use) => {
    const server = createServer((request, response) => {
      const path = localPath(new URL(request.url, 'http://localhost'));
      if (!publicFiles.has(path)) return response.writeHead(404).end();
      response.setHeader('Content-Type', mime[extname(path)] ?? 'application/octet-stream');
      response.end(readFileSync(join(root, path)));
    });
    server.listen(0, '127.0.0.1');
    await once(server, 'listening');
    try {
      await use('http://127.0.0.1:' + server.address().port);
    } finally {
      server.close();
    }
  },

  page: async ({ page, baseURL }, use) => {
    const errors = [];
    page.on('pageerror', error => errors.push(error.message));
    page.on('response', response => {
      if (response.status() >= 400) errors.push(response.status() + ' ' + response.url());
    });
    await page.route('**/*', route => {
      if (new URL(route.request().url()).origin === baseURL) return route.continue();
      return route.abort();
    });
    await use(page);
    expect(errors, 'Page errors or failed local responses').toEqual([]);
  },
});

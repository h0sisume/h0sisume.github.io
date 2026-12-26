import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { home } from '../_src/content.mjs';

export const root = fileURLToPath(new URL('../', import.meta.url));

// Use URL-style paths even on Windows. Keep tooling out of the site inventory.
export function filesIn(directory, prefix = '') {
  return readdirSync(join(directory, prefix), { withFileTypes: true }).flatMap(entry => {
    if (entry.name.startsWith('.') || ['node_modules', 'tests'].includes(entry.name)) return [];
    const path = prefix + entry.name;
    if (entry.isDirectory()) return filesIn(directory, path + '/');
    return entry.isFile() ? [path] : [];
  });
}

export const files = filesIn(root);
export const destinations = [];
export const courses = [];

// Derive expectations from the authoring files, independently of generated HTML and search.
function visit(node, directory, ancestors) {
  const path = directory + 'index.html';
  const section = ancestors.slice(1).join(' / ');
  const page = { path, title: node.title, section };
  if (node.subtitle) page.subtitle = node.subtitle;
  destinations.push(page);

  if (node.course) {
    const { groups, directory: source, demos = {}, attribution } = node.course;
    const chapters = groups.flatMap(([, items]) => items).map(([id, label, credit], i) => {
      const number = String(i + 1).padStart(2, '0');
      const markdown = readFileSync(new URL(number + '.md', source), 'utf8')
        .replace(/\r\n/g, '\n')
        .trim();
      const title = markdown.split('\n')[0].slice(3).trim();
      return { id, label, credit, number, markdown, title };
    });
    courses.push({ title: node.title, path, source, chapters, demos, attribution, math: node.course.math });
  }

  for (const child of node.children ?? []) {
    const slug = child.slug ?? child.title.toLowerCase().match(/[a-z0-9]+/g).join('-');
    if (child.indexOnly) {
      destinations.push({
        title: child.title, path: path + '#' + slug,
        section: [...ancestors, node.title].slice(1).join(' / '),
      });
      continue;
    }
    visit(child, directory + slug + '/', [...ancestors, node.title]);
  }
}

visit(home, '', []);
export const pages = destinations.filter(entry => !entry.path.includes('#'));

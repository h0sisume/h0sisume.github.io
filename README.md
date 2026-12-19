# HOSISUME

Open `index.html` or serve this directory with any static web server. The pages, fonts, avatar, and illustrations are local. The main navigation works without JavaScript. JavaScript adds the collapsible menu, page search (press `/`), collection controls, and runnable examples.

## Edit the site

1. Edit the profile and page tree in `_src/content.mjs`.
2. Run `node _src/build.mjs` from the repository root with Node.js 18 or later. No packages are required.
3. Review the generated HTML and `assets/page-index.js` along with your source changes. The site is ready to serve from the repository root.

Every child gets a directory and its own `index.html`. Titles generate lowercase paths automatically. Set `slug` to keep a URL stable across renames or to use a non-Latin title. If a URL changes or you remove a page, remove its old generated directory too. The build never deletes files.

Use `_src/layout.mjs` for the shared header and Home, `_src/sections.mjs` for section layouts, and `_src/icons.mjs` for the icons. The CSS in `assets/` can be edited without a rebuild. The site uses Host Grotesk and IBM Plex Mono under the licenses in `assets/fonts/`.

## Add courses and topics

Pass a list of courses to a subject or a list of topics to a skill. A page with children gets a directory. Reading pages get previous and next links in the order you specify.

```js
subject('COMP', 'terminal', [
  {
    title: 'Course title',
    slug: 'course-code',
    html: '<p>Course overview</p>',
    heading: 'Chapters',
    children: [
      { title: 'Chapter 1', html: '<p>First chapter</p>' },
      { title: 'Chapter 2', html: '<p>Second chapter</p>' },
    ],
  },
])
```

Use trusted, author-written HTML for `html`. Images, tables, SVG graphs, and code blocks have responsive styles. Asset URLs in your HTML are relative to the generated page. You can import longer chapters from separate modules.

## Add a project or runnable example

Use the same `title` and `html` fields for Idea and Utilities. The optional helpers in `_src/blocks.mjs` accept a title, an embed URL or HTML source, and an optional height in pixels.

```js
import { embed, example } from './blocks.mjs';

const app = embed('Map', 'https://example.org/embed', 400);
const demo = example('Calculate a value', '<script>document.body.append(6 * 7)</script>');
```

Assign the returned string to `html`. Use an HTTPS URL whose provider allows framing. Examples display the source and run in a sandboxed frame when the reader chooses **Run example**.

## Add links and works

- In Extension, add objects with `title` and `href` to either group’s `links` array. A contact link can use `mailto:`. Only add contact information you want to share publicly.
- In Otaku, pass an array as the third argument of `collection`. Each work requires a title. Optional fields include `year`, `rating` out of 10, and `href`. List order follows the array.

```js
collection('Anime', 'film', [
  { title: 'Work title', year: 2024, rating: 8.5 },
])
```

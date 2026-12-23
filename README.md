# HOSISUME

Open `index.html` or serve this directory with any static web server. The pages, fonts, avatar, and illustrations are local. The main navigation works without JavaScript. JavaScript adds the collapsible menu, page search (press `/`), collection controls, and runnable examples.

## Edit the site

1. Edit the profile and page tree in `_src/content.mjs`.
2. Run `node _src/build.mjs` from the repository root with Node.js 18 or later and [Pandoc](https://pandoc.org/installing.html) 3 on your PATH. The Markdown renderer was tested with Pandoc 3.1.11.1. No npm install is needed.
3. Review the generated HTML, Markdown downloads and `assets/page-index.js` along with your source changes. Serve the repository root directly. Visitors need neither build tool.

By default, each child gets a directory and its own `index.html`. Titles generate lowercase paths automatically. Set `slug` to keep a URL stable across renames or to use a non-Latin title. If a URL changes or you remove a page, remove its old generated directory too. The build never deletes files.

Use `_src/layout.mjs` for the shared header and Home, `_src/sections.mjs` for section layouts, and `_src/icons.mjs` for the icons. The CSS in `assets/` can be edited without a rebuild. The site uses Host Grotesk and IBM Plex Mono under the licenses in `assets/fonts/`.

## Edit Markdown courses

[COMP1021](academy/comp/comp1021/index.html), COMP2011, COMP2012, [MATH1013](academy/math/math1013/index.html), [MATH1014](academy/math/math1014/index.html) and [MATH2023](academy/math/math2023/index.html) each have one continuous page. Edit the numbered Markdown files in the matching course directory under `_src/`. Each starts with one `##` chapter title and an introductory paragraph. Use `###` for searchable topics, GitHub-style tables and fenced blocks tagged `python`, `cpp`, `bash` or `makefile`. Keep literal tabs at the start of Makefile recipes. Only build trusted Markdown, as it can contain HTML.

For calculus, see the [MATH1013](_src/math1013/index.mjs), [MATH1014](_src/math1014/index.mjs) and [MATH2023](_src/math2023/index.mjs) manifests. With `math: true`, Pandoc converts `$...$` and `$$...$$` to native MathML at build time. Use plain text headings and `\vert` for absolute values inside tables. The Markdown download keeps the TeX source. The pages use local [STIX Two Math](https://github.com/google/fonts/tree/main/ofl/stixtwomath) in WOFF2 format under the [SIL Open Font License](assets/fonts/stix-two-math-OFL.txt). The interactive graphs in `assets/math1013.js`, `assets/math1014.js` and `assets/math2023.js` are optional enhancements.

Run the [regression tests](tests/README.md) after rebuilding. GitHub Actions also runs them on branch pushes and pull requests.

The order in each course’s `index.mjs` corresponds to `01.md`, `02.md` and so on. Each entry supplies a stable fragment ID, a compact navigation label and a source credit. Keep the ID when renaming a chapter so saved links still work. Optional demos attach by topic heading through the `demos` mapping. The `script` entry selects the file in `assets/`. COMP1021 uses `comp1021.js`, COMP2011 uses `demos.js` and COMP2012 uses `comp2012.js`. All three use `mountCourseDemo` from `assets/course.js`.

To add a similar course, make a new folder with its own manifest and notes, then import the entry into the relevant subject in `_src/content.mjs`. The builder creates the HTML, the combined Markdown download and the global search entries. For COMP2011 both files live in `academy/comp/comp2011/`. The root `.nojekyll` keeps GitHub Pages from processing the download as a page.

## Utilities indexes

Use `topic('React', 'react')` in a category’s list in `_src/content.mjs` to add an index entry with a title and an icon. These entries have `indexOnly: true`. Each renders as a label with a fragment ID on the category page. Search can link directly to that row without generating a separate page. For example, the two Next.js entries share the fragment `#next-js` under different categories.

To publish a topic as a page later, replace the entry in the same position with a page object such as `{ title: 'React', icon: 'react', html: '…' }` and rebuild. The directory and search links will point to the new page.

## Add courses and topics with HTML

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

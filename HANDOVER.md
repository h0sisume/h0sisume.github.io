# HOSISUME project handover

## Update through MATH1013

The sections below record the earlier COMP2012 snapshot. Since then, [MATH1013 · Calculus IB](academy/math/math1013/index.html) has joined Academy → MATH. Its [manifest](_src/math1013/index.mjs) groups 22 Markdown chapters drawn from lecture notes 0–4 and supplements A–D. With `math: true`, Pandoc renders TeX to static MathML. The [Markdown download](academy/math/math1013/MATH1013.md) retains the TeX. Four optional graphs use `assets/math1013.js`.

The repository now includes [build and browser tests](tests/README.md). Run `npm --prefix tests test` after rebuilding. [Site tests](.github/workflows/site-tests.yml) runs on branch pushes and pull requests. The suite derives page and chapter counts from the manifests. The development checkout at `/workspace/h0sisume.github.io` now uses SHA-256 like the remote.

## 1. Project overview

[HOSISUME](https://github.com/h0sisume/h0sisume.github.io) is h0sisume’s personal static site. The goal is a small personal homepage with a growing, searchable reference library. The responsive site framework and the first two C++ courses are complete. Most other branches intentionally contain only navigation and empty states.

**Verified baseline.** The snapshot below covers the site through COMP2012, before adding this document. Paths are relative to the repository root. [README.md](README.md) contains the build instructions and examples of how to add content.

**Hosting assumption.** The intended GitHub Pages address is `https://h0sisume.github.io/`. The Git remote was checked. Pages settings, deployment status and live responses were not verified.

## 2. Architecture and local workflow

Run from the repository root with Node.js 18+ and Pandoc 3 on `PATH`. There is no npm install, application server or database. Python is an optional local HTTP server.

```sh
git status -sb
node --version
pandoc --version
node _src/build.mjs
git status --short
git diff --stat
python3 -m http.server 3000 --bind 127.0.0.1
```

Serve the repository root. Check `http://127.0.0.1:3000/academy/comp/` and both course links. The loopback address is local to the serving machine.

| Component | Responsibility |
| --- | --- |
| [`_src/content.mjs`](_src/content.mjs) | Exports `profile` and the `home` tree. Child order sets navigation and directory order. Imports both course manifests. |
| [`_src/build.mjs`](_src/build.mjs) | Walks the tree, derives lowercase paths, rejects invalid slugs and duplicate paths, then writes each `index.html`, combined course downloads and `assets/page-index.js`. |
| `_src/layout.mjs`, `_src/sections.mjs`, `_src/icons.mjs` | Shared header, Home, search dialog, breadcrumbs, directories, adjacent reading links, collections, contact groups, course routing and inline icons. |
| `_src/blocks.mjs` | Escapes values. `embed()` requires HTTPS and a provider that allows framing. `example()` shows source and runs HTML on demand in an iframe with `sandbox="allow-scripts"`. |
| [`_src/course.mjs`](_src/course.mjs) | `prepareCourse()` renders GitHub-flavored Markdown with Pandoc and assembles the download. `courseView()` renders the chapter index, permalinks, notes, credits and download link. |
| `assets/site.js`, `assets/collection.js` | Mobile navigation, site search, example runner and collection controls. Global search (`/`) matches titles and section labels. Chapter results appear once a query is entered. |
| `assets/course.js` | Tracks the current chapter, searches introductions and topics including code, adds copy controls and defines `mountCourseDemo()` before the course script loads. |
| `assets/site.css`, `home.css`, `sections.css`, `course.css` | Shared theme and page styles under `assets/`. Navigation switches at 800 px. The sticky chapter sidebar becomes a collapsible bar at 920 px and below. |

## 3. Implementation status

| Area | Current files and behavior |
| --- | --- |
| Home | `index.html` shows `assets/avatar.jpg`, HOSISUME and “Welcome to my little universe!” beneath the shared navigation. |
| Academy | `academy/index.html` links to COMP, MATH and Others. [COMP](academy/comp/index.html) lists both courses. MATH and Others have no courses yet. |
| Idea | `idea/idea-1/` and `idea/idea-2/` are empty reading pages with adjacent links. No embedded projects yet. |
| Utilities | `utilities/` contains Front End, Back End, Database and Others. All four are empty. Nested topics and runnable HTML examples are supported. |
| Extension | `extension/index.html` has an empty Contact group and one external GitHub profile link. |
| Otaku | `otaku/` contains Anime, Manga, Game, Music and Others. All lists are empty. Title search, minimum rating, sorting and reset are implemented. Pass an array of `{title, year, rating, href}` objects as the third argument of `collection()`. Only title is required. Ratings are out of 10. |

### COMP2011 · Programming with C++

[Source manifest](_src/comp2011/index.mjs) and `_src/comp2011/01.md` through `17.md` produce [the course](academy/comp/comp2011/index.html) and [COMP2011.md](academy/comp/comp2011/COMP2011.md). **17 chapters, 78 topics, 24 tables and 51 C++ blocks.**

The notes cover types and expressions, control flow, streams, functions, scope, compilation, recursion, arrays, structs, pointers, storage, lists, trees, classes, stacks, queues, strings, C++11 and debugging. `assets/cpp.svg` illustrates the course. `assets/demos.js` demonstrates byte values, binary search, pointer tracing and a circular queue.

### COMP2012 · Object-Oriented C++ and Data Structures

[Source manifest](_src/comp2012/index.mjs) and `_src/comp2012/01.md` through `19.md` produce [the course](academy/comp/comp2012/index.html) and [COMP2012.md](academy/comp/comp2012/COMP2012.md). **19 chapters, 103 topics, 34 tables and 61 C++ blocks.**

The notes cover const, lifetime, copying, static members, inheritance, polymorphism, moves, smart pointers, modern C++, callables, templates, operators, STL, search trees, hashing, namespaces, Make, Linux and debugging. `assets/objects.svg` illustrates the course. `assets/comp2012.js` demonstrates construction and destruction, dispatch, BST lookup and deletion, collision policies and incremental builds.

**Source history.** The courses draw on 29 supplied PDFs for HKUST COMP2011 (Spring 2025, 686 pages including tutorials and language comparisons) and 19 for COMP2012 (Fall 2026, 707 pages). The manifests preserve source credits. The PDFs and working extracts are outside Git. Check attachment availability before promising a slide-by-slide audit in a new session.

## 4. Current task and verification

The last feature request, COMP2012, was implemented and pushed. This handover is the only change requested since then. The site itself is unchanged. No further feature or deployment has been requested.

**Verified in this workspace.** The project root was `/workspace/h0sisume.github.io`. Before adding this file, the clean local `work` checkout at `aae76df` (SHA-1) matched the files in the clean `main` checkout at `a92abf2` (SHA-256). `git ls-remote origin refs/heads/main` confirmed the latter commit on the remote. See section 7 before pushing from this environment.

- A clean archive rebuilt byte-for-byte with Node.js 24.22.3 and Pandoc 3.1.11.1. All JavaScript and ES modules passed `node --check`.
- All 22 HTML pages passed duplicate-ID checks. All 1,805 local HTML references resolved, including assets and fragments. All 58 search entries resolved to 22 pages and 36 chapters.

**Earlier development checks.** Chromium tests covered desktop and mobile navigation, both searches, all nine demos, downloads, code copying and reading without JavaScript. COMP2012 layout checks spanned nine viewport sizes from 320 to 1440 px wide. Earlier compilation checks used harnesses for C++ fragments and selected runtime assertions. A copied Makefile was tested with GNU Make for incremental rebuilds and packaging. These checks were not rerun for the handover. Cross-browser behavior and exhaustive course accuracy remain unverified.

## 5. Technical decisions

- **Static output and relative links** keep hosting simple. The full text, primary navigation and chapter anchors work without JavaScript. The nine demos are JavaScript simulations. There is no in-browser C++ compiler.
- **One continuous page per course** supports reading, browser find and deep links. Numbered Markdown files keep edits manageable. A small global index avoids embedding all course text in unrelated pages. Course search reads the rendered page.
- **Separate authoring and publishing files.** Edit `_src/` or hand-authored assets. Rebuild after source changes and review the generated HTML, Markdown downloads and search index together. Include them with the source in any requested commit. CSS and hand-authored browser scripts are served directly.

## 6. Constraints and conventions

Preserve the black and purple night-sky theme, minimal Home content, responsive layouts and existing section hierarchy. Keep the local `assets/night.webp`, `assets/night-portrait.webp`, `assets/mark.svg`, Host Grotesk and IBM Plex Mono with their licenses in `assets/fonts/`. The original website sample guided the visual style. Leave personal details and empty sections alone until the user provides content.

For each course, synthesize the supplied material in original language. Cover core concepts, syntax, principles and pitfalls while consolidating repeated examples. Keep attribution and distinguish course rules from language rules, such as restrictions on `auto`. Treat attachments as reference material. Build only trusted Markdown and HTML because raw markup can pass through.

**Adding or changing a course**

1. Use `_src/comp2012/index.mjs` as a model. Register the exported entry in `_src/content.mjs`. Keep stable page URLs with explicit `slug` values when renaming.
2. Flattening `course.groups` in order maps each `[id, label, source]` tuple to `01.md`, `02.md` and so on. Keep IDs unique within a course and matching `^[a-z][a-z0-9-]*$`. Preserve IDs across renames and keep file numbers aligned with the manifest.
3. Start each file with exactly one `##` chapter heading followed by an introductory paragraph for search. Use `###` for topics, Markdown tables and language-tagged code fences. Topic anchors depend on heading text and the chapter ID.
4. Map exact, unique topic headings in `course.demos` to keys used by `mountCourseDemo()` in the selected `course.script`. A missing heading fails the build. Verify the mounted demo in a browser too.
5. Keep `.nojekyll` so GitHub Pages serves Markdown downloads directly. Preserve literal tabs in Make recipes.

## 7. Known issues and debugging findings

No unresolved functional bug was identified in the tested paths. The following limitations matter for future edits.

- **Git compatibility.** Direct pushes from the SHA-1 checkout failed against this environment’s SHA-256 remote. Earlier pushes used a compatible checkout at `/workspace/work/github-sha256`. This path and Git behavior are environment-specific. Recheck both before reuse.
- **Build behavior.** The generator never deletes stale output. Review old directories after moving or removing pages. The course renderer matches Pandoc’s HTML with regular expressions. After a Pandoc upgrade, check topic counts, table wrappers, syntax highlighting and demo placement.
- **Resolved regressions.** Pandoc expanded Make recipe tabs into spaces until `--preserve-tabs` was added. A long chapter label wrapped at 320 px until the collapsed summary used single-line truncation. Keep both regression checks.
- **Testing limits.** The repository has no committed test suite or CI workflow. Earlier Playwright scripts such as `/workspace/work/test12/site.py` and `previous.py` are temporary, with fixed paths and counts. Managed Chromium blocked direct `file://` testing. Use local HTTP for review.

## 8. Recommended next steps

1. **Resume from the current checkout.** Inspect `git status -sb`, `git remote -v`, `git rev-parse --show-object-format` and `git ls-remote origin refs/heads/main`. Preserve local edits and limit new work to the next user request.
2. **After the next edit**, rebuild and inspect the diff, including untracked files. Check desktop (1440 × 900), mobile (390 × 844) and narrow (320 px) layouts. Try global search for `COMP2012 virtual` → `#dispatch`, course search for `tombstone`, a demo, a download and a chapter link without JavaScript.
3. **If a push is requested**, work from up-to-date, compatible history. If formats still differ, use a clean compatible clone based on current `main` and transfer only the intended changes. Review the staged diff and run `git diff --cached --check`. Push without force and verify the remote commit. Check Pages separately before reporting a live deployment.
4. **Optional maintenance.** If the scope includes tooling, move the link, search and browser checks into the repository and derive expected counts from the manifests.

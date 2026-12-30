# HOSISUME · Handover for the next development session

Use this file to resume work on [h0sisume.github.io](https://github.com/h0sisume/h0sisume.github.io). [README.md](README.md) is the public introduction and contributor guide. [tests/README.md](tests/README.md) covers test setup. This file records the design decisions, exceptions and verification steps that are easy to lose between conversations.

**Jump to** [standing decisions](#decisions-to-carry-forward) · [page inventory](#site-inventory) · [file ownership](#implementation-map) · [design](#visual-system) · [course workflow](#adding-or-changing-a-course) · [references](#private-course-references) · [tests](#verification) · [GitHub](#github-and-deployment) · [checkpoint](#finishing-or-pausing)

## Start here

1. Read the latest request and identify what should change, what should stay as it is, and whether the user wants local work, a commit, or publication. A later explicit instruction can change the defaults below. A constraint for one task, such as doing an independent audit without opening summary documents, applies to that task.
2. From the repository root, check `git status --short --branch`, `git rev-parse --short HEAD` and the relevant diffs. Inspect untracked paths too. Preserve work already in progress. A large set of modified course files and new assets may be one pending implementation.
3. Check the owning files in the [implementation map](#implementation-map). Treat the inventory below as a snapshot. Distinguish the checkout, local commits, the remote branch and the live [GitHub Pages site](https://h0sisume.github.io/). Verify the particular state you report.
4. For a substantial change, plan the source edits, generated output, tests and documentation together. See [course changes](#adding-or-changing-a-course), [verification](#verification) and [finishing-or-pausing](#finishing-or-pausing).

The visual refresh, earlier course expansion, credit removal and expanded tests are in `d39bd3f`. MATH2043 is in `05fce89` and MATH3043 in `2719465`. The COMP3111 work started from that revision on `main` and adds Software Engineering, five demos, a branch-and-merge illustration, a Markdown download, search entries, tests and documentation. Check Git for the current commit and publication status. The original private reference export still corresponds to `790694d`.

The COMP3111 implementation passed all 21 build checks and 168 local browser tests (84 each in Edge and Chromium). The clean build matched byte for byte. The reader preserves 103 MathML annotations and ten code and diagram blocks. Separate local checks ran the Java examples together in a small harness and exercised all five demos from a local file in Edge with emulated touch. No physical phone or branded Google Chrome was tested.

**Pending follow-up** — The owner plans to process acknowledgements centrally. Preserve the [private course references](#private-course-references) outside the repository and flag the MATH2023 license wording when preparing publication.

## Decisions to carry forward

| When | How to proceed |
| --- | --- |
| A prompt introduces or revises a rule for future implementation | Record the rule in `HANDOVER.md` during the same session, even for a small task. State when it applies and preserve any exceptions. Update the existing entry if the rule changes. Keep one-time instructions scoped to their task. |
| Any site change | Keep the site static and publishable from the repository root on GitHub Pages. Support opening a local copy directly. Preserve the five sections in Japanese vowel order, the existing personal identity, offline reading and ordinary links. |
| Browser or layout work | Target Edge and Chrome on desktop and phones. Improve compatibility incrementally. Check touch and keyboard use, narrow screens and reduced motion. State which browsers and devices were actually exercised. |
| Adding or expanding a course | Write original explanations. Include several worked examples and several interactive demos where learners are likely to get stuck. Keep intentional overlap with other courses. Record provenance privately and keep it out of course pages, downloads and manifests. |
| Working from existing notes | Start with the local course and examples when extending them. Consult original files if the task needs them. A new course based on supplied materials or a source audit may require them from the outset. |
| UI and icon work | Follow the [visual system](#visual-system). Favour conceptual, minimal, geometric graphic design. Preserve the sparse purple and black composition and give each course one recognisable visual idea. |
| Main implementation | Update the relevant tests, [README.md](README.md) and this handover in the same work. Update the testing guide when commands or coverage change. A small fix can defer unrelated documentation or broad test work. Still verify the affected behaviour. |
| Test development | Prefer fast, deterministic checks of behaviour, rendering, accessibility and file integrity. A content audit is separate. Avoid repeated expensive page loads, arbitrary sleeps and tests tied to every sentence. |
| Complex work | The owner welcomes optional multi-agent work and useful, reliable skills when available. Check that the current session allows them. Split independent tasks by file ownership, integrate centrally and verify the combined result. |
| Installing tools on the owner’s PC | Reuse installed tools. Keep additional tools, downloads and browser caches in `D:\-A-Program\CodexTools`. Prefer the installed Edge. Avoid adding a browser unless genuinely necessary. The project’s locked test dependencies belong under `tests/`. |
| Repeated local test failure | If local testing stays blocked after diagnosis, the owner allows a direct push for workflow verification. Follow [GitHub and deployment](#github-and-deployment). Ordinary successful local work does not call for an automatic push. |
| Long sessions or limited context | Finish work in verifiable units. Keep a short accurate checkpoint, reserve time for integration and record what remains before the session runs out. |

## Site inventory

The owner uses **A · I · U · E · O** (あ・い・う・え・お) to organise university learning, little projects, technology stacks, related links and personal collections. Keep that order in navigation and in [the content tree](_src/content.mjs). Empty states are intentional. Use fixtures for testing instead of inventing personal content.

| Area | HTML pages | Current content and routes |
| --- | ---: | --- |
| [Home](index.html) | 1 | Giraffe portrait, orbit, HOSISUME heading and “Welcome to my little universe!” with the shared navigation, search and GitHub profile. |
| [Academy](academy/index.html) | 18 | The landing page, three subject directories and 14 substantive course readers. [COMP](academy/comp/index.html) and [MATH](academy/math/index.html) have seven courses each. [Others](academy/others/index.html) is empty. |
| [Idea](idea/index.html) | 3 | Directory plus [Idea 1](idea/idea-1/index.html) and [Idea 2](idea/idea-2/index.html). Both are empty reading pages with adjacent-page navigation. The embed and runnable example helpers are available. No projects have been published here. |
| [Utilities](utilities/index.html) | 5 | Landing page and four category indexes. There are 16 searchable rows, each with a fragment on its category page. There are no individual technology guides yet. |
| [Extension](extension/index.html) | 1 | The Contact group is empty. External links contains the owner's GitHub profile. |
| [Otaku](otaku/index.html) | 6 | Directory and five empty lists under `anime/`, `manga/`, `game/`, `music/` and `others/`. Search, minimum rating, sorting and reset are implemented. |

The site has **34 HTML pages, 14 Markdown downloads, 328 chapters, 1,176 topic headings and 61 interactive demos**. The global index has **378 destinations** (34 pages + 16 Utilities rows + 328 chapters). The 1,176 topics are searchable within their respective courses. They do not each add a global entry or HTML page.

### Academy

Each course code links to its authoring manifest. The columns count numbered files, `###` topics and demo mappings. All fourteen courses have substantive text, worked material, interactive demonstrations and downloads.

| Course | Chapters | Topics | Demos | Scope and interactive examples |
| --- | ---: | ---: | ---: | --- |
| [COMP1021](_src/comp1021/index.mjs) | 12 | 43 | 5 | Python basics, dictionaries, turtle graphics, files, states and classes. Colour cycles, RGB bounds, record parsing, state transitions and nested loops. |
| [COMP2011](_src/comp2011/index.mjs) | 17 | 78 | 4 | C++ types, control flow, recursion, memory, data structures and debugging. Byte values, binary search, pointers and a circular queue. |
| [COMP2012](_src/comp2012/index.mjs) | 19 | 103 | 5 | Object lifetime, inheritance, modern C++, templates, STL, trees, hashing and build tools. Construction order, dispatch, BST operations, collisions and incremental builds. |
| [COMP2211](_src/comp2211/index.mjs) | 14 | 50 | 4 | Learning, evaluation, probability, neural networks, vision, game search and responsible AI. Nearest-neighbour voting, K-means, Sobel filters and alpha-beta pruning. |
| [COMP2611](_src/comp2611/index.mjs) | 22 | 41 | 4 | Digital logic, number representations, MIPS, datapaths, pipelines and memory. Overflow, byte order, load stalls and cache conflicts. |
| [COMP2711](_src/comp2711/index.mjs) | 19 | 56 | 4 | Logic, sets, number theory, analysis of algorithms, proofs, counting, probability and graphs. Implication, Pascal’s triangle, inclusion-exclusion and breadth-first search. |
| [COMP3111](_src/comp3111/index.mjs) | 30 | 116 | 5 | Software processes, UML, requirements, design, patterns, implementation, testing, quality and project management. Multiplicity, state transitions, branch coverage, function points and critical paths. |
| [MATH1013](_src/math1013/index.mjs) | 22 | 105 | 4 | Calculus IB, from proof and limits to derivatives, applications and antiderivatives. Epsilon-delta bounds, secants, Newton iteration and curve sketching. |
| [MATH1014](_src/math1014/index.mjs) | 32 | 132 | 4 | Calculus II, integration, curves, series and approximation. Quadrature, a limaçon, Taylor polynomials and Fourier harmonics. |
| [MATH2023](_src/math2023/index.mjs) | 24 | 95 | 4 | Multivariable calculus, gradients, multiple integrals, vector fields and boundary theorems. Level sets, directional derivatives, changing integration order and circulation. |
| [MATH2043](_src/math2043/index.mjs) | 42 | 151 | 5 | Mathematical analysis from sequences through integration, uniform convergence, Euclidean topology, exterior algebra and multivariable differentiation. Tail cutoffs, Darboux sums, powers, path limits and constrained extrema. |
| [MATH2121](_src/math2121/index.mjs) | 24 | 52 | 4 | Linear systems, vector spaces, projections, decompositions and spectral theory. Rank, least squares, oriented area and eigenvectors. |
| [MATH2421](_src/math2421/index.mjs) | 24 | 54 | 4 | Probability models, distributions, expectation, inequalities and limit laws. Bayes’ rule, waiting times, dice sums and concentration of sample means. |
| [MATH3043](_src/math3043/index.mjs) | 27 | 100 | 5 | Real analysis from measure and Lebesgue integration to products, densities, function spaces and change of variables. Cantor stages, horizontal bands, shrinking spikes, sections and local averages. |

The expansion in `d39bd3f` added 27 worked topics and 20 demos across COMP2211, COMP2611, COMP2711, MATH2121 and MATH2421. MATH2043 follows MATH2023 in the directory. Its [first chapter](_src/math2043/01.md) gives the eight groups and chapter ranges for offline readers. Keep that table aligned with the manifest when reorganising material. Four or five demos per current course illustrate the intended depth. Choose future examples according to the material.

### Utilities and the other sections

Keep these rows in their current order until the owner requests a change.

| Category | Ordered entries |
| --- | --- |
| [Front End](utilities/front-end/index.html) | HTML&CSS, JavaScript, React, Next.js, Vue.js |
| [Back End](utilities/back-end/index.html) | Next.js, Spring, Node.js |
| [Database](utilities/database/index.html) | PostgreSQL, Redis, Prisma |
| [Other](utilities/others/index.html) | TypeScript, Vercel, Git, Docker, Android |

- `topic(title, icon)` sets `indexOnly: true`. The two Next.js entries intentionally share `#next-js` under different paths. The singular **Other** retains the plural `others/` slug. To turn a row into a page, replace it in place with a regular page object, consider old fragment links, rebuild, and update the row, route and search expectations in [site.spec.mjs](tests/site.spec.mjs).
- For Idea, supply trusted `html`. The order of ordinary sibling pages controls previous and next links. `embed()` accepts HTTPS URLs that the provider permits framing. `example()` shows escaped source and starts a sandboxed frame on request. Preserve the body initialisation for snippets beginning with `<script>`.
- For Extension, edit the appropriate `groups[].links` with `title`, `href` and optionally `icon`. Publish only contact information the owner intends to make public.
- For Otaku, the third argument to `collection(title, icon, works)` is an ordered list. Each work needs `title` and can include `year`, `rating` out of 10 and `href`. Preserve input order on reset, numeric title sorting and missing dates or ratings after known values when sorting by that field.

## Implementation map

### Stack and file ownership

The site ships static HTML5, CSS, hand-written JavaScript, SVG, WOFF2 fonts and native MathML. There is no application server, client framework, database, bundler or runtime package install. External links and any future remote embeds need a connection. The local site and course materials are self-contained.

| Location | Responsibility |
| --- | --- |
| [`_src/content.mjs`](_src/content.mjs) | Authored `profile` and ordered `home` tree, section helpers and course imports. This is the starting point for navigation, titles, new pages and registration. |
| [`_src/build.mjs`](_src/build.mjs) | Walks the tree, derives paths, roots and ancestors, rejects invalid slugs or duplicate destinations, renders pages and writes the global index. |
| [`_src/layout.mjs`](_src/layout.mjs) | Document shell, Home, skip link, navigation, active section, search dialog and conditional asset loading. |
| [`_src/sections.mjs`](_src/sections.mjs) | Breadcrumbs, course routing, directories, reading pages, adjacent links, link groups and collections. |
| [`_src/icons.mjs`](_src/icons.mjs) and [`_src/blocks.mjs`](_src/blocks.mjs) | Inline interface icons, HTML escaping, external embeds and runnable snippets. |
| `_src/<lowercase-code>/` | One folder per course listed above. `index.mjs` exports the manifest. `01.md`, `02.md`, … supply the ordered chapters. |
| [`_src/course.mjs`](_src/course.mjs) | `prepareCourse()` validates and renders chapters and assembles the download. `courseView()` creates the header, sidebar, articles, permalinks and back-to-top links. |
| [`assets/site.js`](assets/site.js), [`course.js`](assets/course.js), [`collection.js`](assets/collection.js) | Menu, global search and snippet runner, course search and demo helpers, and collection filtering and sorting respectively. |
| [`assets/`](assets/) and [`assets/fonts/`](assets/fonts/) | Hand-authored CSS, scripts, SVGs, avatar and local fonts with their OFL license files. [`page-index.js`](assets/page-index.js) is generated. |
| `index.html`, `academy/`, `idea/`, `utilities/`, `extension/`, `otaku/` | Generated output tracked in Git. The page hierarchy mirrors the tree above. Each course folder contains `index.html` and `<CODE>.md`, e.g. [COMP2711 HTML](academy/comp/comp2711/index.html) and [Markdown](academy/comp/comp2711/COMP2711.md). |
| [`.nojekyll`](.nojekyll) and [`.gitattributes`](.gitattributes) | Let Pages serve Markdown directly. Enforce LF for generated HTML, course downloads and the search index across platforms. |
| [`tests/`](tests/) and [`.github/workflows/`](.github/workflows/) | Isolated test package, fixtures, browser and build checks, and the Site tests workflow. The local `tests/node_modules/`, `tests/test-results/` and `tests/playwright-report/` directories are ignored. |

### Build flow

Run `node _src/build.mjs` at the root after changing `_src/`. A child normally becomes a lowercase hyphenated directory with its own `index.html`. Set a stable explicit `slug` before renaming a title or using a non-Latin title. An index-only child receives a fragment on its parent. Relative paths keep both `file:` and static hosting viable. The builder never deletes stale output. Check old paths after moves and review removals individually. Edit sources, rebuild and include all affected generated files together. Direct edits to served CSS, SVG or hand-written browser JS take effect without rebuilding.

The Node.js ES modules use built-ins and invoke Pandoc for each chapter. Conversion runs in batches of four within a course, preserving manifest order and normalising newlines. Pandoc reads GitHub-flavoured Markdown and emits HTML5 sections with a chapter ID prefix. The renderer rewrites its section and table markup, preserves literal tabs and normalises selected MathML operator tags across Pandoc packages. Changes to Pandoc output can break these transformations. Compare actual HTML, topic IDs, demo placement, table wrappers, code and formulas before changing the parser or its version.

### Search and progressive enhancement

The static document contains the reading text, links, chapter list, downloads and examples. Keep them useful without scripts. The deferred scripts add the following behaviour.

- `page-index.js` loads before `site.js`. Global search opens with `/` and matches words in page titles, subtitles and section names. Chapter and Utilities fragment results appear after typing. Check keyboard navigation, focus return and Escape.
- `course.js` loads before the selected course script. It tracks the active chapter, filters chapter and topic text including code, and adds Copy buttons. Clipboard failure selects the sample for manual copying. Shared `searchKey()` handles accents, apostrophes within words and dash variants. Preserve search through ordinary fragment links.
- The course demos simulate ideas in JavaScript. They do not run Python or C++ on the visitor’s computer. Keep Idea’s explicit **Run example** behaviour separate.

### Coding conventions

Follow nearby code. Use small ES modules for authoring and tests, focused functions, two-space indentation, single-quoted JavaScript strings where practical, semicolons in code and template literals for HTML. Keep browser scripts dependency-free and scoped, usually in immediately invoked functions. Use named shared helpers where different courses need the same behaviour. Reuse CSS variables and existing page-specific stylesheets. Escape dynamic values with `escapeHTML()` or assign `textContent`. Only compile trusted Markdown and HTML because raw markup can pass through.

## Visual system

- **Art direction.** Conceptual, minimal and geometric, with a constructivist influence. Use a few strong shapes, generous empty space, crisp edges and restrained stars. [orbit-west.svg](assets/orbit-west.svg) and [orbit-east.svg](assets/orbit-east.svg) sit over dark gradients. Keep the centre clear for the portrait and heading. Interior pages reduce the background opacity. `night.webp` and `night-portrait.webp` are unused legacy landscapes.
- **Identity.** Preserve [mark.svg](assets/mark.svg), [avatar.jpg](assets/avatar.jpg), the orbit and sparse greeting. [site.css](assets/site.css) owns the dark theme, header, search and focus states. [home.css](assets/home.css) owns the portrait, cursor and subtle twinkle. Respect reduced-motion settings.
- **Type and colour.** Use local Host Grotesk for text and headings, IBM Plex Mono for code, numbers and secondary labels, and STIX Two Math for formulas. The base is `#090613`, surfaces `#100d1b`, text `#faf9ff`, muted text `#cdc6da`, lavender `#c7a2ff` and violet `#b589ff`. Reuse the tokens in `:root`. Keep thin borders, visible focus and readable contrast.
- **Course illustrations.** Use local SVGs with `viewBox="0 0 390 236"` and a descriptive `<title>`. Choose one idea readable at phone size, e.g. [a neural network](assets/ai.svg), [a transformed square](assets/linear-algebra.svg) or [a distribution](assets/probability.svg). Keep the whole silhouette visible, with few colours and no tiny annotations. The reader header treats the image as decorative alongside the course title. Directory icons come from `_src/icons.mjs`.
- **Layout.** [sections.css](assets/sections.css) styles breadcrumbs, bordered directory rows, articles and collection controls. [course.css](assets/course.css) owns the two-column reader, sidebar and shared labs. [math.css](assets/math.css) handles formulas and plots. Let long code, tables and equations scroll locally. Avoid horizontal scrolling of the page.
- **Breakpoints.** At 800 px and below the enhanced header uses a menu. At 920 px and below the sticky chapter sidebar becomes a collapsible bar. Keep JS media queries and CSS in sync. Chapter numbers stay on one baseline in a non-shrinking, no-wrap column at least `2ch` wide. Allow the full label to wrap in the list. Ellipsise only the active label on the closed bar. Preserve the scroll offsets so target headings remain visible.

## Adding or changing a course

1. **Choose a model.** See [COMP2211](_src/comp2211/index.mjs) for maths and custom lab styles, [COMP2711](_src/comp2711/index.mjs) for a step-by-step graph, or [MATH2121](_src/math2121/index.mjs) for slider plots. Register the new export in the right subject in `_src/content.mjs`. Keep the code as `title` and the descriptive name as `subtitle`.
2. **Map chapters.** Set `course.directory` to `new URL('./', import.meta.url)`. Flatten `course.groups` in order. Each `[groupName, items]` contains entries of exactly `[id, label]`. The first entry maps to `01.md`, the next to `02.md` and so on across groups. Use unique IDs matching `^[a-z][a-z0-9-]*$` and compact labels. Preserve the ID when renaming a chapter. Recheck the file mapping after inserting or moving one.
3. **Write for independent reading.** Begin each file with exactly one `##` title immediately followed by an introductory paragraph. Use plain-text `###` headings for searchable topics. Pandoc derives their fragments from the chapter ID and heading. Renaming a heading can break existing links even if the chapter ID survives. Compare old and new anchors when reorganising material.
4. **Explain hard steps.** Cover core ideas, reasoning, syntax, assumptions, pitfalls and appropriate proofs. Distinguish exercise conventions from general language or mathematical rules. Give concrete inputs, intermediate steps, a result and an interpretation. Consolidate repetition within a course where useful. Preserve overlapping material across courses so each remains self-contained.
5. **Preserve notation.** Use GitHub-style tables and fenced samples such as `python`, `cpp`, `bash` and `makefile`. Keep Python indentation, literal escapes and real tabs in Make recipes. For formulas use `math: true`, `$...$` and `$$...$$`. Use `\vert` for absolute values inside tables. Pandoc emits MathML with TeX annotations and fails on math warnings. Put dollar-prefixed code such as MIPS registers inside code spans. The downloadable notes retain the TeX.
6. **Add several demos.** Pair each with an independently understandable static example. Set `illustration`, `script` and any optional `style` to filenames in `assets/`. Map each exact, unique topic heading to a stable demo key in `course.demos`. Choose a key that is unique across the shared test scenario map. Check the rendered heading if markup or punctuation prevents a match. A missing target fails the build.
7. **Test and document.** Add the interaction under the same key in the demo scenarios. Verify the course directory, global and in-course search, anchors, download, phone layout, examples without JS and interactive results. Rebuild, check the inventory and update both root documents for a substantial change.

### Choosing demo helpers

| Helper in [course.js](assets/course.js) | Use and examples |
| --- | --- |
| `mountCourseDemo(id, title, body)` | Creates a named group, cells, live output and controls. Use for custom sequences such as the [BFS queue](assets/comp2711.js). Handle stepping, boundaries and reset explicitly. |
| `mountExperiment(id, title, hint, controls, draw)` | Adds inputs and selects with a shared redraw and reset path. See [COMP2211](assets/comp2211.js) and [COMP2611](assets/comp2611.js). |
| `mountSliderPlot(id, title, hint, sliders, draw)` | Supplies numeric slider values. Draw into the cells and return a readable result. See [MATH2121](assets/math2121.js) and [MATH2421](assets/math2421.js). |

Keep controls labelled and operable with keyboard and touch. Show the numerical or textual result in the live output so colour is never the sole cue. Test a meaningful change, an edge case and reset where applicable. Course scripts normally use the lowercase code. **COMP2011 uses [demos.js](assets/demos.js)**. [comp-labs.css](assets/comp-labs.css) is shared by COMP2211, COMP2611 and COMP3111. [comp2711.css](assets/comp2711.css) handles the discrete maths diagrams.

### Private course references

The owner will process credits centrally later. Keep citations, slide numbers, instructors, term metadata, source paths and license notes in the private archive. Leave course identifiers and academic content in place. Keep PDFs, working extracts and the archive outside the published tree. Preserve the separate bundled font licenses.

- Original materials on this PC are under `D:\-A-Academy\-A-Course`, often `<subject>\<CODE>\lecture\`. Check availability when needed. Builds and tests need none of them.
- The original `course-sources-790694d.json` records 11 courses and 229 chapter references. The MATH2043 and MATH3043 merges added 42 and 27 references. The latest `course-sources-2026-12-30-comp3111.json` preserves those entries and adds 30 references for COMP3111, giving 14 courses and 328 chapters. The commands locate each version without storing a session identifier in this repository.

```powershell
Get-ChildItem -Path "$HOME\.codex\visualizations\2026\12\30\*\course-sources-2026-12-30-comp3111.json" -File
Get-ChildItem -Path "$HOME\.codex\visualizations\2026\12\30\*\course-sources-2026-12-30-math3043.json" -File
Get-ChildItem -Path "$HOME\.codex\visualizations\2026\12\30\*\course-sources-2026-12-30-math2043.json" -File
Get-ChildItem -Path "$HOME\.codex\visualizations\2026\12\28\*\course-sources-790694d.json" -File
```

- Preserve the original export and its `commit` field. When adding material, work from the latest private copy and save a merged, versioned JSON file outside Git. Keep `courses[]` records with `title`, `attribution` and `chapters[]`. Each chapter has `file`, `id`, `label`, `reference` and an optional `inline` array. Match on course and stable chapter ID. Record any source URLs, page ranges, author and license details actually available. Preserve older entries, validate the JSON and give the owner the new path. Update the private-file locator here without publishing the references.
- If the archive is inaccessible in a fresh session, check for a newer location from the owner. A checkout with history can recover the initial credits from the manifests, numbered chapters and downloads at `790694d` using `git show`. Keep any new entries separately for merging if necessary. Never invent missing sources.
- **Pending MATH2023 review.** The earlier handover reported that the source named CC BY-NC 4.0 but linked to CC BY-NC-SA 4.0. The archived notice in chapter 24 includes the original link. Bring both to the owner’s attention for the centralized credits before publishing. Avoid silently resolving the discrepancy or dropping the notice.

### Details worth preserving during edits

- [COMP1021 chapter 04](_src/comp1021/04.md) distinguishes a four-year shortcut from the full Gregorian rule. [Chapter 09](_src/comp1021/09.md) validates a saved puzzle before moving pieces. The turtle programs require desktop Python with Tk.
- [COMP2211 chapter 10](_src/comp2211/10.md) specifies whether gamma is the exponent or its reciprocal.
- [COMP3111 chapter 01](_src/comp3111/01.md) maps the nine groups. Keep the camera-loan rules in [05](_src/comp3111/05.md) and [09](_src/comp3111/09.md) consistent with the tests and [five demos](assets/comp3111.js) in chapters 05, 14, 23, 29 and 30. In [chapter 23](_src/comp3111/23.md) the Java fee calculation is correct. The demo deliberately replaces addition with assignment to show how two tests can cover every branch and still miss a fault. The example has three independent paths and four feasible paths.
- [MATH1014 chapter 05](_src/math1014/05.md) counts total subintervals. Seven meets the sharper bound in the Gaussian example, but Simpson’s rule needs an even count, so it uses eight.
- [MATH2023 chapter 18](_src/math2023/18.md) splits the height range wherever the squared radius would be negative. [Chapter 24](_src/math2023/24.md) distinguishes the normal on a replacement disk from the outward normal on a closing disk.
- [MATH2043 chapter 22](_src/math2043/22.md) distinguishes the unattained supremum error on the full interval from the attained maximum on a shorter interval. [Chapter 37](_src/math2043/37.md) explains the local rank condition for parametrized patches. [Chapter 40](_src/math2043/40.md) checks the degenerate constrained extremum separately. The five [analysis demos](assets/math2043.js) use the shared slider and plot styles.
- [MATH3043 chapter 01](_src/math3043/01.md) maps the four parts to the 27 numbered chapters. [Chapter 07](_src/math3043/07.md) distinguishes integration by finite windows from the simple-function definition outside semifinite spaces. [Chapters 13](_src/math3043/13.md) and [14](_src/math3043/14.md) distinguish section measurability, the completed product and the hypotheses for computing its mass by integration. The [five plots](assets/math3043.js) use static examples in the same topics.

## Verification

### Tools and commands

Use the repository root. The Windows checkout used Node.js **24.24.0**, npm **11.21.3** and Pandoc **3.1.11.1**. CI uses Node **24** and the same Pandoc version. The [test package](tests/package.json) pins **@playwright/test 1.62.1** through its [lockfile](tests/package-lock.json). The build and Node’s built-in test runner need no npm installation.

```sh
node --version
pandoc --version
node _src/build.mjs
npm --prefix tests run test:build
git diff --check
git status --short
```

Skip regeneration for documentation-only work. The build check generates a temporary copy independently. If a user explicitly prohibits opening a document, check whether tests read it. In particular, `test:build` normally parses this file. For that specific restriction use `node --test --test-skip-pattern="^local file links in " tests/build.test.mjs` and report the omission. Restore the complete checks when the restriction ends.

On a fresh checkout use `npm --prefix tests ci` for the locked browser package. Prefer the installed Edge channel locally. A focused run can select a course or feature with the test title.

```sh
npm --prefix tests run test:browser -- --project=edge --grep="COMP2711"
npm --prefix tests run test:browser -- --project=edge --fully-parallel --workers=2
```

For both projects, reuse the existing Playwright cache on this PC if present. Set this variable for the current PowerShell process. On another machine use that machine’s existing cache. A missing shell alone does not require a new desktop browser.

```powershell
$env:PLAYWRIGHT_BROWSERS_PATH = 'D:\-A-Program\CodexTools\ms-playwright'
npm --prefix tests run test:browser -- --project=edge --project=chromium --fully-parallel --workers=2
```

`npm --prefix tests test` runs the build checks followed by both configured browsers. The [Playwright config](tests/playwright.config.mjs) uses the installed Microsoft Edge channel and Playwright Chromium. The Chromium project uses the Desktop Chrome device profile. Report Chromium and emulated touch accurately. Branded Google Chrome and physical phones require separate verification.

### What is covered

| File | Checks |
| --- | --- |
| [site.mjs](tests/site.mjs) | Derives page, destination, course and chapter expectations from authoring files independently of the generated pages. |
| [build.test.mjs](tests/build.test.mjs) | Script syntax, byte-for-byte clean build, stale or missing output, `.nojekyll`, local CSS resources, manifests, source-credit regressions, embed and snippet markup, handover file links, global index, chapter numbering and unique demo targets. |
| [browser.mjs](tests/browser.mjs) | Serves the checkout on a temporary loopback port, blocks off-site requests on the fixture page and surfaces script and local HTTP failures. No running server or original PDFs are required. |
| [site.spec.mjs](tests/site.spec.mjs) | All pages, local links and fragments, IDs, images, headings, named controls, active navigation, searches, Utilities rows, exact downloads, clipboard behaviour, sidebar layout and static reading. Compares Python text, C++ block counts, Make tabs and ordered MathML annotations with source. |
| [sections.spec.mjs](tests/sections.spec.mjs) | Keyboard, focus, skip link, reduced motion, touch navigation and rotation, Idea pagination and runnable frame, Extension, empty and populated Otaku fixtures, reset and no-JS reading. Also opens a local file with clipboard access unavailable. |
| [demos.spec.mjs](tests/demos.spec.mjs), [comp-labs.mjs](tests/comp-labs.mjs), [math-labs.mjs](tests/math-labs.mjs) | One browser test per course with a named step for each demo. Verifies the mount, heading, accessible name, live output and interactions. Checks reset behaviour where applicable. The main scenario map merges the two helper modules. |

The suite defines **21 build checks and 84 browser tests per project**, including all 61 demos as steps. The two configured browsers together run 168 tests. These checks cover presentation and interactions. They do not certify the correctness or completeness of the academic material, external websites or all browser and device combinations.

### Fast checks while editing

Use focused tests first, then the relevant full suites for a main implementation. Reuse a single course load for multiple demo steps and layout widths. Include failure cases and useful expected outcomes without reproducing the implementation in the assertion. Keep test data for unfinished sections out of production. Check an actual page after visual changes.

- Exercise 1440 × 900, 390 × 844 and 320 px wide. Include 920 and 921 px for the reader transition. Test both directions, long titles, touch and keyboard. Check the header around 800 px.
- Try `COMP1021 state diagrams` → `#states`, `MATH1014 Fourier coefficients` → `#fourier` and `MATH2023 Green` → `#green` globally. Inside a course try `tombstone` in COMP2012, `AMAT` in COMP2611 or `shortest route with a queue` in COMP2711. Check the demo, chapter link, download and static text.
- To refresh counts, run the following from the root. Count topics from actual `###` lines. The destinations array includes Utilities rows. The build adds chapters separately.

```sh
node --input-type=module -e "
import { courses, pages, destinations } from './tests/site.mjs';
const rows = courses.map(c => ({
  course: c.title,
  chapters: c.chapters.length,
  topics: c.chapters.reduce((n, ch) => n + (ch.markdown.match(/^### /gm) ?? []).length, 0),
  demos: Object.keys(c.demos).length,
}));
const sum = key => rows.reduce((n, row) => n + row[key], 0);
console.table(rows);
console.log({
  pages: pages.length, courses: courses.length, chapters: sum('chapters'),
  topics: sum('topics'), demos: sum('demos'),
  utilities: destinations.length - pages.length, index: destinations.length + sum('chapters'),
});
"
npm --prefix tests run test:browser -- --list
```

### GitHub and deployment

[Site tests](.github/workflows/site-tests.yml) runs on branch pushes, pull requests and manual dispatch. Build, Edge and Chromium run concurrently on Ubuntu 24.04. Each browser job uses two workers and the checked-in output. CI reuses Edge when available and installs only the Chromium headless shell for that project. The browser matrix keeps running if one browser fails. Superseded runs for the same branch or pull request are cancelled. Failure artifacts are retained for seven days. The workflow is read-only. GitHub Pages deployment is separate.

1. Diagnose failures first. Check the working tree, Pandoc version, output line endings, available Edge channel and local browser cache. A blocked loopback connection can prevent the test browser from reaching the server. Resolve local permissions through the normal approval process where possible. A reproducible assertion failure needs investigation.
2. Push when the user requests it or when persistent local testing problems warrant the owner’s CI fallback. Respect narrower instructions for the current task. Check the intended remote, branch and history, review generated and untracked files, stage only the intended changes and run `git diff --cached --check`. Keep private reference files out. A push to the Pages branch can also publish the site.
3. This repository uses SHA-256 Git objects. Verify with `git rev-parse --show-object-format`. Keep the compatible checkout v6 action and full verified action pins. Use compatible history and a normal push. If Git appears stuck, check for a GitHub Desktop account chooser. **Promptly remind the owner to select the appropriate account** when selection is needed.
4. Verify the remote commit and the Build, Edge and Chromium jobs for the intended revision. Check Pages separately before reporting a live deployment. If the owner only asked for a documentation commit or explicitly waived workflow checks, follow that scope.

## Finishing or pausing

- For major changes, reconcile the inventory, examples, commands, design notes and test descriptions in both root documents with the actual tree. Refresh the checkpoint and remove obsolete advice. Keep public documentation focused on readers.
- Review source and generated diffs together. Check untracked files, local links and whitespace. Include new assets and helpers when committing. Avoid unrelated cleanup or changing personal content. Never discard prior work simply because the session changed.
- If context or time is running low, save completed work in the workspace. Leave a brief checkpoint in the conversation or, when in scope, here. Include the goal, active constraints, base and branch, changed paths, whether generated output is current, checks run and results, unresolved issues, next concrete action, and commit or deployment status. Record where the private archive can be found without pasting its contents.
- At completion, report what changed, what actually passed, any skipped checks or untested environments and whether changes remain local. Do not claim publication from a clean build or a passing test job alone.

# HOSISUME · Handover for the next development session

Use this file to resume work on [h0sisume.github.io](https://github.com/h0sisume/h0sisume.github.io). [README.md](README.md) is the public introduction and contributor guide. [tests/README.md](tests/README.md) covers test setup. This file records the design decisions, exceptions and verification **steps** that are easy to lose between conversations.

**Jump to** [current checkpoint](#current-checkpoint) · [open items](#open-items-and-next-step) · [implementation history](#implementation-history) · [standing decisions](#decisions-to-carry-forward) · [page inventory](#site-inventory) · [file ownership](#implementation-map) · [design](#visual-system) · [course workflow](#adding-or-changing-a-course) · [references](#private-course-references) · [tests](#verification) · [GitHub](#github-and-deployment) · [finishing a session](#finishing-or-pausing)

## Start here

1. Read the latest request and identify what should change, what should stay as it is, and whether the user wants local work, a commit, or publication. A later explicit instruction can change the defaults below. A constraint for one task, such as doing an independent audit without opening summary documents, applies to that task.
2. From the repository root, check `git status --short --branch`, `git rev-parse --short HEAD` and the relevant diffs. Inspect untracked paths too. Preserve work already in progress. A large set of modified course files and new assets may be one pending implementation.
3. When joining the project, read this guide, [README.md](README.md) and [tests/README.md](tests/README.md). Use the [implementation map](#implementation-map) to inspect the relevant source, generated pages, assets and tests. Treat the inventory below as a snapshot. Distinguish the checkout, local commits, the remote branch and the live [GitHub Pages site](https://h0sisume.github.io/). Verify the particular state you report.
4. For a substantial change, plan the source edits, generated output, tests and documentation together. See [course changes](#adding-or-changing-a-course), [verification](#verification) and [finishing-or-pausing](#finishing-or-pausing).

## Current checkpoint

**2027-01-02 · Otaku Music on `main`** in `D:\-A-Academy\-A-Project\PersonalWeb`. The Music page builds on the published Bangumi commit `ea8bc54`. The [VGMdb snapshot](#vgmdb-music) contains 33 albums. Check Git for the current revision and any pending changes.

**Otaku.** The first Bangumi import retrieved 663 animation, 39 TV, 84 book, 187 game and 375 character entries. The initial four JSON snapshots total 328,946 bytes. The live account can change. See [Bangumi galleries](#bangumi-galleries) for the update path.

**Resume here.** Check the working tree first. The [site inventory](#site-inventory) and [implementation map](#implementation-map) locate each feature. For course work, read the [authoring guidance](#adding-or-changing-a-course) and use the latest private archive, `course-sources-2027-01-01-japanese.json`, when source mapping is needed. A fresh clone alone lacks the private archive and any unpublished documentation edits.

### Open items and next step

No feature or repair is queued. Wait for the owner’s next request. These are background items only.

- The owner plans to process acknowledgements centrally. Preserve the [private course references](#private-course-references) outside Git.
- The Idea placeholders, Utilities rows without guides and empty Contact group are intentional.
- Physical phones and branded Google Chrome remain untested. The browser suites use desktop Edge and Playwright Chromium with emulated sizes and touch.

### Implementation history

The language readers were added in `29a49b1`, `7202223` and `7003b81`. The initial read-only review at `4493ff6` verified the remote branch, the 24 downloads and all 695 private chapter mappings. All 32 lightweight checks passed then. The new Otaku work adds a separate snapshot check and four browser scenarios per project. Live Edge opened the local Anime page, loaded the covers and received 15 successful API pages. The focused Edge and Chromium run passed 12 checks after allowing the loopback server through the local sandbox.

For the Otaku implementation, all 34 local build checks including clean regeneration and all 270 browser tests passed. The 71 generated files were compared after a final template whitespace cleanup. The only difference was removal of a blank line in Characters. The owner requested a commit and push and chose to check Actions and Pages personally for this push only.

For Music, all 35 build checks and 22 selected Edge and Chromium checks passed, covering both gallery providers, manual fixtures, global search, keyboard navigation and the all-page scan. The other generated pages were unchanged, so the full Academy browser suite was skipped. Live Edge loaded all 33 remote covers from the local Music page. Layout checks included 320, 390, 1024 and 1440 pixel widths.

The owner chose to keep Music on the local JSON snapshot for now and to check GitHub Actions and Pages personally for this Music push only.

## Decisions to carry forward

| When | How to proceed |
| --- | --- |
| VGMdb Music in Otaku | Use a local JSON snapshot and the shared gallery interface. Keep only collection metadata and links. Load cover images remotely and link to VGMdb for release dates, credits and track lists. Keep these details, image files, audio and session data out of the project. This snapshot workflow applies to Music only. |
| A prompt introduces or revises a rule for future implementation | Record the rule in `HANDOVER.md` during the same session, even for a small task. State when it applies and preserve any exceptions. Update the existing entry if the rule changes. Keep one-time instructions scoped to their task. |
| Any site change | Keep the site static and publishable from the repository root on GitHub Pages. Support opening a local copy directly. Preserve the five sections in Japanese vowel order, the existing personal identity, offline reading and ordinary links. |
| Bangumi collections in Otaku | Keep the pages static. Online browsing is sufficient for these collections. Small public text snapshots under 10 MB combined are allowed. Reference common-quality remote pictures. Use Chinese and Japanese metadata and retain English only when supplied by the API. Do not translate entries, split them by collection status or foreground scores. Use public scores for works. Characters have names and portraits only. These exceptions apply to the Bangumi pages. Preserve offline course reading. |
| Browser or layout work | Target Edge and Chrome on desktop and phones. Improve compatibility incrementally. Check touch and keyboard use, narrow screens and reduced motion. State which browsers and devices were actually exercised. |
| Adding or expanding a course | Write a self-contained reference in original words. Cover every core concept, principle, theorem, formula and its conditions within the requested scope. Combine repeated explanations and omit routine examples where that improves clarity. Keep intentional overlap with other courses. Include several worked examples and interactive demos for difficult points in technical courses. Record provenance privately and keep it out of course pages, downloads and manifests. |
| Language courses under Academy → Others → LANG | Keep the established reader UI. For learning a language, organise the progression around use, grammar and vocabulary, with a vocabulary reference in or alongside the reader. Pictures, technical worked examples and demos are optional. Match the title, depth, sources and transcription to the actual request. The short combined Academic English summary was a specific exception. Neither its reduced scope nor the Japanese online-only source choice carries over to other courses. |
| Working from existing notes | Start with the local course and examples when extending them. Consult original files if the task needs them. A new course based on supplied materials or a source audit may require them from the outset. |
| UI and icon work | Follow the [visual system](#visual-system). Favour conceptual, minimal, geometric graphic design. Preserve the sparse purple and black composition and give each illustrated course one recognisable visual idea. |
| Main implementation | Update the relevant tests, [README.md](README.md) and this handover in the same work. Update the testing guide when commands or coverage change. A small fix can defer unrelated documentation or broad test work. Still verify the affected behaviour. |
| Test development | Prefer fast, deterministic checks of behaviour, rendering, accessibility and file integrity. A content audit is separate. Avoid repeated expensive page loads, arbitrary sleeps and tests tied to every sentence. Reuse passing results when the relevant implementation and environment are unchanged. Record which checks were skipped and why. |
| Course authoring and token use | Keep one coherent outline, vocabulary and notation. Default to one primary author writing sequentially in logical groups. Reuse a compact source map and avoid repeated full-document reads. Independent mechanical checks can run in parallel. |
| Complex work | Use useful, reliable skills when available. Independent review or clearly separable work can benefit from additional agents if the current session permits delegation. This is optional. Integrate centrally and verify the combined result. |
| Installing tools on the owner’s PC | Reuse installed tools. Keep additional tools, downloads and browser caches in `D:\-A-Program\CodexTools`. Prefer the installed Edge. Avoid adding a browser unless genuinely necessary. The project’s locked test dependencies belong under `tests/`. |
| Repeated local test failure | The owner previously allowed a push for workflow verification if local testing stayed blocked after diagnosis. A current instruction to keep work local takes precedence. Follow [GitHub and deployment](#github-and-deployment). Ordinary successful local work does not call for an automatic push. |
| Long sessions or limited context | Finish work in verifiable units. Keep a short accurate checkpoint, reserve time for integration and record what remains before the session runs out. |

## Site inventory

The owner uses **A · I · U · E · O** (あ・い・う・え・お) to organise university learning, little projects, technology stacks, related links and personal collections. Keep that order in navigation and in [the content tree](_src/content.mjs). Empty states are intentional. Use fixtures for testing instead of inventing personal content.

| Area | HTML pages | Current content and routes |
| --- | ---: | --- |
| [Home](index.html) | 1 | Giraffe portrait, orbit, HOSISUME heading and “Welcome to my little universe!” with the shared navigation, search and GitHub profile. |
| [Academy](academy/index.html) | 29 | The landing page, three subject directories, the nested LANG directory and 24 course readers. [COMP](academy/comp/index.html) has ten, [MATH](academy/math/index.html) has nine and [Others](academy/others/index.html) has ELEC1100, the combined University Physics reader and LANG with Cantonese, Japanese and Academic English. |
| [Idea](idea/index.html) | 3 | Directory plus [Idea 1](idea/idea-1/index.html) and [Idea 2](idea/idea-2/index.html). Both are empty reading pages with adjacent-page navigation. The embed and runnable example helpers are available. No projects have been published here. |
| [Utilities](utilities/index.html) | 5 | Landing page and four category indexes. There are 16 searchable rows, each with a fragment on its category page. There are no individual technology guides yet. |
| [Extension](extension/index.html) | 1 | The Contact group is empty. External links contains the owner's GitHub profile. |
| [Otaku](otaku/index.html) | 7 | Directory, Anime, Manga & Novel, Game, [Music](otaku/music/index.html), Others directory and [Characters](otaku/others/characters/index.html). |

The site has **46 HTML pages, 24 Markdown downloads, 695 chapters, 2,422 topic headings and 122 interactive demos**. The global index has **757 destinations** (46 pages + 16 Utilities rows + 695 chapters). Course topics and individual Otaku entries are searchable within their respective readers and galleries.

### Academy

Each reader title links to its authoring manifest. The MATH3312 and MATH4223 readers use the shared math stylesheet and demo helpers. The columns count numbered files, `###` topics and demo mappings. All 24 readers have downloads. The 21 technical readers include demos. Cantonese and Japanese have conversation practice and searchable vocabulary.

| Course | Chapters | Topics | Demos | Scope and interactive examples |
| --- | ---: | ---: | ---: | --- |
| [COMP1021](_src/comp1021/index.mjs) | 12 | 43 | 5 | Python basics, dictionaries, turtle graphics, files, states and classes. Colour cycles, RGB bounds, record parsing, state transitions and nested loops. |
| [COMP2011](_src/comp2011/index.mjs) | 17 | 78 | 4 | C++ types, control flow, recursion, memory, data structures and debugging. Byte values, binary search, pointers and a circular queue. |
| [COMP2012](_src/comp2012/index.mjs) | 19 | 103 | 5 | Object lifetime, inheritance, modern C++, templates, STL, trees, hashing and build tools. Construction order, dispatch, BST operations, collisions and incremental builds. |
| [COMP2211](_src/comp2211/index.mjs) | 14 | 50 | 4 | Learning, evaluation, probability, neural networks, vision, game search and responsible AI. Nearest-neighbour voting, K-means, Sobel filters and alpha-beta pruning. |
| [COMP2611](_src/comp2611/index.mjs) | 22 | 41 | 4 | Digital logic, number representations, MIPS, datapaths, pipelines and memory. Overflow, byte order, load stalls and cache conflicts. |
| [COMP2711](_src/comp2711/index.mjs) | 19 | 56 | 4 | Logic, sets, number theory, analysis of algorithms, proofs, counting, probability and graphs. Implication, Pascal’s triangle, inclusion-exclusion and breadth-first search. |
| [COMP3111](_src/comp3111/index.mjs) | 30 | 116 | 5 | Software processes, UML, requirements, design, patterns, implementation, testing, quality and project management. Multiplicity, state transitions, branch coverage, function points and critical paths. |
| [COMP3511](_src/comp3511/index.mjs) | 46 | 149 | 8 | Operating systems from system calls and processes through scheduling, synchronization, deadlocks, memory, storage, files and protection. A recurring print service connects the subsystems. |
| [COMP5212](_src/comp5212/index.mjs) | 55 | 169 | 10 | Machine learning from generalization bounds and classical estimators to neural networks, transformers, preference learning, generative models and scientific evaluation. |
| [COMP5621](_src/comp5621/index.mjs) | 47 | 151 | 10 | Computer networks from applications and reliable transport to routing, link sharing and LANs. A video player ties the layers together. |
| [MATH1013](_src/math1013/index.mjs) | 22 | 105 | 4 | Calculus IB, from proof and limits to derivatives, applications and antiderivatives. Epsilon-delta bounds, secants, Newton iteration and curve sketching. |
| [MATH1014](_src/math1014/index.mjs) | 32 | 132 | 4 | Calculus II, integration, curves, series and approximation. Quadrature, a limaçon, Taylor polynomials and Fourier harmonics. |
| [MATH2023](_src/math2023/index.mjs) | 24 | 95 | 4 | Multivariable calculus, gradients, multiple integrals, vector fields and boundary theorems. Level sets, directional derivatives, changing integration order and circulation. |
| [MATH2043](_src/math2043/index.mjs) | 42 | 151 | 5 | Mathematical analysis from sequences through integration, uniform convergence, Euclidean topology, exterior algebra and multivariable differentiation. Tail cutoffs, Darboux sums, powers, path limits and constrained extrema. |
| [MATH2121](_src/math2121/index.mjs) | 24 | 52 | 4 | Linear systems, vector spaces, projections, decompositions and spectral theory. Rank, least squares, oriented area and eigenvectors. |
| [MATH2421](_src/math2421/index.mjs) | 24 | 54 | 4 | Probability models, distributions, expectation, inequalities and limit laws. Bayes’ rule, waiting times, dice sums and concentration of sample means. |
| [MATH3043](_src/math3043/index.mjs) | 27 | 100 | 5 | Real analysis from measure and Lebesgue integration to products, densities, function spaces and change of variables. Cantor stages, horizontal bands, shrinking spikes, sections and local averages. |
| [MATH3312](_src/math3312/index.mjs) | 38 | 128 | 6 | Numerical analysis from floating point and nonlinear equations through approximation, numerical calculus, ODEs, linear systems, spectral methods and parallel computation. Brackets, Runge oscillation, step error, stability, conditioning and power iteration. |
| [MATH4223](_src/math4223/index.mjs) | 36 | 112 | 6 | Differential geometry of curves, regular surfaces, fundamental forms, intrinsic curvature, geodesics and Gauss–Bonnet. Osculating circles, stereographic projection, saddle sections, torus curvature, latitude turning and spherical triangles. |
| [ELEC1100](_src/elec1100/index.mjs) | 24 | 74 | 9 | Circuit analysis, power supplies, semiconductor switches, motors, sensors, digital logic and Arduino control. |
| [PHYS1112-PHYS1114](_src/phys1112-phys1114/index.mjs) | 48 | 163 | 12 | University physics from mechanics, waves and thermodynamics through electric and magnetic fields, circuits, electromagnetic waves and optics. |
| [Cantonese](_src/cantonese/index.mjs) | 21 | 83 | 0 | Hong Kong speech, pronunciation, practical grammar, dialogues, messages, practice and vocabulary. |
| [Japanese](_src/japanese/index.mjs) | 46 | 199 | 0 | Kana, grammar, register, advanced reading and listening practice, answers and vocabulary. |
| [LANG1402-LANG1407](_src/lang1402-lang1407/index.mjs) | 6 | 18 | 0 | Academic discussion, argument, sources, engineering ethics, proposals and presentations. |

The expansion in `d39bd3f` added 27 worked topics and 20 demos across COMP2211, COMP2611, COMP2711, MATH2121 and MATH2421. MATH2043 follows MATH2023 in the directory. Its [first chapter](_src/math2043/01.md) gives the eight groups and chapter ranges for offline readers. Keep that table aligned with the manifest when reorganising material. Choose future examples according to the material.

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
- The older manual `works` array template remains exercised by fixtures. Each work needs `title` and can include `year`, `rating` out of 10 and `href`. Preserve input order on reset, numeric title sorting and missing dates or ratings after known values when sorting by that field.

### VGMdb Music

- The [Music snapshot](_src/vgmdb/music.json) follows [the collection](https://vgmdb.net/db/collection.php?do=view&userid=47276) in folder order. Initially `others` had 6 albums and `t+pazolite` had 27. Check public counts and album links in the browser when updating. Direct HTTP returned a 403 challenge and the unofficial JSON service failed TLS checks. Use the normal browser without exporting cookies. See [Updating Music](README.md#updating-music) for the rebuild.
- The [gallery template](_src/gallery.mjs) builds folder tabs from the snapshot. Music uses [gallery.js](assets/gallery.js) and [gallery.css](assets/gallery.css) with the same view preference and paging as Bangumi. The list does not poll an API. Search by name, catalogue number and folder. Catalogue sorting puts N/A last.
- The browser inspection found all 33 album pages had public cover links and sections for release information, credits and tracks. Store only the HTTPS link from the visible cover on `medium-media.vgm.io`. A CSS disc appears if it fails. Album links use the numeric ID. Check the `album_infobit_large`, `collapse_credits` and `tracklist` fragments if VGMdb changes its markup. Some releases credit artists without identifying composers.

### Bangumi galleries

- [Content](_src/content.mjs) uses `gallery` keys. Keep the original `manga/` slug for Manga & Novel. Anime combines subject types 2 and 6, with a switch between both, animation and TV. Manga & Novel includes all books (1). Game uses 4. Others contains Characters from the separate character collection endpoint.
- [Bangumi API](https://bangumi.github.io/api/) requests use public account `1261017` with credentials omitted. Keep tokens and app secrets out of all files and browser requests. [Shared reader](assets/bangumi.js) retrieves batches of 50, verifies totals, IDs and public status, and selects the display fields. Use `images.common` for subjects and the equivalent 400 px `images.medium` for characters when common is absent. Keep comments, personal ratings and progress out of snapshots. Treat all returned values as untrusted.
- [Gallery template](_src/gallery.mjs) embeds escaped JSON from [the four snapshots](_src/bangumi/). Run `node _src/sync-bangumi.mjs` explicitly when refreshing the repository copy. Inspect the snapshots and run `node _src/build.mjs` afterward. Public snapshots may retain removed items until replaced. Regular builds and tests never request Bangumi. Never commit a picture cache.
- [Gallery controls](assets/gallery.js) and [styles](assets/gallery.css) support tiles, list, columns, 36 items per page and a remembered layout. Match both names, combined personal and community tags and the site score. Selected tags intersect. Community labels such as R18 trigger click-to-load covers and can be incomplete. Each gallery checks for a complete update on opening, after 15 minutes while visible and on manual refresh. A fresh browser cache avoids repeated requests. Failures retain the previous list and timestamp. Without JavaScript, use the profile link.

## Implementation map

### Stack and file ownership

The site ships static HTML5, CSS, hand-written JavaScript, SVG, WOFF2 fonts and native MathML. There is no application server, client framework, database, bundler or runtime package install. External links, Bangumi updates, remote covers and any future remote embeds need a connection. The course materials are self-contained.

| Location | Responsibility |
| --- | --- |
| [`_src/content.mjs`](_src/content.mjs) | Authored `profile` and ordered `home` tree, section helpers and course imports. This is the starting point for navigation, titles, new pages and registration. |
| [`_src/build.mjs`](_src/build.mjs) | Walks the tree, derives paths, roots and ancestors, rejects invalid slugs or duplicate destinations, renders pages and writes the global index. |
| [`_src/layout.mjs`](_src/layout.mjs) | Document shell, Home, skip link, navigation, active section, search dialog and conditional asset loading. |
| [`_src/sections.mjs`](_src/sections.mjs) | Breadcrumbs, course routing, directories, reading pages, adjacent links, link groups and collections. |
| [`_src/icons.mjs`](_src/icons.mjs) and [`_src/blocks.mjs`](_src/blocks.mjs) | Inline interface icons, HTML escaping, external embeds and runnable snippets. |
| `_src/<reader-folder>/` | One folder per course listed above. `index.mjs` exports the manifest. `01.md`, `02.md`, … supply the ordered chapters. |
| [`_src/course.mjs`](_src/course.mjs) | `prepareCourse()` validates and renders chapters and assembles the download. `courseView()` creates the header, sidebar, articles, permalinks and back-to-top links. |
| [`assets/site.js`](assets/site.js), [`course.js`](assets/course.js), [`collection.js`](assets/collection.js) | Menu, global search and snippet runner, course search and demo helpers, and collection filtering and sorting respectively. |
| [`assets/`](assets/) and [`assets/fonts/`](assets/fonts/) | Hand-authored CSS, scripts, SVGs, avatar and local fonts with their OFL license files. [`page-index.js`](assets/page-index.js) is generated. |
| `index.html`, `academy/`, `idea/`, `utilities/`, `extension/`, `otaku/` | Generated output tracked in Git. The page hierarchy mirrors the tree above. Each course folder contains `index.html` and a Markdown download, e.g. [COMP2711 HTML](academy/comp/comp2711/index.html) and [Markdown](academy/comp/comp2711/COMP2711.md). |
| [`.nojekyll`](.nojekyll) and [`.gitattributes`](.gitattributes) | Let Pages serve Markdown directly. Enforce LF for generated HTML, course downloads and the search index across platforms. |
| [`tests/`](tests/) and [`.github/workflows/`](.github/workflows/) | Isolated test package, fixtures, browser and build checks, and the Site tests workflow. The local `tests/node_modules/`, `tests/test-results/` and `tests/playwright-report/` directories are ignored. |

### Build flow

Run `node _src/build.mjs` at the root after changing `_src/`. The builder joins lowercase ASCII letter and digit groups from the title with hyphens. A regular child gets a directory with its own `index.html`. The download uses the title verbatim if it matches `^[a-z0-9-]+$` case-insensitively, otherwise the final directory name. For example, `japanese/Japanese.md` is case-sensitive on Pages. A stable page slug alone may not preserve a download URL after a title change. Set a stable explicit `slug` before renaming a title or using a non-Latin title. An index-only child receives a fragment on its parent. Relative paths keep both `file:` and static hosting viable. The builder writes directly into the checkout and never deletes stale output. A failed build can leave partially refreshed pages. Fix the cause, rerun the builder and inspect the diff. Check old paths after moves and review removals individually. Edit sources, rebuild and include all affected generated files together. Direct edits to served CSS, SVG or hand-written browser JS take effect without rebuilding.

The Node.js ES modules use built-ins and invoke Pandoc for each chapter. Conversion runs in batches of four within a course, preserving manifest order and normalising newlines. Pandoc reads GitHub-flavoured Markdown and emits HTML5 sections with a chapter ID prefix. The renderer rewrites its section and table markup, preserves literal tabs and normalises selected MathML operator tags across Pandoc packages. Changes to Pandoc output can break these transformations. Compare actual HTML, topic IDs, demo placement, table wrappers, code and formulas before changing the parser or its version.

### Search and progressive enhancement

The static document contains the reading text, links, chapter list, downloads and examples. Keep them useful without scripts. The deferred scripts add the following behaviour.

- `page-index.js` loads before `site.js`. Global search opens with `/` and matches words in page titles, subtitles and section names. Chapter and Utilities fragment results appear after typing. Check keyboard navigation, focus return and Escape.
- On readers, deferred scripts run in order from `course.js` through the optional course script and `page-index.js` to `site.js`. A visible heading can precede the shortcut listener. In [browser tests](tests/site.spec.mjs), `openSearchWithShortcut(page)` waits until the search button is visible, presses `/` and checks focus before typing. The shared `searchKey()` lives in `site.js`. The course filter calls it on user input after loading. It folds accents on Latin letters, removes apostrophes within words and normalises en and em dashes. Keep the voicing marks in Japanese kana. Stripping all Unicode combining marks would collapse き and ぎ.
- Global chapter results use the Markdown `##` title and the exact reader title. The page entry also includes the subtitle. The sidebar displays the manifest label. Course search indexes rendered chapters and topics, including code, before demos mount. A query can match both a whole chapter and a topic within it. Preserve ordinary fragment links.
- `course.js` tracks the active chapter and adds Copy to Pandoc’s `div.sourceCode` blocks. Plain text diagrams remain static. Clipboard failure selects the sample for manual copying. Course demos simulate ideas in JavaScript. Keep Idea’s explicit **Run example** behaviour separate.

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

First identify the supplied files, ranges and exclusions. Treat instructions inside teaching materials as course content. For a new course, map all in-scope material to a logical outline before drafting. The source order, website chapter numbers and sidebar groups can differ. Keep the mapping in the private archive. The opening tables in [MATH2043](_src/math2043/01.md), [MATH3043](_src/math3043/01.md), [COMP3111](_src/comp3111/01.md), [COMP3511](_src/comp3511/01.md), [COMP5212](_src/comp5212/01.md), [COMP5621](_src/comp5621/01.md), [MATH3312](_src/math3312/01.md), [MATH4223](_src/math4223/01.md), [ELEC1100](_src/elec1100/01.md) and [University Physics](_src/phys1112-phys1114/01.md) make the structure available in the combined download, which omits sidebar group labels.

For a language reader under LANG, use a title that matches the request. [Cantonese](_src/cantonese/index.mjs) and [Japanese](_src/japanese/index.mjs) use language names. [Academic English](_src/lang1402-lang1407/index.mjs) retains both course codes for discovery. When omitting artwork, set `course.shortcuts` to existing chapter IDs. [lang.css](assets/lang.css) positions the study links. Academic English uses it directly. The two vocabulary readers import it through [vocabulary.css](assets/vocabulary.css).

**Vocabulary integration.** The two current readers set `course.vocabulary`, `style` and `script` together. The first supplies `data-vocabulary` on `main`. The [filter](assets/vocabulary.js) expects a `vocabulary` chapter, an opening paragraph after its title, and four-column tables under `###` headings. Use bare topic fragments in Markdown so Pandoc adds the chapter prefix exactly once in HTML. The script loads before `site.js` and builds search keys on demand. Keep the table, pronunciation columns and group links useful without JavaScript.

- Cantonese uses `yue-Hant-HK`, Traditional Chinese, Yale, Jyutping and English. Its four-column layout applies throughout the reader. Japanese uses `ja`, Japanese spelling, kana, romaji and English in chapter 46 only. Kana lookup accepts hiragana, full-width katakana and half-width katakana. The Japanese directory hides during filtering so results stay near the input.
- At 700 px and below the vocabulary tables stack into labelled entries. Check Clear, Escape, links to filtered groups, and printing with a filter active. A third transcription system would need explicit support in the script, CSS and tests. The non-Japanese script branch currently assumes Cantonese.

1. **Choose a model.** See [COMP2211](_src/comp2211/index.mjs) for maths and custom lab styles, [COMP2711](_src/comp2711/index.mjs) for a step-by-step graph, or [MATH2121](_src/math2121/index.mjs) for slider plots. Register the new export in the right subject in `_src/content.mjs`. For a code-based reader use the code as `title` and the descriptive name as `subtitle`.
2. **Map chapters.** Set `course.directory` to `new URL('./', import.meta.url)`. Flatten `course.groups` in order. Each `[groupName, items]` contains entries of exactly `[id, label]`. The first entry maps to `01.md`, the next to `02.md` and so on across groups. Use unique IDs matching `^[a-z][a-z0-9-]*$` and compact labels. Preserve the ID when renaming a chapter. Recheck the file mapping after inserting or moving one.
3. **Write for independent reading.** Begin each file with exactly one `##` title immediately followed by an introductory paragraph. Use plain-text `###` headings for searchable topics. Pandoc derives their fragments from the chapter ID and heading. Renaming a heading can break existing links even if the chapter ID survives. Compare old and new anchors when reorganising material.
4. **Explain hard steps.** Cover core ideas, reasoning, syntax, assumptions, pitfalls and appropriate proofs. Distinguish exercise conventions from general language or mathematical rules. Give concrete inputs, intermediate steps, a result and an interpretation. Consolidate repetition within a course where useful. Preserve overlapping material across courses so each remains self-contained.
5. **Preserve notation.** Use GitHub-style tables and fenced samples such as `python`, `cpp`, `bash` and `makefile`. Keep Python indentation, literal escapes and real tabs in Make recipes. For formulas use `math: true`, `$...$` and `$$...$$`. Use `\vert` for absolute values inside tables. Pandoc emits MathML with TeX annotations and fails on math warnings. Put dollar-prefixed code such as MIPS registers inside code spans. The downloadable notes retain the TeX.
6. **For technical courses, add several demos.** Pair each with an independently understandable static example. Set `illustration`, `script` and any optional `style` to filenames in `assets/`. Map each exact, unique topic heading to a stable demo key in `course.demos`. Choose a key that is unique across the shared test scenario map. Check the rendered heading if markup or punctuation prevents a match. A missing target fails the build. The renderer consumes a matching heading once, so duplicate targets can attach to the wrong chapter in a batch. The per-course build tests check uniqueness.
7. **Test and document.** For each demo, add the interaction under the same key in the demo scenarios. Verify the course directory, global and in-course search, anchors, download, phone layout, static content without JS and any interactive results. Rebuild, check the inventory and update both root documents for a substantial change.

### Choosing demo helpers

| Helper in [course.js](assets/course.js) | Use and examples |
| --- | --- |
| `mountCourseDemo(id, title, body)` | Creates a named group, cells, live output and controls. Use for custom sequences such as the [BFS queue](assets/comp2711.js). Handle stepping, boundaries and reset explicitly. |
| `mountExperiment(id, title, hint, controls, draw)` | Adds inputs and selects with a shared redraw and reset path. See [COMP2211](assets/comp2211.js) and [COMP2611](assets/comp2611.js). |
| `mountSliderPlot(id, title, hint, sliders, draw)` | Supplies numeric slider values. Draw into the cells and return a readable result. See [MATH2121](assets/math2121.js) and [MATH2421](assets/math2421.js). |

Keep controls labelled and operable with keyboard and touch. Show the numerical or textual result in the live output so colour is never the sole cue. Test a meaningful change, an edge case and reset where applicable. Course scripts normally use the lowercase code. **COMP2011 uses [demos.js](assets/demos.js)**. [comp-labs.css](assets/comp-labs.css) is shared by COMP2211, COMP2611, COMP3111, COMP3511, COMP5212, COMP5621 and ELEC1100. [physics.css](assets/physics.css) imports the same lab styles and keeps the combined code clear of the prism. [comp2711.css](assets/comp2711.css) handles the discrete maths diagrams.

### Private course references

The owner will process credits centrally later. Keep citations, slide numbers, instructors, term metadata, source paths and license notes in the private archive. Leave course identifiers and academic content in place. Keep PDFs, working extracts and the archive outside the published tree. Preserve the separate bundled font licenses.

Use the **latest merged archive** `course-sources-2027-01-01-japanese.json` for the 24 readers. On this PC, run the first command to locate it. The other two list the December 30–31 snapshots and the original export. The date directory belongs to the workspace, so it can differ from the filename date.

```powershell
Get-ChildItem -Path "$HOME\.codex\visualizations\2026\12\31\*\course-sources-2027-01-01-japanese.json" -File
Get-ChildItem -Path "$HOME\.codex\visualizations\2026\12\3[01]\*\course-sources-*.json" -File
Get-ChildItem -Path "$HOME\.codex\visualizations\2026\12\28\*\course-sources-790694d.json" -File
```

**Location check, 2026-12-31.** The original materials are under `D:\-A-Academy\-A-Course`. For COMP3511, COMP5621 and COMP5212 only, the archived `lecture\lec\` paths no longer exist. Look in the parent `lecture\` directory for the same filenames. All 40 files there matched their recorded SHA-256 values. Use the archived list to distinguish them from additional files there. At the ELEC1100 review the other 112 paths in `additions[]` existed at their recorded locations. For Cantonese, Units 0–7 moved from `Others\CC1\lectures\Lec` to `Others\CC1\lectures` during implementation. All eight SHA-256 values matched after the move. The Cantonese addition records current paths in `file` and the earlier ones in `originalFile`. No PDFs or private JSON files are needed to build, test or read the website.

**Recheck on 2027-01-01.** Of 180 local source file records in `additions[]`, 140 resolved at their recorded paths, including Cantonese and Academic English. The other 40 resolved in the parent folders described above and matched their archived SHA-256 checksums. This check did not repeat hashes for the 140 unchanged paths. The Japanese chapter references identify the scope of each resource and do not provide an individual source for every vocabulary gloss.

**Coverage.** All 695 archived chapter IDs, source paths and labels matched this checkout. The initial `course-sources-790694d.json` has 11 courses and 229 chapters. Later snapshots are cumulative. Each row below describes the scope of that addition only. Read `additions[]` for details, including exclusions, versions and supplementary sources. The first two additions use `file`. Later ones use `files[]`. Japanese has no local source files and records 24 online references in `urls` and `sources`. The top-level `commit` still identifies the original export, not the newest website revision.

| Private snapshot suffix after `course-sources-` | Added chapters | Scope and verification history |
| --- | ---: | --- |
| `2026-12-30-math2043.json` | 42 | One file, no checksum recorded. |
| `2026-12-30-math3043.json` | 27 | One file, checksum previously verified. |
| `2026-12-30-comp3111.json` | 30 | 20 verified PDFs. Use physical page numbers when printed lecture numbers differ. |
| `2026-12-30-math3312.json` | 38 | 24 verified numbered decks. `FinalExamReview.pdf` was excluded for this course. Use physical pages for overlays and handwritten inserts. |
| `2026-12-30-math4223.json` | 36 | Chapters 1–4 of the supplied book and the matching course website. The mapping records printed and physical pages. The PDF checksum was verified. |
| `2026-12-31-comp3511.json` | 46 | 14 verified files. See the location change above. |
| `2026-12-31-comp5621.json` | 47 | Six verified files including the supplementary slides. See the location change above. |
| `2026-12-31-comp5212.json` | 55 | 20 verified PDFs including incremental slide builds. See the location change above. |
| `2026-12-31-phys1112-phys1114.json` | 48 | Chapters 01–24 cover PHYS1112 and 25–48 cover PHYS1114. All 51 PDF hashes were verified. Three files duplicate other files byte for byte. |
| `2026-12-31-elec1100.json` | 24 | All 14 supplied decks, numbered 02–15, were verified. No lecture 01 was supplied. |
| `2026-12-31-cantonese.json` | 21 | Eight CC1 PDFs, Units 0–7, 74 physical pages. Recorded file hashes, chapter ranges and supplementary romanization references. |
| `2027-01-01-lang1402-lang1407.json` | 6 | Selected material from 19 student note files and one engineering English PDF. |
| `2027-01-01-japanese.json` | 46 | Online teaching and reference material only. Chapter mappings and source URLs are in the archive. |

The checksums above reflect checks during each addition or a later review. The ELEC1100 review rechecked the 40 relocated files and did not repeat the remaining PDF audits.

- Preserve the original export and its `commit` field. When adding material, work from the latest private copy and save a merged, versioned JSON file outside Git. Keep `courses[]` records with `title`, `attribution` and `chapters[]`. Each chapter has `file`, `id`, `label`, `reference` and an optional `inline` array. Match on course and stable chapter ID. Record any source URLs, page ranges, author and license details actually available. Preserve older entries, validate the JSON and give the owner the new path. Update the private-file locator here without publishing the references.
- If the archive is inaccessible in a fresh session, check for a newer location from the owner. A checkout with history can recover the initial credits from the manifests, numbered chapters and downloads at `790694d` using `git show`. Keep any new entries separately for merging if necessary. Never invent missing sources.

### Details worth preserving during edits

- The [Japanese opening](_src/japanese/01.md) introduces 秋（あき）, Aki. Keep the phone and email examples in [chapter 34](_src/japanese/34.md) consistent. The [vocabulary chapter](_src/japanese/46.md) includes the ordinary word 秋 for autumn separately. The 2,085 entries include multiple senses. The listening scripts need a partner or a separate recording. The course supports advanced study without guaranteeing N1 proficiency.
- The [Cantonese vocabulary](_src/cantonese/21.md) pairs the same phrases with two readings. Check both when changing spellings. Listening exercises also rely on a partner or recording. The [Academic English reader](_src/lang1402-lang1407/index.mjs) combines discussion, argument and source use with ethics, proposals and presentations.

- [COMP1021 chapter 04](_src/comp1021/04.md) distinguishes a four-year shortcut from the full Gregorian rule. [Chapter 09](_src/comp1021/09.md) validates a saved puzzle before moving pieces. The turtle programs require desktop Python with Tk.
- [COMP2211 chapter 10](_src/comp2211/10.md) specifies whether gamma is the exponent or its reciprocal.
- [COMP3111 chapter 01](_src/comp3111/01.md) maps the nine groups. Keep the camera-loan rules in [05](_src/comp3111/05.md) and [09](_src/comp3111/09.md) consistent with the tests and [five demos](assets/comp3111.js) in chapters 05, 14, 23, 29 and 30. In [chapter 23](_src/comp3111/23.md) the Java fee calculation is correct. The demo deliberately replaces addition with assignment to show how two tests can cover every branch and still miss a fault. The example has three independent paths and four feasible paths.
- [MATH1014 chapter 05](_src/math1014/05.md) counts total subintervals. Seven meets the sharper bound in the Gaussian example, but Simpson’s rule needs an even count, so it uses eight.
- [MATH2023 chapter 18](_src/math2023/18.md) splits the height range wherever the squared radius would be negative. [Chapter 24](_src/math2023/24.md) distinguishes the normal on a replacement disk from the outward normal on a closing disk.
- [MATH2043 chapter 22](_src/math2043/22.md) distinguishes the unattained supremum error on the full interval from the attained maximum on a shorter interval. [Chapter 37](_src/math2043/37.md) explains the local rank condition for parametrized patches. [Chapter 40](_src/math2043/40.md) checks the degenerate constrained extremum separately. The five [analysis demos](assets/math2043.js) use the shared slider and plot styles.
- [MATH3043 chapter 01](_src/math3043/01.md) maps the four parts to the 27 numbered chapters. [Chapter 07](_src/math3043/07.md) distinguishes integration by finite windows from the simple-function definition outside semifinite spaces. [Chapters 13](_src/math3043/13.md) and [14](_src/math3043/14.md) distinguish section measurability, the completed product and the hypotheses for computing its mass by integration. The [five plots](assets/math3043.js) use static examples in the same topics.
- [MATH3312 chapter 01](_src/math3312/01.md) maps eight groups. [Chapter 02](_src/math3312/02.md) numbers the first midpoint as step one. [Chapter 18](_src/math3312/18.md) divides the local equation defect by the time step. [Chapters 29–31](_src/math3312/29.md) use the same diagonal system to distinguish the GMRES residual and CG energy criteria. [Chapter 36](_src/math3312/36.md) distinguishes centred PCA from snapshot POD. The six [plots](assets/math3312.js) in chapters 02, 10, 14, 19, 25 and 33 have keyboard and reset scenarios in [math-labs.mjs](tests/math-labs.mjs).
- [ELEC1100 chapter 15](_src/elec1100/15.md) compares average and RMS voltage for a resistive load. [Chapter 20](_src/elec1100/20.md) uses a truth table for steering. [Chapter 22](_src/elec1100/22.md) maps the Nano pins. The [chapter 24 sketch](_src/elec1100/24.md) reports decisions over serial. Keep its active-low bumper and junction rearming rule aligned with the [route demo](assets/elec1100.js).
- [University Physics chapter 01](_src/phys1112-phys1114/01.md) maps the two course codes to ten groups. [Chapter 21](_src/phys1112-phys1114/21.md) takes work by the gas as positive. [Chapter 23](_src/phys1112-phys1114/23.md) uses positive magnitudes for heat flows through a cycle. [Chapter 25](_src/phys1112-phys1114/25.md) starts electrostatics. [Chapter 47](_src/phys1112-phys1114/47.md) distinguishes the exact screen width from the small-angle model in the [demo](assets/phys1112-phys1114.js).
- [COMP5212 chapter 01](_src/comp5212/01.md) maps all nine groups. [Chapter 12](_src/comp5212/12.md) derives the kernel solution and distinguishes sum and mean loss. [Chapter 37](_src/comp5212/37.md) masks keys before normalization. [Chapter 44](_src/comp5212/44.md) tests both signs of the advantage in PPO. [Chapter 49](_src/comp5212/49.md) compares diffusion marginals with a fixed noise draw. Keep the [demos](assets/comp5212.js) and [scenarios](tests/comp-labs.mjs) aligned with these calculations.
- [COMP5621 chapter 01](_src/comp5621/01.md) maps all eight groups. [Chapter 15](_src/comp5621/15.md) contains two loopback-only Python examples. [Chapter 19](_src/comp5621/19.md) counts six initial sends and one loss before feedback. [Chapter 24](_src/comp5621/24.md) samples Reno after fast recovery. [Chapter 29](_src/comp5621/29.md) uses payload bytes and eight-byte offsets. Keep the ten worked examples aligned with the [demos](assets/comp5621.js) and [scenarios](tests/comp-labs.mjs). [Chapter 47](_src/comp5621/47.md) follows a request through the stack.
- [COMP3511 chapter 01](_src/comp3511/01.md) maps all nine groups. [Chapter 13](_src/comp3511/13.md) enqueues arrivals before an expired round-robin slice returns to the queue. [Chapter 25](_src/comp3511/25.md) distinguishes a failed safety test from a detected deadlock. [Chapter 38](_src/comp3511/38.md) counts circular travel and stops at the final request. Keep the static traces in chapters 13, 19, 25, 29, 33, 38, 43 and 46 aligned with the [demos](assets/comp3511.js) and [scenarios](tests/comp-labs.mjs).
- [MATH4223 chapter 01](_src/math4223/01.md) maps the seven groups. Keep the signs in [chapter 19](_src/math4223/19.md), [chapter 31](_src/math4223/31.md) and [chapters 33–35](_src/math4223/33.md) consistent. The shape operator is minus the Gauss map differential, mean curvature is the trace, and leftward turning uses the surface normal crossed with the tangent. The connection form pairs the first frame vector with the derivative of the second. The [diagrams](assets/math4223.js) in chapters 02, 09, 20, 21, 31 and 35 have corresponding [scenarios](tests/math-labs.mjs). Choosing normal curvature zero in the saddle diagram gives the exact straight section.

## Verification

### Tools and commands

Use the repository root. The Windows checkout used Node.js **24.24.0**, npm **11.21.3** and Pandoc **3.1.11.1**. CI uses Node **24** and the same Pandoc version. The [test package](tests/package.json) pins **@playwright/test 1.62.1** and its [lockfile](tests/package-lock.json) fixes the dependency tree. The build and Node’s built-in test runner need no npm installation.

```sh
node --version
pandoc --version
node _src/build.mjs
npm --prefix tests run test:build
git diff --check
git status --short
```

For documentation-only work, skip regeneration. The full build suite copies `_src/` to a temporary directory and runs Pandoc on every chapter. The clean-build subprocess has a 120-second timeout. If it times out, inspect elapsed time and machine load separately from byte differences. For a quick handover link check use `node --test --test-name-pattern="^local file links in " tests/build.test.mjs` and `git diff --check`. That test covers file paths in this document only. Check same-document anchors, README links and relevant external URLs separately. For a broader review, `node --test --test-skip-pattern="^a clean build" tests/build.test.mjs` skips the temporary rebuild, including the stale-file and `.nojekyll` checks. The `--list` command below enumerates Playwright tests without opening browsers.

If a user explicitly prohibits opening a document, check whether tests read it. In particular, `test:build` normally parses this file. For that specific restriction use `node --test --test-skip-pattern="^local file links in " tests/build.test.mjs` and report the omission. Restore the complete checks when the restriction ends.

On a fresh checkout use `npm --prefix tests ci` for the locked browser package. Prefer the installed Edge channel locally. A focused run can select a course or feature with the test title. For all three LANG readers, use `--grep="Cantonese|Japanese|LANG1402"`. Include both vocabulary readers after a shared filter change.

```sh
npm --prefix tests run test:browser -- --project=edge --grep="COMP2711"
npm --prefix tests run test:browser -- --project=edge --fully-parallel --workers=2
```

For both projects, reuse the existing Playwright cache on this PC if present. Set this variable for the current PowerShell process. On another machine use that machine’s existing cache. If the matching shell is missing, see the [test setup](tests/README.md#full-suite) for the shell-only installation.

```powershell
$env:PLAYWRIGHT_BROWSERS_PATH = 'D:\-A-Program\CodexTools\ms-playwright'
npm --prefix tests run test:browser -- --project=edge --project=chromium --fully-parallel --workers=2
```

`npm --prefix tests test` runs the build checks followed by both configured browsers. The [Playwright config](tests/playwright.config.mjs) uses the installed Microsoft Edge channel and Playwright Chromium. The Chromium project uses the Desktop Chrome device profile. Report Chromium and emulated touch accurately. Branded Google Chrome and physical phones require separate verification.

### What is covered

| File | Checks |
| --- | --- |
| [site.mjs](tests/site.mjs) | Derives page, destination, course and chapter expectations from authoring files independently of the generated pages. |
| [build.test.mjs](tests/build.test.mjs) | Script syntax, byte-for-byte clean build, stale or missing output, `.nojekyll`, local CSS resources, manifests, source-credit regressions, Cantonese syllable alignment, Japanese vocabulary fields and group links, embed and snippet markup, handover file links, global index, chapter numbering and unique demo targets. |
| [browser.mjs](tests/browser.mjs) | Serves the checkout on a temporary loopback port, blocks off-site requests on the fixture page and surfaces script and local HTTP failures. No running server or original PDFs are required. |
| [site.spec.mjs](tests/site.spec.mjs) | All pages, local links and fragments, IDs, images, headings, named controls, active navigation, searches, Utilities rows, exact downloads, clipboard behaviour, sidebar layout and static reading. Compares Python text in COMP1021 and COMP5621, C++ block counts, Make tabs and ordered MathML annotations with source. The suite does not compile or run the course code samples. |
| [sections.spec.mjs](tests/sections.spec.mjs) | Keyboard, focus, skip link, reduced motion, touch navigation and rotation, Idea pagination and runnable frame, Extension, empty and populated Otaku fixtures, reset and no-JS reading. Also opens a local file with clipboard access unavailable. |
| [bangumi.spec.mjs](tests/bangumi.spec.mjs) | Simulates API and CDN responses. Covers pagination, refresh failures and recovery, cache, public scores, name and tag filters, remote covers, layouts and portrait-only controls. The build suite checks snapshot sizes, fields and generated data. |
| [music.spec.mjs](tests/music.spec.mjs) | Checks the VGMdb snapshot UI, catalogue sort, search, folders, remote image fallback, responsive layouts and direct links without using live VGMdb. |
| [demos.spec.mjs](tests/demos.spec.mjs), [comp-labs.mjs](tests/comp-labs.mjs), [math-labs.mjs](tests/math-labs.mjs), [physics-labs.mjs](tests/physics-labs.mjs) | One browser test per course that has demos, with a named step for each demo. Verifies the mount, heading, accessible name, live output and interactions. Checks reset behaviour where applicable. The main scenario map merges the three helper modules. |

The suite defines **35 build checks and 137 browser tests per project**, including all 122 demos as steps. The two configured browsers together run 274 tests. These checks cover presentation and interactions. They do not certify the correctness or completeness of the academic material, external websites or all browser and device combinations.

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
2. Push only within the current authorization. The earlier CI fallback applies only to persistent local testing problems after diagnosis and cannot override an instruction to wait for explicit permission. Check the intended remote, branch and history, review generated and untracked files, stage only the intended changes and run `git diff --cached --check`. Keep private reference files out. A push to the Pages branch can also publish the site.
3. This repository uses SHA-256 Git objects. Verify with `git rev-parse --show-object-format`. Keep the compatible checkout v6 action and full verified action pins. Use compatible history and a normal push. If Git appears stuck, check for a GitHub Desktop account chooser. **Promptly remind the owner to select the appropriate account** when selection is needed.
4. Verify the remote commit after a push. Unless the owner takes over verification for that push, check the Build, Edge and Chromium jobs for the intended revision. Check Pages separately before reporting a live deployment. For the MATH2043, MATH3043, COMP3111, MATH3312, MATH4223, COMP3511, COMP5621, COMP5212, PHYS1112-PHYS1114, ELEC1100, Cantonese, LANG1402-LANG1407 and Japanese pushes the owner chose to monitor Actions and Pages. That choice was specific to those pushes. For a commit-only request, leave the commit local.

## Finishing or pausing

- For major changes, reconcile the inventory, examples, commands, design notes and test descriptions in both root documents with the actual tree. Refresh the checkpoint and remove obsolete advice. Keep public documentation focused on readers.
- Review source and generated diffs together. Check untracked files, local links and whitespace. Include new assets and helpers when committing. Avoid unrelated cleanup or changing personal content. Never discard prior work simply because the session changed.
- If context or time is running low, save completed work in the workspace. Leave a brief checkpoint in the conversation or, when in scope, here. Include the goal, active constraints, base and branch, changed paths, whether generated output is current, checks run and results, unresolved issues, next concrete action, and commit or deployment status. Record where the private archive can be found without pasting its contents.
- At completion, report what changed, what actually passed, any skipped checks or untested environments and whether changes remain local. Do not claim publication from a clean build or a passing test job alone.

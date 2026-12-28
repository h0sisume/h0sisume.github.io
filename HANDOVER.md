# HOSISUME project handover

## 1. Project overview

[HOSISUME](https://github.com/h0sisume/h0sisume.github.io) is h0sisume’s personal static site. The goal is a small homepage with a growing, searchable reference library. Academy contains one introductory Python course, two C++ courses, two computer-architecture courses, one artificial-intelligence course, three calculus courses, one linear-algebra course and one probability course. Other branches intentionally include empty states.

**Current site structure.** The site has 31 pages and eleven Markdown downloads. The global search index contains those 31 pages, 229 course chapters and 16 Utilities entries. Paths in this document are relative to the repository root. See [README.md](README.md) for authoring instructions and [tests/README.md](tests/README.md) for the test environment.

The public site is hosted on [GitHub Pages](https://h0sisume.github.io/). The [Site tests workflow](.github/workflows/site-tests.yml) checks pushes and pull requests. Pages deployment is separate.

**Handoff.** The last recorded verified baseline is `d2a935a`. GitHub Site tests run `52343522552` and Pages deployment run `52343519779` both passed for that commit, including 134 Edge and Chromium browser tests. Commit `27e2e9c` introduced the Utilities indexes, and `2d6e105` introduced the Edge and Chromium workflow. Keep the current 16 Utilities entries in order, with no separate technology pages. The latest push did not require account selection. Check the current branch and working tree before editing.

## 2. Architecture and local workflow

Run from the repository root with Node.js 18+ and Pandoc 3 on `PATH`. The site build needs no npm packages, application server or database. For the full browser suite, use Node.js 24, Pandoc 3.1.11.1, Microsoft Edge and Playwright’s bundled Chromium. A local Edge-only run uses the installed Edge channel and does not require a Chromium download. Install the test dependencies under `tests/` as described in the testing guide.

```sh
git status -sb
node --version
pandoc --version
node _src/build.mjs
git status --short
git diff --stat
npm --prefix tests test
python3 -m http.server 3000 --bind 127.0.0.1
```

Serve the repository root. Check `http://127.0.0.1:3000/academy/comp/` and `http://127.0.0.1:3000/academy/math/` and follow their course links. The loopback address is local to the serving machine.

| Component | Responsibility |
| --- | --- |
| [`_src/content.mjs`](_src/content.mjs) | Exports `profile` and the `home` tree. Child order sets navigation and directory order. Imports the course manifests. |
| [`_src/build.mjs`](_src/build.mjs) | Walks the tree, derives lowercase paths, rejects invalid slugs and duplicate paths, then writes each `index.html`, combined course downloads and `assets/page-index.js`. |
| `_src/layout.mjs`, `_src/sections.mjs`, `_src/icons.mjs` | Shared header, Home, search dialog, breadcrumbs, directories, adjacent reading links, collections, contact groups, course routing and inline icons. |
| `_src/blocks.mjs` | Escapes values. `embed()` requires HTTPS and a provider that allows framing. `example()` shows source and runs HTML on demand in an iframe with `sandbox="allow-scripts"`. |
| [`_src/course.mjs`](_src/course.mjs) | `prepareCourse()` renders GitHub-flavored Markdown with Pandoc and assembles the download. `courseView()` renders the chapter index, permalinks, notes, credits and download link. |
| `assets/site.js`, `assets/collection.js` | Mobile navigation, site search, example runner and collection controls. Global search (`/`) matches titles, subtitles and section labels. Both searches normalize accents, apostrophes within words and dashes. Course chapters and Utilities entries appear once a query is entered. |
| `assets/course.js` | Tracks the current chapter, searches full chapter introductions including code and each topic, adds copy controls and defines `mountCourseDemo()` before the course script loads. |
| `assets/site.css`, `home.css`, `sections.css`, `course.css` | Shared theme and page styles under `assets/`. Navigation switches at 800 px. The sticky chapter sidebar becomes a collapsible bar at 920 px and below. |

## 3. Implementation status

| Area | Current files and behavior |
| --- | --- |
| Home | `index.html` shows `assets/avatar.jpg`, HOSISUME and “Welcome to my little universe!” beneath the shared navigation. |
| Academy | `academy/index.html` links to COMP, MATH and Others. [COMP](academy/comp/index.html) lists COMP1021, COMP2011, COMP2012, COMP2211, COMP2611 and COMP2711. [MATH](academy/math/index.html) lists MATH1013, MATH1014, MATH2023, MATH2121 and MATH2421. Others has no courses yet. |
| Idea | `idea/idea-1/` and `idea/idea-2/` are empty reading pages with adjacent links. No embedded projects yet. |
| Utilities | [Utilities](utilities/index.html) has 16 index-only rows across Front End, Back End, Database and Other. The singular label retains the `utilities/others/` path. Search links to the row on its category page, so Front End and Back End each have their own `#next-js` destination. |
| Extension | `extension/index.html` has an empty Contact group and one external GitHub profile link. |
| Otaku | `otaku/` contains Anime, Manga, Game, Music and Others. All lists are empty. Title search, minimum rating, sorting and reset are implemented. Pass an array of `{title, year, rating, href}` objects as the third argument of `collection()`. Only title is required. Ratings are out of 10. |

### COMP1021 · Introduction to Computer Science with Python

[Source manifest](_src/comp1021/index.mjs) and `_src/comp1021/01.md` through `12.md` produce [the course](academy/comp/comp1021/index.html) and [COMP1021.md](academy/comp/comp1021/COMP1021.md). **12 chapters, 43 topics, 11 tables and 27 Python blocks.**

The source is a selection of eight Fall 2024 HKUST COMP1021 decks by David Rossiter, Gibson Lam and Leo Tsui. The files contain 156 slides on 55 PDF pages. Deck 04 has one slide per page and the others have up to four. Chapter credits use the printed slide numbers. The original PDFs stay outside Git. Additional lectures from the semester may exist beyond the supplied set.

| Chapters | Material | Lecture decks |
| --- | --- | --- |
| 01–04 | IDLE, input and output, types, operators, truth values, precedence and periodic patterns | 04, 62, 15 |
| 05 | Keys, values, dictionary updates and iteration | 64 |
| 06–07 | RGB, coordinate bounds, turtle graphics and drag handlers | 54 |
| 08–09 | Tabs, newlines, text records, saving and restoring puzzle positions | 60 |
| 10 | States, transitions, guards and a transition table | 70 |
| 11–12 | Classes, instance methods, aliasing and a chessboard made with nested loops | 74, 15 |

`assets/turtle.svg` illustrates the course. The five demonstrations in `assets/comp1021.js` cover a colour cycle, RGB clamping, row parsing, exam transitions and chessboard construction. They simulate the concepts in JavaScript. The Python mixer in chapter 07 and the two consecutive board blocks in chapter 12 use desktop Python with Tk. Chapter 04 distinguishes the lecture’s four-year shortcut from the full Gregorian rule. Chapter 09 validates rows and the piece count before repositioning any turtles.

### COMP2011 · Programming with C++

[Source manifest](_src/comp2011/index.mjs) and `_src/comp2011/01.md` through `17.md` produce [the course](academy/comp/comp2011/index.html) and [COMP2011.md](academy/comp/comp2011/COMP2011.md). **17 chapters, 78 topics, 24 tables and 51 C++ blocks.**

The notes cover types and expressions, control flow, streams, functions, scope, compilation, recursion, arrays, structs, pointers, storage, lists, trees, classes, stacks, queues, strings, C++11 and debugging. `assets/cpp.svg` illustrates the course. `assets/demos.js` demonstrates byte values, binary search, pointer tracing and a circular queue.

### COMP2012 · Object-Oriented C++ and Data Structures

[Source manifest](_src/comp2012/index.mjs) and `_src/comp2012/01.md` through `19.md` produce [the course](academy/comp/comp2012/index.html) and [COMP2012.md](academy/comp/comp2012/COMP2012.md). **19 chapters, 103 topics, 34 tables and 61 C++ blocks.**

The notes cover const, lifetime, copying, static members, inheritance, polymorphism, moves, smart pointers, modern C++, callables, templates, operators, STL, search trees, hashing, namespaces, Make, Linux and debugging. `assets/objects.svg` illustrates the course. `assets/comp2012.js` demonstrates construction and destruction, dispatch, BST lookup and deletion, collision policies and incremental builds.

**C++ sources.** The courses draw on 29 supplied PDFs for HKUST COMP2011 (Spring 2025, 686 pages including tutorials and language comparisons) and 19 for COMP2012 (Fall 2026, 707 pages). The manifests preserve source credits. The PDFs and working extracts are outside Git. Check attachment availability before promising a slide-by-slide audit in a new session.

### COMP2211 · Introduction to Artificial Intelligence

[Source manifest](_src/comp2211/index.mjs) and `_src/comp2211/01.md` through `14.md` produce [the course](academy/comp/comp2211/index.html) and [COMP2211.md](academy/comp/comp2211/COMP2211.md). **14 chapters and 44 topics.**

The notes synthesize the supplied Lecture 0 Logistics, Lectures 1-11 and eight supplementary PDFs for HKUST COMP2211. They cover AI foundations and history, supervised and unsupervised learning, evaluation, Bayes and Naive Bayes, KNN, K-means, PCA, perceptrons, MLP backpropagation, neural-network design, image processing, CNNs, PyTorch, minimax and alpha-beta search, and responsible AI. The original PDFs remain outside Git. `assets/ai.svg` illustrates the learned network structure.

The notes deliberately combine repeated supplements with their main lecture. They preserve the central formulas and proofs, including Bayes' rule, the K-means convergence argument, PCA projection, KNN's asymptotic conditions, backpropagation deltas, convolution geometry and alpha-beta bounds. The gamma-correction supplement uses a convention that conflicts with its code, so the page states the power-law transform and calls out the convention explicitly.

### COMP2611 · Computer Organization

[Source manifest](_src/comp2611/index.mjs) and `_src/comp2611/01.md` through `22.md` produce [the course](academy/comp/comp2611/index.html) and [COMP2611.md](academy/comp/comp2611/COMP2611.md). **22 chapters and 35 topics.**

The notes synthesize the supplied Fall 2026 lectures on computer abstraction and ISA, Boolean and sequential logic, integer and IEEE 754 representation, arithmetic circuits, MIPS assembly, instruction encoding, single-cycle datapaths, control, pipelining, hazards, caches and virtual memory. The eight source PDFs are in `D:\-A-Academy\-A-Course\COMP\COMP2611\lecture\` and remain outside Git. `assets/processor.svg` illustrates the register–ALU–memory datapath and pipeline stages.

The page preserves the central formulas and design rules, including radix notation, two’s-complement ranges, IEEE 754 fields and special cases, full-adder equations, ALU control, MIPS branch and jump targets, the five-stage pipeline, AMAT, cache address fields and page translation. The explanations are reorganized and rewritten as a static reference.
### COMP2711 · Discrete Mathematical Tools for Computer Science

[Source manifest](_src/comp2711/index.mjs) and `_src/comp2711/01.md` through `19.md` produce [the course](academy/comp/comp2711/index.html) and [COMP2711.md](academy/comp/comp2711/COMP2711.md). **19 chapters and 52 topics.**

The notes synthesize Lectures 0-18 on logic, sets and functions, cardinality, modular arithmetic, GCDs, cryptography, algorithm analysis, induction, recursion, counting, probability and graph theory. They preserve the central definitions, formulas, proof strategies and algorithms, including quantifier laws, Cantor diagonalization, Bézout and the Chinese remainder theorem, RSA correctness, asymptotic bounds, structural induction, inclusion-exclusion, Bayes' theorem, expectation and variance, and Euler graph criteria. The source PDFs are in `D:\-A-Academy\-A-Course\COMP\COMP2711\lecture\` and remain outside Git. `assets/discrete.svg` illustrates the connected structures of the course.

### MATH1013 · Calculus IB

[Source manifest](_src/math1013/index.mjs) and `_src/math1013/01.md` through `22.md` produce [the course](academy/math/math1013/index.html) and [MATH1013.md](academy/math/math1013/MATH1013.md). **22 chapters and 105 topics.**

The Fall 2024 notes cover proof, functions, limits, continuity, differentiation and applications through antiderivatives. The sources are lecture notes 0–4 and supplements A–D. The illustration is `assets/calculus.svg`. The graphs in `assets/math1013.js` demonstrate epsilon and delta, secant slopes, Newton iteration and curve sketching.

### MATH1014 · Calculus II

[Source manifest](_src/math1014/index.mjs) and `_src/math1014/01.md` through `32.md` produce [the course](academy/math/math1014/index.html) and [MATH1014.md](academy/math/math1014/MATH1014.md). **32 chapters and 132 topics.** The Spring 2025 L01 sources are nine PDFs totaling 197 pages. Each chapter identifies its lecture section or supplement.

| Chapters | Material | Sources |
| --- | --- | --- |
| 01–05 | Definite integrals, Riemann sums, the fundamental theorem and numerical error bounds | Note 5 and Supplement A |
| 06–12 | Integration methods, improper integrals and Feynman’s trick | Note 6 and Supplement B |
| 13–20 | Conics, polar coordinates, vectors, curves, lengths, areas and volumes | Note 7 |
| 21–25 | Series, convergence tests, rearrangements and infinite products | Note 8 §§1–3 and Supplement C |
| 26–30 | Power series, real exponents, Taylor approximation and Maclaurin expansions | Note 8 §4, Supplement D and Note 9 §§1–2 |
| 31–32 | Fourier coefficients, convergence at jumps and the Basel problem | Note 9 §3 |

The illustration is `assets/harmonics.svg`. The graphs in `assets/math1014.js` compare numerical integration rules, trace a limaçon, approximate sine and build a square wave. Chapter 05 uses the total number of equal subintervals for all three rules. Simpson’s rule requires an even count, so the sharper Gaussian bound in Supplement A calls for eight subintervals even though seven meets the numerical inequality.

### MATH2023 · Multivariable Calculus

[Source manifest](_src/math2023/index.mjs) and `_src/math2023/01.md` through `24.md` produce [the course](academy/math/math2023/index.html) and [MATH2023.md](academy/math/math2023/MATH2023.md). **24 chapters and 95 topics.** The source is the 76-page `2023_Benz.pdf`, [Multivariable Calculus — A Quick Review](https://github.com/Stupid-Benz/MATH2023/tree/main) by Stupid-Benz and Bailan, HKUST Fall 2025. The manifest maps each chapter to the review’s sections and printed pages.

| Chapters | Material | Review pages |
| --- | --- | --- |
| 01–05 | Vectors, lines, planes, quadrics, motion, arc length and area | 7–20 |
| 06–13 | Limits, differentiability, Jacobians, gradients, tangent planes, extrema, constraints and vector operators | 22–41 |
| 14–18 | Multiple integrals, changing order, coordinate transformations, surface area and volume | 43–55 |
| 19–21 | Line integrals, potentials, Green’s theorem and winding numbers | 57–69 |
| 22–24 | Parametric surfaces, flux, Stokes’ theorem and the divergence theorem | 70–76 |

The illustration is `assets/saddle.svg`. The four diagrams in `assets/math2023.js` show level curves of a saddle, directional derivatives, vertical and horizontal slices of a region, and circulation around a singularity. The static notes explain each calculation independently.

### MATH2121 · Linear Algebra

[Source manifest](_src/math2121/index.mjs) and `_src/math2121/01.md` through `24.md` produce [the course](academy/math/math2121/index.html) and [MATH2121.md](academy/math/math2121/MATH2121.md). **24 chapters and 47 topics.**

The notes synthesize the supplied 241-page lecture note by Min Yan, December 2025. They cover Gaussian elimination, rank and solution spaces, spans and bases, linear transformations and LU decomposition, abstract vector spaces and change of basis, orthogonality and projections, Gram–Schmidt and QR, pseudoinverses and least squares, inner products and Fourier coefficients, complex adjoints, determinants, eigenvalues, diagonalisation, quadratic forms, SVD and the complex spectral theorem. The source PDF is at `D:\-A-Academy\-A-Course\MATH\MATH2121\lecture\lecture.pdf` and remains outside Git. `assets/linear-algebra.svg` illustrates a matrix acting on basis vectors.

The page keeps the course's central equivalences and formulas, including rank–nullity, the four fundamental subspaces, normal equations, Moore–Penrose conditions, determinant volume scaling, Cayley–Hamilton, the symmetric spectral theorem and $A=U\Sigma V^T$. It reorganizes the lecture material into a searchable reference and uses original explanations rather than copying the note.
### MATH2421 · Probability Theory

[Source manifest](_src/math2421/index.mjs) and `_src/math2421/01.md` through `24.md` produce [the course](academy/math/math2421/index.html) and [MATH2421.md](academy/math/math2421/MATH2421.md). **24 chapters and 48 topics.**

The notes synthesize Lectures 1-8 on combinatorial analysis, probability axioms, conditional probability, Bayes’ theorem, independence, discrete and continuous random variables, joint distributions, transformations, expectation, covariance, conditional expectation, moment generating functions and limit theorems. They preserve the central formulas and models, including multinomial coefficients, stars-and-bars, inclusion-exclusion, common discrete and continuous distributions, convolution, Jacobians, total expectation and variance, MGFs, Markov and Chebyshev inequalities, the weak and strong laws of large numbers and the central limit theorem. The source PDFs are in `D:\-A-Academy\-A-Course\MATH\MATH2421\lecture\` and remain outside Git. `assets/probability.svg` illustrates discrete masses beside a continuous density.

**Source details.** In chapter 18, Example 4.12 requires splitting the height interval wherever the squared radius would be negative. The allowed heights are `[0, π/2] ∪ [3π/2, 5]`. Chapter 24 distinguishes the normal on a replacement disk from the outward normal on a disk closing the same surface. Page 2 of the review names CC BY-NC 4.0 but links to CC BY-NC-SA 4.0. The notes credit both authors and retain the supplied license link. The source PDF and working extracts remain outside Git.

## 4. Verification

- Build checks compare temporary output byte for byte with the working tree and validate scripts, search entries, manifests, demo targets, local CSS assets and the file links in this handover.
- Utilities checks verify category order, labels, the retained `others/` URL and all 16 search targets. To turn a row into a page later, follow [the Utilities authoring guide](README.md#utilities-indexes) and update the expected directory structure in `tests/site.spec.mjs`.
- The Edge and bundled Chromium projects use a temporary local HTTP server. Together they check local links and fragments, both searches, navigation at 1440, 390 and 320 px, downloads, code copying, all 26 demos and reading each course without JavaScript. For COMP1021 the suite compares every rendered Python block to its source and checks clipboard indentation and escapes. For math courses the suite compares the ordered MathML annotations against every prose TeX expression in the Markdown.
- Site tests runs on branch pushes, pull requests and manual dispatch. Build, Edge and Chromium run concurrently. Each browser job runs the full suite with two workers against committed files while Build checks a temporary copy. Keep checkout v6 for SHA-256 support. Superseded runs on the same branch or pull request are cancelled. Check all three jobs for the intended commit. No original PDFs are needed.
- Browser coverage includes Microsoft Edge and Playwright's bundled Chromium. The tests check rendering and interaction. Mathematical accuracy, source coverage and the quality of the explanations still require editorial review.

## 5. Technical decisions

- **Static output and relative links** keep hosting simple. The full text, primary navigation and chapter anchors work without JavaScript. JavaScript adds interactive examples and graphs. The site does not execute Python or C++ examples.
- **Static mathematics.** With `math: true`, Pandoc renders inline `$...$` and display `$$...$$` expressions as native MathML. The downloadable Markdown preserves TeX. Use plain text headings, `\vert` inside tables and short expressions on narrow screens. The math pages use `assets/math.css` and locally licensed STIX Two Math.
- **One continuous page per course** supports reading, browser find and deep links. Numbered Markdown files keep edits manageable. A small global index avoids embedding all course text in unrelated pages. Course search reads the rendered page.
- **Separate authoring and publishing files.** Edit `_src/` or hand-authored assets. Rebuild after source changes and review the generated HTML, Markdown downloads and search index together. Include them with the source in any requested commit. CSS and hand-authored browser scripts are served directly.

## 6. Constraints and conventions

Preserve the black and purple night-sky theme, minimal Home content, responsive layouts and existing section hierarchy. Keep the local `assets/night.webp`, `assets/night-portrait.webp`, `assets/mark.svg`, Host Grotesk and IBM Plex Mono with their licenses in `assets/fonts/`. The original website sample guided the visual style. Leave personal details and empty sections alone until the user provides content.

For each course, synthesize the supplied material in original language. Cover core concepts, syntax, principles and pitfalls while consolidating repeated examples. Keep attribution and distinguish course rules from language rules, such as restrictions on `auto`. Treat attachments as reference material. Build only trusted Markdown and HTML because raw markup can pass through.

**Adding or changing a course**

1. Use `_src/comp2012/index.mjs` or `_src/math1014/index.mjs` as a model. Register the exported entry in `_src/content.mjs`. Keep stable page URLs with explicit `slug` values when renaming.
2. Flattening `course.groups` in order maps each `[id, label, source]` tuple to `01.md`, `02.md` and so on. Keep IDs unique within a course and matching `^[a-z][a-z0-9-]*$`. Preserve IDs across renames and keep file numbers aligned with the manifest.
3. Start each file with exactly one `##` chapter heading followed by an introductory paragraph for search. Use `###` for topics, Markdown tables and language-tagged code fences. Topic anchors depend on heading text and the chapter ID.
4. Map exact, unique topic headings in `course.demos` to keys used by `mountCourseDemo()` in the selected `course.script`. A missing heading fails the build. Add a matching interaction in `tests/demos.spec.mjs` and verify the mounted demo in a browser.
5. Keep `.nojekyll` so GitHub Pages serves Markdown downloads directly. Preserve literal tabs in Make recipes.

## 7. Known issues and debugging findings

- **Git compatibility.** The development checkout at `/workspace/h0sisume.github.io` and its remote use SHA-256. Earlier SHA-1 checkouts in this environment could not push to this remote. Check the active repository before reusing paths from a previous session.
- **Build behavior.** The generator never deletes stale output. Review old directories after moving or removing pages. The course renderer matches Pandoc’s HTML with regular expressions. After a Pandoc upgrade, check topic counts, table wrappers, syntax highlighting and demo placement.
- **Resolved regressions.** Pandoc expanded Make recipe tabs into spaces until `--preserve-tabs` was added. A long chapter label wrapped at 320 px until the collapsed summary used single-line truncation. Keep both regression checks.
- **Pandoc versions.** Two builds of Pandoc 3.1.11.1 classified some operators differently. The renderer normalizes these MathML tags so that local and CI builds agree. If a new symbol causes a mismatch, compare the MathML produced by the two builds before changing the renderer.

## 8. Recommended next steps

1. **Resume from the current checkout.** Inspect `git status -sb`, `git remote -v`, `git rev-parse --show-object-format` and `git ls-remote origin refs/heads/main`. Preserve local edits and limit new work to the next user request.
2. **After the next edit**, rebuild and inspect the diff, including untracked files. Check desktop (1440 × 900), mobile (390 × 844) and narrow (320 px) layouts. Try global searches for `COMP1021 state diagrams` → `#states`, `COMP2012 virtual` → `#dispatch`, `COMP2211 alpha beta` → `#minimax`, `MATH1014 Fourier` → `#fourier` and `MATH2023 Green` → `#green`. Check course search for `tombstone`, a graph, a download and a chapter link without JavaScript.
3. **If a push is requested**, work from up-to-date, compatible history. If formats still differ, use a clean compatible clone based on current `main` and transfer only the intended changes. Review the staged diff and run `git diff --cached --check`. Push without force and verify the remote commit. Check Pages separately before reporting a live deployment.

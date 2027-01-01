# HOSISUME · Handover for the next development session

Use this file to resume work on [h0sisume.github.io](https://github.com/h0sisume/h0sisume.github.io). [README.md](README.md) is the public introduction and contributor guide. [tests/README.md](tests/README.md) covers test setup. This file records the design decisions, exceptions and verification steps that are easy to lose between conversations.

**Jump to** [current checkpoint](#current-checkpoint) · [open items](#open-items-and-next-step) · [implementation history](#implementation-history) · [standing decisions](#decisions-to-carry-forward) · [page inventory](#site-inventory) · [file ownership](#implementation-map) · [design](#visual-system) · [course workflow](#adding-or-changing-a-course) · [references](#private-course-references) · [tests](#verification) · [GitHub](#github-and-deployment) · [finishing a session](#finishing-or-pausing)

## Start here

1. Read the latest request and identify what should change, what should stay as it is, and whether the user wants local work, a commit, or publication. A later explicit instruction can change the defaults below. A constraint for one task, such as doing an independent audit without opening summary documents, applies to that task.
2. From the repository root, check `git status --short --branch`, `git rev-parse --short HEAD` and the relevant diffs. Inspect untracked paths too. Preserve work already in progress. A large set of modified course files and new assets may be one pending implementation.
3. When joining the project, read this guide, [README.md](README.md) and [tests/README.md](tests/README.md). Use the [implementation map](#implementation-map) to inspect the relevant source, generated pages, assets and tests. Treat the inventory below as a snapshot. Distinguish the checkout, local commits, the remote branch and the live [GitHub Pages site](https://h0sisume.github.io/). Verify the particular state you report.
4. For a substantial change, plan the source edits, generated output, tests and documentation together. See [course changes](#adding-or-changing-a-course), [verification](#verification) and [finishing-or-pausing](#finishing-or-pausing).

## Current checkpoint

**2027-01-01 · Japanese update based on `7202223`.** [Japanese](academy/others/lang/japanese/index.html) adds 46 chapters in nine groups under LANG. The owner requested online teaching references and a language title for this project. The [download](academy/others/lang/japanese/Japanese.md) includes practice, original readings, listening scripts and 2,085 vocabulary entries across 41 groups. The scripts need a partner or separate recording. The reader supports study towards N1 and makes no claim to cover a definitive exam list. See the [private archive](#private-course-references) for chapter sources.

The shared search key retains voiced kana while folding Latin accents. Japanese vocabulary lookup also accepts katakana for hiragana, including half-width input. Cantonese keeps its Yale and Jyutping lookup.

**Japanese verification.** The generated site matched a clean build. All 33 build checks and 262 browser tests passed locally, 131 each in Edge and Playwright Chromium. Offline Edge checks covered 1440, 921, 920, 800, 390 and 320 px, touch emulation, the reader transition in both directions and filtered vocabulary. At 320 and 1440 px, print styles restored all entries during a search. Physical phones and branded Chrome remain untested. The format checks do not assess every translation or certify N1 readiness. After the full suite, the example name changed to 秋（あき） in chapters 01 and 34. The regenerated HTML and Markdown were checked for that change alone. The owner requested a push to `main` and will check GitHub Actions and Pages for this revision.

**2027-01-01 · Academic English update based on `29a49b1`.** [LANG1402-LANG1407](academy/others/lang/lang1402-lang1407/index.html) combines academic and engineering English in six short chapters. The owner requested a selective summary for these two courses only and will check GitHub Actions and Pages for this push. Both LANG readers share [lang.css](assets/lang.css). The site was regenerated. All 30 lightweight checks and 16 focused Edge and Chromium tests passed. The full regression suite and clean rebuild were skipped for this short addition. Start from the latest [private archive](#private-course-references).

**2026-12-31 · Cantonese checkpoint** `D:\-A-Academy\-A-Project\PersonalWeb`. This revision adds [Cantonese](academy/others/lang/cantonese/index.html) under Academy → Others → [LANG](academy/others/lang/index.html). It is based on `1b229d5`, the documentation commit following ELEC1100 (`2811b28`). The owner requested a commit and push to `main` and will check GitHub Actions and Pages for this Cantonese revision.

- **Course.** Five groups, 21 chapters and 83 topics. The [download](academy/others/lang/cantonese/Cantonese.md) includes the practice and answer key and 560 vocabulary entries across 17 situations. The [manifest](_src/cantonese/index.mjs) uses chapter shortcuts in the header. The [stylesheet](assets/vocabulary.css) stacks the four columns on phones. The [filter](assets/vocabulary.js) matches characters, Yale, Jyutping and English. The entries and topic links remain available without JavaScript. No audio was supplied. Listening tasks use a partner or a learner recording.
- **Verification.** All 30 build checks passed, including a byte-for-byte clean build. Ten focused Edge and Chromium checks passed. The full run started 246 browser tests before an interruption. Playwright’s saved result recorded a pass with no failed tests. Offline Edge checks included 1440, 921, 920, 801, 800, 701, 700, 390 and 320 px, emulated touch, reduced motion and reading without scripts. A 320 px inspection caught a wrapped Clear label and low contrast. Both were fixed and rechecked. The sandbox prevented browser startup, so browser checks ran outside it. Automated checks verify structure and syllable counts. No independent native-speaker review, branded Chrome or physical phone testing.
- **Previous publication.** Local and remote main matched at `1b229d5` on intake. [Site tests](https://github.com/h0sisume/h0sisume.github.io/actions/runs/52946641446) and the separate [Pages deployment](https://github.com/h0sisume/h0sisume.github.io/actions/runs/52946640341) passed for that revision. These results predate Cantonese.
- **Source archive.** The Cantonese addition is recorded in [private course references](#private-course-references). The location note for the 40 older PDFs still applies.

### Open items and next step

Start with the owner’s next request. Use [the implementation map](#implementation-map) to locate the source, then inspect the matching generated files and tests. The following items are background until the owner chooses to address them.

- The owner plans to process acknowledgements centrally. Preserve the [private course references](#private-course-references) outside Git. The MATH2023 licence wording and link still need reconciliation during that work.
- **Known display issue.** In local Edge the three Java blocks in COMP3111 chapters 16, 17 and 23 show “TERMINAL” beside Copy. [course.js](assets/course.js) labels C++, Python and Makefile explicitly and uses Terminal for everything else. The Java code and Markdown are intact. The existing tests do not assert this label. If requested, handle `code.java` there and check the toolbar against a shell example.
- The Idea placeholders, Utilities rows without guides, empty Contact group and empty Otaku lists are intentional.
- Physical phones and branded Google Chrome remain untested. The browser suites use desktop Edge and Playwright Chromium with emulated sizes and touch. The extra ELEC1100 checks used host C++ with simulated I/O. No physical robot or Arduino toolchain was exercised.

## Implementation history

The checks below describe each change at the time it was made. Use [verification](#verification) for the current commands and suite sizes.

**ELEC1100 · Introduction to Electro-Robot Design.** The [reader](academy/others/elec1100/index.html) joins University Physics under Academy → Others. Its [manifest](_src/elec1100/index.mjs) has six groups, 24 chapters and 74 searchable topics. The [line follower](assets/line-follower.svg) connects the opening circuit questions to a route controller. The [nine experiments](assets/elec1100.js) and [Markdown download](academy/others/elec1100/ELEC1100.md) work offline. Pushed as `2811b28`. The owner took over checks at push time. [Site tests](https://github.com/h0sisume/h0sisume.github.io/actions/runs/52944603863) and [Pages](https://github.com/h0sisume/h0sisume.github.io/actions/runs/52944602402) later passed for `2811b28`. Fourteen live files matched the checkout at that review.

**ELEC1100 verification.** All 28 build checks passed, including the clean rebuild. The ten focused browser tests and the full 238-test Edge and Chromium suite passed. All 328 MathML annotations matched the Markdown in order. Offline Edge checks covered 1440, 921, 920, 801, 800, 390 and 320 px, reduced motion, emulated touch, resets and static reading without JavaScript. Separate checks covered all 794 combinations of the nine demos. All eight C++ examples compiled and passed assertions with host g++ and simulated Arduino I/O. The Arduino toolchain, physical robot, physical phones and branded Google Chrome were not tested.

**PHYS1112-PHYS1114 · University Physics.** [One reader](academy/others/phys1112-phys1114/index.html) under Academy → Others combines both courses in order. Its [manifest](_src/phys1112-phys1114/index.mjs) has ten groups, 48 chapters and 163 searchable topics. Both codes appear in the title for global search. The [prism](assets/dispersion.svg), [twelve demos](assets/phys1112-phys1114.js) and [combined download](academy/others/phys1112-phys1114/PHYS1112-PHYS1114.md) work offline. Pushed as `2abee9e` on `main`. The owner took over Actions and Pages checks for that push.

**University Physics verification.** All 27 build checks passed, including a byte-for-byte clean build. The ten focused browser tests passed. After the interruption, the saved Playwright result for the full 228-test Edge and Chromium run showed a pass with no failed tests. All 1,471 MathML annotations matched the Markdown in order. Offline Edge checks covered 1440, 921, 920, 801, 800, 601, 600, 390 and 320 px, emulated touch, reduced motion, resets and reading without JavaScript. A separate numerical check covered all 468 combinations of the twelve demos. Physical phones and branded Google Chrome remain untested.

**COMP5212 · Machine Learning.** [The reader](academy/comp/comp5212/index.html) sits between COMP3511 and COMP5621 under Academy → COMP. Its [manifest](_src/comp5212/index.mjs) groups 55 chapters and 169 searchable topics into nine parts. The [projection illustration](assets/projection.svg), [ten demos](assets/comp5212.js) and [Markdown download](academy/comp/comp5212/COMP5212.md) are local. Each demo accompanies a worked calculation that can be read offline. Commit `2c62c0f` was pushed to `main`. The owner took over Actions and Pages checks for that revision.

**COMP5212 verification.** All 26 build checks passed, including the byte-for-byte clean rebuild. All 218 browser tests passed (109 each in Edge and Chromium). The 963 MathML annotations match the Markdown in order. Separate checks in Edge opened the local file with and without JavaScript, resized the reader in both directions through 320, 390, 800, 801, 920, 921 and 1440 px, and exercised reduced motion, emulated touch and resets. A separate numerical check covered all 1,242 control combinations across the ten demos. Physical phones and branded Google Chrome remain untested.

**COMP5621 · Computer Networks.** [The reader](academy/comp/comp5621/index.html) follows COMP5212 under Academy → COMP. The [manifest](_src/comp5621/index.mjs) organizes 47 chapters in eight groups with 151 searchable topics. [Ten demonstrations](assets/comp5621.js) accompany static calculations. The [packet illustration](assets/packet-path.svg) and [Markdown download](academy/comp/comp5621/COMP5621.md) are local. Commit `ddf0ced` was pushed to `main`. The owner took over Actions and Pages checks for that revision.

**COMP5621 verification.** All 25 build checks passed, including a byte-for-byte rebuild. All 208 browser tests passed (104 each in Edge and Chromium). The 228 MathML annotations match the Markdown in order. Separate local-file Edge checks covered 1440, 921, 920, 801, 800, 390 and 320 px, reduced motion, emulated touch, control resets and the JavaScript-disabled reader. At 320 px the diagrams also fit at both control extremes. A one-off numerical check covered all 2,840 combinations across the ten demos. Both Python examples returned `PART 7` on local loopback outside the sandbox. No physical phone or branded Google Chrome was tested.

**COMP3511 · Operating Systems.** [The reader](academy/comp/comp3511/index.html) follows COMP3111 under Academy → COMP. The [manifest](_src/comp3511/index.mjs) organizes 46 chapters into nine groups with 149 searchable topics. The [eight demonstrations](assets/comp3511.js), [processor illustration](assets/timeslice.svg) and [Markdown download](academy/comp/comp3511/COMP3511.md) are local. Pushed to `main` as `b4bb386`. The owner took over Actions and Pages verification for that push.

**COMP3511 verification.** All 24 build checks passed, including a byte-for-byte rebuild. All 198 browser tests passed (99 each in Edge and Chromium). Separate offline Edge checks covered 1440, 921, 920, 801, 800, 390 and 320 px, including emulated touch and reset with reduced motion. With JavaScript disabled at 320 px the reader retained all 46 chapters, 149 topics, 208 MathML expressions and both C++ samples. A separate check covered all 411 control combinations across the eight demos, including comparison with every possible job order for safety and exhaustive eviction choices for optimal replacement. A Windows C++ harness exercised a real file write and simulated short writes, interruptions and process return paths. The examples were not run on a POSIX host. No physical phone or branded Google Chrome was tested.

**MATH4223 · Differential Geometry.** [The reader](academy/math/math4223/index.html) follows MATH3312 under Academy → MATH. Its [manifest](_src/math4223/index.mjs) organizes 36 chapters into seven groups with 112 searchable topics. The [six diagrams](assets/math4223.js) supplement worked calculations. The [header illustration](assets/geodesics.svg) and [Markdown download](academy/math/math4223/MATH4223.md) are local assets. Pushed to `main` as `bc969e4`. The owner took over Actions and Pages verification for that push.

**MATH4223 verification.** A clean build matched the generated files byte for byte. All 23 build checks and 188 browser tests passed (94 each in Edge and Chromium), including the ordered comparison of all 1,018 MathML annotations in this reader. Separate local-file checks in Edge covered 1440, 390 and 320 px widths, including touch and reset on all seven sliders at 320 px with reduced motion. A one-off numerical check exercised all 502 slider combinations, including the straight saddle section, the signed latitude turn and the area of a spherical triangle. No physical phone or branded Google Chrome was tested.

**MATH3312 · Numerical Analysis.** [Numerical Analysis](academy/math/math3312/index.html) follows MATH3043 under Academy → MATH. Its [manifest](_src/math3312/index.mjs) organizes 38 chapters into eight groups with 128 searchable topics, [six demonstrations](assets/math3312.js), a [quadrature illustration](assets/quadrature.svg) and a [Markdown download](academy/math/math3312/MATH3312.md). Generated output and tests accompany the source. Pushed as `aa18037` after documentation commit `7c7b74c`. The first run exposed an intermittent shortcut failure in the MATH2043 browser test. The test-only fix `dcb0dd7` waits for the shared search shortcut to be ready. Use `openSearchWithShortcut(page)` for equivalent scenarios in [site.spec.mjs](tests/site.spec.mjs). [Site tests](https://github.com/h0sisume/h0sisume.github.io/actions/runs/52761491786) and the separate [Pages deployment](https://github.com/h0sisume/h0sisume.github.io/actions/runs/52761489926) passed at `dcb0dd7`.

**MATH3312 verification.** All 22 build checks passed, including byte-for-byte reproduction, and 178 Playwright tests passed (89 each in Edge and Chromium). The reader preserves 1,409 ordered MathML annotations. A local-file Edge check with emulated touch inspected the desktop and phone layouts and exercised all six controls at 320 px. A separate one-off check evaluated all 20,369 slider combinations for invalid values, checking the bisection bound, Runge interpolation against divided differences and power iteration against normalized products. The numerical checks supplement the browser scenarios. No physical phone or branded Google Chrome was tested.

**Completed and pushed.** The visual refresh, earlier course expansion, credit removal and expanded tests are in `d39bd3f`. Three subsequent changes added static readers, numbered Markdown, illustrations, search entries, downloads, five demos per course and tests.

| Commit on `main` | Reader | Scope |
| --- | --- | --- |
| `05fce89` | [MATH2043](academy/math/math2043/index.html) | Mathematical Analysis, 42 chapters in eight groups |
| `2719465` | [MATH3043](academy/math/math3043/index.html) | Real Analysis, 27 chapters in four groups |
| `395c59e` | [COMP3111](academy/comp/comp3111/index.html) | Software Engineering, 30 chapters in nine groups following a campus camera loan service |

**Publication verified for `395c59e`.** [Site tests](https://github.com/h0sisume/h0sisume.github.io/actions/runs/52714043025) passed Build, Edge and Chromium. The separate [Pages run](https://github.com/h0sisume/h0sisume.github.io/actions/runs/52714041528) built and deployed successfully. The live home page, five section landing pages, three readers above and search index matched local bytes. The owner waived workflow and Pages checks for the subsequent documentation-only push.

**Previous local verification.** The COMP3111 implementation passed 21 build checks and 168 browser tests (84 each in Edge and Chromium). A clean build matched the generated files at that revision byte for byte. The reader preserves 103 MathML annotations and ten code and diagram blocks. Separate checks ran the Java snippets together in a temporary harness and exercised all five demos from a local file in Edge with emulated touch. The harness is outside the test suite. No physical phone or branded Google Chrome was tested.

**Earlier handover review at `7c7b74c`.** All 20 checks selected by `node --test --test-skip-pattern="^a clean build" tests/build.test.mjs` passed. Playwright listed 84 tests per browser. Separate checks verified documentation links and headings, course counts and downloads, chapter IDs, private archive coverage and whitespace. The review skipped the clean rebuild and full browser runs because implementation files were unchanged. Recheck the working tree before relying on this snapshot.

## Decisions to carry forward

| When | How to proceed |
| --- | --- |
| A prompt introduces or revises a rule for future implementation | Record the rule in `HANDOVER.md` during the same session, even for a small task. State when it applies and preserve any exceptions. Update the existing entry if the rule changes. Keep one-time instructions scoped to their task. |
| Any site change | Keep the site static and publishable from the repository root on GitHub Pages. Support opening a local copy directly. Preserve the five sections in Japanese vowel order, the existing personal identity, offline reading and ordinary links. |
| Browser or layout work | Target Edge and Chrome on desktop and phones. Improve compatibility incrementally. Check touch and keyboard use, narrow screens and reduced motion. State which browsers and devices were actually exercised. |
| Adding or expanding a course | Write a self-contained reference in original words. Cover every core concept, principle, theorem, formula and its conditions within the requested scope. Combine repeated explanations and omit routine examples where that improves clarity. Keep intentional overlap with other courses. Include several worked examples and interactive demos for difficult points in technical courses. Record provenance privately and keep it out of course pages, downloads and manifests. |
| Language courses under Academy → Others → LANG | Organise the material around how someone learns and uses the language. Include a vocabulary reference in or alongside the reader. Pictures, technical worked examples and interactive demos are optional for language courses. Keep the private archive and shared reader conventions. Cantonese uses Traditional Chinese, Yale, Jyutping and English. These transcription choices belong to this course. |
| Working from existing notes | Start with the local course and examples when extending them. Consult original files if the task needs them. A new course based on supplied materials or a source audit may require them from the outset. |
| UI and icon work | Follow the [visual system](#visual-system). Favour conceptual, minimal, geometric graphic design. Preserve the sparse purple and black composition and give each illustrated course one recognisable visual idea. |
| Main implementation | Update the relevant tests, [README.md](README.md) and this handover in the same work. Update the testing guide when commands or coverage change. A small fix can defer unrelated documentation or broad test work. Still verify the affected behaviour. |
| Test development | Prefer fast, deterministic checks of behaviour, rendering, accessibility and file integrity. A content audit is separate. Avoid repeated expensive page loads, arbitrary sleeps and tests tied to every sentence. Reuse passing results when the relevant implementation and environment are unchanged. Record which checks were skipped and why. |
| Course authoring and token use | Keep one coherent outline, vocabulary and notation. Default to one primary author writing sequentially in logical groups. Reuse a compact source map and avoid repeated full-document reads. Independent mechanical checks can run in parallel. The invitation to use a swarm for University Physics was specific to that task. |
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
| [Otaku](otaku/index.html) | 6 | Directory and five empty lists under `anime/`, `manga/`, `game/`, `music/` and `others/`. Search, minimum rating, sorting and reset are implemented. |

The site has **45 HTML pages, 24 Markdown downloads, 695 chapters, 2,422 topic headings and 122 interactive demos**. The global index has **756 destinations** (45 pages + 16 Utilities rows + 695 chapters). The 2,422 topics are searchable within their respective courses. They do not each add a global entry or HTML page.

### Academy

Each course code links to its authoring manifest. The MATH3312 and MATH4223 readers use the shared math stylesheet and demo helpers. The columns count numbered files, `###` topics and demo mappings. All 24 readers have downloads. The 21 technical readers include demos. Cantonese and Japanese have conversation practice and searchable vocabulary.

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

Run `node _src/build.mjs` at the root after changing `_src/`. A child normally becomes a lowercase hyphenated directory with its own `index.html`. Set a stable explicit `slug` before renaming a title or using a non-Latin title. An index-only child receives a fragment on its parent. Relative paths keep both `file:` and static hosting viable. The builder writes directly into the checkout and never deletes stale output. A failed build can leave partially refreshed pages. Fix the cause, rerun the builder and inspect the diff. Check old paths after moves and review removals individually. Edit sources, rebuild and include all affected generated files together. Direct edits to served CSS, SVG or hand-written browser JS take effect without rebuilding.

The Node.js ES modules use built-ins and invoke Pandoc for each chapter. Conversion runs in batches of four within a course, preserving manifest order and normalising newlines. Pandoc reads GitHub-flavoured Markdown and emits HTML5 sections with a chapter ID prefix. The renderer rewrites its section and table markup, preserves literal tabs and normalises selected MathML operator tags across Pandoc packages. Changes to Pandoc output can break these transformations. Compare actual HTML, topic IDs, demo placement, table wrappers, code and formulas before changing the parser or its version.

### Search and progressive enhancement

The static document contains the reading text, links, chapter list, downloads and examples. Keep them useful without scripts. The deferred scripts add the following behaviour.

- `page-index.js` loads before `site.js`. Global search opens with `/` and matches words in page titles, subtitles and section names. Chapter and Utilities fragment results appear after typing. Check keyboard navigation, focus return and Escape.
- On readers, deferred scripts run in order from `course.js` through the optional course script and `page-index.js` to `site.js`. A visible heading can precede the shortcut listener. In [browser tests](tests/site.spec.mjs), `openSearchWithShortcut(page)` waits until the search button is visible, presses `/` and checks focus before typing. The shared `searchKey()` lives in `site.js`. The course filter calls it on user input after loading. It handles accents, apostrophes within words and dash variants.
- Global chapter results use the Markdown `##` title and course code. The sidebar displays the manifest label. Course search indexes rendered chapters and topics, including code, before demos mount. A query can match both a whole chapter and a topic within it. Preserve ordinary fragment links.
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

For a language course, see [Cantonese](_src/cantonese/index.mjs). Register it under LANG, use the language name as the title and group chapters by learning goals. When omitting artwork, set `course.shortcuts` to chapter IDs and style the links in the course stylesheet. Skip demo-specific instructions when there are no demos. Keep vocabulary tables accessible at phone widths and check the static download. Cantonese and Japanese share [vocabulary.css](assets/vocabulary.css) and [vocabulary.js](assets/vocabulary.js). The manifest’s `course.vocabulary` supplies the language tag for the table cells. Their vocabulary links use bare topic fragments in Markdown because Pandoc adds the chapter prefix in HTML.

1. **Choose a model.** See [COMP2211](_src/comp2211/index.mjs) for maths and custom lab styles, [COMP2711](_src/comp2711/index.mjs) for a step-by-step graph, or [MATH2121](_src/math2121/index.mjs) for slider plots. Register the new export in the right subject in `_src/content.mjs`. Keep the code as `title` and the descriptive name as `subtitle`.
2. **Map chapters.** Set `course.directory` to `new URL('./', import.meta.url)`. Flatten `course.groups` in order. Each `[groupName, items]` contains entries of exactly `[id, label]`. The first entry maps to `01.md`, the next to `02.md` and so on across groups. Use unique IDs matching `^[a-z][a-z0-9-]*$` and compact labels. Preserve the ID when renaming a chapter. Recheck the file mapping after inserting or moving one.
3. **Write for independent reading.** Begin each file with exactly one `##` title immediately followed by an introductory paragraph. Use plain-text `###` headings for searchable topics. Pandoc derives their fragments from the chapter ID and heading. Renaming a heading can break existing links even if the chapter ID survives. Compare old and new anchors when reorganising material.
4. **Explain hard steps.** Cover core ideas, reasoning, syntax, assumptions, pitfalls and appropriate proofs. Distinguish exercise conventions from general language or mathematical rules. Give concrete inputs, intermediate steps, a result and an interpretation. Consolidate repetition within a course where useful. Preserve overlapping material across courses so each remains self-contained.
5. **Preserve notation.** Use GitHub-style tables and fenced samples such as `python`, `cpp`, `bash` and `makefile`. Keep Python indentation, literal escapes and real tabs in Make recipes. For formulas use `math: true`, `$...$` and `$$...$$`. Use `\vert` for absolute values inside tables. Pandoc emits MathML with TeX annotations and fails on math warnings. Put dollar-prefixed code such as MIPS registers inside code spans. The downloadable notes retain the TeX.
6. **Add several demos.** Pair each with an independently understandable static example. Set `illustration`, `script` and any optional `style` to filenames in `assets/`. Map each exact, unique topic heading to a stable demo key in `course.demos`. Choose a key that is unique across the shared test scenario map. Check the rendered heading if markup or punctuation prevents a match. A missing target fails the build. The renderer consumes a matching heading once, so duplicate targets can attach to the wrong chapter in a batch. The per-course build tests check uniqueness.
7. **Test and document.** Add the interaction under the same key in the demo scenarios. Verify the course directory, global and in-course search, anchors, download, phone layout, examples without JS and interactive results. Rebuild, check the inventory and update both root documents for a substantial change.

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

**Coverage.** All 695 archived chapter IDs, source paths and labels matched this checkout. The initial `course-sources-790694d.json` has 11 courses and 229 chapters. Later snapshots are cumulative. Each row below describes the scope of that addition only. Read `additions[]` for details, including exclusions, versions and supplementary sources. The first two additions use `file` and the others use `files[]`.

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
- **Pending MATH2023 review.** The earlier handover reported CC BY-NC 4.0 in the source wording. The archived chapter 24 notice links to CC BY-NC-SA 4.0. This review confirmed the archived link only. Bring both to the owner’s attention for the centralized credits before publishing. Avoid silently resolving the discrepancy or dropping the notice.

### Details worth preserving during edits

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

On a fresh checkout use `npm --prefix tests ci` for the locked browser package. Prefer the installed Edge channel locally. A focused run can select a course or feature with the test title.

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
| [build.test.mjs](tests/build.test.mjs) | Script syntax, byte-for-byte clean build, stale or missing output, `.nojekyll`, local CSS resources, manifests, source-credit regressions, embed and snippet markup, handover file links, global index, chapter numbering and unique demo targets. |
| [browser.mjs](tests/browser.mjs) | Serves the checkout on a temporary loopback port, blocks off-site requests on the fixture page and surfaces script and local HTTP failures. No running server or original PDFs are required. |
| [site.spec.mjs](tests/site.spec.mjs) | All pages, local links and fragments, IDs, images, headings, named controls, active navigation, searches, Utilities rows, exact downloads, clipboard behaviour, sidebar layout and static reading. Compares Python text in COMP1021 and COMP5621, C++ block counts, Make tabs and ordered MathML annotations with source. The suite does not compile or run the course code samples. |
| [sections.spec.mjs](tests/sections.spec.mjs) | Keyboard, focus, skip link, reduced motion, touch navigation and rotation, Idea pagination and runnable frame, Extension, empty and populated Otaku fixtures, reset and no-JS reading. Also opens a local file with clipboard access unavailable. |
| [demos.spec.mjs](tests/demos.spec.mjs), [comp-labs.mjs](tests/comp-labs.mjs), [math-labs.mjs](tests/math-labs.mjs), [physics-labs.mjs](tests/physics-labs.mjs) | One browser test per course that has demos, with a named step for each demo. Verifies the mount, heading, accessible name, live output and interactions. Checks reset behaviour where applicable. The main scenario map merges the three helper modules. |

The suite defines **33 build checks and 131 browser tests per project**, including all 122 demos as steps. The two configured browsers together run 262 tests. These checks cover presentation and interactions. They do not certify the correctness or completeness of the academic material, external websites or all browser and device combinations.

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
4. Verify the remote commit after a push. Unless the owner takes over verification for that push, check the Build, Edge and Chromium jobs for the intended revision. Check Pages separately before reporting a live deployment. For the MATH2043, MATH3043, COMP3111, MATH3312, MATH4223, COMP3511, COMP5621, COMP5212, PHYS1112-PHYS1114 and ELEC1100 pushes the owner chose to monitor Actions and Pages. That choice was specific to those pushes. For a commit-only request, leave the commit local.

## Finishing or pausing

- For major changes, reconcile the inventory, examples, commands, design notes and test descriptions in both root documents with the actual tree. Refresh the checkpoint and remove obsolete advice. Keep public documentation focused on readers.
- Review source and generated diffs together. Check untracked files, local links and whitespace. Include new assets and helpers when committing. Avoid unrelated cleanup or changing personal content. Never discard prior work simply because the session changed.
- If context or time is running low, save completed work in the workspace. Leave a brief checkpoint in the conversation or, when in scope, here. Include the goal, active constraints, base and branch, changed paths, whether generated output is current, checks run and results, unresolved issues, next concrete action, and commit or deployment status. Record where the private archive can be found without pasting its contents.
- At completion, report what changed, what actually passed, any skipped checks or untested environments and whether changes remain local. Do not claim publication from a clean build or a passing test job alone.

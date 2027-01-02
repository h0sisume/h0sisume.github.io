# Testing HOSISUME

Run these commands from the repository root. The build checks generate a temporary
copy and compare it with the working tree. Browser tests serve the files already in
the checkout, including uncommitted changes. Rebuild after editing `_src/` so the
browser sees those changes.

## GitHub Actions

The [Site tests workflow](../.github/workflows/site-tests.yml) runs the full suite on
every branch push and when a pull request opens, reopens or receives new commits.
One push containing several commits tests the final commit. Pull request runs also
test the proposed merge. Local commits wait until you push.

Build, Edge and Chromium run concurrently. Build checks a temporary copy while
the browser jobs serve the committed site. Each browser runs the full suite
with two workers that can share tests from the same file. A failure in one
browser leaves the other running. New pushes cancel older runs for the same
branch or pull request.

CI uses the runner's Microsoft Edge when available, with a Playwright install
as a fallback. The Chromium project uses Playwright's pinned headless shell,
so CI skips the full desktop download.

Open **Actions → Site tests** for logs or to start a manual run. Browser failures
can include a `browser-failures-edge` or `browser-failures-chromium` artifact,
retained for seven days. This workflow
has read-only repository access and does not deploy the site.

## Build checks

With Node.js and Pandoc on your PATH, run

```sh
npm --prefix tests run test:build
```

This needs no npm packages. It checks script syntax, local CSS assets, local file
links in `HANDOVER.md`, the search index for pages, topic rows and chapters,
numbered Markdown files, demo headings and `.nojekyll`. A clean build must match
the working tree byte for byte. The reference build uses Node.js
24 and Pandoc **3.1.11.1**. Other Pandoc versions can produce different HTML.

If output differs, check `pandoc --version` and review the named files. After an
intentional source change, run `node _src/build.mjs` and inspect `git status --short`.
The generator leaves old files behind when pages move.

## Full suite

Use Node.js 24 and Pandoc 3.1.11.1 to match CI, plus Microsoft Edge and the
Chromium headless shell matching the locked Playwright version. The Playwright
dependency is confined to this directory. Install the test
package on a fresh checkout with

```sh
npm --prefix tests ci
```

The local Edge project uses an installed Microsoft Edge and does not require a Chromium
download.

```sh
npm --prefix tests run test:browser -- --project=edge
```

For both browsers, reuse the matching shell if available. If it lives in a
custom cache, set `PLAYWRIGHT_BROWSERS_PATH` to that directory. On a fresh
machine without a cached shell, `npm --prefix tests exec -- playwright install --only-shell chromium`
installs the shell for the locked package. Skip this step for Edge alone.

To run the build checks followed by both browser projects locally, use

```sh
npm --prefix tests test
```

To run only the browser tests, use `npm --prefix tests run test:browser`.

For local verification without a Chromium download, run `npm --prefix tests run test:build`
and then the Edge command above.

Playwright starts and stops a local HTTP server on a free loopback port. It blocks
off-site requests. No Pages deployment, PDF files or running server are needed.

### Otaku collections

Use `npm --prefix tests run test:browser -- --project=edge --grep="VGMdb|Bangumi|Otaku|populated collection"`
for the collection checks. The browser fixtures simulate Bangumi responses and
remote images locally. They cover both Anime feeds, books, games, character
portraits, paginated updates, rejected partial data, cache reuse, views, name
and tag matching, public scores, reset, small screens and failure fallbacks.
The generic page scan checks local images. The gallery tests check remote
image selection using simulated responses. Live availability is a separate check.

The [Music checks](music.spec.mjs) cover VGMdb folder filters, full-width queries,
catalogue order, album and section links, view persistence, narrow widths and
missing artwork. They verify that the page uses its local list without API calls.
The Music build check compares the embedded data with [the JSON snapshot](../_src/vgmdb/music.json)
and checks the allowed fields and cover URL format. See [Updating Music](../README.md#updating-music).

The build suite compares the embedded Bangumi lists with the four JSON snapshots,
checks public fields, unique IDs and the combined size limit, and reproduces
the pages offline. Updating the snapshots is an explicit contributor action
described in [the main guide](../README.md#refreshing-the-bangumi-snapshots).

### Site and Academy

The browser tests check local links, fragments, unique IDs, navigation, both searches,
chapter reading without JavaScript, downloads, Makefile clipboard tabs and each
interactive demo. For courses with math enabled, the tests compare the TeX in each
rendered MathML annotation with the original Markdown and check for rendering errors.

The Utilities tests check the four category indexes without JavaScript, including
the order of the rows and the existing Other URL. With JavaScript enabled, every
Utilities topic result must match the label, category and URL of its row.
The tests also open both Next.js entries through search.

The COMP1021 tests check the COMP directory, both searches and all five demos.
Examples include a negative dividend in Python’s modulo operation, clamped RGB
values, malformed text records, an exam retry and the change of row on a
chessboard. With JavaScript disabled, every rendered Python block must match
its Markdown source exactly. A clipboard test also checks that indentation and
literal backslash escapes survive copying. The suite does not run Python code.

A search for `calculus` must include MATH1013, MATH1014 and MATH2023. MATH1014 tests cover
Fourier coefficients, the Dirichlet integral and the quadrature, polar, Taylor
and Fourier controls. MATH2023 tests follow the MATH directory link, find Green’s
theorem in global search and locate Gabriel’s horn in the course text. The four
diagram tests check the saddle’s zero level, uphill and downhill slopes, reversal
of integration order and what happens when a loop crosses a singularity.
Layout checks cover 1440, 390 and 320 pixel widths.

MATH2043 tests follow the MATH directory link, find Riemann–Stieltjes integration
through global search and use the reader search to reach the uniform convergence
demo and Hodge star discussion. The five scenarios in `math-labs.mjs` check a
strict error bound, Darboux sums, a moving input for powers, limits along two
paths and the constrained second derivative test when its quadratic term vanishes.
To run just these course checks in Edge, use

```sh
npm --prefix tests run test:browser -- --project=edge --grep=MATH2043
```

MATH3043 checks open Real Analysis from MATH, find Radon–Nikodym by typing
a hyphen in global search and follow in-course results to the section plot
and Alexandrov's theorem. The five scenarios check Cantor intervals, simple
function areas, a shrinking spike, vertical and horizontal slices and averages
at a jump. The shared course checks cover the responsive chapter list, the
download and every MathML annotation with JavaScript disabled for reading.

```sh
npm --prefix tests run test:browser -- --project=edge --grep=MATH3043
```

COMP3111 checks follow the Software Engineering link from COMP, find
cyclomatic complexity globally and reach the path example and maturity
index through reader search. Five scenarios in `comp-labs.mjs` check both
ends of an association, borrowing before and after a hold expires, a fault
missed by full branch coverage, function-point adjustments and a schedule
with two critical paths.

```sh
npm --prefix tests run test:browser -- --project=edge --grep=COMP3111
```

COMP3511 checks open Operating Systems from COMP, find the banker’s algorithm
using a straight apostrophe in global search and follow reader results to
the page replacement demo and a POSIX write example. Eight scenarios in
`comp-labs.mjs` cover CPU scheduling, lost updates, safe grants, address
translation, replacement faults, disk movement, inode indexing and access rights.

```sh
npm --prefix tests run test:browser -- --project=edge --grep=COMP3511
```

COMP5212 checks open Machine Learning from COMP, find Sauer’s lemma globally
and use the reader to reach the attention mask demo and Kaiming initialization.
Ten scenarios in `comp-labs.mjs` cover Rademacher complexity, shrinkage,
softmax temperature, split gain, Lloyd updates, PCA, receptive fields, causal
attention, PPO clipping and diffusion noise.

```sh
npm --prefix tests run test:browser -- --project=edge --grep=COMP5212
```

COMP5621 checks open Computer Networks from COMP, find longest prefix matching
globally and follow course search results to adaptive playback and Python
socket code. The JavaScript-disabled check compares both Python examples
with their Markdown source. Ten scenarios in `comp-labs.mjs` exercise packet
timing, web caching, playout, retransmission, Reno, IPv4 fragmentation,
prefix matching, shortest paths, ALOHA and switch learning. The browser
tests do not execute Python or send network traffic from the examples.

```sh
npm --prefix tests run test:browser -- --project=edge --grep=COMP5621
```

MATH3312 checks open Numerical Analysis from MATH, search globally for
Runge–Kutta using a hyphen and find the Runge interpolation plot and Arnoldi
breakdown from the chapter search. Six scenarios in `math-labs.mjs` cover
bisection guarantees, endpoint oscillation, finite difference cancellation,
Euler stability, residual amplification and power iteration with a tied spectrum.
The shared tests also compare the full Markdown and ordered MathML annotations.

```sh
npm --prefix tests run test:browser -- --project=edge --grep=MATH3312
```

MATH4223 checks open Differential Geometry from MATH, find global Gauss–Bonnet
with a hyphen in site search and follow reader results to the spherical
triangle and asymptotic directions. Six scenarios in `math-labs.mjs` check
osculating circles, stereographic projection, a straight saddle section,
the two rims of a torus, signed turning at different latitudes and the
angle excess and area of a spherical triangle.

```sh
npm --prefix tests run test:browser -- --project=edge --grep=MATH4223
```

Use `--grep="LANG1402|Cantonese|Japanese"` to check all three LANG readers, including lookup by either English course code, proposal navigation and IEEE reference search.

The Japanese checks follow LANG to the godan chapter, search for a causative-passive form and filter by kanji, kana, romaji and English. They distinguish ぎ from き, accept half-width katakana and check the vocabulary links and stacked rows at 320 px. The build checks validate group links, field formats and the entry count. They cannot certify the readings, translations or level of proficiency.

The Cantonese checks follow Others → LANG, open the tones chapter through global search and use the vocabulary filter with Traditional Chinese, Yale with and without accents, Jyutping and English. They check clearing, empty results, navigation to a previously filtered group and the narrow layout. The shared tests cover static reading and downloads. Build checks compare the syllable counts in both transcriptions with the characters in each row. They cannot judge the pronunciation itself.

```sh
npm --prefix tests run test:browser -- --project=edge --grep=Cantonese
```

The ELEC1100 test opens the reader from Academy → Others and follows global
and course search results to Kirchhoff’s laws, pulse heating and the Arduino
route sketch. Nine scenarios in `comp-labs.mjs` check loading, reversed current,
Zener regulation, transistor saturation, motor commands, PWM power, sensor
polarity, carry storage and repeated junction readings.

```sh
npm --prefix tests run test:browser -- --project=edge --grep=ELEC1100
```

The University Physics test opens the reader from Academy → Others, finds it
by either PHYS1112 or PHYS1114, and follows search results to diffraction,
gas expansion and total internal reflection. The twelve scenarios in
`physics-labs.mjs` cover projectiles, collisions, rolling, standing waves,
thermodynamic paths, Carnot efficiency, Gauss’s law, RC charging, magnetic
deflection, AC resonance, refraction and single-slit diffraction.

```sh
npm --prefix tests run test:browser -- --project=edge --grep=PHYS1112
```

## Extending the tests

Page and chapter expectations come from `_src/content.mjs`, the course manifests
and the numbered Markdown. Keep the search examples and Makefile check in
`site.spec.mjs` aligned with intentional content changes. For a new demo, add an
interaction and expected result under its manifest key in `demos.spec.mjs` or
one of its scenario modules, `comp-labs.mjs`, `math-labs.mjs` or `physics-labs.mjs`.
Playwright writes failure details to the ignored `tests/test-results/` directory.

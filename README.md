# KnowledgeBase

A public, source-backed knowledge base of original study guides and reference notes, written to be
read carefully and checked against their sources.

This edition ships a complete reader-facing site of **40 HTML routes** plus generated
`/notes/search-index.json` and `/notes/graph-index.json` endpoints: an Overview with parallel
Subjects and Courses directories, subject and course directories, 15 standalone
`Algebra 1/Extended` study notes, a notes search page and a site-wide all-notes Quartz graph
(the `Algebra 1/Extended` Study Map also carries its course map graph), the
`Algebra 1/Extended` Study Map and four standalone Stage pages, and a
bilingual English / Simplified Chinese (`zh-Hans`) Info section with seven views per language. Math
renders locally at build time with KaTeX, the project uses dual licensing (MIT for website code, CC
BY-NC-SA 4.0 for original notes, lessons, and illustrations), and AI token usage is aggregated
automatically from local project-attributed records.

## What is on the site

- **Overview** (`/`) — the English entry page. One Subjects directory (Math → Algebra → the 15
  notes in study order) and one Courses directory sit side by side with equal peer headings and
  start open by default (collapsible, persisted separately per page in `localStorage`); there are
  no duplicate entry cards. Expanding `Algebra 1/Extended` shows an ordered list of Stage links
  (with note counts, linking to the standalone Stage pages), one **Study Map** entry, one
  **All notes** link, and a **Course map graph** link. All directories come from one catalog
  source (`src/data/catalog.ts`).
- **Subjects** (`/subjects/`) — subjects grouped into fields in study order, with note counts and
  summaries; currently Math → Algebra with 15 notes. Only fields with published notes appear.
- **Courses** (`/courses/`) — courses grouped under Math in the same open-by-default subject →
  course disclosure hierarchy as the homepage (with collapse state persisted separately from `/`);
  expanding a course shows its ordered Stage links, its merged **Study Map** entry, **All notes**
  link to the complete course notes index, and **Course map graph** link; currently
  `Algebra 1/Extended`.
- **Course notes index** (`/courses/algebra-1-extended/notes/`) — every `Algebra 1/Extended` note
  in study order, grouped by the four Study Map stages, with stage jump links, checkpoint links,
  note summaries, and links to the Study Map and the course map graph.
- **Study Map** (`/courses/algebra-1-extended/`) — a concise landing page for `Algebra 1/Extended`
  (`src/pages/courses/algebra-1-extended/index.astro`): a jump bar and short **Before you start**
  section with the entry check, a progressively enhanced **Course study progress** bar backed by
  `localStorage` (`kb-study-progress`), the four-stage Study Map linking to the standalone Stage
  pages (with scope and checkpoint links) and each stage's aligned numbered note links with
  optional studied toggles (without inline Prerequisites or See also metadata), links to **All
  notes** and the course map graph, the **Course map graph** section (`#course-map`) with its
  interactive SVG and complete `#course-map-directory` text fallback, and the license.
- **Stage pages** (`/courses/algebra-1-extended/stage-1/` … `/stage-4/`) — four standalone pages
  (`src/pages/courses/algebra-1-extended/stage-1.astro`…`stage-4.astro`, rendered by
  `src/components/CourseStagePage.astro`). Each is directly accessible and includes a jump bar,
  return link to the Study Map, a link to the course map graph, previous/next stage navigation,
  the stage's study notes with reading times, studied indicators, and prerequisite links, lesson
  sections, a checkpoint, and worked answers. Course content lives in `src/data/algebra-1-extended.ts`.
- **Notes search** (`/notes/`) — a concise search results page for the 15 standalone notes:
  titles, keywords, headings, section metadata, and note text are searched through
  `/notes/search-index.json` with clickable matched section links, a `Clear` button, and URL sync
  for `?q=`; without JavaScript the page still lists all 15 notes with plain summaries as real
  links. A **Sources and license** section records origin and licensing. The former stage-grouped
  notes library and stage filter were removed.
- **Note pages** (`/notes/<slug>/`) — 15 original English study notes, each with a stage
  breadcrumb and sibling strip, reading shortcuts, `Mark as studied` toggles (`kb-study-progress`),
  definitions, theorems and proofs, worked examples, practice exercises with collapsible hints and
  revealable answers, key takeaways, inline Obsidian-style wikilinks with hover/focus previews and
  section-level `Referenced in` backlinks, related notes and a Quartz local notes graph with an
  upstream credit line, accessible Prerequisites / See also / Used later / Referenced in lists,
  source and license statement, and single links to notes search, its focused all-notes graph,
  its course map node, and the course. Math renders at build time with KaTeX. A generated
  `/notes/search-index.json` feeds search.
- **All notes graph** (`/notes/graph/`) — the site-wide Quartz Community graph component
  (`@quartz-community/graph` 0.1.0, MIT) under `#obsidian-graph[data-notes-graph]` with local d3
  and PixiJS builds. `/notes/graph-index.json` contains every published note and its real
  note-to-note links (prerequisite, See Also, and inline wikilinks) from the site-wide
  `src/data/published-notes.ts` registry — no course, stage, or tag nodes and no
  `Algebra 1/Extended` binding. Clicking a node opens the note, dragging and zooming work on
  desktop and touch, the graph icon opens the labelled fullscreen dialog, and
  `?focus=<slug>#obsidian-graph` resolves the focused note in the canvas with a focused-note banner
  (`View relations ↓`, `Clear focus`). The complete all-notes `#directory` text list includes a
  progressively enhanced quick filter and works with a keyboard or without JavaScript; legacy
  `#graph` and `#graph-node-*` anchors redirect to the course map on the course page.
- **Course map graph** (`/courses/algebra-1-extended/#course-map`) — the course-scoped SVG
  rendered by `CourseMapGraph.astro` / `GraphSvg.astro`: 20 nodes (course, stages, notes with
  order numbers) and real relationship edges (same-column edges curve left clear of labels) with
  stage highlighting (keeping incoming prerequisites visible), hover/focus/pin override, edge
  toggles, zoom, `Open page` / `Inspect` click modes with a Node Inspector panel, study-progress
  marks, and `#graph-node-note-<slug>` deep links. Its toolbar starts hidden without JavaScript
  and the complete `#course-map-directory` text directory is the accessible fallback. It is
  discoverable from the Study Map, course entries, course notes index, and Stage pages, never
  from the sidebar.
- **Sidebar** — every page shows a top-left **Search notes** field (`/` keyboard shortcut, native
  GET to `/notes/?q=...`, progressively enhanced with instant matching-note links and a full-search
  link from `/notes/search-index.json`), the three primary rail links (**Overview**, **Info**,
  **Contributing**), and a **Browse** section (**Subjects**, **Courses**, **Notes**, and one
  clearly named **All notes graph** link to `/notes/graph/#obsidian-graph`). The redundant Notes
  library link and the site-wide Course map / Notes graph rail entries are gone.
- **Info** — 14 routes (7 views × 2 locales). `/info/` is the English default and `/info/zh/` is
  Simplified Chinese (`lang="zh-Hans"`); every path is served below the configured base path.
  Non-Info pages remain English-only.

| View | English | Simplified Chinese (`lang="zh-Hans"`) |
| --- | --- | --- |
| Overview | `/info/` | `/info/zh/` |
| AI Token Usage | `/info/token-usage/` | `/info/zh/token-usage/` |
| Contributors | `/info/contributors/` | `/info/zh/contributors/` |
| How to Contribute | `/info/contribute/` | `/info/zh/contribute/` |
| Agent Guide | `/info/agent-guide/` | `/info/zh/agent-guide/` |
| Changelog | `/info/changelog/` | `/info/zh/changelog/` |
| License | `/info/license/` | `/info/zh/license/` |

The four stages and their 15 notes cover:

1. Fields, complex numbers, vectors, and matrices — `real-and-complex-numbers`,
   `fields-and-finite-fields`, `vectors`, `matrices`
2. Vector spaces, spanning, independence, bases, and dimension — `vector-spaces-and-subspaces`,
   `span-and-generating-systems`, `linear-dependence-and-independence`, `basis`, `dimension`,
   `sums-and-direct-sums`
3. Linear maps, coordinates, and determinants — `linear-transformations`,
   `coordinate-and-matrix-representation`, `determinant`
4. Polynomials, eigenvalues, and the minimal polynomial — `polynomials`,
   `diagonalization-and-minimal-polynomial`

## Stack and local setup

- **Astro 7** with static output. Pages are `.astro` route files; Info views render shared
  `InfoPage` components, course stages render through `CourseStagePage.astro`, notes render through
  `[slug].astro` and `NoteBlocks.astro`, and directories and graphs come from typed catalogue,
  search, and graph helpers in `src/lib/`.
- **Quartz notes graph** — `@quartz-community/graph` 0.1.0 (MIT, Quartz Community) renders the
  site-wide all-notes graph and each note page's local graph, with Preact 10.29.8, d3 7.9.2 (ISC),
  and PixiJS 8.24.0 (MIT). `scripts/sync-quartz-graph-assets.mjs` copies
  the d3/PixiJS browser builds and third-party licenses from `node_modules` into the ignored
  `public/vendor/quartz-graph/` folder before dev/build/check; the upstream runtime is rendered at
  build time, its two CDN URLs are rewritten to those local, base-aware assets, and its local
  graph path id is normalized to the trailing-slash route keys so note-local graphs resolve the
  current note. No CDN, analytics, or external fonts/scripts are loaded.
- **Local KaTeX** (`katex@0.18.2`) renders math at build time with local CSS and font files. Pages
  make no external math CDN or font requests.
- **One plain CSS file** (`src/styles/global.css`) with system serif, sans, and monospace stacks,
  light and dark themes following the system preference. Small local scripts provide the Agent
  Guide copy-prompt button, `/notes/` search, course map graph highlighting/zoom, Quartz graph
  interactions, and directory persistence; all content stays readable and usable without
  JavaScript.
- **Small typed/JSON data files** validated by `scripts/validate.mjs`,
  `scripts/validate-algebra-1e.mjs`, `scripts/validate-catalog.mjs`, and unit tests.
- **Node.js 24** target (`.nvmrc` and `package.json` engines).

Requirements: Node.js 24 (for example `nvm use`, which reads `.nvmrc`) and npm.

```sh
npm install
npm run dev
```

### Start from Git

```sh
git clone https://github.com/9DA62C42/KnowledgeBase.git
cd KnowledgeBase
nvm use            # Node 24 from .nvmrc, or install Node 24 another way
npm ci
npm run check
npm run tokens:update
```

To contribute, fork the repository (clone your fork for local work) and create a topic branch from
your base branch (`git switch -c <topic-branch>`), or upload files through GitHub’s web interface;
open a pull request when ready. Anyone can create original notes and illustrations following the
content, source, and license rules. An issue is optional for discussion and is not required before
creating, submitting, or making a small change. Repository administrators or maintainers review
and approve before merging, and handle merges, releases, and deployments. The Agent Guide and its
copyable prompt include the same workflow.

| Command | Purpose |
| --- | --- |
| `npm run sync:graph` | Copy local d3/PixiJS builds and license texts into `public/vendor/quartz-graph/` (also run by `predev`, `prebuild`, and `check`). |
| `npm run dev` | Start the local development server. |
| `npm run build` | Build the static site into `dist/`. |
| `npm run preview` | Serve the built site locally for a final check. |
| `npm run validate` | Validate data (token schema v2 and contributors), hygiene, and documentation guidance. |
| `npm run validate:notes` | Run the standalone Algebra 1/Extended notes validator (data, content, and model checks). |
| `npm run validate:catalog` | Validate built catalog pages, note links, and catalog CSS against an existing `dist/`. |
| `npm test` | Run the unit tests (token aggregation, catalog derivation / real catalog coverage, and the site-wide Quartz graph index plus multi-course and course-map route cases). |
| `npm run check` | Run source validators and tests, build the site, then validate the built output for all 40 routes plus the search and graph index endpoints. |
| `npm run tokens:update` | Refresh `src/data/ai-token-usage.json` from local project-attributed OpenCode/Codex records. |
| `npm run tokens:test` | Run the token aggregation tests locally. |
| `npm run hooks:install` | Install the local Git pre-commit hook that refreshes token data. |

`npm run validate -- --dist` runs data/hygiene validation plus the built-output checks against an
existing `dist/`; pass the same `BASE_PATH` used for the build. `npm run validate:notes -- --dist`
adds the notes built-output checks for the same `BASE_PATH`/`DIST_DIR`. `npm run check` is the
command CI runs.

**After every update or contribution, run `npm run tokens:update` before reporting or handoff** so
the committed aggregate token record stays current. See
[Automatic AI token usage](#automatic-ai-token-usage).

## Site and base path

`astro.config.mjs` reads two optional environment variables:

| Variable | Default | Meaning |
| --- | --- | --- |
| `SITE_URL` | `https://9da62c42.github.io` | Origin used for canonical and alternate URLs. |
| `BASE_PATH` | `/KnowledgeBase` | Subpath the site is served from. Use `/` for a domain root. |

Examples:

```sh
BASE_PATH=/KnowledgeBase npm run check   # default GitHub Pages project subpath
BASE_PATH=/kb-preview npm run check      # another project subpath
BASE_PATH=/ npm run check                # domain root
```

All internal links, course, note, and stage links, catalog links, Info links, and language
switches use `withBase()` in `src/lib/site.ts` plus the route helpers in `src/lib/info.ts` and
`src/lib/notes.ts`, so the same build works at a domain root or below a project subpath. The
search index URL is emitted as a base-prefixed `data-index-url`, and catalog entries store
root-relative routes that are passed through `withBase()` by every template. Pass the same
`BASE_PATH` to the build and to built-output checks. The Pages workflow reads both values from
GitHub Pages configuration and uses them for `npm run check`.

### GitHub Pages deployment

Set the Pages publishing source to **GitHub Actions** in repository settings. The
`.github/workflows/pages.yml` workflow runs on pushes to `main` and can also be run manually from
`main`. It publishes the checked `dist/` through the `github-pages` environment and verifies that
the public homepage, favicon, and search index respond. The project site is at
<https://9da62c42.github.io/KnowledgeBase/>.

## Layout and navigation

Layout tokens in `src/styles/global.css` set the wider shell:

| Token | Value | Purpose |
| --- | --- | --- |
| `--container` | `1440px` | Box max-width is the container plus two `clamp(1rem, 4vw, 1.5rem)` paddings, capped at `1488px` (previously `1180px` / `1228px`). |
| `--content-max` | `1040px` | Article column maximum (previously `780px`). |
| `--rail-width` | `220px` | Desktop left rail width (previously `212px`). |
| `--reading` | `100%` | Plain prose fills the article column instead of being capped in `ch`; code blocks and display math scroll independently. |
| `--shell` gap | `clamp(2.25rem, 3.2vw, 3.25rem)` | Column gap between the rail and article. |

These token values are authoritative. As measured, the container box is `1228px` wide before this
edition and up to `1440px` at a `1440px` viewport and `1488px` on wider screens; the article column
is `971px` at a `1280px` viewport and `1040px` from `1440px` upward (previously `780px`). Paragraphs,
leads, lists, callouts, and panel text now fill the article column (`--reading: 100%`) instead of
stopping at `76ch`/`719px`; code and display math keep their own horizontal scrolling. The desktop
left rail reflows into a compact primary-nav row above the article below `900px`; the top-bar crumb
hides below `620px` so the brand and Repository link fit narrow screens.

### Navigation and active state

- The shared rail holds a top-left **Search notes** field (`/` shortcut, native GET to
  `/notes/?q=...`, progressively enhanced to query `/notes/search-index.json` and show matching
  note links plus a link to full search results), the three primary links **Overview** (`/`),
  **Info** (`/info/`), and a **Contributing** shortcut to `/info/contribute/`, plus a **Browse**
  section with **Subjects**, **Courses**, **Notes**, and one clearly named **All notes graph**
  link (`/notes/graph/#obsidian-graph`). The rail stays English-only. The course map graph is not
  a site-wide rail entry; it is discovered on its course page and course entries.
- On `/`, Overview has `aria-current="page"`.
- On course routes (`/courses/...`, including the Courses directory, the Study Map, the course
  notes index, and all four Stage pages), Overview is the active section with
  `aria-current="true"` (not `aria-current="page"`), and the top-bar crumb reads **Courses**.
- On note routes (`/notes/...`, including notes search, every note page, and the all-notes
  graph), Overview is the active section with `aria-current="true"` and the crumb reads **Notes**.
- On subject routes (`/subjects/...`), Overview is the active section with `aria-current="true"`
  and the crumb reads **Subjects**.
- On every Info descendant, including `/info/zh/...`, Info has `aria-current="page"`; the
  Contributing shortcut does not duplicate `aria-current`. The crumb reads **Info**; on `/` it reads
  **Overview**.
- Non-Info pages are English-only: no language controls, Info section bar, or `hreflang` alternates.
- Stage pages are directly accessible and provide a return link to the Study Map, a course map
  graph link, plus previous/next stage navigation; note pages carry breadcrumbs back to notes
  search and the course.

### Info section behaviour

- Every Info page starts with `<header class="info-header">`, containing one horizontal
  `<nav class="info-sections">` with seven functional top tabs and `aria-current="page"` on the
  current view: Overview, AI Token Usage, Contributors, How to Contribute, Agent Guide, Changelog,
  and License (with localized labels in Chinese). The section bar uses no script or ARIA tab
  widget; it wraps on narrow screens.
- The same header holds `English` and `简体中文` links. Each points to the **equivalent section**
  in the other language (for example, License EN ↔ License ZH), never back to Overview. Both are
  real links; the current language link has `aria-current="true"`.
- English Info pages use `<html lang="en">`; Simplified Chinese pages use `<html lang="zh-Hans">`.
  Titles and descriptions are localized, each page declares a self-canonical URL, and every Info
  page declares `<link rel="alternate" hreflang="en|zh-Hans|x-default">` siblings (`x-default` is
  the English page).
- Stable anchors are preserved in both languages, including `#purpose`, `#license`,
  `#contributing`, and `#ai-token-usage` on the Info Overview; `#contributing` and
  `#ai-token-usage` link to How to Contribute and AI Token Usage.
- How to Contribute and Agent Guide are self-contained in the page: creating original notes and
  illustrations, submitting a pull request from a fork/branch or GitHub web upload with optional
  issue discussion, files, Node 24 commands, source/license/privacy guidance, token update steps,
  administrator or maintainer review/approval, and handoff notes. They refer to `README.md` and
  `CONTRIBUTING.md` as
  repository-root files and avoid dead deep GitHub document links.
- Empty states in AI Token Usage and Contributors are truthful and concise when their data files are
  empty.

## Local KaTeX math

- `katex@0.18.2` is a local npm dependency (`package.json` / `package-lock.json`).
  `src/layouts/BaseLayout.astro` imports `katex/dist/katex.min.css`, so Astro/Vite emits the KaTeX
  CSS and font files into `dist/_astro/`. Pages make no external CSS or font requests.
- `src/lib/math.ts` exports `renderMathText` (paragraphs with inline and display blocks),
  `renderMathInline` (inline math without paragraph wrappers), and `renderTex` (a single TeX
  expression).
- `renderTex` uses `katex.renderToString` with `output: 'htmlAndMathml'`, `throwOnError: true`, and
  `strict: 'ignore'`. The shared macro `\vv` expands to `\mathbf{v}`. Malformed math fails the
  build.
- Authoring conventions follow the original vault:
  - **Inline math:** `$...$` within a paragraph.
  - **Display math:** `$$...$$` on its own line(s), either a single `$$ ... $$` line or a `$$` block
    closed by `$$`. Display math is not placed inline inside a paragraph.
  - **`\vv`** is a bold-v symbol shorthand, not an argument-taking command.
  - Use standard LaTeX such as `pmatrix`, `\frac`, and `\mathbb{R}`; use `\$` for a literal dollar
    sign.
- Display equations render inside keyboard-focusable, scrollable `.math-display` regions on narrow
  screens, and KaTeX includes MathML for assistive technology.
- Course content in `src/data/algebra-1-extended.ts` and the 15 study notes in
  `src/data/algebra-1e-notes/` use these conventions; old code-styled formulas were replaced with
  rendered math. Note pages also use build-time KaTeX in their tables of contents, note blocks, and
  course/stage pages.

## Licensing

KnowledgeBase uses two licenses, with copyright credited to **KnowledgeBase contributors** (a
neutral collective, with no personal names):

- **MIT — website application and infrastructure code:** `src/lib/`, `src/layouts/`,
  `src/styles/`, shared components (`Site*`, `InfoHeader`, `InfoPage`, `TokenUsageSection`,
  `CourseStagePage`, catalog/directory components, `NoteBlocks`, and graph/search UI code
  including `CourseMapGraph.astro` and `QuartzGraph.astro`), `src/lib/catalog.ts` and
  `src/lib/notes*.ts`, page templates in `src/pages/`, tooling,
  validation, and aggregation in `scripts/` (including `validate-algebra-1e.mjs`,
  `validate-catalog.mjs`, and `catalog.test.mjs`), and configs (`astro.config.mjs`,
  `tsconfig.json`, `package.json`, `.github/`). Full text: [`LICENSES/MIT.txt`](LICENSES/MIT.txt)
  — Copyright (c) 2026 KnowledgeBase contributors. Official license:
  <https://opensource.org/license/mit>.
- **CC BY-NC-SA 4.0 — original notes, course lessons, illustrations, and the code that generates
  them:** `src/data/algebra-1-extended.ts`, `src/data/algebra-1e-notes/**` (15 notes plus stage
  metadata and content types), `src/data/published-notes.ts`, `src/data/catalog.ts` and
  `src/data/courses.ts`, original Info prose in `src/components/info/`,
  the original illustration/mark `public/favicon.svg`,
  README/CONTRIBUTING/AGENTS/CLAUDE/changelog prose, and future scripts that generate notes or
  illustrations.
  Full legal code: [`LICENSES/CC-BY-NC-SA-4.0.txt`](LICENSES/CC-BY-NC-SA-4.0.txt). Official links:
  <https://creativecommons.org/licenses/by-nc-sa/4.0/> and
  <https://creativecommons.org/licenses/by-nc-sa/4.0/legalcode.en>. Reuse requires credit to
  KnowledgeBase contributors, a link to the license, an indication of changes, non-commercial use,
  and share-alike licensing of adaptations.

`LICENSES/README.md` maps the directories and the SPDX header convention for new or mixed files:
`SPDX-License-Identifier: MIT` for code and `SPDX-License-Identifier: CC-BY-NC-SA-4.0` for content.
Third-party notes, images, quotations, and data keep their own licenses and attribution, which stay
with the material. npm dependencies (`node_modules/`) and other third-party packages are not
covered by the project licenses. The dedicated bilingual License pages (`/info/license/` and
`/info/zh/license/`) present this scope in both languages.

When contributing, create original notes and illustrations and add public-domain or compatibly
licensed third-party material with proper attribution; keep third-party material under its own
license; record sources visibly; use original examples; and keep personal data, credentials, local
paths, private exports, and old vault material out of the repository.

## Automatic AI token usage

`src/data/ai-token-usage.json` is the single shared source for both AI Token Usage views. It is
aggregated from local OpenCode and Codex session records attributable to this checkout, from a
fixed counting start of **2026-12-25 10:52 UTC+08** (`2026-12-25T02:52:00Z`, inclusive). The
counting start is never rolled forward.

The data file uses `schemaVersion: 2` with strict keys: `schemaVersion`, `scope`
(`project-attributed`), `unit` (`tokens`), `countingStart`, `countingStartLocal`, `generatedAt`,
`methodologyVersion` (`1`), `sources`, `totalSessions`, and `totalTokens`. Each source entry has
`id` (`opencode` or `codex`), `label`, `sessions`, `inputTokens`, `cachedInputTokens`,
`outputTokens`, `reasoningTokens`, and `totalTokens`. Normalization rules:

- Input totals include cached and cache-write tokens; output totals include reasoning where
  reported.
- `cachedInputTokens` and `reasoningTokens` are subsets already included in the totals and are never
  added twice.
- `totalTokens = inputTokens + outputTokens` per source; top-level totals sum the sources.
- An empty record has `sources: []`, `totalSessions: 0`, and `totalTokens: 0`; the page then shows a
  truthful empty state.

Local sources and overrides:

- **OpenCode:** SQLite database `~/.local/share/opencode/opencode.db`, table `session_v2`. Rows
  count when `directory` matches this repository or its worktrees and `time_created` is at or after
  the counting start; forked copies (`fork_session_id`) are excluded, sessions are deduped by id,
  and each raw column is totalled once (input + output + reasoning + cache read + cache write).
- **Codex:** JSONL files under `~/.codex/sessions` and `~/.codex/archived_sessions`. Records count
  when `session_meta.cwd` matches this repository or its worktrees and the timestamp is at or after
  the counting start; inherited or forked histories are skipped, sessions are deduped by id keeping
  the highest cumulative `total_tokens`, and cached/reasoning tokens are treated as subsets rather
  than added again.
- Environment overrides: `OPENCODE_DB`, `CODEX_HOME`, `TOKEN_USAGE_TARGET`. CLI options: `--repo`,
  `--target`, `--now`, `--quiet`, `--allow-empty`.
- Scripts: `scripts/token-usage/lib.mjs`, `scripts/token-usage/update.mjs`, and tests in
  `scripts/token-usage/update.test.mjs` (run by `npm run tokens:test`).

Safety and persistence:

- `npm run tokens:update` uses a lock file (`src/data/.ai-token-usage.lock`, ignored by Git) and
  atomic temp+rename writes. It preserves the previous valid JSON when local reads or parsing fail
  and refuses to overwrite existing non-empty data with zero unless `--allow-empty` is passed. It
  outputs only aggregate numbers and labels — never session IDs, titles, content, paths, or
  credentials.
- `npm run hooks:install` installs the local Git pre-commit hook (`scripts/git-hooks/pre-commit`)
  into `.git/hooks/pre-commit`. On commits in this checkout it runs
  `node scripts/token-usage/update.mjs --quiet` and, when successful, stages
  `src/data/ai-token-usage.json`; a failure does not block the commit. Orca agent hooks
  (`orca agent hooks`) are status/reporting hooks for installed agents (Claude/Codex/Copilot), not
  a universal post-update token aggregation hook; the local Git hook is the persistent project
  trigger.
- Because hooks run only on commits in this checkout, all contributors and agents must run
  `npm run tokens:update` after every update or contribution and before reporting or handoff. CI
  never reads local user records; it validates the committed aggregate JSON only.

Coverage and display: the totals cover local OpenCode and Codex session records attributable to
this checkout/worktree from the fixed counting start. They do not include other agents or tools
without local readable records, bot-workspace sessions, cloud-side usage, or sessions outside this
checkout. Both language views show the counting start, last updated time (`generatedAt`), a
per-source table, the coverage note, and update instructions, or a truthful empty state when no
records exist. Tests cover repeated runs (idempotent), empty records, unreadable/corrupt records
preserving previous data, dedupe and cumulative totals, incremental new sessions,
concurrency/locking, and sensitive-content exclusion.

## Versioning

The first edition is `0.1.0`. Agents bump the patch for fixes and small edits or the minor
for new features and notes, once per changelog entry. Only the owner can request a major bump.
See [Versioning](CONTRIBUTING.md#versioning).

## Changelog

The bilingual Changelog lives at `/info/changelog/` and `/info/zh/changelog/`. Entries are
maintained newest-first in a small typed array in `src/components/info/InfoChangelog.astro` and
render as a Git-style timeline: a continuous connector line links dated entries, and each entry is
a native `<details>` disclosure that starts collapsed, showing its version, date, title, and concise
summary. Expanding an entry (click, Enter, or Space) reveals the full verified update list; the
connector line stays intact in both collapsed and expanded states. The deployment entry (2026-12-29,
id `changelog-2026-12-29-github-pages`) records the GitHub Pages publishing workflow and its public
site checks. The same date's `changelog-2026-12-29-site-alignment` entry records visual alignment and
hierarchy, including numbered-list gutters, long-title wraps, Info tabs and term lists, mobile table
scrolling, live search styling, and the note-local Quartz graph path fix; the earlier 2026-12-29
entry (`changelog-2026-12-29-study-map-list`) records the Study Map list cleanup; the
`2026-12-27` entries record the single sidebar **All notes graph** entry, the site-wide Quartz
all-notes graph and directory, and the course-scoped course map graph
(`changelog-2026-12-27-graph-navigation`), the upstream Quartz notes graph and simplified
navigation (`changelog-2026-12-27-quartz-graph`), and the completed initial edition (directories,
15 notes, search, knowledge graph, Stage pages, local KaTeX, Info views, dual licensing, token
accounting, Agent prompts, and optional-issue workflow).

Every reader-facing update adds a dated changelog entry in the same change or pull request, with a
concise summary and full detail items in both languages; list only verified completed items and
link affected pages or files. Do not add speculative, unfinished, or placeholder entries.
Internal-only changes may be omitted. Keep English and Simplified Chinese entries aligned.

## Project structure

```text
.
├── .github/workflows/ci.yml        Build/check-only CI for pull requests
├── .github/workflows/pages.yml     Validated GitHub Pages deployment from main
├── LICENSES/
│   ├── README.md                   License scope map and SPDX header convention
│   ├── MIT.txt                     MIT license text (website code)
│   ├── CC-BY-NC-SA-4.0.txt         CC BY-NC-SA 4.0 legal code (original content)
│   └── third-party/                Quartz graph, d3, PixiJS, and Preact license texts
├── astro.config.mjs                Site, base, trailingSlash, build format
├── public/favicon.svg              Original KnowledgeBase mark, no external assets
├── scripts/
│   ├── validate.mjs                Data, hygiene, route, link, nav, math, and content checks
│   ├── validate-algebra-1e.mjs     Standalone notes, search, course-map/all-notes graph, built-output validator
│   ├── validate-catalog.mjs        Built-output Subjects / Courses / note-links catalog validator
│   ├── catalog.test.mjs            Catalog derivation and real-catalog tests
│   ├── quartz-graph.test.mjs       Site-wide Quartz graph, multi-course/shared-note, and course-map route tests
│   ├── sync-quartz-graph-assets.mjs Copies local d3/PixiJS builds and licenses into public/vendor
│   ├── install-git-hooks.mjs       Installs the local pre-commit hook
│   ├── git-hooks/pre-commit        Refreshes and stages aggregate token data locally
│   └── token-usage/
│       ├── lib.mjs                 Token aggregation library
│       ├── update.mjs              Local aggregation CLI
│       └── update.test.mjs         Aggregation tests
├── src/
│   ├── components/
│   │   ├── CatalogNoteList.astro   Shared catalog note list grouped by stage
│   │   ├── CourseDirectory.astro   Catalog course directory and cards
│   │   ├── CourseEntry.astro       Expandable course row: Study Map, All notes, Stage list
│   │   ├── DirectoryPersistence.astro  Homepage disclosure state persistence
│   │   ├── SubjectDirectory.astro  Subject → field → note directory
│   │   ├── CourseStagePage.astro   Shared standalone Stage page shell
│   │   ├── InfoHeader.astro        Seven-tab Info bar + English / 简体中文 switch
│   │   ├── InfoPage.astro          Shared Info shell, metadata, alternates
│   │   ├── SiteFooter.astro        Footer links and license statement
│   │   ├── SiteHeader.astro        Top bar: brand, crumb, repository link
│   │   ├── SiteRail.astro          Sidebar: search, primary nav, single All notes graph link
│   │   ├── TokenUsageSection.astro Localized token panel from shared data
│   │   ├── graph/
│   │   │   ├── CourseMapGraph.astro Course map graph section on the course Study Map page
│   │   │   ├── GraphSvg.astro      Course-map graph SVG and linked nodes
│   │   │   └── QuartzGraph.astro   Upstream Quartz graph component host
│   │   ├── notes/
│   │   │   └── NoteBlocks.astro    Note block renderer (paragraphs, definitions, theorems, examples)
│   │   └── info/
│   │       ├── AgentPromptCopy.astro Agent Guide copy-prompt panel (local enhancement)
│   │       ├── InfoOverview.astro
│   │       ├── InfoTokenUsage.astro
│   │       ├── InfoContributors.astro
│   │       ├── InfoContribute.astro
│   │       ├── InfoAgentGuide.astro
│   │       ├── InfoChangelog.astro  Newest-first typed changelog entries
│   │       └── InfoLicense.astro    Bilingual licensing scope
│   ├── config.ts                   Site name and public repository URL
│   ├── data/
│   │   ├── algebra-1-extended.ts   Four stages, lessons, checkpoints, worked answers
│   │   ├── algebra-1e-notes/
│   │   │   ├── index.ts            Registry and exports for the 15 notes
│   │   │   ├── stages.ts           Stage labels and focus
│   │   │   ├── types.ts            Note content schema
│   │   │   └── <slug>.ts           15 original note content files
│   │   ├── published-notes.ts      Site-wide published notes registry (currently the 15 notes)
│   │   ├── catalog.ts              Subjects, fields, courses, note taxonomy, derived directories
│   │   ├── courses.ts              Backward-compatible re-exports of the catalog course data
│   │   ├── ai-token-usage.json     Automatic aggregate token record (schema v2)
│   │   └── contributors.json       Opt-in public credit list
│   ├── layouts/BaseLayout.astro    Shared shell: lang, metadata, local KaTeX CSS
│   ├── lib/
│   │   ├── catalog.ts              Pure catalog builder and validator
│   │   ├── notes.ts                Note routes, connections, reading-time helpers
│   │   ├── notes-search.ts         Plain-text, token, and search-index helpers
│   │   ├── notes-graph.ts          Course map model/edge paths and site-wide Quartz note graph
│   │   ├── quartz-graph.ts         Build-time Quartz component render + local asset URLs
│   │   ├── notes-render.ts         Build-time KaTeX + wikilink renderer
│   │   ├── wikilinks.ts            Obsidian-style wikilink parser/resolver
│   │   ├── contributors.ts         Public credit validation
│   │   ├── info.ts                 Info routes, labels, language helpers
│   │   ├── math.ts                 Build-time KaTeX renderer ($...$, $$...$$, \vv)
│   │   ├── nav.ts                  Primary nav items and active-route matching
│   │   ├── site.ts                 withBase() link helper
│   │   └── token-usage.ts          Token record validation and localized formatting
│   ├── pages/
│   │   ├── index.astro             Overview home route (/) — Subjects and Courses directories
│   │   ├── subjects/index.astro    Subject and field directory (/subjects/)
│   │   ├── courses/index.astro     Course directory (/courses/)
│   │   ├── courses/algebra-1-extended/
│   │   │   ├── index.astro         Study Map landing + course map #course-map (/courses/algebra-1-extended/)
│   │   │   ├── notes.astro         Course notes index (/courses/algebra-1-extended/notes/)
│   │   │   └── stage-1.astro … stage-4.astro  Standalone Stage pages
│   │   ├── notes/
│   │   │   ├── index.astro         Notes search page (/notes/)
│   │   │   ├── [slug].astro        15 standalone note pages (/notes/<slug>/) with local Quartz graph
│   │   │   ├── graph.astro         Site-wide all-notes Quartz graph + directory (/notes/graph/)
│   │   │   ├── search-index.json.ts Generated search index endpoint
│   │   │   └── graph-index.json.ts Generated site-wide Quartz graph index endpoint
│   │   ├── info/                   English Info route files (7 views)
│   │   └── info/zh/                Simplified Chinese Info route files (7 views)
│   └── styles/global.css           Warm paper theme, dark mode, wider responsive layout
├── AGENTS.md / CLAUDE.md           Agent working guide (identical mirrors)
├── CONTRIBUTING.md                 Workflow, content/math/Info rules, tokens, licensing
├── README.md
└── package.json
```

## Editing content

- **Overview and directories:** the introduction and two-column Subjects/Courses layout live in
  `src/pages/index.astro`; subjects, fields, courses, and note taxonomy live in
  `src/data/catalog.ts` and derive through `src/lib/catalog.ts` into `SubjectDirectory.astro`,
  `CourseDirectory.astro`, `CatalogNoteList.astro`, `/subjects/`, `/courses/`, and
  `/courses/algebra-1-extended/notes/`. Keep courses grouped by subject, give each course one
  Study Map entry plus All notes, and never add cards for absent courses or fields with no
  published notes. Every published note must have one taxonomy entry.
- **Study notes:** each note lives in `src/data/algebra-1e-notes/<slug>.ts` with its metadata and
  structured blocks (`types.ts`); `index.ts` registers all 15 notes, `published-notes.ts` is the
  site-wide registry consumed by the all-notes graph, search, and note routes, and `stages.ts`
  holds the four stage labels. `/notes/[slug].astro` renders the note with its local Quartz graph
  and relation lists, `/notes/index.astro` renders the search page, `/notes/graph.astro` renders
  the site-wide all-notes graph and text directory, `search-index.json.ts` emits the search index,
  and `graph-index.json.ts` emits the site-wide published-notes Quartz graph index. Prerequisites
  and See Also slugs must resolve; keep math in the [Local KaTeX math](#local-katex-math)
  conventions and include the source/license statement and practice answers. Run
  `npm run validate:notes` after note changes.
- **Course:** stage lessons, checkpoints, and worked answers live in
  `src/data/algebra-1-extended.ts`; the Study Map landing is
  `src/pages/courses/algebra-1-extended/index.astro` and includes the course map graph section
  (`#course-map`, rendered by `CourseMapGraph.astro`). Keep the Study Map stage lists to aligned
  numbered note links only — no inline Prerequisites or See also metadata; use a fixed number
  gutter and hanging indent for long titles. Stage pages, note pages, and the course map directory
  keep their prerequisite, See also, and unlock relations. The four Stage route files render
  `CourseStagePage.astro`, including each stage's linked notes and prerequisite labels and a link
  to the course map graph. Keep each stage directly accessible with a Study Map return link,
  previous/next navigation, checkpoint, and worked answers, and keep the course map discoverable
  from the Study Map, course notes index, and Stage pages (never the sidebar). Follow the [Local
  KaTeX math](#local-katex-math) conventions and present `Algebra 1/Extended` as a self-contained
  KnowledgeBase study guide, without defensive disclaimers and without implying official
  affiliation or endorsement.
- **Info routes:** each file under `src/pages/info/` and `src/pages/info/zh/` is a thin wrapper
  rendering `<InfoPage lang="en|zh-Hans" section="..." />`. Section order, slugs, and localized
  labels live in `src/lib/info.ts`. Add a new Info view in both language directories and register
  it in `src/lib/info.ts`, `InfoPage.astro`, and the validator.
- **Info copy:** each view has one bilingual component under `src/components/info/`; edit the
  English and Simplified Chinese strings together. Shared ids and anchors stay identical across
  languages. Keep copy concise, positive, direct, and reader-facing; state licensing and token
  coverage factually; keep source, license, and privacy requirements as concise positive guidance.
  The Agent Guide's copyable prompt text lives in `AgentPromptCopy.astro` and stays aligned with
  this documentation in both languages.
- **Changelog:** add a versioned, dated entry (localized `title`, `summary`, and `items`) at the top of the
  typed array in `src/components/info/InfoChangelog.astro` for every reader-facing update, in both
  languages, with only verified completed items and links to affected pages or files. Entries stay
  collapsed by default in the timeline; keep the summary concise and put full details in `items`.
- **Info metadata and navigation:** localized titles, descriptions, and `hreflang` alternates are
  defined in `src/components/InfoPage.astro`, and `BaseLayout.astro` renders the metadata and
  canonical URL. The Info section bar and language switch live in `src/components/InfoHeader.astro`;
  primary rail items and active matching live in `src/lib/nav.ts` and `src/components/SiteRail.astro`;
  the top bar (`SiteHeader.astro`) holds the brand, crumb, and repository link.
- **Theme and config:** colors, typography, layout tokens, breakpoints, math display styles, and
  course/Info component styles live in `src/styles/global.css`. `src/config.ts` holds the public
  GitHub URL used by header, footer, and Info links. Keep external repo links useful and shallow.
- **New routes:** add a thin page in `src/pages/` (or the Info route folders for Info views), keep
  internal links base-aware with `withBase()` and `infoPath()`, link the page from real navigation
  or content, and update the validator route list and changelog.

Any new page should use real, working links and avoid placeholder controls, fabricated content,
unfinished status labels, or untranslated leftovers in one language. The site stays free of
analytics, tracking, third-party embeds, and external scripts; the Quartz graph libraries are
served locally from `public/vendor/quartz-graph/` and keep their upstream licenses. Keep
client-side JavaScript limited to small local progressive enhancements such as the Agent Guide
copy-prompt button, `/notes/` search, course map graph highlighting/zoom, and Quartz graph
interaction, keep working no-JavaScript fallbacks, and keep pages free of external fonts, styles,
and embeds.

## Checks and CI

`npm run check` runs the full local gate:

1. `scripts/validate.mjs` validates contributor and token data (schema v2), scans project text
   files for personal absolute home-directory paths and hygiene issues, and checks contribution
   guidance alignment.
2. `scripts/validate-algebra-1e.mjs` validates the 15-note data model, metadata, links, math,
   search index, course map model, and site-wide Quartz graph model.
3. `astro build` produces `dist/`, including 40 HTML routes, the search and graph index endpoints,
   local Quartz graph vendor assets under `dist/vendor/quartz-graph/`, and local KaTeX CSS and
   font assets under `dist/_astro/`.
4. `scripts/validate.mjs --dist` verifies all 40 routes: `html lang`, localized titles and
   descriptions, canonical URLs, Info `hreflang` alternates and non-Info absence of alternates;
   base-prefixed internal links, assets, and fragments; the rail's top-left search form and single
   **All notes graph** link (no site-wide course map entry) plus active state (Overview current on
   `/`, Overview active section on Subjects, Courses, Notes, Study Map, note, graph, and Stage
   routes, Info current on Info descendants); seven Info tabs with localized labels, same-section
   English / 简体中文 switch with the current language marked `aria-current="true"`, and stable
   ids; the Subjects and Courses directory home (one heading each, no duplicate entry cards) and
   routes; the course landing with its `#course-map` course map graph and `#course-map-directory`
   fallback; route shells, headings, and internal links for notes search, the all-notes graph page
   (Quartz-only, no course map hooks), the course notes index, and all 15 note pages with local
   Quartz graphs and course map links; standalone Stage pages with return link, course map link,
   previous/next navigation, checkpoint, worked answers, stage note links, and rendered math;
   local KaTeX markup (HTML + MathML) and local CSS/font assets with no external CDN; Quartz
   graph markup, config, local d3/PixiJS URLs, and the site-wide `/notes/graph-index.json`;
   token schema v2 and automatic accounting markers (counting start, last updated time, per-source
   table, coverage note, update instructions, empty state when empty); truthful Contributors empty
   state; no dead deep GitHub document links; no placeholder or defensive phrases; and aligned
   optional-issue workflow wording across README/CONTRIBUTING, contribution guidance, Agent
   prompts, and the rail (covering original notes and illustrations, fork/branch pull requests,
   GitHub web uploads, and administrator or maintainer approval and merge).
5. `scripts/validate-algebra-1e.mjs --dist` checks the built notes search page, all 15 note
   pages (local Quartz graph, fallback, credit line, course map deep link), the course map graph
   and `#course-map-directory` on the course landing, the site-wide all-notes graph page,
   `#directory`, and site-wide graph index, the search index, course/stage note links, internal
   links/fragments, base-path safety, and local assets.
6. `scripts/validate-catalog.mjs` checks the built home directories, `/subjects/`, `/courses/`,
   the course notes index (linking the course map graph), note links, and scoped catalog/styles
   including the Quartz graph host.
7. `node --test` runs the token aggregation tests, `scripts/catalog.test.mjs`, and
   `scripts/quartz-graph.test.mjs` (including multi-course, shared-note, order-tie, and course-map
   route cases).

`npm test` runs the unit tests locally without a build; `npm run tokens:test` runs only the
aggregation tests. `.github/workflows/ci.yml` runs `npm ci` and `npm run check` on Node 24 for pull
requests with read-only repository permissions. `.github/workflows/pages.yml` runs the same checks
on `main` before publishing their output. Both workflows validate the committed aggregate JSON and
data without accessing local user records.

## Contributing

Contributions are welcome through pull requests from a fork or branch, or by uploading files on
GitHub and opening a pull request; issues are optional for discussion. Read
[CONTRIBUTING.md](CONTRIBUTING.md) for the contribution workflow, local commands, math authoring
conventions, Info editing, licensing and source rules, changelog process, and automatic token
accounting.

# Contributing to KnowledgeBase

Thanks for helping improve KnowledgeBase. The project is a public, source-backed knowledge base:
an English Overview at `/` with side-by-side Subjects and Courses directories, subject and course
directories (`/subjects/`, `/courses/`, `/courses/algebra-1-extended/notes/`), 15 standalone
`Algebra 1/Extended` notes (`/notes/<slug>/`), a notes search page (`/notes/`) and site-wide
Quartz all-notes graph (`/notes/graph/`), the `Algebra 1/Extended` Study Map at
`/courses/algebra-1-extended/` (with the course map graph at `#course-map`) with four standalone
Stage pages
(`/courses/algebra-1-extended/stage-1/` … `/stage-4/`), and a bilingual English / Simplified
Chinese Info section at `/info/` and `/info/zh/` with seven views per language (14 Info routes; 40
HTML routes total plus the generated `/notes/search-index.json` and `/notes/graph-index.json`
endpoints). The site renders math locally with KaTeX at build time, uses dual licensing, and
maintains aggregate AI token usage automatically from local project-attributed records.

## Ground rules

- **Original or compatibly licensed:** add original work, public-domain material, or compatibly
  licensed third-party material with proper attribution. Keep third-party material under its own
  license and attribution, and record sources visibly.
- **Licensing is decided:** KnowledgeBase uses MIT for website application and infrastructure code,
  and CC BY-NC-SA 4.0 for original notes, course lessons, illustrations, and the code that generates
  them. Do not relicense third-party material under the project licenses; follow the scope and
  metadata conventions in `LICENSES/README.md`.
- **Make sources visible:** every note, lesson, or claim added to the site shows where it came
  from.
- **Keep it focused:** create original notes and illustrations where they support the content, and
  avoid unrelated generated files, binaries, new dependencies, or scripts without a clear reason.
  The site ships no analytics, external fonts, external math CDN, CDN-hosted scripts, or embeds;
  it uses plain Astro pages, one stylesheet, local progressive enhancements (Agent Guide
  copy-prompt button, `/notes/` search, course map graph highlighting/zoom, Quartz graph
  interaction), and local browser builds of d3/PixiJS for the upstream Quartz graph component,
  each with a working no-JavaScript fallback.
- **No placeholder content:** add features only when they work and are verified. Do not add
  unfinished status labels, note stubs, fake catalogues, fabricated contributors or token totals,
  or controls that do not work. Empty states stay truthful and concise.
- **Keep links real:** do not add dead deep GitHub document paths while the repository has no
  published history. Keep guidance self-contained in the site pages and link the repository root
  only when useful.
- **Refresh token data:** after every update or contribution, run `npm run tokens:update` before
  reporting or handoff, so aggregate token data stays current.
- **Keep docs and pages aligned:** when you change workflow, commands, routes, rules, or reader-facing
  behavior, update `README.md`, `CONTRIBUTING.md`, the Info guidance pages in both languages, and
  the changelog in the same change.

## Rights, sources, and licensing

- **MIT — website application and infrastructure code:** `src/lib/`, `src/layouts/`, `src/styles/`,
  shared components (`Site*`, `InfoHeader`, `InfoPage`, `TokenUsageSection`, `CourseStagePage`,
  catalog/directory components, `NoteBlocks`, and graph/search UI code including
  `CourseMapGraph.astro` and `QuartzGraph.astro`), `src/lib/catalog.ts` and
  `src/lib/notes*.ts`, page templates in `src/pages/`, tooling, validation, and aggregation in
  `scripts/` (including `validate-algebra-1e.mjs`, `validate-catalog.mjs`, and `catalog.test.mjs`),
  configs (`astro.config.mjs`, `tsconfig.json`, `package.json`), and `.github/`. Full text:
  `LICENSES/MIT.txt` — Copyright (c) 2026 KnowledgeBase contributors. Official license:
  <https://opensource.org/license/mit>.
- **CC BY-NC-SA 4.0 — original notes, course lessons, illustrations, and the code that generates
  them:** `src/data/algebra-1-extended.ts`, `src/data/algebra-1e-notes/**` (15 notes plus stage
  metadata and content types), `src/data/published-notes.ts`, `src/data/catalog.ts` and
  `src/data/courses.ts`, original Info prose
  in `src/components/info/`, the original illustration/mark `public/favicon.svg`,
  README/CONTRIBUTING/AGENTS/CLAUDE/changelog prose, and future scripts that generate notes or
  illustrations.
  Full legal code: `LICENSES/CC-BY-NC-SA-4.0.txt`. Official links:
  <https://creativecommons.org/licenses/by-nc-sa/4.0/> and
  <https://creativecommons.org/licenses/by-nc-sa/4.0/legalcode.en>.
- **Attribution:** copyright in the project's original work is credited to **KnowledgeBase
  contributors**, a neutral collective name with no personal names. Reusing CC BY-NC-SA 4.0 content
  requires credit to KnowledgeBase contributors, a link to the license, an indication of changes,
  non-commercial use, and share-alike licensing of adaptations.
- **Third-party material:** third-party notes, images, quotations, and data keep their own licenses
  and attribution. Record the source and license visibly next to the material; do not relicense it
  under the project licenses. The notes graph uses the upstream `@quartz-community/graph` 0.1.0
  component (MIT, Quartz Community) with local d3 (ISC), PixiJS (MIT), and Preact (MIT) builds;
  their license texts live in `LICENSES/third-party/` and are surfaced on the bilingual License
  page.
- **Dependencies:** npm dependencies (`node_modules/`) and other third-party packages are not
  covered by the project licenses; generated `dist/` output and synced
  `public/vendor/quartz-graph/` copies are not committed. Run `npm run sync:graph` (also part of
  `npm run check`, `predev`, and `prebuild`) to copy the local d3/PixiJS builds and licenses from
  the installed npm dependencies.
- **SPDX headers:** new or mixed files can use the convention in `LICENSES/README.md`:
  `SPDX-License-Identifier: MIT` for code files and `SPDX-License-Identifier: CC-BY-NC-SA-4.0` for
  content files.
- **Rights and privacy practices:** add original, public-domain, or compatibly licensed material
  with proper attribution; record sources visibly; use original examples; and keep personal data,
  credentials, local machine paths, private exports, and old vault material out of the repository.
- **License pages:** `/info/license/` and `/info/zh/license/` present the factual licensing scope in
  both languages. Update them if the scope or license files change.

## Notes, illustrations, and pull requests

These steps mirror the in-site How to Contribute and Agent Guide pages. Anyone can create original
notes and illustrations following the content, source, and license rules below, then submit them
through a fork/branch pull request or a GitHub web upload followed by a pull request. An issue is
optional for discussion and is not required before creating, submitting, or making a small change.
Work in your fork or a topic branch; avoid pushing directly to `main`.

1. **Create your content.** Anyone can create original notes and illustrations following the
   content, source, and license rules in this file. An issue is optional if you want to discuss an
   idea first; it is not required before creating, submitting, or making a small change.
2. **Choose how to submit.** Fork the repository on GitHub and create a topic branch from `main`
   (`git switch -c <topic-branch>`), or upload files through GitHub’s web interface and start a
   pull request. Collaborators can also create a branch in this repository. Keep one focused change
   per pull request.
3. **Edit the right files** (see [Editing content](#editing-content) and [Project
   layout](#project-layout)). For Info changes, edit English and Simplified Chinese copy together
   and preserve stable ids and anchors.
4. **Add a changelog entry** for every reader-facing update in
   `src/components/info/InfoChangelog.astro`, in both languages, in the same change or pull request.
5. **Refresh token data:** run `npm run tokens:update` after the update and before running final
   checks or reporting.
6. **Run the checks locally (recommended):** when working in a local clone, use Node 24 to run
   `npm run check`, which includes the notes, catalog, and token tests and validators. For subpath
   work, pass the same `BASE_PATH` to the build and checks, for example
   `BASE_PATH=/kb-preview npm run check`. Run `npm run validate:notes` after note or graph changes
   and `npm run validate:catalog` after catalog or directory changes. GitHub web-upload pull
   requests run the same checks in CI.
7. **Open a pull request** from your fork/branch or GitHub web upload that explains what changed,
   why, which sources apply, the license status of any content added, that token data was
   refreshed, and the commands run with their results (or what was not run locally).
8. **Review, approval, and merge.** A repository administrator or maintainer reviews for accuracy,
   visible sources, license compliance, scope, changelog completeness, and checks. Address review
   comments; an administrator or maintainer approves and merges the pull request. This is a
   collaborative workflow carried out by repository administrators and maintainers.

Do not commit `node_modules/`, `dist/`, `.astro/`, logs, local environment files, or the temporary
token lock file (`src/data/.ai-token-usage.lock*`); they are ignored by Git. Keep local session
records out of the repository as well. CI runs `npm ci` and `npm run check` on Node 24 for pull
requests. The Pages workflow runs the same checks on `main` before publishing the verified build.

## Local development

Requirements: Node.js 24 (see `.nvmrc`) and npm.

```sh
npm install
npm run dev              # local development server
npm run build            # production build into dist/
npm run preview          # serve the production build locally
npm run validate         # data (token schema v2, contributors), hygiene, and docs guidance
npm run validate:notes   # Algebra 1/Extended notes data, content, links, search, and graph model
npm run validate:catalog # built-output Subjects / Courses / note-links catalog checks
npm test                 # run token aggregation and catalog unit tests
npm run check            # validate + test, build, and verify all 40 built routes
npm run tokens:update    # refresh aggregate AI token data from local records
npm run tokens:test      # run token aggregation tests locally
npm run hooks:install    # install the local Git pre-commit hook
```

### Start from Git

```sh
git clone https://github.com/9DA62C42/KnowledgeBase.git
cd KnowledgeBase
nvm use                  # Node 24 from .nvmrc, or install Node 24 another way
npm ci
npm run check
npm run tokens:update
```

Fork the repository (clone your fork for local work) and create a topic branch from your base branch
(`git switch -c <topic-branch>`), or upload files through GitHub’s web interface. Keep the change
focused, add a dated changelog entry for reader-facing updates, run the checks and token update,
review `git diff`, and open a pull request. Anyone can create original notes and illustrations
following the content, source, and license rules; an issue is optional for discussion and not
required before contributing. Repository administrators or maintainers review and approve before
merging, and handle merges and deployments.

`npm run validate -- --dist` runs the data/hygiene checks plus the built-output checks against an
existing `dist/`; `npm run validate:notes -- --dist` adds the notes built-output checks for the
same `BASE_PATH`/`DIST_DIR`. `npm run check` is the CI command: source validators and tests,
`astro build`, then built-output validation of all 40 routes plus the search and graph index
endpoints.

If you build with a custom base path, pass the same `BASE_PATH` to the build and to built-output
checks:

```sh
BASE_PATH=/kb-preview npm run check
BASE_PATH=/ npm run check
```

`SITE_URL` and `BASE_PATH` are described in `README.md`. The defaults target a GitHub Pages project
site (`https://9da62c42.github.io/KnowledgeBase/`).

## Project layout

- `src/pages/index.astro` — English Overview home (`/`): introduction and two peer directories —
  Subjects (Math → Algebra → 15 notes) and Courses (Math → Algebra 1/Extended) with nested
  expandable subject → course rows. There are no duplicate top entry cards; each course row has
  one Study Map entry, one All notes link, and an ordered Stage link list.
- `src/pages/subjects/index.astro`, `src/pages/courses/index.astro` — subject/field directory
  (`/subjects/`) and course directory (`/courses/`), both derived from the catalog.
- `src/pages/courses/algebra-1-extended/notes.astro` — course notes index
  (`/courses/algebra-1-extended/notes/`): every course note grouped by Study Map stage.
- `src/data/catalog.ts` — single source of truth for subjects, fields, courses (including scope,
  stage count, Study Map, notes, and graph links), and per-note taxonomy; exports the derived
  directories. `src/data/courses.ts` is a backward-compatible re-export shim.
- `src/lib/catalog.ts` — pure catalog builder and validator (`buildCatalog`,
  `validateCatalogInput`) used by data and tests.
- `src/components/SubjectDirectory.astro`, `CourseDirectory.astro`, `CourseEntry.astro`,
  `CatalogNoteList.astro`, `DirectoryPersistence.astro` — shared catalog directory, expandable
  course entry (Study Map, All notes, ordered Stage link list), note-list renderers, and the
  homepage disclosure-state persistence script.
- `src/data/algebra-1e-notes/` — 15 original note content files (`<slug>.ts`), plus `types.ts`
  (block/meta schema), `stages.ts` (four stage labels), and `index.ts` (registry, lookup by slug,
  stage order).
- `src/pages/notes/index.astro` — notes search page (`/notes/`) backed by
  `/notes/search-index.json`, with a complete static no-JavaScript list of all published notes.
- `src/pages/notes/[slug].astro` — renders all 15 standalone note pages (`/notes/<slug>/`) through
  `src/components/notes/NoteBlocks.astro` and `src/components/graph/QuartzGraph.astro`, with the
  local Quartz graph, accessible relation lists, and links to the course map node and focused
  all-notes graph.
- `src/pages/notes/graph.astro`, `src/pages/notes/search-index.json.ts`,
  `src/pages/notes/graph-index.json.ts` — site-wide all-notes Quartz graph page (`/notes/graph/`,
  with complete all-notes text directory and legacy course-map anchor redirects), generated
  search index, and generated site-wide Quartz graph index.
- `src/components/graph/GraphSvg.astro`, `CourseMapGraph.astro`, `QuartzGraph.astro` —
  accessible course-map SVG (course/stage/note nodes as links, prerequisite and See Also edges),
  the course map graph section rendered on the course Study Map page (with
  `#course-map-directory` fallback), and the upstream Quartz graph component host.
- `src/data/published-notes.ts` — site-wide published notes registry (currently the 15 notes)
  used by the all-notes graph, graph/search index endpoints, notes search, and note routes.
- `src/lib/notes.ts`, `notes-search.ts`, `notes-graph.ts`, `quartz-graph.ts`, `wikilinks.ts`,
  `notes-render.ts` — note routes/connections/backlinks helpers, plain-text/search-index helpers
  (including the prose-only `snippetText` used for readable match snippets), course-map and
  site-wide Quartz note-graph data, Quartz component rendering with local asset URLs,
  Obsidian-style wikilink resolution, and KaTeX + wikilink rendering.
- `src/pages/courses/algebra-1-extended/index.astro` — concise `Algebra 1/Extended` Study Map
  landing (`/courses/algebra-1-extended/`): Before you start with the entry check, the four-stage
  map with aligned numbered note links only (no inline Prerequisites / See also metadata), links
  to all notes and the course map graph, the `#course-map` course map graph section with its text
  directory, and the license.
- `src/pages/courses/algebra-1-extended/stage-1.astro`…`stage-4.astro` — thin route files for the
  four standalone Stage pages (`/courses/algebra-1-extended/stage-1/`…`/stage-4/`).
- `src/components/CourseStagePage.astro` — shared Stage page renderer: Study Map return link,
  course map graph link, previous/next navigation, stage note links with prerequisites, lesson
  sections, checkpoint, worked answers.
- `src/data/algebra-1-extended.ts` — typed course content: stages, lessons, checkpoints, and worked
  answers, authored with inline `$...$` and display `$$...$$` math.
- `src/lib/math.ts` — build-time KaTeX renderer exporting `renderMathText`, `renderMathInline`, and
  `renderTex`; supports the `\vv` macro.
- `src/pages/info/*.astro`, `src/pages/info/zh/*.astro` — thin route files for the seven English and
  seven Simplified Chinese Info views (`/info/...` and `/info/zh/...`).
- `src/components/InfoPage.astro` — shared Info shell: localized title/description, `hreflang`
  alternates (rendered with the canonical URL by `BaseLayout`), skip-link text, and the Info header.
- `src/components/InfoHeader.astro` — seven-tab horizontal Info section bar plus the English /
  简体中文 same-section switch.
- `src/components/info/InfoOverview.astro`, `InfoTokenUsage.astro`, `InfoContributors.astro`,
  `InfoContribute.astro`, `InfoAgentGuide.astro`, `InfoChangelog.astro`, `InfoLicense.astro` —
  bilingual Info view content (including the typed changelog entries).
- `src/components/info/AgentPromptCopy.astro` — Agent Guide copy-prompt panel with localized prompt
  text and a small local copy-to-clipboard enhancement; without JavaScript the prompt text remains
  readable and selectable.
- `src/components/TokenUsageSection.astro` — localized token panel rendered from the shared token
  data: counting start, last updated time, per-source table, coverage note, update instructions, and
  empty state.
- `src/components/SiteHeader.astro` — top bar: brand, current-section crumb, repository link.
- `src/components/SiteRail.astro` — sidebar: top-left notes search (`/` shortcut, GET
  `/notes/?q=...`, enhanced against `/notes/search-index.json`), three primary navigation links
  (Overview, Info, Contributing shortcut to `/info/contribute/`), and a Browse section (Subjects,
  Courses, Notes, and one clearly named **All notes graph** link to
  `/notes/graph/#obsidian-graph`); the course map is not a site-wide rail entry.
- `src/components/SiteFooter.astro` — footer links and license statement.
- `src/layouts/BaseLayout.astro` — shared HTML shell: `lang`, metadata, canonical/alternates, local
  KaTeX CSS import, skip link, top bar, rail, and `<main>`.
- `src/lib/info.ts` — Info languages, section keys/slugs/labels, route helpers, `infoPath()`.
- `src/lib/nav.ts` — primary nav items, active-route matching (Overview current on `/`; active
  section on Subjects, Notes, Courses, Study Map, note, graph, and Stage routes; Info current for
  all `/info/` descendants), and crumb labels (Subjects, Notes, Courses, Info).
- `src/lib/site.ts` — `withBase()` link helper. Always use it for internal links.
- `src/lib/token-usage.ts` — token record types, validation, and localized formatting.
- `src/lib/contributors.ts` — contributor credit validation.
- `src/data/ai-token-usage.json` — automatic aggregate project-attributed token record (schema v2).
- `src/data/contributors.json` — opt-in public credit list.
- `src/config.ts` — site name and public repository URL.
- `src/styles/global.css` — styling, layout tokens, dark-mode variables, responsive breakpoints, and
  math display styles; page-specific styles stay scoped in their `.astro` components.
- `scripts/validate.mjs` — primary validator used by `npm run validate` and `npm run check`.
- `scripts/validate-algebra-1e.mjs` — standalone notes/search/graph validator (`npm run
  validate:notes`; add `--dist` for built output).
- `scripts/validate-catalog.mjs` — built-output catalog validator (`npm run validate:catalog`).
- `scripts/catalog.test.mjs`, `scripts/quartz-graph.test.mjs` — catalog derivation and
  site-wide Quartz graph tests (including multi-course, shared-note, order-tie, and course-map
  stage-route cases).
- `scripts/sync-quartz-graph-assets.mjs` — copies local d3/PixiJS builds and licenses into the
  ignored `public/vendor/quartz-graph/` folder.
- `scripts/token-usage/lib.mjs`, `update.mjs` — token aggregation library and CLI.
- `scripts/token-usage/update.test.mjs` — aggregation tests run by `npm run tokens:test`.
- `scripts/git-hooks/pre-commit`, `scripts/install-git-hooks.mjs` — local Git hook and installer.
- `README.md`, `CONTRIBUTING.md`, `AGENTS.md`, `CLAUDE.md` — repository-root reference docs;
  `AGENTS.md` is the agent working guide and `CLAUDE.md` mirrors it.
- `LICENSES/README.md`, `LICENSES/MIT.txt`, `LICENSES/CC-BY-NC-SA-4.0.txt`,
  `LICENSES/third-party/` — license scope map, full project license texts, and third-party
  notices for the Quartz graph component, d3, PixiJS, and Preact.
- `public/favicon.svg` — original KnowledgeBase mark shared by the header brand and browser tab.
- `.github/workflows/ci.yml` — pull-request-only, read-only validation workflow.
- `.github/workflows/pages.yml` — validated GitHub Pages deployment from `main`.

Pages are `.astro` files rather than Markdown so Info views, course data, and math can render from
typed shared sources without adding MDX. Keep each view's copy in its bilingual component and shared
pieces in `src/components/`.

The layout has one primary navigation location per viewport: the left rail at 900px and wider, and
the same markup reflowed into a compact row above the article below 900px. Overview is
`aria-current="page"` on `/` and `aria-current="true"` on Subjects, Notes, Courses, Study Map,
course notes index, note, graph, and Stage routes; Info is `aria-current="page"` on every Info
descendant. Do not add a second primary nav in the header or
elsewhere. Info pages also have one horizontal section bar (`InfoHeader.astro`); do not duplicate it
with a second in-page table of contents or redundant card grid. Keep internal hrefs base-aware with
`withBase()` and `infoPath()`.

## Editing content

### Overview, catalog, and directories

The Overview introduction and two-column Subjects/Courses layout live in
`src/pages/index.astro`. Subjects, fields, courses, and per-note taxonomy live in
`src/data/catalog.ts`; `src/lib/catalog.ts` validates and derives the directories used by
`SubjectDirectory.astro`, `CourseDirectory.astro`, `CatalogNoteList.astro`, `/subjects/`,
`/courses/`, and `/courses/algebra-1-extended/notes/`. Keep subjects and courses as peer
columns with a single heading each (no duplicate entry cards or repeated calls to action). Keep
courses grouped by subject (currently Math → Algebra → `Algebra 1/Extended`) with nested
`<details>`/`<summary>` disclosures and persisted keys (`courses-<subject>` and
`course-<course>`, scoped by pathname). Expanding a course shows an ordered text list of Stage
links (each to the real standalone `/courses/algebra-1-extended/stage-N/` page), one **Study Map**
entry linking to `#study-map`, one **All notes** link to the course notes index, and one **Course
map graph** link — no tables, card stacks, or inline complete-notes list. Homepage
subjects/courses and `/courses/` disclosures start open by default and remain collapsible with
persisted state. Never add cards for courses that do not
exist, fields with no published notes, or fake catalog entries. Every published note needs
exactly one taxonomy entry with at least one field and course. Run `npm run validate:catalog`
after directory or catalog changes.

### Course landing and Stage pages

`src/data/algebra-1-extended.ts` holds the four stages: title, summary, intro, lesson sections,
checkpoint prompts, and worked answers. `src/pages/courses/algebra-1-extended/index.astro` renders a
concise Study Map landing with Before you start (including the entry check), the four-stage map
linking each standalone Stage page and its aligned numbered notes (no inline Prerequisites or See
also metadata; long titles wrap with a hanging indent), links to all notes and the course map
graph, the `#course-map` course map graph section (`CourseMapGraph.astro`, keeping the interactive
SVG and `#course-map-directory` text fallback), and the license. Keep prerequisite, See also, and
unlock links on Stage pages, note pages, and the course map directory. The four route files render
`CourseStagePage.astro`, which provides the Study Map return link, course map graph link,
previous/next stage navigation, Study notes links, lesson sections, checkpoint, and worked answers.

Keep each stage directly accessible at `/courses/algebra-1-extended/stage-1/`…`/stage-4/` with
working return and previous/next links. Keep checkpoint answers verified and revealed after an
attempt. Present `Algebra 1/Extended` as a self-contained KnowledgeBase study guide; avoid defensive
disclaimers and avoid implying official affiliation or endorsement.

### Study notes, search, and knowledge graph

- **Note content:** each of the 15 notes lives in `src/data/algebra-1e-notes/<slug>.ts` with its
  meta (`slug`, `order`, `title`, `stage`, `summary`, `keywords`, `prerequisites`, `seeAlso`) and
  structured sections/blocks defined in `types.ts`. `index.ts` registers all 15 notes in study
  order; `stages.ts` defines the four stage focus labels. Blocks render through
  `src/components/notes/NoteBlocks.astro`; note pages (`src/pages/notes/[slug].astro`) include
  breadcrumbs, table of contents, prerequisites/unlocks, practice with answers, key takeaways,
  related notes, local graph, and the source/license statement.
- **Links and model:** `src/lib/notes.ts` resolves prerequisites, unlocks, and effective See Also
  links over the site-wide `src/data/published-notes.ts` registry; `notes-search.ts` builds plain
  text and the search index; `notes-graph.ts` builds the course map graph (course contains stages,
  stages cover notes, prerequisite and See Also edges; stage hrefs derive from the passed course
  route) and the site-wide Quartz content index via `buildQuartzNoteGraph` (all published notes,
  deterministic ordering, shared and multi-course notes supported). Every prerequisite/See Also
  reference must resolve to a real note slug, and all links use `withBase()`.
- **Search:** `src/pages/notes/index.astro` is a focused search results page backed by
  `/notes/search-index.json`; it reads `?q=` and filters titles, keywords, headings, and note text,
  and without JavaScript it still lists all published notes as real links. There is no separate
  Notes library or stage filter.
- **Knowledge graphs:** `/notes/graph/` is the site-wide **all notes graph**: `#obsidian-graph`
  uses the upstream Quartz Community component (`@quartz-community/graph` 0.1.0, wrapped by
  `src/components/graph/QuartzGraph.astro` and rendered by `src/lib/quartz-graph.ts`) with only
  the published note nodes and note-to-note links from `/notes/graph-index.json` (built by
  `buildQuartzNoteGraph` in `src/lib/notes-graph.ts`); no course, stage, or tag nodes and no
  `Algebra 1/Extended` binding. The complete `#directory` lists all published notes with their
  relations, and legacy `#graph`/`#graph-node-*` anchors redirect to the course map. The existing
  **course map graph** lives on the course Study Map page at `/courses/algebra-1-extended/#course-map`
  (`CourseMapGraph.astro` + `GraphSvg.astro`) and keeps stage highlight, edge toggles, zoom,
  keyboard-focus tracing, deep links, and its complete `#course-map-directory` text fallback; it is
  linked from the Study Map, course notes index, and Stage pages, never from the sidebar. The two
  upstream CDN URLs are rewritten to local base-aware files copied by
  `scripts/sync-quartz-graph-assets.mjs` into `public/vendor/quartz-graph/` (ignored by Git), and
  the runtime's local graph path id is normalized to the trailing-slash route keys so note-local
  graphs resolve the current note.
  The fullscreen overlay is enhanced into a labelled modal dialog with a Close button, focus
  handling, and Escape/outside-click closing. Note pages embed the same Quartz component as a
  depth-1 local notes graph with an upstream credit line; each note page's relation lists and the
  two text directories are the keyboard and no-JavaScript fallbacks. Do not replace the Quartz
  component with a hand-drawn imitation.
- **Validation and license:** note data and built note/search/graph pages are checked by
  `scripts/validate-algebra-1e.mjs` (`npm run validate:notes`, add `--dist` after building).
  Original note content and data are CC BY-NC-SA 4.0 (SPDX
  `CC-BY-NC-SA-4.0`); note templates, graph/search components, and helper code are MIT, while the
  upstream Quartz graph component and d3/PixiJS/Preact keep their own licenses recorded in
  `LICENSES/third-party/`. Use local assets only, no external requests, and keep math in the
  KaTeX conventions below.

### Math authoring conventions

Course math uses the original vault conventions and renders locally at build time with
`katex@0.18.2`; no external math CDN or font requests are used.

- **Inline math:** `$...$` within a paragraph, rendered with `renderMathInline()` or inside
  `renderMathText()`. Use `\$` for a literal dollar sign.
- **Display math:** `$$...$$` on its own line(s), either a single `$$ ... $$` line or a `$$` block
  closed by `$$`. Display math cannot appear inline inside a paragraph. Blank lines separate
  paragraphs in `renderMathText()`.
- **Shared macro:** `\vv` is the bold-v symbol shorthand and expands to `\mathbf{v}`. It is not an
  argument-taking command.
- **Standard LaTeX:** use `pmatrix`, `\frac`, `\mathbb{R}`, and other standard commands; matrices
  and fractions belong in math delimiters, not in code spans.
- **Rendering:** `renderMathText()` returns paragraphs plus display blocks;
  `renderMathInline()` renders inline math without paragraph wrappers; `renderTex()` renders a
  single expression with `output: 'htmlAndMathml'`, `throwOnError: true`, and `strict: 'ignore'`.
- **Accessibility:** display equations render inside keyboard-focusable, scrollable `.math-display`
  regions on narrow screens, and KaTeX includes MathML for assistive technology. Do not add custom
  scroll wrappers that remove focusability.
- **Build failures:** malformed math (unmatched delimiters, an unclosed display block, empty
  expressions, or invalid TeX) throws at build time and fails `npm run build` / `npm run check`.
- **Content source:** course formulas live in `src/data/algebra-1-extended.ts` and note formulas in
  `src/data/algebra-1e-notes/`; old code-styled formulas were replaced with rendered math. Keep new
  content in the same delimiters and macros.
- **Styles:** local KaTeX CSS is imported in `BaseLayout.astro` and emitted with its font files to
  `dist/_astro/`; keep math display styling in `src/styles/global.css`.

### Info section (English / Simplified Chinese)

Info is bilingual English / Simplified Chinese (`zh-Hans`, no Traditional Chinese variant). The
Overview, directory, note, search, graph, course, Stage pages, and ordinary site navigation stay
English only.

Routes (7 views × 2 locales = 14 routes):

| View | English | Simplified Chinese |
| --- | --- | --- |
| Overview | `/info/` | `/info/zh/` |
| AI Token Usage | `/info/token-usage/` | `/info/zh/token-usage/` |
| Contributors | `/info/contributors/` | `/info/zh/contributors/` |
| How to Contribute | `/info/contribute/` | `/info/zh/contribute/` |
| Agent Guide | `/info/agent-guide/` | `/info/zh/agent-guide/` |
| Changelog | `/info/changelog/` | `/info/zh/changelog/` |
| License | `/info/license/` | `/info/zh/license/` |

1. **Routes:** each view is one thin file in `src/pages/info/` (English) and `src/pages/info/zh/`
   (Simplified Chinese) rendering `<InfoPage lang="en|zh-Hans" section="..." />`.
2. **Labels and paths:** section order, slugs, and localized labels live in `src/lib/info.ts`
   (`infoSections`). The Info header bar and language links are generated from it. Adding or
   renaming a view means updating both language route folders, `infoSections`, `InfoPage.astro`,
   and the validator's Info section list.
3. **Copy:** edit both languages together in the matching `src/components/info/Info*.astro`
   component. Keep shared section ids identical in both languages (`purpose`, `license`,
   `contributing`, `ai-token-usage`, `next-steps`, `license-summary`, `license-code`,
   `license-content`, `license-third-party`, `license-files`, `how-recorded`, `public-credit`,
   `how-credit-is-added`, `flow`, `scope-and-checks`, `sources-and-license`, `private-material`,
   `submission-checklist`, `orientation`, `git-start`, `agent-prompt`, `agent-prompt-heading`,
   `agent-prompt-text`, `commands`, `checklist`, `token-metadata`, `publishing`, `changelog`);
   existing links and the validator rely on them. On the Info Overview, `#purpose`,
   `#license`, `#contributing`, and `#ai-token-usage` remain valid, with `#contributing` and
   `#ai-token-usage` as real inline links to How to Contribute and AI Token Usage. Keep the
   Overview free of a redundant card grid duplicating the seven top tabs.
4. **Tone:** keep all seven views concise, positive, direct, and reader-facing. State facts
   plainly, including the decided dual licensing and automatic token accounting. Removed defensive
   statements, preemptive denials, repeated disclaimers, negative scope lists, and internal process
   narration stay out. Keep source, license, and privacy requirements as concise positive guidance
   in How to Contribute and Agent Guide; do not repeat course-specific disclaimers in Info. Empty
   states for Token Usage (when empty) and Contributors stay truthful and brief.
5. **Metadata:** localized titles, descriptions, and `hreflang` alternates (`en`, `zh-Hans`,
   `x-default`) are defined in `src/components/InfoPage.astro` and rendered through
   `BaseLayout.astro`, which also builds the canonical URL from the page URL; `<html lang>` is
   passed to `BaseLayout.astro` as well. Language links in `InfoHeader.astro` always target the
   equivalent section in the other language (`infoPath(otherLang, activeSection)`), never Overview.
   The current language link carries `aria-current="true"`; the active Info tab carries
   `aria-current="page"`.
6. **Navigation:** the primary rail link to Info stays active on every `/info/` descendant through
   `getActiveNavItem()` in `src/lib/nav.ts`. The rail's Contributing shortcut points to
   `/info/contribute/`; footer and home links use the same routes. The top bar crumb shows Overview,
   Subjects, Notes, Courses, or Info as appropriate.
7. **Guidance pages:** How to Contribute and Agent Guide must stay actionable, self-contained, and
   aligned with `README.md` and `CONTRIBUTING.md`. Keep commands, file locations, review steps,
   license/source/privacy rules, changelog process, token update rules, and handoff notes readable
   in the page itself. The Agent Guide also renders the copy-prompt panel from
   `AgentPromptCopy.astro`; keep its English and Simplified Chinese prompt text aligned with these
   rules, and keep the copy button a progressive enhancement with a selectable text fallback. Avoid
   deep GitHub document paths; refer to `README.md` and `CONTRIBUTING.md` as repository-root files
   and link the repository root only.
8. **Changelog page:** `/info/changelog/` and `/info/zh/changelog/` render the typed `entries`
   array in `src/components/info/InfoChangelog.astro` newest-first as a collapsed-by-default
   timeline of `<details>` entries with a continuous connector line; keep the `summary` brief and
   test click plus keyboard expansion on mobile and in light/dark themes.
9. **License page:** `/info/license/` and `/info/zh/license/` state the factual MIT + CC BY-NC-SA
   4.0 scope, name the local license files (`LICENSES/MIT.txt`, `LICENSES/CC-BY-NC-SA-4.0.txt`),
   and link the official license texts.
10. **Testing:** run `npm run check` on Node 24 (also with `BASE_PATH=/kb-preview` and `/` for
    subpath and root builds), then check English and Simplified Chinese pages in a browser at mobile
    (320–414px), tablet (around 768–820px), laptop (900–1159px), and desktop (1160px+) widths, in
    light and dark system themes, with keyboard-only navigation and both language links.
11. **Agent Guide:** update the Agent Guide in both languages whenever contributor, credit, token,
    changelog, or licensing rules change, so it stays aligned with the repository docs.

### Changelog process

- Entries live in `src/components/info/InfoChangelog.astro` as a small typed array ordered
  newest-first. Each entry has a `date` (`YYYY-MM-DD`), an optional unique `id` (needed when two
  entries share a date), a localized `title`, a concise localized `summary`, and localized
  `items` (the full detail list) for English and Simplified Chinese.
- The page renders a Git-style timeline: a continuous connector line links the dated entry nodes,
  and each entry is a native `<details>`/`<summary>` disclosure that starts collapsed. The closed
  summary shows version, date, title, and concise summary; clicking or pressing Enter/Space expands the full
  item list, and the connector line stays continuous across collapsed and expanded states. Do not
  add `open` by default or replace the native disclosure with script-only controls.
- The alignment entry (`2026-12-29`, id `changelog-2026-12-29-site-alignment`) records the
  site-wide visual alignment and hierarchy pass across directories, course/Study Map lists, note
  pages, search, graphs, and bilingual Info pages; the previous entry (`2026-12-29`, id
  `changelog-2026-12-29-study-map-list`) records the Study Map list cleanup and alignment
  (numbered note links only, no inline Prerequisites / See also metadata, with relation links kept
  on Stage pages, note pages, and the course map directory); the earlier `2026-12-27` entry
  (id `changelog-2026-12-27-graph-navigation`) records the single sidebar **All notes graph**
  entry, the site-wide Quartz all-notes graph and directory, and the course-scoped course map
  graph on the Study Map page; the earlier `2026-12-27` entry
  (id `changelog-2026-12-27-quartz-graph`) records the upstream Quartz notes graph with local
  d3/PixiJS, simplified home/course/navigation hierarchy, removal of the notes library and stage
  filter, the focused `/notes/` search page, and cleaned-up feature descriptions; the earliest
  `2026-12-27` entry records the completed initial edition (Subjects/Courses directory, 15 notes,
  search, knowledge graph, Stage pages, local KaTeX, Info views, dual licensing, token accounting,
  Agent prompts, and optional-issue workflow).
- **Every reader-facing update adds a dated entry in the same change or pull request.** Keep the
  summary brief and list only verified completed items in the details; link affected pages or files
  where useful; do not add speculative, unfinished, placeholder, or fabricated commit/version
  entries. Internal-only changes may be omitted.
- Keep English and Simplified Chinese entries aligned and prepend new dates above older ones.
- Also mirror reader-facing changes in the changelog copy, `README.md`, and the Info guidance pages
  when behavior or workflow changes.

## Automatic AI token accounting

### Data file and schema

`src/data/ai-token-usage.json` is the single shared source for both AI Token Usage views; only
visible labels and date/number formatting are localized. The file uses strict `schemaVersion: 2`
with these top-level keys:

| Key | Meaning |
| --- | --- |
| `schemaVersion` | `2` |
| `scope` | `project-attributed` |
| `unit` | `tokens` |
| `countingStart` | Fixed counting start `2026-12-25T02:52:00Z` (inclusive) |
| `countingStartLocal` | Local label `2026-12-25 10:52 UTC+08` |
| `generatedAt` | UTC timestamp (`YYYY-MM-DDTHH:MM:SSZ`) of the last successful update, shown as last updated time |
| `methodologyVersion` | `1` |
| `sources` | Array of per-source aggregates |
| `totalSessions` | Sum of source sessions |
| `totalTokens` | Sum of source total tokens |

Each entry in `sources` has `id` (`opencode` or `codex`), `label`, `sessions`, `inputTokens`,
`cachedInputTokens`, `outputTokens`, `reasoningTokens`, and `totalTokens`. Normalization rules:

- Input totals include cached and cache-write tokens; output totals include reasoning where reported.
- `cachedInputTokens` and `reasoningTokens` are subsets already included in the totals and are never
  added twice.
- `totalTokens = inputTokens + outputTokens` per source; top-level totals sum the sources.
- An empty record has `sources: []`, `totalSessions: 0`, and `totalTokens: 0`.
- The counting start is fixed at **2026-12-25 10:52 UTC+08** (inclusive) and is never rolled forward.

### Local sources and normalization

- **OpenCode:** reads SQLite `~/.local/share/opencode/opencode.db`, table `session_v2`. Rows count
  when `directory` matches this repository or its worktrees and `time_created` is at or after the
  counting start; `fork_session_id` copies are excluded; sessions are deduped by session id; and
  each raw column is totalled once (input + output + reasoning + cache read + cache write).
- **Codex:** reads JSONL under `~/.codex/sessions` and `~/.codex/archived_sessions`. Records count
  when `session_meta.cwd` matches this repository or its worktrees and the timestamp is at or after
  the counting start; inherited or forked histories are skipped; sessions are deduped by session id
  keeping the highest cumulative `total_tokens`; cached and reasoning tokens are subsets and are not
  added again.
- **Overrides:** environment variables `OPENCODE_DB` (OpenCode database path), `CODEX_HOME` (Codex
  home directory), and `TOKEN_USAGE_TARGET` (output JSON path); CLI options `--repo <path>`
  (repository root), `--target <path>` (output JSON path), `--now <ISO>` (override `generatedAt`),
  `--quiet` (suppress success output), and `--allow-empty` (allow replacing non-empty data with
  zero-total output).
- **Implementation:** `scripts/token-usage/lib.mjs` and `scripts/token-usage/update.mjs`; tests in
  `scripts/token-usage/update.test.mjs`.

### Commands and local hook

```sh
npm run tokens:update    # aggregate local records into src/data/ai-token-usage.json
npm run tokens:test      # run aggregation tests locally
npm run hooks:install    # install scripts/git-hooks/pre-commit into .git/hooks/pre-commit
```

- **`npm run tokens:update`** is the required refresh step for all contributors and agents **after
  every update or contribution and before reporting or handoff**. It writes only the aggregate data
  file.
- **Local Git hook:** `scripts/git-hooks/pre-commit`, installed with `npm run hooks:install` into
  `.git/hooks/pre-commit`, runs `node scripts/token-usage/update.mjs --quiet` and, on success, runs
  `git add src/data/ai-token-usage.json`; failures are non-blocking. The hook only runs on commits
  made in this checkout, so contributors and agents working without committing (or before
  handoff) still run `npm run tokens:update` themselves.
- **Orca agent hooks:** Orca's `orca agent hooks` are status/reporting hooks for installed agents
  (Claude/Codex/Copilot), not a universal post-update token aggregation hook. The local Git
  pre-commit hook is the persistent project trigger.
- **CI:** never reads local user records and never runs `tokens:update`; CI only validates the
  committed aggregate JSON and data.

### Safety, privacy, coverage, and tests

- **Local-only reading:** the updater reads local OpenCode and Codex records on the contributor's
  machine to compute aggregates. It writes only aggregate numbers and labels — never session IDs,
  titles, message content, local paths, or credentials.
- **Safe writes:** `npm run tokens:update` uses a lock file (`src/data/.ai-token-usage.lock`, ignored
  by Git) and atomic temp+rename writes. It preserves the previous valid JSON when reads or parsing
  fail and refuses to overwrite existing non-empty data with zero unless `--allow-empty` is passed.
- **Coverage:** the totals cover local OpenCode and Codex session records attributable to this
  checkout/worktree from the fixed counting start. They do not include other agents or tools without
  local readable records, bot-workspace sessions, cloud-side usage, or sessions outside this
  checkout.
- **UI:** both language views show the counting start, last updated time (`generatedAt`), a
  per-source table, the coverage note, and update instructions, or a truthful empty state when no
  records exist. Never create a separate language dataset or hand-edit totals to guess values.
- **Tests:** `npm run tokens:test` covers repeated runs (idempotent), empty records,
  unreadable/corrupt records preserving previous data, dedupe and cumulative totals, incremental new
  sessions, concurrency/locking, and sensitive-content exclusion.
- **Schema or source changes:** update `scripts/token-usage/lib.mjs`, `scripts/token-usage/update.mjs`,
  `scripts/token-usage/update.test.mjs`, `src/lib/token-usage.ts`, `TokenUsageSection.astro`,
  `scripts/validate.mjs`, the Info guidance pages in both languages, `README.md`, this file, and the
  changelog together. Keep wording truthful: project-attributed, local-source, aggregate.

## Versioning

Start at `0.1.0`. Use three numeric SemVer components `X.Y.Z`. The coordinating AI
updates the version once per changelog entry, starting from the previous entry.
Use the highest applicable change within one entry. Each entry needs a unique version, even on the same day. Rechecks, parallel agents and
token refreshes do not trigger additional bumps.

- **Patch** automatically increments Z for small edits, attribution, styling and bug fixes.
- **Minor** automatically increments Y and resets Z to zero for new features, notes or courses.
- **Major** increments X and resets Y and Z to zero only on the owner's explicit instruction.
  Flag incompatible changes for the owner before proceeding.

Run `npm version <target> --no-git-tag-version --ignore-scripts` with the exact target
to sync package.json and package-lock.json. Use the latest version for the newest entry in
`src/components/info/InfoChangelog.astro`. Keep historical versions unchanged.
Run `npm run check` before handoff.

## Contributor credit

`src/data/contributors.json` supplies the public credits for both languages. When the list is
empty, both pages show an empty state.

To add a consenting public credit:

1. After a contribution is accepted, ask the contributor how they want to be credited and confirm
   that their public display name or handle may be shown on the site.
2. A maintainer verifies the contribution and consent, then adds an entry
   `{ "displayName": "...", "handle": "..." }` in a pull request. `handle` is optional; only a
   non-empty unique `displayName` and an optional unique `handle` are allowed — no email addresses,
   URLs, avatars, scraped profile data, or private details.
3. Run `npm run check`. Do not invent contributors, infer handles, or add entries without explicit
   consent. Remove or correct an entry on request.

## Checklist before opening a pull request

- [ ] The change is original or uses public-domain / compatibly licensed material with visible
      attribution.
- [ ] Third-party material keeps its own license and attribution.
- [ ] License scope and any SPDX header match `LICENSES/README.md`; original work is attributed to
      KnowledgeBase contributors.
- [ ] No personal data, credentials, local machine paths, private exports, or old vault material.
- [ ] English and Simplified Chinese Info copy, routes, stable ids, and anchors stay in sync.
- [ ] Math uses `$...$` inline, `$$...$$` display blocks, and the `\vv` macro; malformed math fails
      the build.
- [ ] A dated changelog entry was added in both languages for reader-facing changes, listing only
      verified completed items.
- [ ] `npm run tokens:update` was run after the update, and `src/data/ai-token-usage.json` contains
      aggregate data only (schema v2, fixed counting start).
- [ ] `npm run validate:notes` passes for note, search, or graph changes; `npm run
      validate:catalog` passes for directory/catalog changes; `npm test` passes if aggregation,
      catalog, or Quartz graph logic changed; `npm run check` passes on Node 24 (and with matching
      `BASE_PATH` for subpath checks).
- [ ] No placeholder controls or status labels, invented totals or contributors, dead deep GitHub
      document paths, or non-working links.
- [ ] The pull request describes what changed, why, sources, licensing, changelog, token refresh,
      and commands run with results.

## Checks and CI

`npm run validate` validates contributor and token data (schema v2, fixed counting start,
normalized totals, strict keys), scans project text files for personal absolute home-directory
paths and hygiene issues, and checks that `README.md`, this file, Info guidance, prompts, and the
rail blurb document original notes and illustrations, fork/branch or GitHub web-upload pull
requests, optional issues, and administrator or maintainer review, approval, and merge.

`npm run check` runs the full local gate:

1. `npm run sync:graph` (copies local d3/PixiJS builds and licenses), then `npm run validate`
   (data, hygiene, and guidance alignment).
2. `node scripts/validate-algebra-1e.mjs` (note data, content, links, math, search index, course
   map model, and site-wide Quartz graph index).
3. `astro build`, producing `dist/` with all 40 HTML routes, the search and graph index endpoints,
   local Quartz graph vendor assets under `dist/vendor/quartz-graph/`, and local KaTeX CSS and font
   assets under `dist/_astro/`.
4. Built-output validation of all 40 routes via `scripts/validate.mjs --dist`:
   - `html lang`, localized titles and descriptions, canonical URLs, and Info `hreflang` alternates
     (`en`, `zh-Hans`, `x-default`) with non-Info pages free of alternates;
   - base-prefixed internal links, assets, and fragments that resolve to real files and ids;
   - primary rail links, the top-left Notes search form (`method="get"` to `/notes/?q=...`,
     progressive `/notes/search-index.json` query) with the single **All notes graph** link and
     no site-wide course map entry, and route-aware active state (Overview `aria-current="page"`
     on `/`, Overview `aria-current="true"` on Subjects, Notes, Courses, Study Map, course notes
     index, note, graph, and Stage routes, Info `aria-current="page"` on Info descendants);
   - seven Info top tabs with localized labels and exactly one active tab, the same-section English
     / 简体中文 switch with the current language marked `aria-current="true"`, and stable section
     ids;
   - the Subjects and Courses directory home (single peer headings, no duplicate entry cards)
     and routes, the notes search page, the all-notes graph page (Quartz graph markup/config,
     all-notes directory, site-wide `/notes/graph-index.json`, no course-map hooks), course notes
     index linking the course map, and route shells/headings/internal links for all 15 note pages
     with local Quartz graphs and course map links;
   - the concise course Study Map landing with four-stage links to the standalone Stage routes,
     aligned numbered stage note links without Prerequisite / See also metadata, the `#course-map`
     course map graph and `#course-map-directory` fallback, and rendered math;
   - each standalone Stage page with the Study Map return link, course map graph link,
     previous/next navigation, checkpoint, worked answers, and rendered math;
   - local KaTeX markup (HTML and MathML) and local CSS/font assets, with no external CDN
     references;
   - token schema v2, automatic accounting markers (counting start, last updated time, per-source
     table, coverage note, update instructions), and a truthful empty state when the record is
     empty;
   - the truthful Contributors empty state while the list is empty;
   - no dead deep GitHub document links, no unfinished placeholder labels, and no defensive copy;
   - optional-issue workflow wording aligned across README, CONTRIBUTING, how-to-contribute and
     Agent guidance, copyable prompts, and the rail blurb, including fork/branch and GitHub web
     upload paths plus administrator or maintainer review, approval, and merge.
5. `scripts/validate-algebra-1e.mjs --dist` (built notes search page, 15 note pages with local
   graphs and relation lists, course map graph on the course landing with its directory, site-wide
   all-notes graph page with its directory and graph index, search index, course/stage note links,
   links/fragments, base paths, and local assets).
6. `scripts/validate-catalog.mjs` (built home directories, `/subjects/`, `/courses/`, course notes
   index linking the course map, note links, and catalog styles including the Quartz graph host).
7. `node --test` (token aggregation tests, `scripts/catalog.test.mjs`, and
   `scripts/quartz-graph.test.mjs`, including multi-course, shared-note, order-tie, and course-map
   stage-route cases).

`npm test` runs the unit tests locally; `npm run tokens:test` runs only aggregation tests; neither
reads or requires committed personal records. `.github/workflows/ci.yml` runs `npm ci` and
`npm run check` on Node 24 for pull requests with read-only permissions. The Pages workflow uses
the same commands and GitHub Pages URL settings to validate the `main` build before publishing
`dist/` through the `github-pages` environment. Neither workflow accesses local user records.

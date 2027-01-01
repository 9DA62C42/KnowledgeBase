# AGENTS.md — KnowledgeBase working guide

Executable instructions for AI agents editing this repository. `CLAUDE.md` mirrors this file
byte-for-byte; keep both identical when editing either. Full background: `README.md`,
`CONTRIBUTING.md`, `LICENSES/README.md`. If this guide and the code disagree, trust the code and
update this guide in the same change.

## Start here

1. Read the user's request and repo guidance (`AGENTS.md`/`CLAUDE.md`, `README.md`,
   `CONTRIBUTING.md`, `LICENSES/README.md`). Follow the user's specific instructions; verify
   behavior in the actual code before assuming a feature exists.
2. Check `git status`/`git diff` first. Others may work in parallel: edit only your scope,
   preserve unrelated/untracked work, never discard others' changes, re-read files before
   editing, and coordinate with other contributors/maintainers before changing shared files
   (`README.md`, `CONTRIBUTING.md`, Info components, validators, `package.json`,
   `src/styles/global.css`, licenses).
3. Keep changes focused and real (no placeholders/fake data/dead links/broken controls). Do not
   commit, push, or deploy unless the user asks; do not overwrite shared `dist/` or restart a
   preview/LAN server owned by another agent (use an isolated scratch copy for trial builds).
   Never copy private user material into the repo.
4. After changes run `npm run tokens:update`, relevant validators, and `npm run check`; report
   files changed, commands/results, and anything unverified.

## Project and stack

- Static **Astro 7** site on **Node 24** (`.nvmrc`, `package.json` engines), defaulting to the
  GitHub Pages project path. No analytics, external fonts/scripts/CDNs, or third-party embeds.
- **Quartz notes graph:** the upstream `@quartz-community/graph` 0.1.0 component (MIT, Quartz
  Community) renders the site-wide all-notes graph (`/notes/graph/`) and each note page's local
  graph, at build time through Preact (`preact-render-to-string`) with its runtime shipped inline;
  d3 7.9.2 (ISC) and PixiJS 8.24.0 (MIT) browser builds are copied from `node_modules` into the
  ignored `public/vendor/quartz-graph/` by `scripts/sync-quartz-graph-assets.mjs`. The two
  upstream CDN URLs are rewritten to those local base-aware assets, and the runtime's local
  graph path id is normalized to the trailing-slash route keys so note-local graphs resolve the
  current note; never switch back to a hand-drawn force graph or a CDN. The course map graph
  stays a separate course-scoped SVG on the course page (not on `/notes/graph/` and not in the
  sidebar).
- Local build-time **KaTeX** (`katex@0.18.2`, `src/lib/math.ts`) with local CSS/fonts; one plain
  stylesheet (`src/styles/global.css`) plus scoped styles; warm paper light/dark themes via
  `prefers-color-scheme`.
- Small local progressive enhancements (Agent Guide copy button, `/notes/` search page, sidebar
  note search, directory persistence, course-map graph controls, Quartz graph interaction) keep
  no-JavaScript fallbacks.
- Ordinary content/navigation is **English**. Only Info is bilingual **English / Simplified
  Chinese (`zh-Hans`)** with same-section language links and `hreflang` alternates.

## Algebra 1/Extended: template reference and boundary

Use Algebra 1/Extended as the concrete example, not a rigid rule: **15 notes and 4 stages are
its current data, not a requirement for every course.**

- **Scope:** fields/complex numbers → vectors/matrices → vector spaces/bases → linear maps/
  determinants → polynomials/diagonalisation.
- **Pattern:** catalog course → Study Map landing (`/courses/algebra-1-extended/`,
  `#study-map`) → standalone Stage pages (`/courses/algebra-1-extended/stage-1/`…`stage-4/`) →
  standalone notes (`/notes/<slug>/`), plus course notes index
  (`/courses/algebra-1-extended/notes/`), notes search page (`/notes/`), all-notes Quartz graph
  (`/notes/graph/`), and the course map graph on the Study Map landing (`#course-map`).
- **Notes:** typed metadata plus original explanations, definitions, theorems/proofs, worked
  examples, practice with revealable worked answers, takeaways, prerequisites, See Also, inline
  wikilinks to real notes/sections, Quartz local notes graph, and source/license statement.
- **Checks:** each stage has a checkpoint with revealable worked answers; the Study Map lists
  aligned numbered note links only (no inline Prerequisites / See also metadata; long titles wrap
  with a hanging indent), while Stage pages, note pages, and the course map directory keep
  prerequisite and See also links; `npm run check` verifies structure, math, links, search, graph,
  routes, built output. Stage data in `src/data/algebra-1-extended.ts` (`algebraOneExtended`,
  `courseStages`: number, slug, title, summary, intro, sections, checkpoint items with
  prompt/answer); `stage-1`…`stage-4.astro` render `CourseStagePage.astro`.
- **Boundary:** catalog/directories are data-driven; all-site graph, search, and note routes read
  the site-wide registry in `src/data/published-notes.ts` (currently re-exporting the 15
  `algebra1eNotes`), and `buildNoteGraph` derives stage links from the passed course `href`.
  Still, `src/lib/notes.ts` (`COURSE_ROUTE`, `stages` from `noteStages`), `NoteStageNumber`/
  `NoteStageSlug` and `CourseStage` (`1..4`), hard-coded course/stage links and "four
  stages/fifteen notes" copy in course/note pages, `CourseStagePage.astro`, and validator
  route/topic lists encode Algebra 1E. A new course with other stage counts/shared notes/graphs
  must generalize those types/helpers/validators, register its notes in `published-notes.ts`, add
  its routes and `CourseMapGraph` instance, and update tests; never force 15 notes or 4 stages and
  never bind the site-wide graph to one course.

## Data model, routes, and shared rules

### Catalog: one source of truth

`src/data/catalog.ts` declares subjects, fields, courses, and note taxonomy; `src/lib/catalog.ts`
holds pure interfaces, `validateCatalogInput`, `buildCatalog`; `src/data/courses.ts` is only a
compatibility re-export.

- `subjects`: `{ id, name, order }[]`. `fields`: `{ id, name, subjects: string[], order,
  description }[]` — `subjects` is an array, so fields and subjects are many-to-many. Fields with
  no published notes are hidden from subject directories; a note in several fields counts once
  per subject.
- `courses`: `{ id, title, subject, href, studyMapHref, notesHref, graphHref?,
  scope, stages, language, order }[]`; `subject` is the display group, independent of note field
  subjects; `graphHref` points to the course's course map graph location (currently
  `/courses/algebra-1-extended/#course-map`). `noteTaxonomy`: `Record<slug, { fields: FieldId[];
  courses: CourseId[] }>`; every published note needs one entry with ≥1 field and must list each
  course it belongs to (the validator currently requires ≥1 field but only type-checks `courses`,
  which may be empty). `src/data/published-notes.ts` is the site-wide published-notes registry
  used by the all-notes graph, graph/search index endpoints, notes search, and note routes;
  currently it re-exports `algebra1eNotes`.
- Derived exports: `catalog`, `subjectDirectory`, `fieldDirectory`, `courseDirectory`,
  `catalogNotes`, `subjectAnchor`, `fieldAnchor`, `courseAnchor`. Home, `/subjects/`,
  `/courses/`, and the course notes index derive from these.
- **Ordering/rules:** subjects/fields by `order` then name; courses within subject order by
  course `order` then title; notes by `order` then slug. Every course needs notes and ≥1 note per
  declared stage; per-course note numbers run continuously `1..N`; stage numbers stay within
  `1..course.stages` and never run backwards; references resolve; no self-prerequisites.
  `Note.order` is one shared number: a note in multiple courses must occupy the same `1..N`
  position/value in every course containing it (contiguous per-course numbering) unless the
  model is extended.

### Notes and course content

- `src/data/algebra-1e-notes/index.ts` registers all notes in `algebra1eNotes` (sorted by
  order), exports `noteBySlug`, re-exports `noteStages`/types. `stages.ts` holds stage labels/
  focus; `types.ts` defines `Note`, `NoteStage`, blocks. Each note lives in
  `src/data/algebra-1e-notes/<slug>.ts` (SPDX `CC-BY-NC-SA-4.0`).
- `Note` fields: `slug` (unique kebab-case, never `graph`), `order`, `stage` (currently
  `1|2|3|4`), `title`, `summary`, `keywords` (lowercase, no markup), `prerequisites` (earlier
  slugs), `seeAlso` (related slugs), `sections`, `practice`, `takeaways`.
- Sections: unique kebab-case `id` (not `main`, `practice`, `takeaways`, `connections`,
  `source`, or `stage-*`), `heading`, `blocks`. Block kinds: `paragraph` (`text`), `definition`
  (`title`, `body[]`), `theorem` (`title`, `body[]`, `proof[]?`), `example` (`title`, `body[]`,
  `solution[]` — optional in the TS type but required by `validate-algebra-1e.mjs`), `remark`
  (`title?`, `body[]`), `list` (`ordered?`, `items[]`).
  `practice` items: `prompt`, optional `hint`, `answer`; `takeaways`: string array.
  `scripts/validate-algebra-1e.mjs` hard-codes the expected 15-note list and completeness checks
  (sections, definitions, theorems/proofs, examples, practice, takeaways, keywords, See Also,
  acyclic prerequisites in earlier order, word count, math/links). It also requires each note
  body to contain ≥3 inline wikilinks reaching ≥2 distinct notes; wikilinks are not allowed in
  summaries. Treat these as this edition's checks, not universal course rules; update
  validator/tests deliberately when changing the model.

### Routes (all trailing-slash; 40 HTML routes + search/graph index endpoints)

- `/` (`src/pages/index.astro`): Overview with peer Subjects and Courses directories.
- `/subjects/`, `/courses/`: catalog directories. `/courses/algebra-1-extended/`: Study Map
  landing (`#study-map`) with aligned numbered note links only (no inline Prerequisites / See also
  metadata) and the course map graph (`#course-map`, interactive SVG plus `#course-map-directory`
  text fallback); `/courses/algebra-1-extended/notes/`: course notes
  index (links to the course map graph); `/courses/algebra-1-extended/stage-1/`…`stage-4/`: thin
  routes rendering `CourseStagePage.astro` (each links to the course map graph).
- `/notes/`: notes search results page (`src/pages/notes/index.astro`) reading `?q=` and
  `/notes/search-index.json`, with a flat static list of all published notes;
  `/notes/<slug>/`: 15 note pages (`[slug].astro`) with local Quartz graph and relation lists;
  `/notes/graph/`: site-wide all-notes Quartz graph (`#obsidian-graph`), complete all-notes text
  directory (`#directory`), and legacy `#graph`/`#graph-node-*` redirect to the course page
  (`graph.astro`, no course map graph here); `/notes/search-index.json` (`search-index.json.ts`)
  and `/notes/graph-index.json` (`graph-index.json.ts`, site-wide published-notes Quartz content
  index).
- `/info/` + `/info/zh/`: 7 Info views each (overview, token-usage, contributors, contribute,
  agent-guide, changelog, license).

### Wikilinks, backlinks, search, and graph

- `src/lib/wikilinks.ts` parses/resolves Obsidian-style links; `src/lib/notes-render.ts`
  renders them with KaTeX. Supported: `[[Note Title]]` or `[[note-slug]]`,
  `[[Note Title|alias]]`, `[[Note Title#Heading]]`, `[[Note Title#Heading|alias]]`, same-note
  `[[#Heading]]` (optional `|alias`); `§` also separates headings. Targets resolve by slug,
  exact title, or normalized title (case/spacing/hyphen tolerant); headings resolve by section
  id or heading text (numbering tolerant). Links use `withBase()`; same-note anchors stay
  fragments. Every target must resolve to a real note/section; unresolved links/headings fail
  `npm run validate:notes` (the renderer emits a non-link `.wikilink--unresolved` span), and
  valid built pages must contain no raw `[[...]]` in visible text. Keep wikilinks out of math and
  summaries; never invent targets or embed external content.
- `src/lib/notes.ts` exposes routes/relationships: `noteHref`, `stageHref`, `getConnections`,
  `getBacklinkMentions`, `effectiveSeeAlso`, `getSeeAlsoNeighbours`, `readingMinutes`,
  `NOTE_SOURCE_STATEMENT`; its `notes` list and lookup come from `src/data/published-notes.ts`.
  Prerequisites are directed and earlier in order; unlocks are reverse prerequisites. See Also
  combines metadata `seeAlso` in both directions plus inline wikilink targets in both directions,
  excluding prerequisite pairs. Note-page related/backlink areas use this data, including
  deduplicated section-level `Referenced in` mentions.
- `src/lib/notes-graph.ts` builds the course map graph model from notes/stages/course and the
  same relationship data: `contains` (course→stage), `covers` (stage→note), `prerequisite`
  (earlier→later), and undirected `see-also` edges from metadata See Also **and inline
  wikilinks**, deduped and excluding prerequisite pairs; stage node hrefs derive from the passed
  course `href`; same-column note edges bow left clear of node labels. It also exports
  `buildQuartzNoteGraph(notes)` for the site-wide Quartz content index: every published note as a
  `notes/<slug>/` key with its title and note-to-note links (no course/stage/tags), with each
  unordered relationship stored once on the earlier note (deterministic order tie-break by slug;
  works for shared and multi-course notes). Add relations via metadata/wikilinks — not a separate
  edge list — so pages, backlinks, directory, and both graph views stay consistent.
- **Graph views:**
  - **All notes graph** (`/notes/graph/`, `#obsidian-graph[data-notes-graph]`) is the site-wide
    Quartz graph of every published note (`publishedNotes` → `/notes/graph-index.json`) rendered
    by `QuartzGraph.astro` + `src/lib/quartz-graph.ts` with full-graph options `depth: -1`,
    `showTags: false`: real note nodes only, clickable PixiJS canvas nodes, drag/pan/zoom,
    labelled fullscreen dialog overlay, and local d3/PixiJS from `/vendor/quartz-graph/`. Notes
    link to it via `?focus=<slug>#obsidian-graph`; `quartz-graph.ts` resolves the validated
    `focus` slug for the canvas, and the page shows a focused-note banner (`View relations ↓`,
    `Clear focus`), highlights the matching row, and keeps a progressively enhanced filter over
    the complete all-notes `#directory` text list (no course/stage grouping). `#obsidian-graph`
    has a no-JS fallback message; keyboard/no-JS readers use the directory. Legacy
    `#graph`/`#graph-node-*` anchors on this route redirect to the course map on the course page.
    Never put the course map graph, course nodes, or stage nodes on this route.
  - **Course map graph** lives on the course's Study Map page at
    `/courses/algebra-1-extended/#course-map`, rendered by `CourseMapGraph.astro` using
    `GraphSvg.astro` + page scripts: course/stage/note nodes with study-order numbers, stage
    columns, stage highlight (keeping incoming prerequisites visible with hover/focus/pin override),
    edge toggles, zoom, click mode (`Open page` / `Inspect`) with a Node Inspector panel,
    hover/focus tracing, deep links `#graph-node-note-<slug>`, `Show on map ↑` links, study-progress
    sync (`kb-study-progress`), and the complete `#course-map-directory` text fallback (no-JS
    toolbar starts hidden). It is linked from the Study Map, course entries, course notes index,
    and every Stage page; it must not appear in the sidebar or on `/notes/graph/`.
  - **Local note graph:** each note page embeds the same Quartz component as a depth-1 local
    notes graph inside `#connections`, with an upstream credit line, its no-JS fallback, and
    Prerequisites / See also / Used later / Referenced in lists as the accessible text relations;
    the note header links to its stage, local graph, practice, Study Map, course map node, focused
    all-notes graph, and notes search, alongside lazy wikilink hover/focus previews and client-side
    `Mark as studied` toggles (`kb-study-progress`).
  - Keep course-map `data-graph-*` hooks distinct from Quartz `data-quartz-graph` /
    `data-notes-graph` hooks; validators check both (`npm run validate:notes`,
    `npm run validate`). Do not reintroduce handwritten Obsidian/local SVG graph code.
- **Search:** `/notes/` is a focused search results page backed by `/notes/search-index.json`
  built from `notes-search.ts` over `publishedNotes` (plain text, headings, `sections` `{ id,
  heading }` pairs, keywords; wikilinks stripped to readable labels; prose-only `snippetText` for
  readable match snippets). `src/components/SiteRail.astro` (sidebar on every page) starts with
  top-left note search: `role="search"` form, `#site-search` (`name="q"`, `/` shortcut) GET to
  `/notes/`. Without JS the form opens `/notes/?q=...`, where all published notes remain listed
  as static links with summaries; with JS, `/notes/` prefills and syncs the URL from `?q=`,
  filters results with clickable matched section links, and the sidebar shows progressively
  enhanced suggestions from base-aware `/notes/search-index.json` linking `/notes/<slug>/` plus
  a link to full results. The rail keeps 3 primary links (`Overview`, `Info`, `Contributing`) and
  a `Browse` section (`Subjects`, `Courses`, `Notes`, and exactly one clearly named **All notes
  graph** link to `/notes/graph/#obsidian-graph`); the course map is not exposed as a site-wide
  rail entry, and the former Notes library entry and stage filter are removed. Keep search real,
  keyboard/mobile accessible, no fake controls.

### Math (KaTeX)

- `src/lib/math.ts` exports `renderMathText` (paragraphs + inline/display), `renderMathInline`,
  `renderTex` using KaTeX (`output: 'htmlAndMathml'`, `throwOnError: true`, `strict: 'ignore'`,
  `trust: false`).
- Inline math `$...$` (`\$` literal dollar; no line breaks). Display math `$$...$$` on its own
  line(s) (single line or `$$` block closed by `$$`), never inline in a paragraph; blank lines
  separate paragraphs.
- `\vv` expands to `\mathbf{v}` (not argument-taking); standard LaTeX (`pmatrix`, `\frac`,
  `\mathbb{R}`) works. Section headings, block titles, list items, and takeaways are
  inline-math-only; summaries, paragraph/block bodies, and practice prompts/hints/answers allow
  display math. Keep math out of note titles (they render as plain text in H1/cards unless
  rendering is updated). Malformed math fails the build and is checked by
  `validate-algebra-1e.mjs`. Display equations are focusable `.math-display` regions; KaTeX CSS
  stays local via `BaseLayout.astro`.

## How to change content

### Add or edit a note

1. Read `types.ts`, neighboring notes, `index.ts`, `src/data/catalog.ts`, `src/lib/notes.ts`,
   `src/lib/wikilinks.ts`, validators.
2. Create `src/data/algebra-1e-notes/<slug>.ts` (SPDX `CC-BY-NC-SA-4.0`) with a complete original
   `Note`: summary, keywords, prerequisites on earlier notes, See Also slugs, sections/blocks,
   practice with worked answers, takeaways. Use `[[...]]` only for real notes/sections; keep
   explanations/examples original and sources accurate.
3. Register import/object in `algebra1eNotes` (`index.ts`) — this feeds `/notes/`, the search
   and all-notes graph indexes (via `src/data/published-notes.ts`), the course map, the site-wide
   Quartz all-notes graph, and the local graph; no separate list. If changing course structure,
   also update `stages.ts`/`types.ts`/stage routes/course data and add the note to
   `published-notes.ts` if a new course registry is introduced.
4. Add `noteTaxonomy[slug]` in `src/data/catalog.ts` (fields/courses); add fields/courses if
   needed; keep numbering continuous and stage order valid.
5. Update `scripts/validate-algebra-1e.mjs` expected list/counts and other validators/tests/docs
   when the note set or reader-facing facts change. Run `npm run validate:notes`,
   `npm run check`, `npm run tokens:update`.

### Add a course

1. Extend the `CourseId` union in `src/data/catalog.ts` (and stage unions if changing stage
   counts/labels), and add a `Course` to `courses` (unique `id`, title, existing display
   `subject`, `scope`, `stages`, `language`, `order`, root-relative `href`, `studyMapHref` with
   `#study-map`, `notesHref`, `graphHref` pointing at the course map fragment such as
   `/courses/<id>/#course-map`). Add its notes to `noteTaxonomy` with continuous per-course
   numbering/stages and include their `Note` data in `src/data/published-notes.ts`. Empty courses
   fail validation and must not display. Home, `/courses/`, and directories pick it up
   automatically.
2. Add typed course content (Algebra 1E pattern: `src/data/algebra-1-extended.ts`) and routes
   under `src/pages/courses/<course-id>/`: Study Map `index.astro` with `id="study-map"` and
   `<CourseMapGraph>` rendering the course map at `#course-map`, `notes.astro` linking the
   course map, and `stage-N.astro`, keeping Study Map return links, previous/next navigation,
   stage note/prerequisite links on Stage pages, checkpoint with revealable answers, and links
   to the course map (not a site-wide graph entry). Keep each Study Map stage list to aligned
   numbered note title links only (no inline Prerequisites / See also metadata; fixed number
   gutter and hanging wrap for long titles).
3. Generalize Algebra 1E-specific helpers/types/components/validators when needed (stage count,
   shared notes, graph, published-notes registry); keep one data source; keep the sidebar limited
   to the single site-wide **All notes graph** link; update `scripts/validate.mjs` route
   expectations, validators/tests, docs/Info/changelog as applicable. Run `npm test`,
   `npm run validate:notes`, `npm run validate:catalog` after build, and `npm run check` under
   the intended `BASE_PATH`; refresh tokens.

### Add a subject or field

Add to `subjects` (`id`, `name`, `order`), add `fields` (`id`, `name`, `description`, `order`,
non-empty `subjects: string[]`; may reference several subjects), extend `SubjectId`/`FieldId`
unions in `src/data/catalog.ts`, and classify notes/courses via `noteTaxonomy`/`courses`.
Subjects with no fields containing published notes and fields with no notes stay out of
directories. Run catalog tests/checks; update docs/Info/changelog for reader-facing changes.

### Homepage, directories, and note lists

- `src/pages/index.astro`: concise Overview with two peer, catalog-driven columns — no duplicate
  top entry cards or repeated calls to action. **Subjects** (`<SubjectDirectory
  collapsible={true} defaultOpen={true}>`): native nested `<details open>`/`<summary>` for
  Subject → Field → notes, open by default on home so readers can jump straight to any note.
  **Courses** (`<CourseDirectory collapsible={true} defaultOpen={true}>`): subject groups
  (currently Math) in native `<details open>`, expanding to real `CourseEntry` rows. Each course
  row is a native `<details open>` (`data-persist-key="course-<course-id>"`,
  `data-collapsible="course"`, `data-default-open="true"` on home and `/courses/`) whose summary
  shows title + stage/note/language meta and whose body shows scope, one **Study Map** entry to
  `studyMapHref`, one **All notes** link to `notesHref`, one **Course map graph** link to
  `graphHref` when present, and an ordered `<ol class="course-stage-links">` list of text links
  (with right-aligned note counts) to the real standalone `/courses/<course-id>/stage-N/` pages in
  study order. Never use tables, card stacks, duplicate course/Study Map entries, or embed the
  complete notes list inside the course row. Each column has exactly one h2 heading
  (`subjects-title`, `courses-title`) plus a single link to its full directory. Keep non-essential
  feature descriptions out of the UI.
- `/subjects/` remains the full open subject→field→note directory (no `<details>`). `/courses/`
  uses `<CourseDirectory collapsible={true} defaultOpen={true}>`: the Math subject group and
  course row(s) are native `<details open>` (collapsible, open by default);
  `/courses/algebra-1-extended/notes/` lists all course notes by stage with summaries, stage jump
  links, and checkpoint links (the complete notes list lives there, not inside the course row).
  `src/components/DirectoryPersistence.astro` (on `/` and `/courses/`) persists
  `details[data-persist-key]` state in localStorage key `kb-home-directory` scoped by normalized
  pathname (`<scope>::<key>`); saved booleans override HTML defaults, while without JS native
  `<details open>` defaults still apply. Keep summary rows accessible (~40–44px targets,
  keyboard/focus, mobile) and avoid extra cards/buttons/tables.
- `/notes/` is a simple search results page (no stage disclosures or stage filter): a GET form
  with `name="q"`, a flat results list, and a no-JS fallback that lists all published notes as
  real links; client JS reads `?q=` and filters via `/notes/search-index.json`. Search index,
  all-notes Quartz graph index, and note pages read from `publishedNotes`; the course map graph
  lives on the course's Study Map page (`#course-map`) with its own text directory, linked from
  the course notes index and Stage pages, never as a sidebar entry. Change catalog/note data, not
  duplicated link lists; verify new content appears in home, directories, course notes index,
  search, all-notes graph directory, and course map. All hrefs use `withBase()` (`infoPath()` for
  Info). Preserve existing ids/data hooks (`#obsidian-graph`, `#directory`,
  `#course-map`, `graph-node-*`, `dir-note-*`) or update validators/tests deliberately. Remove
  non-essential feature explanations and duplicate entry points when editing pages.

### Info, changelog, docs, illustrations

- **Info:** 7 views × 2 locales — `src/pages/info/*.astro` (English), `src/pages/info/zh/*.astro`
  (Simplified Chinese) via `InfoPage.astro` + bilingual `src/components/info/*`. Keys/slugs/labels
  live in `src/lib/info.ts`; `InfoHeader.astro` renders seven tabs and same-section English/
  简体中文 links (`aria-current="true"` on current language). Edit both languages together,
  preserve shared ids/anchors (`CONTRIBUTING.md`), keep non-Info English-only. Keep
  `InfoContribute`, `InfoAgentGuide`, and `AgentPromptCopy` aligned with docs; the copy button is
  progressive enhancement with a selectable no-JS fallback.
- **Changelog:** `src/components/info/InfoChangelog.astro` has a typed newest-first `entries`
  array (`date` `YYYY-MM-DD`, optional unique `id`, localized `title`, `summary`, `items` in
  `en`/`zh-Hans`), rendered as collapsed-by-default `<details>` timeline. Avoid duplicate element
  ids when two entries share a date. Every reader-facing update adds a dated entry in both
  languages in the same change/PR with only verified completed items; internal changes may be
  omitted. Mirror workflow/route/command/licensing changes in README, CONTRIBUTING, Info, and
  this guide.
- **Illustrations:** the only original illustration/mark currently in the tree is
  `public/favicon.svg`; no course figure files or illustration-generation scripts exist yet.
  Future original illustrations and scripts that generate them are CC BY-NC-SA 4.0; store
  assets locally (no external hotlinks), use base-aware URLs, keep sources/license/attribution
  visible, and do not copy restricted figures.

## Layout, style, and accessibility

- Follow the user-confirmed design: the user's old KnowledgeBase site is the primary UX
  reference—top-left search, subject→field→note collapsible hierarchy, the existing course map
  graph on the course page plus the real upstream Quartz all-notes graph and local note graphs
  (not a handwritten imitation), inline links/backlinks, typography/whitespace, reading width,
  subject colours (Math `#3b5f8c` light /
  `#80a1c9` dark; note `#4773a9` dark), and the course Study Map—while keeping current
  Subjects/Courses, bilingual Info, review, licensing, changelog, and token features. Keep
  navigation lean: one clear entry per concept, no duplicate cards or repeated calls to action,
  and no unnecessary feature-description prose. Do not copy third-party restricted assets/code;
  reuse compatibly licensed upstream code with its notices. Compact does **not** mean removing
  spacing.
- **Alignment serves hierarchy:** on every page check sibling starting edges, numbered-list
  gutters, link indentation, labels/controls, nested levels, and long-title hanging wraps so the
  structure reads at a glance. Keep full-width prose, the warm-paper reference, and comfortable
  whitespace; do not mechanically compress spacing, force unrelated regions onto one line across
  screen widths, or add cards/buttons for alignment.
- Prefer text links, concise lists, and thin dividers over cards/boxes/shadows/button pills for
  ordinary navigation. Keep boxes/controls only for real interaction (search/filter, answer
  disclosures, graph controls, copy button, necessary panels). Do not add unrequested features
  or decorative controls.
- `src/styles/global.css` tokens are authoritative: container up to `1440px`, article up to
  `1040px`, rail `220px`, `--reading: 100%` (full-width prose; code/display math scroll
  independently). It also defines the `--secondary`/`--tertiary` etc. palette read by the Quartz
  graph and the `.quartz-graph-host` responsive overrides (full graph up to 600px desktop/380px
  mobile, local graph 300px/280px). Rail reflows into top nav row below `900px`; top-bar crumb
  hides below `620px`. No horizontal overflow on mobile.
- Keep semantic headings/landmarks, keyboard access, visible focus, accessible names, ~40px
  targets, `prefers-reduced-motion`, and complete no-JS fallbacks (native `<details>`, the
  all-notes `#directory`, the course map `#course-map-directory`, and each note page's relation
  lists). Check desktop/mobile, light/dark, and both Info languages for UI changes. Graphs show
  real data and working links only.

## Licenses, sources, and privacy

- **MIT — website application/infrastructure code:** `src/lib/` (including `catalog.ts`,
  `notes*.ts`, `graph*.ts`, `quartz-graph.ts`, `wikilinks.ts`, `notes-render.ts`),
  `src/layouts/`, `src/styles/`, shared app components (`Site*`, `InfoHeader`, `InfoPage`,
  `TokenUsageSection`, `CourseStagePage`, `NoteBlocks`, `DirectoryPersistence`,
  catalog/directory/graph/search UI including `CourseMapGraph.astro` and `QuartzGraph.astro`),
  page templates in
  `src/pages/` (template code; imported original prose/data stays CC), `scripts/` tooling
  (validators, sync, token aggregation, hooks—not note/illustration generation scripts),
  `astro.config.mjs`, `tsconfig.json`, `package.json`, `.github/`. Full text
  `LICENSES/MIT.txt`.
- **CC BY-NC-SA 4.0 — original notes, course lessons, illustrations, and code that generates
  them:** `src/data/algebra-1e-notes/**`, `src/data/algebra-1-extended.ts`,
  `src/data/published-notes.ts`, `src/data/catalog.ts`, `src/data/courses.ts`, original Info
  prose in `src/components/info/`
  (including Agent Guide prompts), `public/favicon.svg`, repo docs (`README.md`,
  `CONTRIBUTING.md`, `AGENTS.md`, `CLAUDE.md`, `LICENSES/README.md`), changelog text, and
  future note/illustration generation scripts. Hard-coded original prose/data is CC even in MIT
  templates. Full text `LICENSES/CC-BY-NC-SA-4.0.txt`. Reuse requires credit to
  **KnowledgeBase contributors** (the project's neutral collective attribution; do not substitute
  new personal names in project credits), a license link, an indication of changes,
  non-commercial use, and share-alike licensing.
- **Third-party material** keeps its own license/attribution, recorded visibly next to it; do
  not relicense it under project licenses. The notes graph uses `@quartz-community/graph` 0.1.0
  (MIT, Quartz Community) with d3 7.9.2 (ISC), PixiJS 8.24.0 (MIT), Preact 10.29.8 (MIT), and
  build-time `preact-render-to-string` 6.7.0 (MIT); license texts are in
  `LICENSES/third-party/` and referenced on the bilingual License page. **npm dependencies**
  (`node_modules/`, KaTeX) keep their own licenses; generated `dist/` and synced
  `public/vendor/quartz-graph/` copies are not committed/licensed as project source, and synced
  copies keep their upstream licenses. `LICENSES/README.md` is the scope map; for new/mixed files
  the convention is `SPDX-License-Identifier: MIT` for code and
  `SPDX-License-Identifier: CC-BY-NC-SA-4.0` for content.
- **Sources/originality:** add original, public-domain, or compatibly licensed material with
  visible sources; from the user's permitted material reuse concepts/scope and write original
  explanations, examples, exercises, and figures. Do not reproduce restricted third-party text,
  exercises, slides, or figures; record sources actually used, and new content does not have to
  cite restricted raw source material. Do not fabricate citations/affiliation/endorsement. The
  current note statement is `NOTE_SOURCE_STATEMENT` in `src/lib/notes.ts`; each note page renders
  Source and license with a license link. Preserve its existing factual source/license
  attribution (validator-checked; separate from the project collective credit) and do not add
  new personal details.
- **Privacy/hygiene:** keep personal data (including user profile data), absolute home-directory
  paths, credentials/API keys, private exports, old vault material, local session records, and
  per-session token logs out of the repo. `src/data/contributors.json` lists only
  maintainer-verified, consenting public display names/optional handles. Token data is aggregate
  only. No placeholders, fabricated totals/contributors, dead deep GitHub doc paths, or
  defensive disclaimers.

## Commands, checks, base path, and CI

Use **Node 24** (`.nvmrc`; `nvm use` or install Node 24) and `npm ci` from repo root.

- `npm run sync:graph`: copies local d3/PixiJS browser builds and third-party license texts into
  the ignored `public/vendor/quartz-graph/` from `node_modules`; runs automatically via `predev`,
  `prebuild`, and the start of `npm run check`.
- `npm run dev` / `npm run build` / `npm run preview`: dev server / build to `dist/` / serve
  build.
- `npm run validate`: `scripts/validate.mjs` data (token schema v2, contributors), personal-path
  scan, contribution-guidance alignment, and AGENTS.md/CLAUDE.md mirror checks.
- `npm run validate:notes`: `scripts/validate-algebra-1e.mjs` note/search/course-map/all-notes
  Quartz graph checks (`-- --dist` checks built output, course map SVG & directory on the course
  landing, all-notes graph page & directory, graph index JSON, local vendor assets, search page,
  note-local Quartz graph, etc.).
- `npm run validate:catalog`: `scripts/validate-catalog.mjs` built catalog pages/links/styles
  (requires `dist/`; honors `BASE_PATH`/`DIST_DIR`).
- `npm test`: token aggregation + catalog + Quartz graph tests
  (`scripts/token-usage/update.test.mjs`, `scripts/catalog.test.mjs`,
  `scripts/quartz-graph.test.mjs`).
- `npm run check`: full gate/CI — `sync:graph` → `validate` → `validate-algebra-1e` → tests →
  `astro build` → `validate --dist` → `validate-algebra-1e --dist` → `validate-catalog`.
- `npm run tokens:update` / `npm run tokens:test` / `npm run hooks:install`: see below.

**Base path:** `astro.config.mjs` reads `SITE_URL` (default `https://9da62c42.github.io`) and
`BASE_PATH` (default `/KnowledgeBase`; `/` and `/kb-preview` are test bases). Pass the same
`BASE_PATH` to build and built-output checks, e.g. `BASE_PATH=/kb-preview npm run check`. Use
`withBase()` (`src/lib/site.ts`) for internal links and `infoPath()` for Info; never hardcode
`/KnowledgeBase`. `validate:notes` and `validate:catalog` honor `DIST_DIR`; `validate --dist`
always reads `dist/` and honors `BASE_PATH`. Don't stop/restart a running local/LAN preview or
overwrite shared `dist/`; use an isolated scratch copy for trial builds.

**CI and Pages:** `.github/workflows/ci.yml` runs `npm ci` and `npm run check` on Node 24 for
`pull_request` with `contents: read`. `.github/workflows/pages.yml` runs the same checks on
`main` using the origin and base path from GitHub Pages, publishes the checked `dist/` through
the `github-pages` environment, and verifies public URLs. Pages must use **GitHub Actions** as
its publishing source. Both workflows validate committed data without accessing local user
records. Before handoff run `npm run tokens:update`,
relevant checks, and `npm run check` (matching `BASE_PATH` if testing a subpath); UI changes also
check mobile/desktop, keyboard, light/dark, and Info languages. Don't commit generated/ignored
files (`node_modules/`, `dist/`, `.astro/`, `public/vendor/quartz-graph/`, logs, env files,
`src/data/.ai-token-usage.lock*`).

`package.json` pins patched `css-what` and `domutils` with a compatible `css-select` under
Astro's `svgo@4.1.0`. Revisit these overrides when Astro resolves to an SVGO release that
supports the patched dependency versions directly.

## Automatic AI token accounting

`src/data/ai-token-usage.json` is the single aggregate source for both Info token views. Schema
v2 strict keys: `schemaVersion`, `scope` (`project-attributed`), `unit` (`tokens`),
`countingStart`, `countingStartLocal`, `generatedAt`, `methodologyVersion`, `sources`,
`totalSessions`, `totalTokens`. Source: `id` (`opencode`/`codex`), `label`, `sessions`,
`inputTokens`, `cachedInputTokens`, `outputTokens`, `reasoningTokens`, `totalTokens`;
cached/reasoning are subsets, never double-counted. Never hand-edit totals or split by language.

- **Coverage (do not overclaim):** `scripts/token-usage/update.mjs` + `lib.mjs` aggregate only
  **local OpenCode and Codex** records attributable to this checkout/worktrees from fixed
  counting start **2026-12-25 10:52 UTC+08** (`2026-12-25T02:52:00Z`, inclusive, never rolled
  forward). OpenCode: SQLite `~/.local/share/opencode/opencode.db` table `session_v2` (matching
  `directory`; `time_created` ≥ start; exclude `fork_session_id`; dedupe ids; input includes
  cached/cache-write; output includes reasoning). Codex: JSONL under `~/.codex/sessions` and
  `~/.codex/archived_sessions` (matching `session_meta.cwd`; timestamp ≥ start; skip inherited/
  forked histories; dedupe ids keeping highest cumulative `total_tokens`; cached/reasoning
  subsets). It does **not** cover other agents/tools without local readable records,
  bot-workspace sessions, cloud-side usage, or sessions outside this checkout. CI never reads
  local records or runs the updater.
- **Commands/workflow:** run `npm run tokens:update` on Node 24 after every update/contribution
  and before handoff. Writes aggregate numbers/labels only (never session IDs, titles, content,
  paths, credentials); ignored lock `src/data/.ai-token-usage.lock*` + atomic writes; preserves
  previous valid JSON on failure; refuses zero overwrite of non-empty data without
  `--allow-empty`. Overrides: env `OPENCODE_DB`, `CODEX_HOME`, `TOKEN_USAGE_TARGET`,
  `TOKEN_USAGE_NOW`; flags `--repo`, `--target`, `--now`, `--quiet`, `--allow-empty`,
  `-h`/`--help`. `npm run hooks:install` installs
  `scripts/git-hooks/pre-commit`, which runs the updater quietly and stages the JSON on commits
  in this checkout; failures don't block commits, so agents still update manually.
  `npm run tokens:test` tests aggregation. For scope/schema/source/command changes update token
  code, `src/lib/token-usage.ts`, `TokenUsageSection.astro`, validators, both Info languages,
  docs, and changelog together.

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

## Collaboration and handoff

- **Contribution flow:** anyone can create original notes/illustrations under these content,
  source, and license rules and submit a PR from a fork/topic branch or via GitHub web upload;
  an issue is optional for discussion and never a prerequisite. Repository administrators or
  maintainers review for accuracy, visible sources, license compliance, scope, changelog
  completeness, and checks, then approve and merge; they handle merges, releases, and
  deployments. Do not add unrequested approval gates or claim unconfigured branch protection or
  releases.
- **Parallel work:** one focused change per task/PR; preserve others' files/contributor
  work/stable hooks; if changing a public id/class/data attribute/route/export/validator
  contract, update validators/tests/docs and report it. Never overwrite unrelated work.
- **Handoff:** run `npm run tokens:update`, targeted validators, and Node 24 `npm run check`
  (with matching `BASE_PATH` if needed); review `git diff`; report changed files, commands/
  results, and unverified parts. Do not commit, push, or deploy unless the user asks.

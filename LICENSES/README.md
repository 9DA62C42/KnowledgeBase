# Licenses

KnowledgeBase uses two licenses by content type. Copyright in the project's original work is
attributed to **KnowledgeBase contributors** (a neutral collective name; no individual is named).

| Scope | License | Full text | Official reference |
| --- | --- | --- | --- |
| Website application and infrastructure code | MIT | [MIT.txt](MIT.txt) | <https://opensource.org/license/mit> |
| Original notes, course lessons, illustrations, and the code that generates them | CC BY-NC-SA 4.0 | [CC-BY-NC-SA-4.0.txt](CC-BY-NC-SA-4.0.txt) | <https://creativecommons.org/licenses/by-nc-sa/4.0/> |

## Directory and metadata convention

- **MIT — application and infrastructure code:** `src/lib/`, `src/layouts/`, `src/styles/`,
  shared application components (`SiteHeader`, `SiteRail`, `SiteFooter`, `InfoHeader`, `InfoPage`,
  `TokenUsageSection`, `CourseStagePage`, catalog/directory/graph/search UI code including
  `CourseMapGraph.astro` and `QuartzGraph.astro`), page templates
  in `src/pages/` (excluding original prose/data imported from content files), code helpers in
  `src/lib/` (`catalog.ts`, `notes*.ts`, `graph*.ts`, `wikilinks.ts`), `scripts/` tooling (validation, token
  aggregation, Git hooks/installer), `astro.config.mjs`, `tsconfig.json`, `package.json`, and
  `.github/`.
- **CC BY-NC-SA 4.0 — original content and content-generation inputs:** course and directory
  content data (`src/data/algebra-1-extended.ts`, `src/data/courses.ts`, `src/data/catalog.ts`,
  `src/data/published-notes.ts`, `src/data/algebra-1e-notes/**`), original notes and Info prose
  in `src/components/info/`
  (including the Agent Guide prompts),
  original illustrations and marks (`public/favicon.svg`), repository documentation (`README.md`,
  `CONTRIBUTING.md`, `AGENTS.md`, `CLAUDE.md`, `LICENSES/README.md`), changelog text, and any
  scripts added specifically to generate notes or illustrations. New content files can add a
  `SPDX-License-Identifier: CC-BY-NC-SA-4.0` header; code files use
  `SPDX-License-Identifier: MIT`. Where a template mixes code and original prose, the code is MIT
  and the original prose/data it renders is CC BY-NC-SA 4.0.
- **Third-party material:** any third-party note, image, quotation, or data file keeps its own
  license and attribution, which must be recorded next to the material. Do not relicense
  third-party material under the project licenses.
- **Third-party graph and build dependencies:** the site-wide all-notes graph (`/notes/graph/`)
  and each note page's local graph render the upstream Quartz Community component
  `@quartz-community/graph` 0.1.0 (MIT) with local browser builds of d3 7.9.2 (ISC), PixiJS
  8.24.0 (MIT), and Preact 10.29.8 (MIT; also used at build time with
  `preact-render-to-string`). Their license texts are kept in `LICENSES/third-party/`. The
  synced browser files under `public/vendor/quartz-graph/` (d3, PixiJS, and license texts) are
  generated from npm dependencies and ignored by Git; they remain under their upstream licenses
  and are not covered by the project's MIT or CC BY-NC-SA 4.0 licenses. The course map graph is
  project SVG/JavaScript code under MIT, not an upstream Quartz component.
- **Dependencies and generated build output:** npm dependencies under `node_modules/` and other
  third-party packages (including KaTeX) keep their own licenses; the project licenses do not
  extend to them. Generated `dist/` output is not committed.

## Attribution summary

When reusing original KnowledgeBase content under CC BY-NC-SA 4.0, credit **KnowledgeBase
contributors**, link to the license, indicate whether changes were made, and share adaptations
under the same license for non-commercial purposes. The full terms are in
[CC-BY-NC-SA-4.0.txt](CC-BY-NC-SA-4.0.txt).

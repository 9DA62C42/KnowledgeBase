#!/usr/bin/env node
/**
 * Small project validator for KnowledgeBase.
 *
 * Default run:
 *   - validates the automatic project-attributed token usage aggregate in
 *     src/data/ai-token-usage.json (schema v2)
 *   - checks the opt-in public contributor list in src/data/contributors.json
 *   - scans project text files for personal absolute home-directory paths
 *
 * With --dist (after `npm run build`):
 *   - checks all 40 built HTML routes plus the generated notes search index and
 *     note-only Quartz graph index: Overview home, Subjects/Courses
 *     directories, the course notes index, the notes search page, knowledge
 *     graph (course map + Quartz notes graph), 15 standalone note pages, the
 *     Algebra 1/Extended Study Map landing, four standalone Stage pages, and
 *     seven English and seven Simplified Chinese Info views under /info/ and
 *     /info/zh/
 *   - checks html lang, localized titles/descriptions, canonical URLs, hreflang
 *     alternates, top-bar crumbs, and one h1 per page
 *   - checks every internal link/asset is prefixed with the configured base and
 *     resolves to a real file and (for fragments) a real id
 *   - checks the primary rail has Overview, Info, and Contributing links with
 *     route-aware active state: Overview current on /, Overview an active
 *     section (aria-current="true") on Subjects, Notes, Courses, Study Map,
 *     course notes index, note, graph, and Stage routes, and Info active on
 *     every Info descendant
 *   - checks the home peer Subjects/Courses directories, the catalog routes,
 *     the notes search page fallback and search index URL, the Quartz graph
 *     container and local vendor assets, note breadcrumbs and section ids, the
 *     concise Study Map landing with aligned numbered note links (no inline
 *     Prerequisites / See also metadata), and standalone Stage pages,
 *     back/previous/next navigation, checkpoints, and build-time rendered
 *     KaTeX math (local CSS/fonts, no external CDN)
 *   - checks all seven Info tabs, same-section language switch, overview stable
 *     anchors, truthful concise empty states, self-contained guidance, the
 *     dual-license page, and the changelog entry
 *   - checks README, CONTRIBUTING, Info guidance, prompts, and rail copy keep
 *     issues optional and document fork/branch and GitHub web-upload PR paths
 *   - rejects unfinished placeholder labels and removed defensive statements
 *
 * The base path comes from BASE_PATH (default /KnowledgeBase), matching
 * astro.config.mjs.
 */
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, extname, join, relative, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { algebra1eNotes } from '../src/data/algebra-1e-notes/index.ts';
import { publishedNotes } from '../src/data/published-notes.ts';

export const SNAPSHOT_PATH = 'src/data/ai-token-usage.json';
export const CONTRIBUTORS_PATH = 'src/data/contributors.json';

const SNAPSHOT_KEYS = [
  'countingStart',
  'countingStartLocal',
  'generatedAt',
  'methodologyVersion',
  'schemaVersion',
  'scope',
  'sources',
  'totalSessions',
  'totalTokens',
  'unit',
];
const SOURCE_KEYS = [
  'cachedInputTokens',
  'id',
  'inputTokens',
  'label',
  'outputTokens',
  'reasoningTokens',
  'sessions',
  'totalTokens',
];
const COUNTING_START = '2026-12-25T02:52:00Z';
const COUNTING_START_LOCAL = '2026-12-25 10:52 UTC+08';
const CONTRIBUTOR_KEYS = ['schemaVersion', 'contributors'];
const CONTRIBUTOR_ENTRY_KEYS = ['displayName', 'handle'];
const DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;
const TIMESTAMP_PATTERN = /^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}:\d{2}Z$/;
const PERSONAL_PATH_PATTERN =
  /(?:^|[\s"'`(=])(?:\/Users\/|\/home\/|[A-Za-z]:\\Users\\)[A-Za-z0-9._-]+/;

const INFO_LANGS = [
  { lang: 'en', relPrefix: '/info/', navLabel: 'Info sections' },
  { lang: 'zh-Hans', relPrefix: '/info/zh/', navLabel: 'Info 栏目' },
];

const INFO_SECTIONS = [
  {
    key: 'overview',
    slug: '',
    labels: { en: 'Overview', 'zh-Hans': '概览' },
    headings: { en: 'Info', 'zh-Hans': '网站信息' },
    requiredIds: ['main', 'purpose', 'license', 'contributing', 'ai-token-usage'],
  },
  {
    key: 'token-usage',
    slug: 'token-usage',
    labels: { en: 'AI Token Usage', 'zh-Hans': 'AI Token 用量' },
    headings: { en: 'AI Token Usage', 'zh-Hans': 'AI Token 用量' },
    requiredIds: ['main', 'ai-token-usage', 'how-recorded'],
  },
  {
    key: 'contributors',
    slug: 'contributors',
    labels: { en: 'Contributors', 'zh-Hans': '贡献者' },
    headings: { en: 'Contributors', 'zh-Hans': '贡献者' },
    requiredIds: ['main', 'public-credit', 'how-credit-is-added'],
  },
  {
    key: 'contribute',
    slug: 'contribute',
    labels: { en: 'How to Contribute', 'zh-Hans': '如何贡献' },
    headings: { en: 'How to Contribute', 'zh-Hans': '如何贡献' },
    requiredIds: [
      'main',
      'flow',
      'scope-and-checks',
      'sources-and-license',
      'private-material',
      'submission-checklist',
    ],
  },
  {
    key: 'agent-guide',
    slug: 'agent-guide',
    labels: { en: 'Agent Guide', 'zh-Hans': 'Agent 指引' },
    headings: { en: 'Agent Guide', 'zh-Hans': 'Agent 指引' },
    requiredIds: [
      'main',
      'orientation',
      'commands',
      'checklist',
      'token-metadata',
      'publishing',
      'agent-prompt',
      'agent-prompt-heading',
      'agent-prompt-text',
      'git-start',
      'git-start-heading',
    ],
  },
  {
    key: 'changelog',
    slug: 'changelog',
    labels: { en: 'Changelog', 'zh-Hans': '更新日志' },
    headings: { en: 'Changelog', 'zh-Hans': '更新日志' },
    requiredIds: [
      'main',
      'changelog',
      'changelog-2026-12-29-site-alignment',
      'changelog-2026-12-29-study-map-list',
      'changelog-2026-12-27-graph-navigation',
      'changelog-2026-12-27',
    ],
  },
  {
    key: 'license',
    slug: 'license',
    labels: { en: 'License', 'zh-Hans': '许可证' },
    headings: { en: 'License', 'zh-Hans': '许可证' },
    requiredIds: [
      'main',
      'license-summary',
      'license-code',
      'license-content',
      'license-third-party',
      'license-files',
    ],
  },
];

const HYGIENE_SKIP_DIRS = new Set(['.git', 'node_modules', 'dist', '.astro', 'vendor']);
const HYGIENE_SKIP_FILES = new Set(['package-lock.json']);
const HYGIENE_EXTENSIONS = new Set([
  '.md',
  '.mdx',
  '.astro',
  '.ts',
  '.mjs',
  '.js',
  '.json',
  '.css',
  '.yml',
  '.yaml',
  '.html',
  '.svg',
  '.txt',
]);
const HYGIENE_EXTRA_FILES = new Set(['.gitignore', '.nvmrc']);

export function normalizeBase(rawBase) {
  const trimmed = String(rawBase ?? '').replace(/^\/+|\/+$/g, '');
  return trimmed ? `/${trimmed}` : '/';
}

function isValidDate(value) {
  if (typeof value !== 'string' || !DATE_PATTERN.test(value)) return false;
  const parsed = new Date(`${value}T00:00:00Z`);
  return !Number.isNaN(parsed.getTime()) && parsed.toISOString().slice(0, 10) === value;
}

function isValidTimestamp(value) {
  if (typeof value !== 'string' || !TIMESTAMP_PATTERN.test(value)) return false;
  const parsed = new Date(value);
  return !Number.isNaN(parsed.getTime()) && `${parsed.toISOString().slice(0, 19)}Z` === value;
}

/**
 * Validate the automatic project-attributed token usage aggregate (schema v2).
 * Cached input and reasoning tokens are subsets of input/output totals, so the
 * normalized total is inputTokens + outputTokens with no double counting.
 */
export function validateTokenUsageData(data) {
  const errors = [];

  if (data === null || typeof data !== 'object' || Array.isArray(data)) {
    return { state: 'invalid', errors: ['Data must be a JSON object.'] };
  }

  const keys = Object.keys(data);
  for (const key of keys) {
    if (!SNAPSHOT_KEYS.includes(key)) {
      errors.push(
        `Unexpected top-level key "${key}". The schema is strict; only aggregate fields belong here.`,
      );
    }
  }
  for (const key of SNAPSHOT_KEYS) {
    if (!keys.includes(key)) {
      errors.push(`Missing required top-level key "${key}".`);
    }
  }

  if (data.schemaVersion !== 2) errors.push('schemaVersion must be 2.');
  if (data.scope !== 'project-attributed') errors.push('scope must be "project-attributed".');
  if (data.unit !== 'tokens') errors.push('unit must be "tokens".');
  if (data.methodologyVersion !== 1) errors.push('methodologyVersion must be 1.');
  if (data.countingStart !== COUNTING_START) {
    errors.push(`countingStart must be the fixed boundary "${COUNTING_START}".`);
  }
  if (data.countingStartLocal !== COUNTING_START_LOCAL) {
    errors.push(`countingStartLocal must be "${COUNTING_START_LOCAL}".`);
  }
  if (!isValidTimestamp(data.generatedAt)) {
    errors.push('generatedAt must be a real UTC timestamp in YYYY-MM-DDTHH:MM:SSZ form.');
  }

  if (!Array.isArray(data.sources)) {
    errors.push('sources must be an array.');
    return { state: 'invalid', errors };
  }

  const seenIds = new Set();
  let totalSessions = 0;
  let totalTokens = 0;

  data.sources.forEach((source, index) => {
    const where = `sources[${index}]`;

    if (source === null || typeof source !== 'object' || Array.isArray(source)) {
      errors.push(`${where} must be an object.`);
      return;
    }

    const sourceKeys = Object.keys(source);
    for (const key of sourceKeys) {
      if (!SOURCE_KEYS.includes(key)) {
        errors.push(`${where} has unexpected key "${key}".`);
      }
    }
    for (const key of SOURCE_KEYS) {
      if (!sourceKeys.includes(key)) {
        errors.push(`${where} is missing required key "${key}".`);
      }
    }

    const id = typeof source.id === 'string' ? source.id.trim() : '';
    if (!id) {
      errors.push(`${where}.id must be a non-empty string.`);
    } else if (seenIds.has(id)) {
      errors.push(`${where}.id duplicates "${id}"; list each source once.`);
    } else {
      seenIds.add(id);
    }

    const label = typeof source.label === 'string' ? source.label.trim() : '';
    if (!label) errors.push(`${where}.label must be a non-empty string.`);

    const sessions = source.sessions;
    const inputTokens = source.inputTokens;
    const cachedInputTokens = source.cachedInputTokens;
    const outputTokens = source.outputTokens;
    const reasoningTokens = source.reasoningTokens;
    const sourceTotal = source.totalTokens;

    for (const [name, value] of [
      ['sessions', sessions],
      ['inputTokens', inputTokens],
      ['cachedInputTokens', cachedInputTokens],
      ['outputTokens', outputTokens],
      ['reasoningTokens', reasoningTokens],
      ['totalTokens', sourceTotal],
    ]) {
      if (!Number.isSafeInteger(value) || value < 0) {
        errors.push(`${where}.${name} must be a nonnegative safe integer.`);
      }
    }

    if (Number.isSafeInteger(sessions) && sessions <= 0) {
      errors.push(`${where}.sessions must be positive when a source is listed.`);
    }
    if (
      Number.isSafeInteger(cachedInputTokens) &&
      Number.isSafeInteger(inputTokens) &&
      cachedInputTokens > inputTokens
    ) {
      errors.push(`${where}.cachedInputTokens cannot exceed inputTokens.`);
    }
    if (
      Number.isSafeInteger(reasoningTokens) &&
      Number.isSafeInteger(outputTokens) &&
      reasoningTokens > outputTokens
    ) {
      errors.push(`${where}.reasoningTokens cannot exceed outputTokens.`);
    }
    if (
      Number.isSafeInteger(inputTokens) &&
      Number.isSafeInteger(outputTokens) &&
      Number.isSafeInteger(sourceTotal) &&
      sourceTotal !== inputTokens + outputTokens
    ) {
      errors.push(`${where}.totalTokens must equal inputTokens + outputTokens.`);
    }

    if (Number.isSafeInteger(sessions)) totalSessions += sessions;
    if (Number.isSafeInteger(sourceTotal)) totalTokens += sourceTotal;
  });

  if (data.totalSessions !== totalSessions) {
    errors.push('totalSessions must equal the sum of source sessions.');
  }
  if (data.totalTokens !== totalTokens) {
    errors.push('totalTokens must equal the sum of source totals.');
  }
  if (data.sources.length === 0 && (data.totalSessions !== 0 || data.totalTokens !== 0)) {
    errors.push('An empty source list must have zero totals.');
  }

  const state = errors.length ? 'invalid' : data.sources.length ? 'recorded' : 'empty';
  return { state, errors };
}

/**
 * Validate the opt-in public contributor list. Entries only store a public
 * display name and an optional handle; anything resembling private data or a
 * scraped profile (email, url, avatar) is rejected by the strict key list.
 */
export function validateContributorsData(data) {
  const errors = [];

  if (data === null || typeof data !== 'object' || Array.isArray(data)) {
    return { state: 'invalid', errors: ['Data must be a JSON object.'] };
  }

  const keys = Object.keys(data);
  for (const key of keys) {
    if (!CONTRIBUTOR_KEYS.includes(key)) {
      errors.push(
        `Unexpected top-level key "${key}". Only schemaVersion and contributors are allowed.`,
      );
    }
  }
  for (const key of CONTRIBUTOR_KEYS) {
    if (!keys.includes(key)) {
      errors.push(`Missing required top-level key "${key}".`);
    }
  }
  if (data.schemaVersion !== 1) errors.push('schemaVersion must be 1.');

  if (!Array.isArray(data.contributors)) {
    errors.push('contributors must be an array.');
    return { state: 'invalid', errors };
  }

  const seen = new Set();
  data.contributors.forEach((entry, index) => {
    const where = `contributors[${index}]`;

    if (entry === null || typeof entry !== 'object' || Array.isArray(entry)) {
      errors.push(`${where} must be an object with displayName and an optional handle.`);
      return;
    }

    const entryKeys = Object.keys(entry);
    for (const key of entryKeys) {
      if (!CONTRIBUTOR_ENTRY_KEYS.includes(key)) {
        errors.push(
          `${where} has unexpected key "${key}". Only a consenting displayName and optional handle may be listed.`,
        );
      }
    }
    if (!entryKeys.includes('displayName')) {
      errors.push(`${where} is missing required key "displayName".`);
    }

    const displayName = typeof entry.displayName === 'string' ? entry.displayName.trim() : '';
    if (!displayName) {
      errors.push(`${where}.displayName must be a non-empty string.`);
    } else {
      const lowered = displayName.toLowerCase();
      if (seen.has(lowered)) {
        errors.push(`${where}.displayName duplicates "${displayName}".`);
      }
      seen.add(lowered);
    }

    if (entry.handle !== undefined) {
      const handle = typeof entry.handle === 'string' ? entry.handle.trim() : '';
      if (!handle) {
        errors.push(`${where}.handle must be a non-empty string when present.`);
      } else if (!seen.has(`handle:${handle.toLowerCase()}`)) {
        seen.add(`handle:${handle.toLowerCase()}`);
      } else {
        errors.push(`${where}.handle duplicates "${handle}".`);
      }
    }
  });

  const state = errors.length ? 'invalid' : data.contributors.length > 0 ? 'recorded' : 'empty';
  return { state, errors };
}

function collectProjectFiles(root) {
  const files = [];

  function walk(dir) {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      if (entry.isDirectory()) {
        if (!HYGIENE_SKIP_DIRS.has(entry.name)) walk(join(dir, entry.name));
        continue;
      }
      if (!entry.isFile()) continue;

      const relativePath = relative(root, join(dir, entry.name)).replaceAll('\\', '/');
      if (HYGIENE_SKIP_FILES.has(entry.name)) continue;
      if (!HYGIENE_EXTRA_FILES.has(entry.name) && !HYGIENE_EXTENSIONS.has(extname(entry.name))) {
        continue;
      }

      files.push(relativePath);
    }
  }

  walk(root);
  return files.sort();
}

export function findPersonalPaths(root) {
  const errors = [];
  const files = collectProjectFiles(root);

  for (const relativePath of files) {
    const lines = readFileSync(join(root, relativePath), 'utf8').split(/\r?\n/);
    lines.forEach((line, index) => {
      if (PERSONAL_PATH_PATTERN.test(line)) {
        errors.push(
          `${relativePath}:${index + 1} contains a personal absolute home-directory path.`,
        );
      }
    });
  }

  return { filesScanned: files.length, errors };
}

export function validateContributionDocs(root) {
  const errors = [];
  for (const relativePath of ['README.md', 'CONTRIBUTING.md']) {
    const file = join(root, relativePath);
    if (!existsSync(file)) {
      errors.push(`Missing ${relativePath}.`);
      continue;
    }
    const content = readFileSync(file, 'utf8');
    const mandatoryIssue = content.match(MANDATORY_ISSUE_PATTERN);
    if (mandatoryIssue) {
      errors.push(
        `${relativePath}: contains wording that makes an issue mandatory "${mandatoryIssue[0]}".`,
      );
    }
    for (const [pattern, label] of [
      [/original notes and illustrations/i, 'original notes and illustrations'],
      [/\bfork\b/i, 'the fork workflow'],
      [/web interface|web upload/i, 'the GitHub web upload path'],
      [/\bissues? (?:is|are) optional\b/i, 'optional issues'],
      [
        /\badministrators? or maintainers?\b/i,
        'review and approval by repository administrators or maintainers',
      ],
      [
        /(?:administrators?|maintainers?).{0,60}(?:review|approv)|(?:review|approv)\w*.{0,60}(?:administrators?|maintainers?)/i,
        'administrator or maintainer review and approval',
      ],
      [/\bmerg(?:e|es|ing)\b/i, 'the merge step'],
      [/validate:notes/, 'the notes validator (npm run validate:notes)'],
      [/validate:catalog/, 'the catalog validator (npm run validate:catalog)'],
      [/all notes graph/i, 'the all-notes graph'],
      [/course map/i, 'the course map graph'],
    ]) {
      if (!pattern.test(content)) {
        errors.push(`${relativePath}: should mention ${label}.`);
      }
    }
  }

  const railFile = join(root, 'src/components/SiteRail.astro');
  if (existsSync(railFile)) {
    const rail = readFileSync(railFile, 'utf8');
    if (/Issue and PR flow/i.test(rail)) {
      errors.push(
        'src/components/SiteRail.astro: Contributing link should not contain an issue-first phrase.',
      );
    }
    if (!/contributingNavItem/.test(rail)) {
      errors.push('src/components/SiteRail.astro: missing the Contributing link item.');
    }
    if (/Notes library/i.test(rail)) {
      errors.push('src/components/SiteRail.astro: remove the redundant Notes library entry.');
    }
  }
  return errors;
}

function validateAgentGuides(root) {
  const errors = [];
  const agentsPath = join(root, 'AGENTS.md');
  const claudePath = join(root, 'CLAUDE.md');
  if (!existsSync(agentsPath)) errors.push('Missing AGENTS.md.');
  if (!existsSync(claudePath)) errors.push('Missing CLAUDE.md.');
  if (existsSync(agentsPath) && existsSync(claudePath)) {
    const agents = readFileSync(agentsPath, 'utf8');
    const claude = readFileSync(claudePath, 'utf8');
    if (agents !== claude) {
      errors.push('AGENTS.md and CLAUDE.md should be identical mirrors.');
    }
    for (const fact of ['npm run check', 'npm run tokens:update', 'CC BY-NC-SA 4.0', 'All notes graph', '#course-map']) {
      if (!agents.includes(fact)) {
        errors.push(`AGENTS.md should mention "${fact}".`);
      }
    }
  }
  return errors;
}

function escapeForRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function attrValue(attrs, name) {
  const match = attrs.match(new RegExp(`(?:^|\\s)${name}="([^"]*)"`, 'i'));
  return match ? match[1] : null;
}

function hasId(html, id) {
  return new RegExp(`\\bid="${escapeForRegExp(id)}"`).test(html);
}


function stripCodeBlocks(html) {
  return html
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, ' ');
}

function parseAnchors(html) {
  return [...stripCodeBlocks(html).matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi)].map((match) => ({
    attrs: match[1],
    text: match[2]
      .replace(/<[^>]*>/g, '')
      .replace(/\s+/g, ' ')
      .trim(),
    href: attrValue(match[1], 'href'),
  }));
}

function parseLinks(html) {
  return [...stripCodeBlocks(html).matchAll(/<link\b([^>]*)\/?>/gi)].map((match) => ({
    rel: attrValue(match[1], 'rel'),
    href: attrValue(match[1], 'href'),
    hreflang: attrValue(match[1], 'hreflang'),
  }));
}

function infoRelRoute(lang, section) {
  const prefix = lang === 'en' ? '/info/' : '/info/zh/';
  return `${prefix}${section.slug ? `${section.slug}/` : ''}`;
}

function withBasePath(base, relPath) {
  return base === '/' ? relPath : `${base}${relPath}`;
}

const COURSE_ROUTE = '/courses/algebra-1-extended/';
const COURSE_NOTES_ROUTE = `${COURSE_ROUTE}notes/`;
const COURSES_ROUTE = '/courses/';
const SUBJECTS_ROUTE = '/subjects/';
const NOTES_ROUTE = '/notes/';
const NOTES_GRAPH_ROUTE = '/notes/graph/';
const NOTES_SEARCH_INDEX_FILE = 'dist/notes/search-index.json';
const NOTES_GRAPH_INDEX_FILE = 'dist/notes/graph-index.json';
const COURSE_STAGE_IDS = ['stage-1', 'stage-2', 'stage-3', 'stage-4'];
const EXPECTED_HTML_ROUTES = 40;
const PLACEHOLDER_PATTERN =
  /\b(starter|coming soon|sample (?:text|content|card|note|lesson|data)|temporary preview|not built yet|reference course)\b/i;
const DEFENSIVE_PATTERN =
  /\b(not an official|not affiliated|not endorsed|without authorization|nothing is scraped|not a live|not live|not a billing|billing statement|no estimate is shown|never invent|never commit|never add|do not reuse|do not publish|do not commit|do not add|if the repository is not published|if this page and those files differ)\b/i;
const MANDATORY_ISSUE_PATTERN =
  /\b(?:open|file) an issue first\b|\bmust (?:open|file) an issue\b|\bissue is required\b|\brequired to (?:open|file) an issue\b|\bdiscuss(?:ing)?\b[^.\n]{0,80}\bin an issue first\b|先开\s*issue|必须先?开?\s*issue|issue\s*(?:是|为)[^。；\n]{0,12}前置|新增依赖请先在\s*issue/i;

function visibleText(html) {
  return html
    .replace(/<script\b[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style\b[\s\S]*?<\/style>/gi, ' ')
    .replace(/<svg\b[\s\S]*?<\/svg>/gi, ' ')
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&#x27;/g, "'")
    .replace(/\s+/g, ' ');
}

function anchorById(html, id) {
  return parseAnchors(html).find((anchor) => attrValue(anchor.attrs, 'id') === id) ?? null;
}

function findPreTag(html) {
  const match = html.match(/<pre\b[^>]*>/i);
  return match ? match[0] : null;
}

function readSiteConfigValue(source, key) {
  const match = source.match(new RegExp(`\\b${key}:\\s*'([^']+)'`));
  return match ? match[1] : null;
}

function buildPageRules(base) {
  const rules = [
    {
      kind: 'home',
      file: 'dist/index.html',
      urlPath: withBasePath(base, '/'),
      htmlLang: 'en',
      title: 'KnowledgeBase',
      h1: 'KnowledgeBase',
      activeMain: 'overview',
      activeCurrent: 'page',
      requiredIds: ['main', 'subjects', 'courses'],
      info: null,
      courseHref: withBasePath(base, COURSE_ROUTE),
      crumb: 'Overview',
    },
    {
      kind: 'subjects',
      file: `dist${SUBJECTS_ROUTE}index.html`,
      urlPath: withBasePath(base, SUBJECTS_ROUTE),
      htmlLang: 'en',
      title: 'Subjects · KnowledgeBase',
      h1: 'Subjects',
      activeMain: 'overview',
      activeCurrent: 'true',
      requiredIds: ['main'],
      info: null,
      crumb: 'Subjects',
    },
    {
      kind: 'courses',
      file: `dist${COURSES_ROUTE}index.html`,
      urlPath: withBasePath(base, COURSES_ROUTE),
      htmlLang: 'en',
      title: 'Courses · KnowledgeBase',
      h1: 'Courses',
      activeMain: 'overview',
      activeCurrent: 'true',
      requiredIds: ['main'],
      info: null,
      crumb: 'Courses',
    },
    {
      kind: 'course',
      file: `dist${COURSE_ROUTE}index.html`,
      urlPath: withBasePath(base, COURSE_ROUTE),
      htmlLang: 'en',
      title: 'Algebra 1/Extended · KnowledgeBase',
      h1: 'Algebra 1/Extended',
      activeMain: 'overview',
      activeCurrent: 'true',
      requiredIds: ['main', 'about', 'study-map', 'course-map', 'notes-and-graph'],
      info: null,
      courseLanding: true,
      crumb: 'Courses',
    },
    {
      kind: 'course-notes',
      file: `dist${COURSE_NOTES_ROUTE}index.html`,
      urlPath: withBasePath(base, COURSE_NOTES_ROUTE),
      htmlLang: 'en',
      title: 'Algebra 1/Extended Notes Index · KnowledgeBase',
      h1: 'Algebra 1/Extended — Notes index',
      activeMain: 'overview',
      activeCurrent: 'true',
      requiredIds: ['main', 'course-notes'],
      info: null,
      crumb: 'Courses',
    },
    {
      kind: 'notes-search',
      file: `dist${NOTES_ROUTE}index.html`,
      urlPath: withBasePath(base, NOTES_ROUTE),
      htmlLang: 'en',
      title: 'Notes · KnowledgeBase',
      h1: 'Notes',
      activeMain: 'overview',
      activeCurrent: 'true',
      requiredIds: ['main', 'results', 'sources-and-license'],
      info: null,
      crumb: 'Notes',
    },
    {
      kind: 'notes-graph',
      file: `dist${NOTES_GRAPH_ROUTE}index.html`,
      urlPath: withBasePath(base, NOTES_GRAPH_ROUTE),
      htmlLang: 'en',
      title: 'All notes graph · KnowledgeBase',
      h1: 'All notes graph',
      activeMain: 'overview',
      activeCurrent: 'true',
      requiredIds: ['main', 'obsidian-graph', 'directory'],
      info: null,
      crumb: 'Notes',
    },
    ...algebra1eNotes.map((note) => ({
      kind: 'note',
      slug: note.slug,
      stage: note.stage,
      file: `dist${NOTES_ROUTE}${note.slug}/index.html`,
      urlPath: withBasePath(base, `${NOTES_ROUTE}${note.slug}/`),
      htmlLang: 'en',
      title: `${note.title} · Algebra 1/Extended · KnowledgeBase`,
      h1: note.title,
      activeMain: 'overview',
      activeCurrent: 'true',
      requiredIds: ['main', 'practice', 'takeaways', 'connections', 'source'],
      info: null,
      crumb: 'Notes',
    })),
    ...COURSE_STAGE_IDS.map((slug, index) => {
      const stageNumber = index + 1;
      const stagePath = `${COURSE_ROUTE}${slug}/`;
      return {
        kind: 'stage',
        stageNumber,
        slug,
        file: `dist${stagePath}index.html`,
        urlPath: withBasePath(base, stagePath),
        htmlLang: 'en',
        titleIncludes: [`Stage ${stageNumber}:`, 'Algebra 1/Extended', 'KnowledgeBase'],
        h1Pattern: new RegExp(`^Stage ${stageNumber} · .+`),
        activeMain: 'overview',
        activeCurrent: 'true',
        requiredIds: ['main', `checkpoint-${stageNumber}`, 'stage-notes'],
        info: null,
        crumb: 'Courses',
      };
    }),
  ];

  for (const { lang } of INFO_LANGS) {
    for (const section of INFO_SECTIONS) {
      const relRoute = infoRelRoute(lang, section);
      const title =
        section.key === 'overview'
          ? `${section.headings[lang]} · KnowledgeBase`
          : `${section.headings[lang]} · Info · KnowledgeBase`;
      rules.push({
        kind: 'info',
        file: `dist${relRoute}index.html`,
        urlPath: withBasePath(base, relRoute),
        htmlLang: lang,
        title,
        activeMain: 'info',
        requiredIds: section.requiredIds,
        info: { lang, section },
        crumb: 'Info',
      });
    }
  }

  return rules;
}

/**
 * Validate the built HTML for every route under the configured base path.
 */
export function validateDist(root, rawBase) {
  const errors = [];
  const base = normalizeBase(rawBase);
  const basePath = base === '/' ? '' : base;
  const pageRules = buildPageRules(basePath);
  const htmlCache = new Map();
  let internalLinks = 0;
  let pagesChecked = 0;

  const readHtml = (distFile) => {
    if (!htmlCache.has(distFile)) {
      htmlCache.set(distFile, readFileSync(join(root, distFile), 'utf8'));
    }
    return htmlCache.get(distFile);
  };

  const expectedHrefs = {
    overview: withBasePath(basePath, '/'),
    info: withBasePath(basePath, '/info/'),
    contribute: withBasePath(basePath, '/info/contribute/'),
  };

  const configSource = existsSync(join(root, 'src/config.ts'))
    ? readFileSync(join(root, 'src/config.ts'), 'utf8')
    : '';
  const repositoryUrl =
    readSiteConfigValue(configSource, 'repositoryUrl') ?? 'https://github.com/9DA62C42/KnowledgeBase';

  let expectedSnapshotState = null;
  let snapshotData = null;
  try {
    snapshotData = JSON.parse(readFileSync(join(root, SNAPSHOT_PATH), 'utf8'));
    expectedSnapshotState = validateTokenUsageData(snapshotData).state;
  } catch {
    // The default validation run reports malformed data; keep dist checks running.
  }

  let expectedContributorsState = null;
  try {
    expectedContributorsState = validateContributorsData(
      JSON.parse(readFileSync(join(root, CONTRIBUTORS_PATH), 'utf8')),
    ).state;
  } catch {
    // The default validation run reports malformed data; keep dist checks running.
  }

  if (pageRules.length !== EXPECTED_HTML_ROUTES) {
    errors.push(
      `Internal route list mismatch: expected ${EXPECTED_HTML_ROUTES} HTML routes, found ${pageRules.length}.`,
    );
  }
  if (new Set(pageRules.map((page) => page.urlPath)).size !== pageRules.length) {
    errors.push('Internal route list mismatch: duplicate route paths.');
  }

  for (const page of pageRules) {
    const pagePath = join(root, page.file);
    if (!existsSync(pagePath)) {
      errors.push(`Missing built page: ${page.file} (expected ${page.urlPath}).`);
      continue;
    }
    pagesChecked += 1;

    const html = readHtml(page.file);
    const where = page.info ? `${page.file} (${page.info.lang})` : page.file;
    const infoKey = page.info?.section?.key ?? null;

    // Document language, title, description, and canonical URL.
    if (!new RegExp(`<html\\b[^>]*\\blang="${escapeForRegExp(page.htmlLang)}"`).test(html)) {
      errors.push(`${where}: expected <html lang="${page.htmlLang}">.`);
    }

    const titleMatch = html.match(/<title>([^<]+)<\/title>/i);
    const titleText = titleMatch ? titleMatch[1].trim() : '';
    if (!titleMatch) {
      errors.push(`${where}: missing <title>.`);
    } else if (page.title) {
      if (titleText !== page.title) {
        errors.push(`${where}: title is "${titleText}", expected "${page.title}".`);
      }
    } else if (page.titleIncludes) {
      for (const part of page.titleIncludes) {
        if (!titleText.includes(part)) {
          errors.push(`${where}: title "${titleText}" is missing "${part}".`);
        }
      }
    }

    const descriptionMatch = html.match(/<meta\b[^>]*\bname="description"[^>]*\bcontent="([^"]+)"/i);
    if (!descriptionMatch) {
      errors.push(`${where}: missing a non-empty meta description.`);
    }

    const h1Match = html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/i);
    const h1Text = h1Match
      ? h1Match[1]
          .replace(/<[^>]*>/g, '')
          .replace(/\s+/g, ' ')
          .trim()
      : '';
    if (page.info) {
      const expectedH1 = page.info.section.headings[page.info.lang];
      if (h1Text !== expectedH1) {
        errors.push(`${where}: expected h1 "${expectedH1}", found "${h1Text}".`);
      }
    } else if (page.h1) {
      if (h1Text !== page.h1) {
        errors.push(`${where}: expected h1 "${page.h1}", found "${h1Text}".`);
      }
    } else if (page.h1Pattern) {
      if (!page.h1Pattern.test(h1Text)) {
        errors.push(`${where}: h1 "${h1Text}" does not match ${page.h1Pattern}.`);
      }
    }

    if (page.crumb) {
      const crumbMatch = html.match(/<span\b[^>]*\bclass="[^"]*\bcrumb-current\b[^"]*"[^>]*>([^<]+)<\/span>/i);
      const crumbText = crumbMatch ? crumbMatch[1].trim() : '';
      if (crumbText !== page.crumb) {
        errors.push(`${where}: top-bar crumb is "${crumbText}", expected "${page.crumb}".`);
      }
    }

    const text = visibleText(html);
    const placeholderMatch = text.match(PLACEHOLDER_PATTERN);
    if (placeholderMatch) {
      errors.push(`${where}: contains unfinished placeholder label "${placeholderMatch[1]}".`);
    }
    const defensiveMatch = text.match(DEFENSIVE_PATTERN);
    if (defensiveMatch) {
      errors.push(`${where}: contains removed defensive wording "${defensiveMatch[1]}".`);
    }
    const mandatoryIssueMatch = text.match(MANDATORY_ISSUE_PATTERN);
    if (mandatoryIssueMatch) {
      errors.push(
        `${where}: contains wording that makes an issue mandatory "${mandatoryIssueMatch[0]}".`,
      );
    }
    if (/Issue and PR flow/i.test(text)) {
      errors.push(`${where}: rail blurb should describe the PR workflow without an issue-first phrase.`);
    }
    if (!text.includes('Code MIT') || !text.includes('Content CC BY-NC-SA 4.0')) {
      errors.push(`${where}: footer should show the current license status (Code MIT · Content CC BY-NC-SA 4.0).`);
    }
    if (/license not yet chosen|no license has been chosen/i.test(text)) {
      errors.push(`${where}: contains stale "license not chosen" wording.`);
    }

    if (!new RegExp(`<a\\b[^>]*\\bhref="${escapeForRegExp(repositoryUrl)}"`).test(html)) {
      errors.push(`${where}: missing a link to the public repository root "${repositoryUrl}".`);
    }
    if (/\/blob\/main\//i.test(html)) {
      errors.push(`${where}: must not link dead deep GitHub document paths (blob/main/...).`);
    }
    if (/class="[^"]*\bcard-grid\b/i.test(html) && page.info) {
      errors.push(`${where}: Info view should not render the redundant card grid.`);
    }
    if (/data-info-card=/i.test(html)) {
      errors.push(`${where}: Info overview should not render redundant info cards.`);
    }
    if (/cdn\.jsdelivr\.net|cdnjs\.cloudflare\.com|fonts\.googleapis\.com/i.test(html)) {
      errors.push(`${where}: must not load external CDN or font resources.`);
    }
    for (const link of parseLinks(html)) {
      if (link.rel === 'stylesheet' && /^https?:\/\//i.test(link.href ?? '')) {
        errors.push(`${where}: stylesheet "${link.href}" must be local, not external.`);
      }
    }
    if (/<script\b[^>]*\bsrc="https?:\/\//i.test(html)) {
      errors.push(`${where}: must not load external scripts.`);
    }

    const links = parseLinks(html);
    const canonical = links.find((link) => link.rel === 'canonical');
    if (!canonical) {
      errors.push(`${where}: missing canonical link.`);
    } else {
      try {
        const canonicalUrl = new URL(canonical.href);
        if (canonicalUrl.pathname !== page.urlPath) {
          errors.push(
            `${where}: canonical path is "${canonicalUrl.pathname}", expected "${page.urlPath}".`,
          );
        }
      } catch {
        errors.push(`${where}: canonical href "${canonical.href}" is not an absolute URL.`);
      }
    }

    const alternates = links.filter((link) => link.rel === 'alternate');

    if (page.info) {
      const expectedAlternates = {
        en: withBasePath(basePath, infoRelRoute('en', page.info.section)),
        'zh-Hans': withBasePath(basePath, infoRelRoute('zh-Hans', page.info.section)),
        'x-default': withBasePath(basePath, infoRelRoute('en', page.info.section)),
      };
      const seenAlternates = new Map();
      for (const alternate of alternates) {
        if (!alternate.hreflang || seenAlternates.has(alternate.hreflang)) {
          errors.push(`${where}: missing or duplicate hreflang on alternate link.`);
          continue;
        }
        seenAlternates.set(alternate.hreflang, alternate.href);
        if (!(alternate.hreflang in expectedAlternates)) {
          errors.push(`${where}: unexpected alternate hreflang "${alternate.hreflang}".`);
          continue;
        }
        try {
          const alternatePath = new URL(alternate.href).pathname;
          if (alternatePath !== expectedAlternates[alternate.hreflang]) {
            errors.push(
              `${where}: alternate hreflang="${alternate.hreflang}" points at "${alternatePath}", expected "${expectedAlternates[alternate.hreflang]}".`,
            );
          }
        } catch {
          errors.push(
            `${where}: alternate hreflang="${alternate.hreflang}" href is not an absolute URL.`,
          );
        }
      }
      for (const hreflang of Object.keys(expectedAlternates)) {
        if (!seenAlternates.has(hreflang)) {
          errors.push(`${where}: missing alternate link for hreflang="${hreflang}".`);
        }
      }
    } else if (alternates.length > 0) {
      errors.push(`${where}: non-Info page must not declare language alternate links.`);
    }

    for (const id of page.requiredIds) {
      if (!hasId(html, id)) {
        errors.push(`${where}: missing expected id="${id}".`);
      }
    }

    if (page.courseLanding) {
      const expectedStageHrefs = COURSE_STAGE_IDS.map((slug) =>
        withBasePath(basePath, `${COURSE_ROUTE}${slug}/`),
      );
      const courseNavMatch = html.match(
        /<nav\b[^>]*\baria-label="Course stages"[^>]*>([\s\S]*?)<\/nav>/i,
      );
      if (!courseNavMatch) {
        errors.push(`${where}: missing the Study Map stage navigation.`);
      } else {
        const stageAnchors = parseAnchors(courseNavMatch[1]);
        const stageHrefs = stageAnchors.map((anchor) => anchor.href);
        for (const href of expectedStageHrefs) {
          if (!stageHrefs.includes(href)) {
            errors.push(`${where}: Study Map stage navigation is missing "${href}".`);
          }
        }
        const stageRouteLinks = stageHrefs.filter((href) =>
          expectedStageHrefs.includes(href),
        );
        if (stageRouteLinks.length !== COURSE_STAGE_IDS.length) {
          errors.push(
            `${where}: Study Map should list exactly ${COURSE_STAGE_IDS.length} stage route links, found ${stageRouteLinks.length}.`,
          );
        }
        for (const note of algebra1eNotes) {
          const href = withBasePath(basePath, `${NOTES_ROUTE}${note.slug}/`);
          if (!stageHrefs.includes(href)) {
            errors.push(`${where}: Study Map stage navigation is missing note link "${href}".`);
          }
        }
        if (/\bPrerequisites\s*:|\bSee also\s*:|\bstudy-note-meta\b/i.test(courseNavMatch[1])) {
          errors.push(
            `${where}: Study Map note list should contain only numbered note links, without Prerequisites or See also metadata.`,
          );
        }
        if (!/\bclass="[^"]*\bstudy-note-number\b/.test(courseNavMatch[1])) {
          errors.push(`${where}: Study Map note rows should keep visible sequence numbers.`);
        }
      }
      const landingHrefs = parseAnchors(html).map((anchor) => anchor.href);
      if (!landingHrefs.includes(expectedStageHrefs[0])) {
        errors.push(`${where}: missing a direct "Begin with Stage 1" link.`);
      }
      const courseMapHref = `${withBasePath(basePath, COURSE_ROUTE)}#course-map`;
      const landingAnchors = parseAnchors(html);
      if (
        !landingAnchors.some(
          (anchor) => anchor.href === courseMapHref || anchor.href === '#course-map',
        )
      ) {
        errors.push(`${where}: missing link to the course map graph "#course-map".`);
      }
      if (!/\bdata-graph-page\b/.test(html) || !/\bdata-graph-svg\b/.test(html)) {
        errors.push(`${where}: missing the course map graph SVG section.`);
      }
      const courseMapToolbar = html.match(
        /<div\b([^>]*\bdata-graph-toolbar\b[^>]*)>/i,
      );
      if (!courseMapToolbar || !/\bhidden\b/i.test(courseMapToolbar[1])) {
        errors.push(
          `${where}: course map graph controls should start hidden for progressive enhancement.`,
        );
      }
      if (!landingHrefs.includes(withBasePath(basePath, COURSE_NOTES_ROUTE))) {
        errors.push(
          `${where}: missing Study Map link to "${withBasePath(basePath, COURSE_NOTES_ROUTE)}".`,
        );
      }
      if (!/class="katex"/.test(html) || !/<math\b/.test(html)) {
        errors.push(`${where}: landing entry-check math must be rendered with KaTeX.`);
      }
      if (/\$/.test(text)) {
        errors.push(`${where}: unrendered math delimiter "$" found in visible text.`);
      }
      if (
        /<details\b/i.test(html) ||
        /\sid="checkpoint-1"/i.test(html) ||
        /\sid="stage-1"/i.test(html)
      ) {
        errors.push(`${where}: Study Map landing should stay concise, without full stage lessons.`);
      }
    }

    if (page.kind === 'stage') {
      const stageNumber = page.stageNumber;
      const baseCourseHref = withBasePath(basePath, COURSE_ROUTE);
      const studyMapHref = `${baseCourseHref}#study-map`;
      const stageAnchors = parseAnchors(html);
      const stageAnchorHrefs = stageAnchors.map((anchor) => anchor.href);
      if (
        !stageAnchorHrefs.includes(studyMapHref) &&
        !stageAnchorHrefs.includes(baseCourseHref)
      ) {
        errors.push(`${where}: missing a return link to the Algebra 1/Extended Study Map.`);
      }
      if (
        !new RegExp(`<nav\\b[^>]*\\baria-label="Stage ${stageNumber} navigation"[^>]*>`, 'i').test(
          html,
        )
      ) {
        errors.push(`${where}: missing the stage navigation landmark.`);
      }
      const courseMapHref = `${withBasePath(basePath, COURSE_ROUTE)}#course-map`;
      if (!stageAnchorHrefs.includes(courseMapHref)) {
        errors.push(`${where}: missing course map graph link "${courseMapHref}".`);
      }
      if (stageNumber > 1) {
        const prevHref = withBasePath(basePath, `${COURSE_ROUTE}stage-${stageNumber - 1}/`);
        if (!stageAnchorHrefs.includes(prevHref)) {
          errors.push(`${where}: missing previous-stage link "${prevHref}".`);
        }
      }
      if (stageNumber < COURSE_STAGE_IDS.length) {
        const nextHref = withBasePath(basePath, `${COURSE_ROUTE}stage-${stageNumber + 1}/`);
        if (!stageAnchorHrefs.includes(nextHref)) {
          errors.push(`${where}: missing next-stage link "${nextHref}".`);
        }
      }
      for (const note of algebra1eNotes.filter((item) => item.stage === stageNumber)) {
        const href = withBasePath(basePath, `${NOTES_ROUTE}${note.slug}/`);
        if (!stageAnchorHrefs.includes(href)) {
          errors.push(`${where}: missing study-note link "${href}" for Stage ${stageNumber}.`);
        }
      }
      if ((html.match(/<h2\b/gi) || []).length < 2) {
        errors.push(`${where}: Missing lesson sections in stage page.`);
      }
      const answersMatch = html.match(
        /<details\b[^>]*class="[^"]*checkpoint-answers[^"]*"[^>]*>[\s\S]*?<ol\b[^>]*>([\s\S]*?)<\/ol>/i,
      );
      if (!answersMatch || !/<li\b/i.test(answersMatch[1])) {
        errors.push(`${where}: missing worked-answer list in checkpoint disclosure.`);
      }
      if (!/class="katex"/.test(html) || !/<math\b/.test(html)) {
        errors.push(`${where}: stage math must be rendered with KaTeX HTML + MathML.`);
      }
      if (/\$/.test(text)) {
        errors.push(`${where}: unrendered math delimiter "$" found in visible text.`);
      }
    }

    // Every internal href/src must include the base and resolve to real output.
    for (const match of stripCodeBlocks(html).matchAll(/\b(?:href|src)="([^"]*)"/g)) {
      const rawUrl = match[1];
      if (!rawUrl) continue;
      if (/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(rawUrl)) continue;

      let resolved;
      try {
        resolved = new URL(rawUrl, `https://site.invalid${page.urlPath}`);
      } catch {
        errors.push(`${where}: invalid URL "${rawUrl}".`);
        continue;
      }

      const { pathname, hash } = resolved;
      const withinBase = base === '/' || pathname === base || pathname.startsWith(`${base}/`);
      if (!withinBase) {
        errors.push(`${where}: link "${rawUrl}" is missing the base path "${base}".`);
        continue;
      }

      internalLinks += 1;

      const rel = pathname.slice(basePath.length);
      let distFile;
      if (rel === '' || rel === '/') distFile = 'dist/index.html';
      else if (rel.endsWith('/')) distFile = `dist${rel}index.html`;
      else distFile = `dist${rel}`;

      if (!existsSync(join(root, distFile)) && !extname(rel)) {
        const alternate = `dist${rel}/index.html`;
        if (existsSync(join(root, alternate))) distFile = alternate;
      }

      if (!existsSync(join(root, distFile))) {
        errors.push(
          `${where}: broken internal link "${rawUrl}" (expected ${distFile} to exist).`,
        );
        continue;
      }

      if (hash) {
        const fragment = decodeURIComponent(hash.slice(1));
        if (!distFile.endsWith('.html')) {
          errors.push(`${where}: fragment "${rawUrl}" points at a non-HTML asset.`);
        } else if (!hasId(readHtml(distFile), fragment)) {
          errors.push(
            `${where}: link "${rawUrl}" has no matching id="${fragment}" in ${distFile}.`,
          );
        }
      }
    }

    // Primary rail navigation: Overview, Info, and Contributing links exist,
    // at most one link is active, and active state matches this page.
    const navMatch = html.match(/<nav\b[^>]*\baria-label="Primary"[^>]*>([\s\S]*?)<\/nav>/i);
    if (!navMatch) {
      errors.push(`${where}: missing the primary navigation.`);
      continue;
    }
    if ((html.match(/\baria-label="Primary"/g) || []).length !== 1) {
      errors.push(`${where}: expected exactly one primary navigation.`);
    }

    const navAnchors = parseAnchors(navMatch[1]);
    const navHrefs = navAnchors.map((anchor) => anchor.href).filter(Boolean);

    for (const expectedHref of [expectedHrefs.overview, expectedHrefs.info, expectedHrefs.contribute]) {
      if (!navHrefs.includes(expectedHref)) {
        errors.push(
          `${where}: primary navigation is missing a link with href "${expectedHref}".`,
        );
      }
    }

    if (navHrefs.length !== 3) {
      errors.push(`${where}: primary navigation should have three links, found ${navHrefs.length}.`);
    }

    const totalCurrent = (html.match(/<a\b[^>]*\baria-current="page"/gi) || []).length;
    const navActive = navAnchors.filter((anchor) => attrValue(anchor.attrs, 'aria-current') !== null);
    const expectedActiveHref =
      page.activeMain === 'overview' ? expectedHrefs.overview : expectedHrefs.info;
    const expectedCurrent = page.activeCurrent ?? 'page';

    if (navActive.length !== 1) {
      errors.push(
        `${where}: expected exactly one active link in the primary navigation, found ${navActive.length}.`,
      );
    } else {
      const activeCurrent = attrValue(navActive[0].attrs, 'aria-current');
      if (navActive[0].href !== expectedActiveHref || activeCurrent !== expectedCurrent) {
        errors.push(
          `${where}: active primary-navigation link is "${navActive[0].href}" with aria-current="${activeCurrent}", expected "${expectedActiveHref}" with aria-current="${expectedCurrent}".`,
        );
      }
    }

    if (expectedCurrent !== 'page' && navAnchors.some((anchor) => attrValue(anchor.attrs, 'aria-current') === 'page')) {
      errors.push(`${where}: course/section route must not mark a rail link as aria-current="page".`);
    }

    const expectedPageCurrent = page.info ? 2 : expectedCurrent === 'page' ? 1 : 0;
    if (totalCurrent !== expectedPageCurrent) {
      errors.push(
        `${where}: expected ${expectedPageCurrent} aria-current="page" link(s) on the page, found ${totalCurrent}.`,
      );
    }

    // Sidebar: top-left notes search (progressive enhancement + native GET to /notes/?q=)
    // plus visible Notes and Knowledge graph entries.
    const railMatch = html.match(/<aside\b[^>]*\bclass="[^"]*\brail\b[^"]*"[^>]*>([\s\S]*?)<\/aside>/i);
    if (!railMatch) {
      errors.push(`${where}: missing the sidebar rail.`);
    } else {
      const railHtml = railMatch[1];
      const searchTag = railHtml.match(/<div\b([^>]*\bdata-site-search\b[^>]*)>/i);
      const formTag = railHtml.match(/<form\b([^>]*)>/i);
      const inputTag = railHtml.match(/<input\b([^>]*\bid="site-search"[^>]*)>/i);
      const labelTag = railHtml.match(/<label\b([^>]*\bfor="site-search"[^>]*)>/i);
      const resultsTag = railHtml.match(/<ul\b([^>]*\bid="site-search-results"[^>]*)>/i);
      const expectedIndexUrl = withBasePath(basePath, '/notes/search-index.json');
      const expectedNotesUrl = withBasePath(basePath, NOTES_ROUTE);
      const expectedGraphUrl = withBasePath(basePath, NOTES_GRAPH_ROUTE);
      if (!searchTag) {
        errors.push(`${where}: missing the sidebar notes search.`);
      } else if (attrValue(searchTag[1], 'data-index-url') !== expectedIndexUrl) {
        errors.push(
          `${where}: sidebar search data-index-url should be "${expectedIndexUrl}", found "${attrValue(searchTag[1], 'data-index-url')}".`,
        );
      }
      if (
        !formTag ||
        attrValue(formTag[1], 'role') !== 'search' ||
        attrValue(formTag[1], 'action') !== expectedNotesUrl ||
        (attrValue(formTag[1], 'method') ?? '').toLowerCase() !== 'get'
      ) {
        errors.push(`${where}: sidebar search form should be role="search" method="get" action="${expectedNotesUrl}".`);
      }
      if (
        !inputTag ||
        attrValue(inputTag[1], 'type') !== 'search' ||
        attrValue(inputTag[1], 'name') !== 'q' ||
        attrValue(inputTag[1], 'aria-controls') !== 'site-search-results'
      ) {
        errors.push(`${where}: sidebar search input should be type="search" name="q" with aria-controls="site-search-results".`);
      }
      if (!labelTag) {
        errors.push(`${where}: sidebar search input is missing its label.`);
      }
      if (!resultsTag || !/\bhidden\b/i.test(resultsTag[1])) {
        errors.push(`${where}: sidebar search results should start hidden.`);
      }
      const railAnchors = parseAnchors(railHtml);
      const expectedNotesGraphHref = `${expectedGraphUrl}#obsidian-graph`;
      const railGraphAnchors = railAnchors.filter(
        (anchor) => anchor.href && anchor.href.startsWith(expectedGraphUrl),
      );
      if (railGraphAnchors.length !== 1) {
        errors.push(
          `${where}: sidebar should expose exactly one all-notes graph link, found ${railGraphAnchors.length}.`,
        );
      }
      const notesGraphLink = railAnchors.find(
        (anchor) => anchor.href === expectedNotesGraphHref,
      );
      if (!notesGraphLink) {
        errors.push(
          `${where}: sidebar is missing the all-notes graph link "${expectedNotesGraphHref}".`,
        );
      } else if (notesGraphLink.text !== 'All notes graph') {
        errors.push(
          `${where}: sidebar all-notes graph link text is "${notesGraphLink.text}", expected "All notes graph".`,
        );
      }
      if (
        railAnchors.some(
          (anchor) => anchor.href === `${expectedGraphUrl}#graph` || /course map/i.test(anchor.text),
        )
      ) {
        errors.push(
          `${where}: sidebar must not expose the course map graph; it lives on the course page.`,
        );
      }
      if (railAnchors.some((anchor) => /Notes library/i.test(anchor.text))) {
        errors.push(`${where}: sidebar still contains a redundant Notes library link.`);
      }
    }

    if (page.info) {
      // Info header: one section nav with localized labels/hrefs and active
      // link, plus English / 简体中文 links to the equivalent section.
      const headerMatch = html.match(
        /<header\b[^>]*\bclass="info-header"[^>]*>([\s\S]*?)<\/header>/i,
      );
      if (!headerMatch) {
        errors.push(`${where}: missing the Info header.`);
        continue;
      }
      const headerHtml = headerMatch[1];
      const langDef = INFO_LANGS.find((item) => item.lang === page.info.lang);
      const sectionNavMatch = headerHtml.match(
        /<nav\b[^>]*\bclass="info-sections"[^>]*>([\s\S]*?)<\/nav>/i,
      );

      if (!sectionNavMatch) {
        errors.push(`${where}: missing the Info section navigation.`);
      } else {
        const navTagMatch = headerHtml.match(/<nav\b[^>]*\bclass="info-sections"[^>]*>/i);
        if (!navTagMatch || attrValue(navTagMatch[0].slice(4, -1), 'aria-label') !== langDef?.navLabel) {
          errors.push(
            `${where}: Info section navigation aria-label should be "${langDef?.navLabel}".`,
          );
        }

        const sectionAnchors = parseAnchors(sectionNavMatch[1]);
        const expectedSectionHrefs = INFO_SECTIONS.map((section) =>
          withBasePath(basePath, infoRelRoute(page.info.lang, section)),
        );
        const expectedSectionLabels = INFO_SECTIONS.map(
          (section) => section.labels[page.info.lang],
        );
        const actualSectionHrefs = sectionAnchors.map((anchor) => anchor.href);
        const actualSectionLabels = sectionAnchors.map((anchor) => anchor.text);

        if (actualSectionHrefs.join('|') !== expectedSectionHrefs.join('|')) {
          errors.push(
            `${where}: Info section hrefs are "${actualSectionHrefs.join('|')}", expected "${expectedSectionHrefs.join('|')}".`,
          );
        }
        if (actualSectionLabels.join('|') !== expectedSectionLabels.join('|')) {
          errors.push(
            `${where}: Info section labels are "${actualSectionLabels.join('|')}", expected "${expectedSectionLabels.join('|')}".`,
          );
        }

        const sectionCurrent = sectionAnchors.filter((anchor) =>
          /\baria-current="page"/i.test(anchor.attrs),
        );
        if (sectionCurrent.length !== 1) {
          errors.push(
            `${where}: expected exactly one aria-current="page" Info section link, found ${sectionCurrent.length}.`,
          );
        } else if (sectionCurrent[0].href !== page.urlPath) {
          errors.push(
            `${where}: active Info section href is "${sectionCurrent[0].href}", expected "${page.urlPath}".`,
          );
        }
      }

      const headerAnchors = parseAnchors(headerHtml);
      for (const targetLang of ['en', 'zh-Hans']) {
        const expectedHref = withBasePath(basePath, infoRelRoute(targetLang, page.info.section));
        const expectedText = targetLang === 'en' ? 'English' : '简体中文';
        const langLink = headerAnchors.find(
          (anchor) => attrValue(anchor.attrs, 'data-lang-link') === targetLang,
        );

        if (!langLink) {
          errors.push(`${where}: missing language link for "${targetLang}".`);
          continue;
        }
        if (langLink.href !== expectedHref) {
          errors.push(
            `${where}: language link "${targetLang}" points at "${langLink.href}", expected "${expectedHref}".`,
          );
        }
        if (langLink.text !== expectedText) {
          errors.push(
            `${where}: language link "${targetLang}" text is "${langLink.text}", expected "${expectedText}".`,
          );
        }
        if (attrValue(langLink.attrs, 'hreflang') !== targetLang) {
          errors.push(`${where}: language link "${targetLang}" needs hreflang="${targetLang}".`);
        }
        if (attrValue(langLink.attrs, 'lang') !== targetLang) {
          errors.push(`${where}: language link "${targetLang}" needs lang="${targetLang}".`);
        }

        const isCurrent = targetLang === page.info.lang;
        const currentAttr = attrValue(langLink.attrs, 'aria-current');
        if (isCurrent && currentAttr !== 'true') {
          errors.push(`${where}: current language link "${targetLang}" needs aria-current="true".`);
        }
        if (!isCurrent && currentAttr !== null) {
          errors.push(
            `${where}: inactive language link "${targetLang}" must not set aria-current.`,
          );
        }
      }

      const infoHref = (lang, sectionKey) => {
        const target = INFO_SECTIONS.find((section) => section.key === sectionKey);
        return withBasePath(basePath, infoRelRoute(lang, target));
      };

      if (infoKey === 'overview') {
        const contributingAnchor = anchorById(html, 'contributing');
        const tokenAnchor = anchorById(html, 'ai-token-usage');
        if (!contributingAnchor || contributingAnchor.href !== infoHref(page.info.lang, 'contribute')) {
          errors.push(
            `${where}: #contributing must be a real link to "${infoHref(page.info.lang, 'contribute')}".`,
          );
        }
        if (!tokenAnchor || tokenAnchor.href !== infoHref(page.info.lang, 'token-usage')) {
          errors.push(
            `${where}: #ai-token-usage must be a real link to "${infoHref(page.info.lang, 'token-usage')}".`,
          );
        }
        if (/class="[^"]*\bscope-grid\b/i.test(html)) {
          errors.push(`${where}: overview should not render the removed negative scope panels.`);
        }
        if (!text.includes('MIT') || !text.includes('CC BY-NC-SA 4.0')) {
          errors.push(`${where}: overview should state the MIT / CC BY-NC-SA 4.0 license scope.`);
        }
        if (!text.includes('KnowledgeBase contributors')) {
          errors.push(`${where}: overview should name KnowledgeBase contributors for attribution.`);
        }
        if (!parseAnchors(html).some((anchor) => anchor.href === infoHref(page.info.lang, 'license'))) {
          errors.push(`${where}: overview should link to the License Info page.`);
        }
      }

      if (infoKey === 'token-usage') {
        const expectedState = expectedSnapshotState ?? 'empty';
        const stateMatch = html.match(/\bdata-snapshot-state="([^"]+)"/i);
        if (!stateMatch || stateMatch[1] !== expectedState) {
          errors.push(
            `${where}: data-snapshot-state should be "${expectedState}", found "${stateMatch?.[1] ?? 'missing'}".`,
          );
        }
        if (!new RegExp(`\\bdata-token-lang="${escapeForRegExp(page.info.lang)}"`).test(html)) {
          errors.push(`${where}: missing data-token-lang="${page.info.lang}".`);
        }
        if (expectedState === 'empty') {
          if (/<table\b/i.test(html)) {
            errors.push(`${where}: empty token state must not render a data table.`);
          }
          if (!/No snapshot recorded yet|尚未记录快照/.test(text)) {
            errors.push(`${where}: missing the truthful no-snapshot heading.`);
          }
        } else if (expectedState === 'recorded') {
          if (!/<table\b/i.test(html)) {
            errors.push(`${where}: recorded token state should render the source table.`);
          }
          for (const source of snapshotData?.sources ?? []) {
            if (!text.toLowerCase().includes(String(source.label).toLowerCase())) {
              errors.push(`${where}: token table is missing source "${source.label}".`);
            }
          }
          if (!/Last updated|Updated|最后更新|更新于/i.test(text)) {
            errors.push(`${where}: token page should show the last-updated time.`);
          }
          if (!/opencode|codex/i.test(text)) {
            errors.push(`${where}: token page should name covered local sources.`);
          }
        }
        if (!text.includes('2026-12-25') || !text.includes('10:52') || !text.includes('UTC+08')) {
          errors.push(`${where}: token page should state the fixed counting start 2026-12-25 10:52 UTC+08.`);
        }
        if (!/npm run tokens:update/.test(text)) {
          errors.push(`${where}: token page should mention npm run tokens:update.`);
        }
        const attributed = page.info.lang === 'en' ? /project-attributed|attributed to this project/i.test(text) : /归属于本项目|本项目/.test(text);
        if (!attributed) {
          errors.push(`${where}: token page should explain project-attributed scope.`);
        }
        const coverage = page.info.lang === 'en' ? /not included|other agents|sessions outside/i.test(text) : /不包含|未包含|其他 Agent/.test(text);
        if (!coverage) {
          errors.push(`${where}: token page should state coverage limits.`);
        }
      }

      if (infoKey === 'contributors') {
        const expectedState = expectedContributorsState ?? 'empty';
        const stateMatch = html.match(/\bdata-contributors-state="([^"]+)"/i);
        if (!stateMatch || stateMatch[1] !== expectedState) {
          errors.push(
            `${where}: data-contributors-state should be "${expectedState}", found "${stateMatch?.[1] ?? 'missing'}".`,
          );
        }
        if (expectedState === 'empty') {
          if (/class="[^"]*\bcontributor-list\b/i.test(html)) {
            errors.push(`${where}: empty contributor state must not render a contributor list.`);
          }
          if (!/No public contributors listed yet|尚未列出公开贡献者/.test(text)) {
            errors.push(`${where}: missing the truthful no-contributors heading.`);
          }
        }
        const consent = page.info.lang === 'en' ? /opt-in|consent|choose/i.test(text) : /同意|自愿/.test(text);
        if (!consent) {
          errors.push(`${where}: contributor rules should explain opt-in credit.`);
        }
      }

      if (infoKey === 'contribute') {
        if (!/npm ci/.test(text) || !/npm run check/.test(text) || !/Node 24/.test(text)) {
          errors.push(`${where}: contribution guidance should include Node 24, npm ci, and npm run check.`);
        }
        if (!/BASE_PATH/.test(text)) {
          errors.push(`${where}: contribution guidance should explain BASE_PATH checks.`);
        }
        if (!/npm run tokens:update/.test(text)) {
          errors.push(`${where}: contribution guidance should mention npm run tokens:update.`);
        }
        if (!text.includes('MIT') || !text.includes('CC BY-NC-SA 4.0')) {
          errors.push(`${where}: contribution guidance should state the MIT / CC BY-NC-SA 4.0 license scope.`);
        }
        if (!/changelog|更新日志/i.test(text)) {
          errors.push(`${where}: contribution guidance should explain the changelog update step.`);
        }
        const workflowFacts =
          page.info.lang === 'en'
            ? [
                [/original notes and illustrations/i, 'creating original notes and illustrations'],
                [/\bfork\b/i, 'the fork workflow'],
                [/GitHub(?:’s|'s)? web interface|web upload/i, 'the GitHub web upload path'],
                [/issue is optional|optional for discussion|issues are optional/i, 'optional issues'],
                [/\badministrators? or maintainers?\b/i, 'review and approval by repository administrators or maintainers'],
                [/approv/i, 'approval'],
                [/merg/i, 'merge'],
              ]
            : [
                [/原创笔记和插图/, '自行创建原创笔记和插图'],
                [/fork/i, 'fork 流程'],
                [/GitHub\s*网页上传|网页上传/, 'GitHub 网页上传'],
                [/Issue\s*不是[^。；]{0,20}前置条件|可自愿使用/, 'Issue 可自愿选择'],
                [/管理员或维护者/, '管理员或维护者审核批准'],
                [/批准/, '批准'],
                [/合并/, '合并'],
              ];
        for (const [pattern, label] of workflowFacts) {
          if (!pattern.test(text)) {
            errors.push(`${where}: contribution guidance is missing ${label}.`);
          }
        }
        const preTag = findPreTag(html);
        if (!preTag || attrValue(preTag.slice(4, -1), 'tabindex') !== '0') {
          errors.push(`${where}: contribution command block should be keyboard-focusable.`);
        }
      }

      if (infoKey === 'agent-guide') {
        const preTag = findPreTag(html);
        const expectedPreLabel =
          page.info.lang === 'en' ? 'Node 24 command examples' : 'Node 24 命令示例';
        if (
          !preTag ||
          attrValue(preTag.slice(4, -1), 'tabindex') !== '0' ||
          attrValue(preTag.slice(4, -1), 'role') !== 'region' ||
          attrValue(preTag.slice(4, -1), 'aria-label') !== expectedPreLabel
        ) {
          errors.push(`${where}: Agent Guide command block must be a labeled, keyboard-focusable region.`);
        }
        if (!/npm run check/.test(text) || !/ai-token-usage\.json/.test(text)) {
          errors.push(`${where}: Agent Guide should cover npm run check and token metadata.`);
        }
        if (!/npm run tokens:update/.test(text)) {
          errors.push(`${where}: Agent Guide should require npm run tokens:update after updates.`);
        }
        if (!text.includes('MIT') || !text.includes('CC BY-NC-SA 4.0')) {
          errors.push(`${where}: Agent Guide should state the MIT / CC BY-NC-SA 4.0 license scope.`);
        }
        if (!/changelog|更新日志/i.test(text)) {
          errors.push(`${where}: Agent Guide should explain changelog updates.`);
        }
        if (!/maintainer|维护者/i.test(text)) {
          errors.push(`${where}: Agent Guide should describe the maintainer publishing workflow.`);
        }
        const guideWorkflowFacts =
          page.info.lang === 'en'
            ? [
                [/original notes and illustrations/i, 'creating original notes and illustrations'],
                [/\bfork\b/i, 'the fork workflow'],
                [/web interface|web upload/i, 'the GitHub web upload path'],
                [/issue is optional|optional for discussion|issues are optional/i, 'optional issues'],
                [/\badministrators? or maintainers?\b/i, 'review and approval by repository administrators or maintainers'],
                [/approv/i, 'approval'],
                [/merg/i, 'merge'],
              ]
            : [
                [/原创笔记和插图/, '自行创建原创笔记和插图'],
                [/fork/i, 'fork 流程'],
                [/网页上传/, 'GitHub 网页上传'],
                [/Issue\s*不是[^。；]{0,20}前置条件|可自愿使用/, 'Issue 可自愿选择'],
                [/管理员或维护者/, '管理员或维护者审核批准'],
                [/批准/, '批准'],
                [/合并/, '合并'],
              ];
        for (const [pattern, label] of guideWorkflowFacts) {
          if (!pattern.test(text)) {
            errors.push(`${where}: Agent Guide is missing ${label}.`);
          }
        }
        for (const fact of [
          'https://github.com/9DA62C42/KnowledgeBase.git',
          'git clone',
          'cd KnowledgeBase',
          'nvm use',
          'npm ci',
          'git switch -c',
          'git status',
          'git diff',
          'pull request',
        ]) {
          if (!text.includes(fact)) {
            errors.push(`${where}: Agent Guide Git workflow is missing "${fact}".`);
          }
        }

        // One-click copyable agent prompt (progressive enhancement).
        const promptSection = html.match(
          /<section\b[^>]*\bid="agent-prompt"[^>]*>([\s\S]*?)<\/section>/i,
        );
        if (!promptSection) {
          errors.push(`${where}: missing the copyable agent prompt section.`);
        } else {
          const ps = promptSection[1];
          if (!new RegExp(`\\bdata-prompt-lang="${escapeForRegExp(page.info.lang)}"`).test(ps)) {
            errors.push(`${where}: agent prompt panel is missing the localized data-prompt-lang.`);
          }
          if (!/\bdata-agent-prompt\b/.test(ps)) {
            errors.push(`${where}: agent prompt panel is missing data-agent-prompt.`);
          }
          const copyButton = ps.match(/<button\b[^>]*\bdata-copy-button\b[^>]*>/i);
          if (!copyButton) {
            errors.push(`${where}: missing the copy prompt button.`);
          } else {
            const tag = copyButton[0];
            if (!/\btype="button"/i.test(tag) || !/\baria-controls="agent-prompt-text"/i.test(tag)) {
              errors.push(`${where}: copy button needs type="button" and aria-controls="agent-prompt-text".`);
            }
            if (!/\bhidden\b/i.test(tag)) {
              errors.push(`${where}: copy button should start hidden for progressive enhancement.`);
            }
          }
          const promptRegionTag = ps.match(/<div\b[^>]*\bdata-prompt-text\b[^>]*>/i);
          if (
            !promptRegionTag ||
            !/\bid="agent-prompt-text"/i.test(promptRegionTag[0]) ||
            !/\brole="region"/i.test(promptRegionTag[0]) ||
            !/\btabindex="0"/i.test(promptRegionTag[0]) ||
            !/\baria-label="[^"]+"/i.test(promptRegionTag[0])
          ) {
            errors.push(`${where}: prompt text region needs id, role="region", tabindex="0" and an aria-label.`);
          }
          const feedbackTag = ps.match(/<[a-z]+\b[^>]*\bdata-copy-feedback\b[^>]*>/i);
          if (
            !feedbackTag ||
            !/\brole="status"/i.test(feedbackTag[0]) ||
            !/\baria-live="polite"/i.test(feedbackTag[0]) ||
            !/\baria-atomic="true"/i.test(feedbackTag[0])
          ) {
            errors.push(`${where}: copy feedback needs role="status" aria-live="polite" aria-atomic="true".`);
          }
          if (!/\bdata-copy-success="[^"]+"/i.test(ps) || !/\bdata-copy-error="[^"]+"/i.test(ps)) {
            errors.push(`${where}: agent prompt panel is missing localized copy feedback messages.`);
          }
          const promptContentMatch = ps.match(
            /<div\b[^>]*\bdata-prompt-text\b[^>]*>([\s\S]*?)<\/div>/i,
          );
          const promptText = promptContentMatch ? promptContentMatch[1] : '';
          if (!promptText.trim() || /<[a-z]/i.test(promptText)) {
            errors.push(`${where}: prompt text should be non-empty plain text.`);
          }
          const taskMarker =
            page.info.lang === 'en'
              ? '## Your task (edit this section)'
              : '## 你的任务（请修改这一段）';
          for (const fact of [
            taskMarker,
            'README.md',
            'CONTRIBUTING.md',
            'MIT',
            'CC BY-NC-SA 4.0',
            'LICENSES/README.md',
            'InfoChangelog.astro',
            'npm run tokens:update',
            'npm run tokens:test',
            'npm run hooks:install',
            'npm run check',
            'https://github.com/9DA62C42/KnowledgeBase.git',
            'git clone',
            'cd KnowledgeBase',
            'npm ci',
            'git switch -c',
            'git diff',
            'pull request',
          ]) {
            if (!promptText.includes(fact)) {
              errors.push(`${where}: agent prompt is missing "${fact}".`);
            }
          }
          if (page.info.lang === 'en' && /[\u3400-\u9fff]/.test(promptText)) {
            errors.push(`${where}: English agent prompt should not contain CJK text.`);
          }
          if (page.info.lang === 'zh-Hans' && !/[\u3400-\u9fff]/.test(promptText)) {
            errors.push(`${where}: Chinese agent prompt should contain Simplified Chinese text.`);
          }
          const promptWorkflowFacts =
            page.info.lang === 'en'
              ? [
                  [/original notes and illustrations/i, 'creating original notes and illustrations'],
                  [/\bfork\b/i, 'the fork workflow'],
                  [/web interface|web upload/i, 'the GitHub web upload path'],
                  [/issue is optional|optional for discussion|issues are optional/i, 'optional issues'],
                  [/\badministrators? or maintainers?\b/i, 'review and approval by repository administrators or maintainers'],
                  [/approv/i, 'approval'],
                  [/merg/i, 'merge'],
                ]
              : [
                  [/原创笔记和插图/, '自行创建原创笔记和插图'],
                  [/fork/i, 'fork 流程'],
                  [/网页上传/, 'GitHub 网页上传'],
                  [/Issue\s*不是[^。；]{0,20}前置条件|可自愿使用/, 'Issue 可自愿选择'],
                  [/管理员或维护者/, '管理员或维护者审核批准'],
                  [/批准/, '批准'],
                  [/合并/, '合并'],
                ];
          for (const [pattern, label] of promptWorkflowFacts) {
            if (!pattern.test(promptText)) {
              errors.push(`${where}: agent prompt is missing ${label}.`);
            }
          }
        }
        if (
          !/<script\b[^>]*type="module"[^>]*>[\s\S]*?execCommand[\s\S]*?<\/script>/i.test(html) ||
          !/navigator\.clipboard/.test(html) ||
          !/data-agent-prompt/.test(html)
        ) {
          errors.push(`${where}: Agent Guide should inline the copy-prompt script with clipboard and fallback support.`);
        }
      }

      if (infoKey === 'license') {
        for (const term of ['MIT', 'CC BY-NC-SA 4.0', 'KnowledgeBase contributors']) {
          if (!text.includes(term)) {
            errors.push(`${where}: License page is missing "${term}".`);
          }
        }
        if (!/third-party|第三方/i.test(text)) {
          errors.push(`${where}: License page should explain third-party material terms.`);
        }
        if (!/node_modules|dependenc|依赖/i.test(text)) {
          errors.push(`${where}: License page should note dependencies keep their own licenses.`);
        }
        const officialHrefs = [
          'https://opensource.org/license/mit',
          'https://creativecommons.org/licenses/by-nc-sa/4.0/',
          'https://creativecommons.org/licenses/by-nc-sa/4.0/legalcode.en',
        ];
        const licenseAnchors = parseAnchors(html).map((anchor) => anchor.href);
        for (const href of officialHrefs) {
          if (!licenseAnchors.includes(href)) {
            errors.push(`${where}: License page should link the official text "${href}".`);
          }
        }
      }

      if (infoKey === 'changelog') {
        if (!/2026-12-27/.test(text) || !/datetime="2026-12-27"/.test(html)) {
          errors.push(`${where}: Changelog should include the dated 2026-12-27 entry.`);
        }
        if (!/2026-12-29/.test(text) || !/datetime="2026-12-29"/.test(html)) {
          errors.push(`${where}: Changelog should include the dated 2026-12-29 entry.`);
        }
        for (const term of ['Algebra 1/Extended', 'KaTeX', 'MIT', 'CC BY-NC-SA 4.0', 'All notes graph', '#course-map']) {
          if (!text.includes(term)) {
            errors.push(`${where}: Changelog entry is missing "${term}".`);
          }
        }
        if (!/2026-12-25|tokens:update/.test(text)) {
          errors.push(`${where}: Changelog should mention token accounting.`);
        }
        for (const id of [
          'changelog-2026-12-29-site-alignment',
          'changelog-2026-12-29-study-map-list',
          'changelog-2026-12-27-graph-navigation',
          'changelog-2026-12-27',
        ]) {
          const entryDetails = html.match(
            new RegExp(`<details\\b([^>]*\\bid="${id}"[^>]*)>`, 'i'),
          );
          if (!entryDetails) {
            errors.push(`${where}: Changelog entry "${id}" should be a native details disclosure.`);
          } else if (/\bopen\b/i.test(entryDetails[1])) {
            errors.push(`${where}: Changelog entries should start collapsed by default.`);
          }
        }
        if (!/class="[^"]*\btimeline-entry\b/i.test(html) || !/<summary\b/i.test(html)) {
          errors.push(`${where}: Changelog should use the timeline disclosure markup.`);
        }
      }
    } else {
      // The Overview home and the course stay English-only: no Info header,
      // Info section links, or language controls.
      if (/class="info-header"/.test(html)) {
        errors.push(`${where}: non-Info page must not render the Info header.`);
      }
      if ((html.match(/\bdata-info-section="/g) || []).length > 0) {
        errors.push(`${where}: non-Info page must not render Info section links.`);
      }
      if ((html.match(/\bdata-lang-link="/g) || []).length > 0) {
        errors.push(`${where}: non-Info page must not render language controls.`);
      }

      if (page.kind === 'home') {
        const homeAnchors = parseAnchors(html);
        const studyMapHref = `${page.courseHref}#study-map`;
        const courseNotesHref = withBasePath(basePath, COURSE_NOTES_ROUTE);
        if (/\bdata-entry=|\bclass="[^"]*\bhome-entries\b/.test(html)) {
          errors.push(`${where}: remove duplicate top Subjects/Courses entry cards.`);
        }
        if (/\bOpen (?:Subjects|Courses)\b/i.test(text)) {
          errors.push(`${where}: remove duplicate Open Subjects/Open Courses calls to action.`);
        }
        if (/\bNotes library\b/i.test(text)) {
          errors.push(`${where}: remove the redundant Notes library entry.`);
        }
        for (const [entry, route] of [
          ['subjects', SUBJECTS_ROUTE],
          ['courses', COURSES_ROUTE],
        ]) {
          const href = withBasePath(basePath, route);
          if (!homeAnchors.some((anchor) => anchor.href === href)) {
            errors.push(`${where}: missing a home link to "${href}".`);
          }
        }
        if (!/\bdata-subject-directory\b/i.test(html) || !/\bdata-course-directory\b/i.test(html)) {
          errors.push(`${where}: home page should render the subject and course directories.`);
        }
        for (const note of algebra1eNotes) {
          const href = withBasePath(basePath, `${NOTES_ROUTE}${note.slug}/`);
          if (!homeAnchors.some((anchor) => anchor.href === href)) {
            errors.push(`${where}: home directory is missing the note link "${href}".`);
          }
        }
        const subjectHeading = html.match(/<h2\b[^>]*\bid="subjects-title"[^>]*>([\s\S]*?)<\/h2>/i);
        const courseHeading = html.match(/<h2\b[^>]*\bid="courses-title"[^>]*>([\s\S]*?)<\/h2>/i);
        if (!subjectHeading || visibleText(subjectHeading[1]).trim() !== 'Subjects') {
          errors.push(`${where}: expected one Subjects heading with id="subjects-title".`);
        }
        if (!courseHeading || visibleText(courseHeading[1]).trim() !== 'Courses') {
          errors.push(`${where}: expected one Courses heading with id="courses-title".`);
        }
        if ((html.match(/\bid="subjects-title"/g) || []).length !== 1 || (html.match(/\bid="courses-title"/g) || []).length !== 1) {
          errors.push(`${where}: Subjects/Courses headings must not be duplicated.`);
        }
        if ((html.match(/\bclass="[^"]*\bcourse-card\b/g) || []).length !== 1) {
          errors.push(`${where}: expected exactly one working course card.`);
        }
        if (!/\b4 stages\b/i.test(text)) {
          errors.push(`${where}: course card should state the four-stage count.`);
        }
        if (/class="[^"]*\bcard-grid\b/i.test(html)) {
          errors.push(`${where}: home page should not render the old Info entry card grid.`);
        }
        if (/Each course is a self-contained study guide|Study Maps and complete notes lists|Notes in study order\. Open/i.test(text)) {
          errors.push(`${where}: remove non-essential feature descriptions from the home page.`);
        }
        const courseArticle = html.match(/<article\b[^>]*\bdata-course="([^"]+)"[^>]*>([\s\S]*?)<\/article>/i);
        if (courseArticle) {
          const articleAnchors = parseAnchors(courseArticle[2]);
          const mapLinks = articleAnchors.filter((anchor) => anchor.href === studyMapHref);
          const notesLinks = articleAnchors.filter((anchor) => anchor.href === courseNotesHref);
          if (mapLinks.length !== 1) {
            errors.push(`${where}: course card should have exactly one Study Map entry, found ${mapLinks.length}.`);
          }
          if (notesLinks.length !== 1) {
            errors.push(`${where}: course card should have exactly one All notes link, found ${notesLinks.length}.`);
          }
          if (articleAnchors.some((anchor) => /Open course/i.test(anchor.text))) {
            errors.push(`${where}: course card still has a separate Open course entry.`);
          }
        }
      }

      if (page.kind === 'subjects' || page.kind === 'courses' || page.kind === 'course-notes') {
        const hrefs = parseAnchors(html).map((anchor) => anchor.href);
        if (page.kind !== 'courses') {
          for (const note of algebra1eNotes) {
            const href = withBasePath(basePath, `${NOTES_ROUTE}${note.slug}/`);
            if (!hrefs.includes(href)) {
              errors.push(`${where}: directory is missing the note link "${href}".`);
            }
          }
        } else {
          if (/<table\b/i.test(html)) {
            errors.push(`${where}: courses directory must use expandable lists, not tables.`);
          }
          if (!/\bdata-collapsible="course"/.test(html)) {
            errors.push(`${where}: courses directory is missing expandable course disclosures.`);
          }
          for (let stageNumber = 1; stageNumber <= 4; stageNumber += 1) {
            const stageLink = withBasePath(basePath, `${COURSE_ROUTE}stage-${stageNumber}/`);
            if (!hrefs.includes(stageLink)) {
              errors.push(`${where}: courses directory is missing Stage ${stageNumber} link "${stageLink}".`);
            }
          }
        }
        const graphHref = withBasePath(basePath, NOTES_GRAPH_ROUTE);
        const requiredRoutes =
          page.kind === 'subjects'
            ? [COURSES_ROUTE, NOTES_GRAPH_ROUTE]
            : page.kind === 'courses'
              ? [SUBJECTS_ROUTE, NOTES_GRAPH_ROUTE]
              : [COURSES_ROUTE];
        for (const route of requiredRoutes) {
          if (!hrefs.includes(withBasePath(basePath, route))) {
            errors.push(`${where}: missing a link to "${withBasePath(basePath, route)}".`);
          }
        }
        if (
          page.kind === 'course-notes' &&
          !hrefs.some((href) => href && href.startsWith(withBasePath(basePath, COURSE_ROUTE)))
        ) {
          errors.push(
            `${where}: missing Study Map link starting with "${withBasePath(basePath, COURSE_ROUTE)}".`,
          );
        }
        if (page.kind === 'course-notes') {
          const courseMapHref = withBasePath(basePath, `${COURSE_ROUTE}#course-map`);
          if (!hrefs.includes(courseMapHref)) {
            errors.push(`${where}: missing a link to the course map graph "${courseMapHref}".`);
          }
        } else if (!hrefs.some((href) => href.startsWith(graphHref))) {
          errors.push(`${where}: missing a link to "${graphHref}".`);
        }
        if (/\bNotes library\b/i.test(text)) {
          errors.push(`${where}: remove the redundant Notes library entry.`);
        }
      }

      if (page.kind === 'notes-search') {
        const resultsTag = html.match(/<section\b([^>]*\bdata-notes-results\b[^>]*)>/i);
        const expectedIndexUrl = withBasePath(basePath, '/notes/search-index.json');
        if (!resultsTag) {
          errors.push(`${where}: missing the notes search results region (data-notes-results).`);
        } else if (attrValue(resultsTag[1], 'data-index-url') !== expectedIndexUrl) {
          errors.push(
            `${where}: search data-index-url should be "${expectedIndexUrl}", found "${attrValue(resultsTag[1], 'data-index-url')}".`,
          );
        }
        const formTag = html.match(/<form\b([^>]*\bdata-notes-search-form\b[^>]*)>/i);
        if (!formTag || attrValue(formTag[1], 'method') === null || !/\bname="q"/i.test(html)) {
          errors.push(`${where}: missing search form with a q input.`);
        }
        const noteItems = (html.match(/<li\b[^>]*\bdata-note-item\b/g) || []).length;
        if (noteItems !== publishedNotes.length) {
          errors.push(
            `${where}: notes search page should list ${publishedNotes.length} static note items, found ${noteItems}.`,
          );
        }
        if (/\bdata-stage-filter\b|\bdata-stage-group\b|\bdata-notes-library\b/i.test(html)) {
          errors.push(`${where}: notes library / stage filter hooks should be removed.`);
        }
        const hrefs = parseAnchors(html).map((anchor) => anchor.href);
        for (const note of publishedNotes) {
          const href = withBasePath(basePath, `${NOTES_ROUTE}${note.slug}/`);
          if (!hrefs.includes(href)) {
            errors.push(`${where}: notes search page is missing the note link "${href}".`);
          }
        }
      }

      if (page.kind === 'notes-graph') {
        const hrefs = parseAnchors(html).map((anchor) => anchor.href);
        // The all-notes graph route shows only the site-wide Quartz notes graph;
        // the course map graph lives on the course page.
        if (/\bdata-graph-page\b|\bdata-graph-svg\b|\bdata-graph-toolbar\b|\bdata-node-kind=/.test(html)) {
          errors.push(
            `${where}: course map graph must live on the course page, not the all-notes graph route.`,
          );
        }
        if (/\bid="graph"/.test(html)) {
          errors.push(`${where}: remove the old #graph course map anchor from the all-notes graph route.`);
        }
        const directoryCount = (html.match(/\bdata-directory-note="/g) || []).length;
        if (directoryCount !== publishedNotes.length) {
          errors.push(
            `${where}: graph text directory should list ${publishedNotes.length} published notes, found ${directoryCount}.`,
          );
        }
        for (const note of publishedNotes) {
          const href = withBasePath(basePath, `${NOTES_ROUTE}${note.slug}/`);
          if (!hrefs.includes(href)) {
            errors.push(`${where}: all-notes graph is missing the note link "${href}".`);
          }
          if (!new RegExp(`\\bid="dir-note-${escapeForRegExp(note.slug)}"`).test(html)) {
            errors.push(`${where}: graph directory is missing id="dir-note-${note.slug}".`);
          }
        }
        if (/\bdir-stage-\d|\bdata-directory-stage\b/.test(html)) {
          errors.push(`${where}: all-notes graph directory must not group notes by course stage.`);
        }
        if (text.includes('Algebra 1/Extended')) {
          errors.push(`${where}: all-notes graph page must not be bound to Algebra 1/Extended.`);
        }
        const quartzHost = html.match(/<div\b([^>]*\bdata-quartz-graph="full"[^>]*)>/i);
        if (!quartzHost) {
          errors.push(`${where}: missing the Quartz all-notes graph host (data-quartz-graph="full").`);
        } else if (
          attrValue(quartzHost[1], 'data-graph-index-url') !==
          withBasePath(basePath, '/notes/graph-index.json')
        ) {
          errors.push(`${where}: Quartz graph data-graph-index-url is not the base-aware graph index.`);
        }
        if (!/\bclass="[^"]*\bgraph-container\b/.test(html) || !/\bdata-cfg="/.test(html)) {
          errors.push(`${where}: missing Quartz graph container/config.`);
        }
        if (!/\bglobal-graph-icon\b/.test(html) || !/\bglobal-graph-container\b/.test(html)) {
          errors.push(`${where}: missing Quartz global graph button/overlay.`);
        }
        if (/\bdata-obsidian-svg\b|\bobsidian-node\b/.test(html)) {
          errors.push(`${where}: remove the old handwritten Obsidian graph SVG hooks.`);
        }
        for (const asset of ['/vendor/quartz-graph/d3.min.js', '/vendor/quartz-graph/pixi.min.js']) {
          if (!html.includes(withBasePath(basePath, asset))) {
            errors.push(`${where}: Quartz graph should load local asset "${withBasePath(basePath, asset)}".`);
          }
        }
        if (/cdn\.jsdelivr\.net/i.test(html)) {
          errors.push(`${where}: Quartz graph must not reference the jsDelivr CDN.`);
        }
        if (!/\bdata-notes-graph\b/.test(html)) {
          errors.push(`${where}: missing notes graph section marker.`);
        }
        if (!/\bid="obsidian-graph"/.test(html)) {
          errors.push(`${where}: missing #obsidian-graph section.`);
        }
        if (!/\bdata-legacy-course-map\b/.test(html) || !/location\.replace/.test(html)) {
          errors.push(`${where}: missing legacy course-map anchor compatibility.`);
        }
        const thirdPartyLicenseHref = withBasePath(basePath, '/info/license/#license-third-party');
        if (!hrefs.includes(thirdPartyLicenseHref)) {
          errors.push(`${where}: all-notes graph should link the upstream license notice "${thirdPartyLicenseHref}".`);
        }
      }

      if (page.kind === 'note') {
        const hrefs = parseAnchors(html).map((anchor) => anchor.href);
        const notesHref = withBasePath(basePath, NOTES_ROUTE);
        const courseHref = withBasePath(basePath, COURSE_ROUTE);
        const graphHref = withBasePath(basePath, NOTES_GRAPH_ROUTE);
        if (!hrefs.includes(notesHref) || !hrefs.includes(courseHref)) {
          errors.push(`${where}: note page should link back to notes search and the course.`);
        }
        if (!hrefs.some((href) => href.startsWith(graphHref))) {
          errors.push(`${where}: note page should link to the all-notes graph.`);
        }
        const courseMapNodeHref = withBasePath(
          basePath,
          `${COURSE_ROUTE}#graph-node-note-${page.slug}`,
        );
        if (!hrefs.includes(courseMapNodeHref)) {
          errors.push(
            `${where}: note page should link to its course map node "${courseMapNodeHref}".`,
          );
        }
        const thirdPartyLicenseHref = withBasePath(basePath, '/info/license/#license-third-party');
        if (!hrefs.includes(thirdPartyLicenseHref)) {
          errors.push(`${where}: note page local graph should link the upstream license notice.`);
        }
        if (!/class="[^"]*\bnote-crumbs\b/i.test(html)) {
          errors.push(`${where}: note page is missing the breadcrumb navigation.`);
        }
        const localGraphTag = html.match(/<div\b([^>]*\bdata-quartz-graph="local"[^>]*)>/i);
        if (!localGraphTag) {
          errors.push(`${where}: note page is missing its Quartz local graph.`);
        } else if (
          attrValue(localGraphTag[1], 'data-graph-index-url') !==
          withBasePath(basePath, '/notes/graph-index.json')
        ) {
          errors.push(`${where}: local graph data-graph-index-url is not the base-aware graph index.`);
        }
        const connectionsIdx = html.indexOf('id="connections"');
        const connectionsHtml = connectionsIdx >= 0 ? html.slice(connectionsIdx) : '';
        if (
          !/\bclass="[^"]*\bgraph-container\b/.test(connectionsHtml) ||
          !/\bdata-cfg="/.test(connectionsHtml)
        ) {
          errors.push(`${where}: local graph is missing the Quartz graph container.`);
        }
        if (page.slug && !new RegExp(`data-graph-index-url="${escapeForRegExp(withBasePath(basePath, '/notes/graph-index.json'))}"`).test(html)) {
          errors.push(`${where}: missing the base-aware graph index URL.`);
        }
        if (!/class="katex"/.test(html) || !/<math\b/.test(html)) {
          errors.push(`${where}: note math must be rendered with KaTeX HTML + MathML.`);
        }
        if (/\$/.test(text)) {
          errors.push(`${where}: unrendered math delimiter "$" found in visible text.`);
        }
      }
    }
  }

  if (!existsSync(join(root, NOTES_SEARCH_INDEX_FILE))) {
    errors.push(`Missing built notes search index: ${NOTES_SEARCH_INDEX_FILE}.`);
  } else {
    try {
      const searchIndex = JSON.parse(readFileSync(join(root, NOTES_SEARCH_INDEX_FILE), 'utf8'));
      if (!Array.isArray(searchIndex) || searchIndex.length !== publishedNotes.length) {
        errors.push(
          `${NOTES_SEARCH_INDEX_FILE}: expected ${publishedNotes.length} indexed notes, found ${
            Array.isArray(searchIndex) ? searchIndex.length : typeof searchIndex
          }.`,
        );
      }
    } catch (error) {
      errors.push(`${NOTES_SEARCH_INDEX_FILE}: invalid JSON (${error.message}).`);
    }
  }

  if (!existsSync(join(root, NOTES_GRAPH_INDEX_FILE))) {
    errors.push(`Missing built notes graph index: ${NOTES_GRAPH_INDEX_FILE}.`);
  } else {
    try {
      const graphIndex = JSON.parse(readFileSync(join(root, NOTES_GRAPH_INDEX_FILE), 'utf8'));
      const expectedKeys = new Set(publishedNotes.map((note) => `notes/${note.slug}/`));
      const keys = Object.keys(graphIndex ?? {});
      if (keys.length !== publishedNotes.length) {
        errors.push(
          `${NOTES_GRAPH_INDEX_FILE}: expected ${publishedNotes.length} note entries, found ${keys.length}.`,
        );
      }
      for (const key of keys) {
        if (!expectedKeys.has(key)) {
          errors.push(`${NOTES_GRAPH_INDEX_FILE}: unexpected non-note entry "${key}".`);
        }
        const entry = graphIndex[key];
        if (!entry || typeof entry.title !== 'string' || !Array.isArray(entry.links)) {
          errors.push(`${NOTES_GRAPH_INDEX_FILE}: entry "${key}" has an unexpected shape.`);
          continue;
        }
        if (Array.isArray(entry.tags) && entry.tags.length > 0) {
          errors.push(`${NOTES_GRAPH_INDEX_FILE}: entry "${key}" must not contain tags.`);
        }
        for (const link of entry.links) {
          if (!expectedKeys.has(link) || link === key) {
            errors.push(`${NOTES_GRAPH_INDEX_FILE}: entry "${key}" has invalid link "${link}".`);
          }
        }
      }
      for (const key of expectedKeys) {
        if (!keys.includes(key)) errors.push(`${NOTES_GRAPH_INDEX_FILE}: missing note "${key}".`);
      }
    } catch (error) {
      errors.push(`${NOTES_GRAPH_INDEX_FILE}: invalid JSON (${error.message}).`);
    }
  }

  for (const asset of [
    'dist/vendor/quartz-graph/d3.min.js',
    'dist/vendor/quartz-graph/pixi.min.js',
    'dist/vendor/quartz-graph/licenses/quartz-community-graph.txt',
    'dist/vendor/quartz-graph/licenses/d3.txt',
    'dist/vendor/quartz-graph/licenses/pixi.js.txt',
  ]) {
    if (!existsSync(join(root, asset))) {
      errors.push(`Missing built Quartz graph asset: ${asset} (run npm run sync:graph).`);
    }
  }

  // Local KaTeX styling and fonts must be emitted with the build.
  try {
    const assetsDir = join(root, 'dist/_astro');
    const assetFiles = existsSync(assetsDir)
      ? readdirSync(assetsDir, { recursive: true }).map(String)
      : [];
    const cssFiles = assetFiles.filter((name) => name.endsWith('.css'));
    const hasKatexCss = cssFiles.some((name) => {
      const content = readFileSync(join(assetsDir, name), 'utf8');
      return content.includes('KaTeX_Main') && content.includes('@font-face');
    });
    const hasKatexFonts = assetFiles.some(
      (name) => /KaTeX_/i.test(name) && /\.(?:woff2?|ttf)$/i.test(name),
    );
    if (!hasKatexCss || !hasKatexFonts) {
      errors.push(
        'Built output is missing local KaTeX CSS/font assets (expected hashed CSS with @font-face and local KaTeX font files in dist/_astro/).',
      );
    }
  } catch (error) {
    errors.push(`Could not verify local KaTeX assets: ${error.message}`);
  }

  try {
    const globalCss = readFileSync(join(root, 'src/styles/global.css'), 'utf8');
    if (!/--reading:\s*100%/.test(globalCss) || /--reading:\s*\d+(?:\.\d+)?ch/.test(globalCss)) {
      errors.push(
        'src/styles/global.css should let prose fill the article column (--reading: 100%) instead of capping it in ch.',
      );
    }
  } catch (error) {
    errors.push(`Could not verify full-width prose CSS: ${error.message}`);
  }

  return {
    errors,
    stats: { base, pages: pagesChecked, internalLinks },
  };
}

function main() {
  const args = process.argv.slice(2);
  const checkDist = args.includes('--dist');
  const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
  const base = normalizeBase(process.env.BASE_PATH || '/KnowledgeBase');
  const failures = [];

  // 1. Automatic project-attributed AI token usage aggregate.
  let snapshotState = 'invalid';
  let snapshotSources = 0;
  let snapshotTotalTokens = 0;
  let snapshotGeneratedAt = null;
  const snapshotFile = join(root, SNAPSHOT_PATH);
  if (!existsSync(snapshotFile)) {
    failures.push(`Missing ${SNAPSHOT_PATH}.`);
  } else {
    let data;
    try {
      data = JSON.parse(readFileSync(snapshotFile, 'utf8'));
    } catch (error) {
      failures.push(`Cannot parse ${SNAPSHOT_PATH}: ${error.message}`);
    }
    if (data !== undefined) {
      const result = validateTokenUsageData(data);
      snapshotState = result.state;
      snapshotSources = Array.isArray(data?.sources) ? data.sources.length : 0;
      snapshotTotalTokens = Number.isSafeInteger(data?.totalTokens) ? data.totalTokens : 0;
      snapshotGeneratedAt = typeof data?.generatedAt === 'string' ? data.generatedAt : null;
      for (const error of result.errors) failures.push(`AI token usage data: ${error}`);
    }
  }

  // 2. Opt-in public contributors list.
  let contributorsState = 'invalid';
  let contributorsCount = 0;
  const contributorsFile = join(root, CONTRIBUTORS_PATH);
  if (!existsSync(contributorsFile)) {
    failures.push(`Missing ${CONTRIBUTORS_PATH}.`);
  } else {
    let data;
    try {
      data = JSON.parse(readFileSync(contributorsFile, 'utf8'));
    } catch (error) {
      failures.push(`Cannot parse ${CONTRIBUTORS_PATH}: ${error.message}`);
    }
    if (data !== undefined) {
      const result = validateContributorsData(data);
      contributorsState = result.state;
      contributorsCount = Array.isArray(data?.contributors) ? data.contributors.length : 0;
      for (const error of result.errors) failures.push(`Contributors data: ${error}`);
    }
  }

  // 3. Personal-path hygiene scan.
  const hygiene = findPersonalPaths(root);
  failures.push(...hygiene.errors);

  // 4. Contribution workflow alignment in repository docs and rail copy,
  //    plus identical root AGENTS.md / CLAUDE.md mirrors.
  const docErrors = validateContributionDocs(root);
  failures.push(...docErrors);
  failures.push(...validateAgentGuides(root));

  // 5. Built output (optional, after `astro build`).
  let distStats = null;
  if (checkDist) {
    const distResult = validateDist(root, base);
    failures.push(...distResult.errors);
    distStats = distResult.stats;
  }

  if (failures.length > 0) {
    console.error(
      `Validation failed with ${failures.length} ${failures.length === 1 ? 'problem' : 'problems'}:`,
    );
    for (const failure of failures) console.error(`  - ${failure}`);
    process.exit(1);
  }

  console.log('Validation passed.');
  console.log(
    `  AI token usage data: ${
      snapshotState === 'empty'
        ? 'empty aggregate (no project-attributed sources recorded yet)'
        : `automatic aggregate (${snapshotSources} source${snapshotSources === 1 ? '' : 's'}, ${snapshotTotalTokens} total tokens, updated ${snapshotGeneratedAt})`
    }`,
  );
  console.log(
    `  contributors data: ${
      contributorsState === 'empty'
        ? 'empty list (no public credits recorded)'
        : `recorded list (${contributorsCount} ${contributorsCount === 1 ? 'entry' : 'entries'})`
    }`,
  );
  console.log(`  source scan: ${hygiene.filesScanned} files, no personal absolute paths`);
  console.log(
    '  contribution workflow: issues optional; fork/branch and GitHub web-upload PR paths documented',
  );
  if (distStats) {
    console.log(
      `  built site: ${distStats.pages} routes, ${distStats.internalLinks} internal links and assets resolve, active main/section nav, language links, and alternates verified under base "${distStats.base}"`,
    );
  } else {
    console.log(
      '  built site: skipped (run `npm run build` and pass --dist to verify routes, links, and active nav)',
    );
  }
}

const isMain =
  Boolean(process.argv[1]) && pathToFileURL(resolve(process.argv[1])).href === import.meta.url;

if (isMain) {
  main();
}

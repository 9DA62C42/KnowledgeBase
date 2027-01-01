#!/usr/bin/env node
// SPDX-License-Identifier: MIT
/**
 * Standalone validator for the Algebra 1/Extended study notes, notes search,
 * course-map and Quartz notes graphs, and their links from the Study Map and
 * Stage pages.
 *
 *   node scripts/validate-algebra-1e.mjs           # data, content and model checks
 *   node scripts/validate-algebra-1e.mjs --dist    # also validate built output in dist/
 *
 * BASE_PATH controls the subpath used by --dist (default /KnowledgeBase), matching
 * astro.config.mjs. DIST_DIR optionally points --dist at another built output
 * directory (default dist). Uses only Node.js built-ins and the project's
 * existing data and library modules (Node 24 native TypeScript type stripping).
 */
import { existsSync, readFileSync, readdirSync, statSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import katex from 'katex';

import { algebra1eNotes, noteBySlug, noteStages } from '../src/data/algebra-1e-notes/index.ts';
import { publishedNotes } from '../src/data/published-notes.ts';
import { algebraOneExtended, courseStages } from '../src/data/algebra-1-extended.ts';
import {
  buildNoteGraph,
  buildQuartzNoteGraph,
  COURSE_NODE_ID,
  noteNodeId,
  quartzNoteId,
  stageNodeId,
} from '../src/lib/notes-graph.ts';
import {
  buildSearchIndex,
  notePlainText,
  searchIndex,
  toPlainText,
} from '../src/lib/notes-search.ts';
import {
  collectInlineTargets,
  collectNoteWikiEntries,
  scanWikiSegments,
} from '../src/lib/wikilinks.ts';

const ROOT = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const DIST = resolve(ROOT, process.env.DIST_DIR || 'dist');
const BASE = normalizeBase(process.env.BASE_PATH ?? '/KnowledgeBase');

export const EXPECTED_TOPICS = [
  { order: 1, stage: 1, slug: 'real-and-complex-numbers', title: 'Real and Complex Numbers' },
  { order: 2, stage: 1, slug: 'fields-and-finite-fields', title: 'Fields and Finite Fields' },
  { order: 3, stage: 1, slug: 'vectors', title: 'Vectors' },
  { order: 4, stage: 1, slug: 'matrices', title: 'Matrices' },
  { order: 5, stage: 2, slug: 'vector-spaces-and-subspaces', title: 'Vector Spaces and Subspaces' },
  { order: 6, stage: 2, slug: 'span-and-generating-systems', title: 'Span and Generating Systems' },
  { order: 7, stage: 2, slug: 'linear-dependence-and-independence', title: 'Linear Dependence and Independence' },
  { order: 8, stage: 2, slug: 'basis', title: 'Basis' },
  { order: 9, stage: 2, slug: 'dimension', title: 'Dimension' },
  { order: 10, stage: 2, slug: 'sums-and-direct-sums', title: 'Sums and Direct Sums' },
  { order: 11, stage: 3, slug: 'linear-transformations', title: 'Linear Transformations' },
  { order: 12, stage: 3, slug: 'coordinate-and-matrix-representation', title: 'Coordinate and Matrix Representation' },
  { order: 13, stage: 3, slug: 'determinant', title: 'Determinant' },
  { order: 14, stage: 4, slug: 'polynomials', title: 'Polynomials' },
  { order: 15, stage: 4, slug: 'diagonalization-and-minimal-polynomial', title: 'Diagonalization and Minimal Polynomial' },
];

const RESERVED_SECTION_IDS = new Set(['practice', 'takeaways', 'connections', 'source', 'main']);
const SLUG_PATTERN = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const PLACEHOLDER_WORDS = /\b(TODO|TBD|lorem ipsum|coming soon|not built yet|placeholder|sample text|working title)\b/i;
const DEFENSIVE_PATTERN =
  /\b(not an official|not affiliated|not endorsed|without authorization|nothing is scraped)\b/i;
const INTERNAL_HTML_PATTERN = /<\/?[a-z][^>]*>/i;
const MIN_WORDS = 1200;
const MIN_SECTIONS = 5;
const MIN_KEYWORDS = 8;
const MIN_PRACTICE = 5;
const MIN_TAKEAWAYS = 4;
const ALLOWED_BLOCK_KINDS = new Set(['paragraph', 'definition', 'theorem', 'example', 'remark', 'list']);
const ALLOWED_EXTERNAL_ANCHORS = ['https://creativecommons.org/', 'https://github.com/9DA62C42/KnowledgeBase'];

function normalizeBase(rawBase) {
  const trimmed = String(rawBase ?? '').replace(/^\/+|\/+$/g, '');
  return trimmed ? `/${trimmed}` : '/';
}

function withBasePath(base, relPath) {
  return base === '/' ? relPath : `${base}${relPath}`;
}

function decodeEntities(value) {
  return value
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&#x27;/g, "'");
}

function visibleText(html) {
  return decodeEntities(
    html
      .replace(/<script\b[\s\S]*?<\/script>/gi, ' ')
      .replace(/<style\b[\s\S]*?<\/style>/gi, ' ')
      .replace(/<svg\b[\s\S]*?<\/svg>/gi, ' ')
      .replace(/<[^>]*>/g, ' ')
      .replace(/\s+/g, ' '),
  ).trim();
}

function attrValue(attrs, name) {
  const match = attrs.match(new RegExp(`\\b${name}="([^"]*)"`));
  return match ? decodeEntities(match[1]) : null;
}


function stripCodeBlocks(html) {
  return html
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, ' ')
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, ' ');
}

function parseAnchors(html) {
  return [...stripCodeBlocks(html).matchAll(/<a\b([^>]*)>([\s\S]*?)<\/a>/gi)].map((match) => ({
    attrs: match[1],
    href: attrValue(match[1], 'href'),
    html: match[0],
    text: visibleText(match[2]),
  }));
}

function parseTags(html, tagName) {
  const tags = [];
  const markup = stripCodeBlocks(html);
  const regex = new RegExp(`<${tagName}\\b([^>]*)>`, 'gi');
  for (const match of markup.matchAll(regex)) {
    tags.push({ attrs: match[1], raw: match[0] });
  }
  return tags;
}

function hasId(html, id) {
  return new RegExp(`\\bid="${id.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}"`).test(html);
}

function stripBase(base, path) {
  if (base === '/') return path.startsWith('/') ? path : `/${path}`;
  if (path === base) return '/';
  if (path.startsWith(`${base}/`)) return path.slice(base.length);
  return null;
}

function edgeId(kind, source, target) {
  return `${kind}|${source}|${target}`;
}

function prerequisitePartners(note) {
  const partners = new Set(note.prerequisites);
  for (const candidate of algebra1eNotes) {
    if (candidate.prerequisites.includes(note.slug)) partners.add(candidate.slug);
  }
  return partners;
}

/** Unified See Also neighbours: metadata both directions + inline wikilinks both directions. */
function effectiveSeeAlsoSlugs(note) {
  const partners = prerequisitePartners(note);
  const ordered = [];
  const add = (slug) => {
    if (!slug || slug === note.slug || partners.has(slug) || ordered.includes(slug)) return;
    if (noteBySlug[slug]) ordered.push(slug);
  };
  for (const target of note.seeAlso) add(target);
  for (const candidate of algebra1eNotes) {
    if (candidate.seeAlso.includes(note.slug)) add(candidate.slug);
  }
  for (const target of collectInlineTargets(note)) add(target);
  for (const candidate of algebra1eNotes) {
    if (candidate.slug !== note.slug && collectInlineTargets(candidate).includes(note.slug)) {
      add(candidate.slug);
    }
  }
  return ordered;
}

function requiredRelationSlugs(note) {
  return [...note.prerequisites, ...effectiveSeeAlsoSlugs(note)];
}

function wordCount(text) {
  return text.split(/\s+/).filter(Boolean).length;
}

/** Extract every inline/display math segment and validate KaTeX can typeset it. */
function checkMathString(value, where, errors, { inlineOnly = false } = {}) {
  if (typeof value !== 'string') {
    errors.push(`${where}: expected a string, found ${typeof value}.`);
    return;
  }
  if (!value.trim()) {
    errors.push(`${where}: empty string.`);
    return;
  }
  if (INTERNAL_HTML_PATTERN.test(value)) {
    errors.push(`${where}: raw HTML is not allowed inside note strings.`);
  }
  for (const segment of scanWikiSegments(value)) {
    if (segment.type !== 'wikilink' && (segment.value.includes('[[') || segment.value.includes(']]'))) {
      errors.push(`${where}: malformed or raw [[wikilink]] syntax.`);
      break;
    }
  }
  if (PLACEHOLDER_WORDS.test(value)) {
    errors.push(`${where}: placeholder wording detected.`);
  }
  if (DEFENSIVE_PATTERN.test(value)) {
    errors.push(`${where}: defensive phrase detected.`);
  }

  let index = 0;
  let mathCount = 0;
  while (index < value.length) {
    if (value[index] === '\\' && value[index + 1] === '$') {
      index += 2;
      continue;
    }
    if (value[index] !== '$') {
      index += 1;
      continue;
    }
    const display = value[index + 1] === '$';
    const delimiter = display ? '$$' : '$';
    if (inlineOnly && display) {
      errors.push(`${where}: display math $$...$$ is not allowed in inline-only fields.`);
      return;
    }
    if (display && index > 0 && value[index - 1] !== '\n' && value[index - 1] !== ' ' && value[index - 1] !== '>') {
      // Allow $$ right after an opening boundary or whitespace only.
      if (!/^\s*$/.test(value.slice(0, index).split('\n').pop() ?? '')) {
        errors.push(`${where}: display math must start its own line.`);
      }
    }
    const start = index + delimiter.length;
    let end = start;
    let closed = false;
    while (end < value.length) {
      if (value[end] === '\\') {
        end += 2;
        continue;
      }
      if (value.startsWith(delimiter, end)) {
        closed = true;
        break;
      }
      if (!display && value[end] === '\n') break;
      end += 1;
    }
    if (!closed) {
      errors.push(`${where}: unbalanced math delimiter near "${value.slice(index, index + 40)}".`);
      return;
    }
    const tex = value.slice(start, end).trim();
    if (!tex) {
      errors.push(`${where}: empty math expression.`);
      return;
    }
    if (/(?<!\\)\b(?:mathbb|mathbf|mathcal|operatorname|frac|dfrac|tfrac|sqrt|lambda|oplus|subseteq|overline|binom)\b/.test(tex)) {
      errors.push(`${where}: possible lost backslash in TeX near "${tex.slice(0, 60)}".`);
    }
    try {
      katex.renderToString(tex, {
        displayMode: display,
        throwOnError: true,
        strict: 'ignore',
        trust: false,
        macros: { '\\vv': '\\mathbf{v}' },
      });
      mathCount += 1;
    } catch (error) {
      errors.push(`${where}: KaTeX error for "${tex.slice(0, 60)}": ${error.message}`);
    }
    index = end + delimiter.length;
  }
  if (inlineOnly && value.includes('$$')) {
    errors.push(`${where}: stray $$ in inline-only field.`);
  }
  return mathCount;
}

function checkNoteData(errors) {
  if (algebra1eNotes.length !== EXPECTED_TOPICS.length) {
    errors.push(`Expected ${EXPECTED_TOPICS.length} notes, found ${algebra1eNotes.length}.`);
  }
  if (noteStages.length !== 4) {
    errors.push(`Expected 4 note stages, found ${noteStages.length}.`);
  }
  const byOrder = [...algebra1eNotes].sort((a, b) => a.order - b.order);
  EXPECTED_TOPICS.forEach((expected, index) => {
    const note = byOrder[index];
    if (!note) {
      errors.push(`Missing note at study order ${expected.order}: ${expected.slug}.`);
      return;
    }
    if (note.order !== expected.order) {
      errors.push(`Note at index ${index} has order ${note.order}; expected ${expected.order}.`);
    }
    if (note.slug !== expected.slug) {
      errors.push(`Note order ${expected.order} has slug "${note.slug}"; expected "${expected.slug}".`);
    }
    if (note.title !== expected.title) {
      errors.push(`Note ${expected.slug} title is "${note.title}"; expected "${expected.title}".`);
    }
    if (note.stage !== expected.stage) {
      errors.push(`Note ${expected.slug} stage is ${note.stage}; expected ${expected.stage}.`);
    }
  });

  const expectedFiles = new Set(EXPECTED_TOPICS.map((topic) => `${topic.slug}.ts`));
  const notesDir = join(ROOT, 'src/data/algebra-1e-notes');
  const actualFiles = readdirSync(notesDir).filter(
    (file) => file.endsWith('.ts') && !['types.ts', 'stages.ts', 'index.ts'].includes(file),
  );
  for (const file of actualFiles) {
    if (!expectedFiles.has(file)) {
      errors.push(`Orphan note module not registered in EXPECTED_TOPICS: src/data/algebra-1e-notes/${file}.`);
    }
  }
  for (const file of expectedFiles) {
    if (!actualFiles.includes(file)) {
      errors.push(`Missing note module: src/data/algebra-1e-notes/${file}.`);
    }
  }

  const slugs = new Set(algebra1eNotes.map((note) => note.slug));
  let totalWords = 0;
  let totalExercises = 0;
  let totalExamples = 0;
  let totalMath = 0;

  for (const note of algebra1eNotes) {
    const where = `note ${note.slug}`;
    if (!SLUG_PATTERN.test(note.slug) || note.slug === 'graph') {
      errors.push(`${where}: invalid slug.`);
    }
    if (noteBySlug[note.slug] !== note) errors.push(`${where}: registry lookup mismatch.`);
    if (note.title.length < 3 || note.title.length > 80) errors.push(`${where}: title length out of range.`);
    totalMath += checkMathString(note.title, `${where}.title`, errors, { inlineOnly: true });
    if (wordCount(toPlainText(note.summary)) < 12 || wordCount(toPlainText(note.summary)) > 90) {
      errors.push(`${where}: summary should be a concise 12–90 word description.`);
    }
    totalMath += checkMathString(note.summary, `${where}.summary`, errors);

    if (!Array.isArray(note.keywords) || note.keywords.length < MIN_KEYWORDS || note.keywords.length > 20) {
      errors.push(`${where}: expected ${MIN_KEYWORDS}–20 keywords.`);
    }
    const keywordSet = new Set();
    for (const keyword of note.keywords ?? []) {
      if (typeof keyword !== 'string' || keyword.length < 2 || keyword.length > 40) {
        errors.push(`${where}: invalid keyword "${String(keyword)}".`);
        continue;
      }
      if (!/^[a-z0-9][a-z0-9 '&/()-]*$/.test(keyword)) {
        errors.push(`${where}: keyword "${keyword}" should be lowercase words without markup.`);
      }
      if (keywordSet.has(keyword)) errors.push(`${where}: duplicate keyword "${keyword}".`);
      keywordSet.add(keyword);
    }

    for (const field of ['prerequisites', 'seeAlso']) {
      const value = note[field];
      if (!Array.isArray(value)) {
        errors.push(`${where}.${field}: expected an array.`);
        continue;
      }
      const seen = new Set();
      for (const target of value) {
        if (seen.has(target)) errors.push(`${where}.${field}: duplicate target "${target}".`);
        seen.add(target);
        if (target === note.slug) errors.push(`${where}.${field}: cannot reference itself.`);
        if (!slugs.has(target)) errors.push(`${where}.${field}: unknown target "${target}".`);
      }
    }
    if ((note.seeAlso ?? []).length < 2) errors.push(`${where}: expected at least two See Also links.`);
    const relations = new Set([...(note.prerequisites ?? []), ...(note.seeAlso ?? [])]);
    if (relations.size < 2) errors.push(`${where}: expected at least two distinct related notes.`);
    if (note.summary.includes('[[')) errors.push(`${where}.summary: wikilinks belong in the body, not the summary.`);

    const wikiEntries = collectNoteWikiEntries(note);
    if (wikiEntries.length < 3) {
      errors.push(`${where}: expected at least 3 inline [[wikilinks]] in the body, found ${wikiEntries.length}.`);
    }
    for (const entry of wikiEntries) {
      if (!entry.link.resolved) {
        errors.push(`${where}.${entry.where}: unresolved wikilink [[${entry.inner}]] (${entry.link.error}).`);
      }
    }
    const inlineTargets = collectInlineTargets(note);
    if (inlineTargets.length < 2) {
      errors.push(`${where}: inline wikilinks should reach at least 2 distinct notes, found ${inlineTargets.length}.`);
    }

    if (!Array.isArray(note.sections) || note.sections.length < MIN_SECTIONS) {
      errors.push(`${where}: expected at least ${MIN_SECTIONS} sections.`);
    }
    const sectionIds = new Set();
    let definitions = 0;
    let theorems = 0;
    let theoremsWithProof = 0;
    let examples = 0;
    let examplesWithSolution = 0;
    let paragraphs = 0;
    let emptyBlocks = 0;

    for (const [sectionIndex, section] of (note.sections ?? []).entries()) {
      const sw = `${where}.sections[${sectionIndex}]`;
      if (!SLUG_PATTERN.test(section.id)) errors.push(`${sw}: id "${section.id}" must be kebab-case.`);
      if (RESERVED_SECTION_IDS.has(section.id) || section.id.startsWith('stage-')) {
        errors.push(`${sw}: id "${section.id}" collides with a fixed page anchor.`);
      }
      if (sectionIds.has(section.id)) errors.push(`${sw}: duplicate section id "${section.id}".`);
      sectionIds.add(section.id);
      if (section.heading.trim().length < 3 || toPlainText(section.heading).length < 2) {
        errors.push(`${sw}: heading is too short.`);
      }
      totalMath += checkMathString(section.heading, `${sw}.heading`, errors, { inlineOnly: true });
      if (!Array.isArray(section.blocks) || section.blocks.length === 0) {
        errors.push(`${sw}: no content blocks.`);
        continue;
      }
      for (const [blockIndex, block] of section.blocks.entries()) {
        const bw = `${sw}.blocks[${blockIndex}]`;
        if (!ALLOWED_BLOCK_KINDS.has(block?.kind)) {
          errors.push(`${bw}: unknown block kind "${block?.kind}".`);
          continue;
        }
        const checkList = (field, value, inlineOnly = false) => {
          if (!Array.isArray(value) || value.length === 0) {
            errors.push(`${bw}.${field}: expected a non-empty paragraph array.`);
            return;
          }
          for (const [i, entry] of value.entries()) {
            totalMath += checkMathString(entry, `${bw}.${field}[${i}]`, errors, { inlineOnly });
          }
        };
        if (block.kind === 'paragraph') {
          checkList('text', [block.text]);
          paragraphs += 1;
        } else if (block.kind === 'definition') {
          definitions += 1;
          checkMathString(block.title, `${bw}.title`, errors, { inlineOnly: true });
          checkList('body', block.body);
        } else if (block.kind === 'theorem') {
          theorems += 1;
          checkMathString(block.title, `${bw}.title`, errors, { inlineOnly: true });
          checkList('body', block.body);
          if (block.proof !== undefined) {
            theoremsWithProof += 1;
            checkList('proof', block.proof);
          }
        } else if (block.kind === 'example') {
          examples += 1;
          checkMathString(block.title, `${bw}.title`, errors, { inlineOnly: true });
          checkList('body', block.body);
          if (block.solution !== undefined) {
            examplesWithSolution += 1;
            checkList('solution', block.solution);
          } else {
            errors.push(`${bw}: worked example is missing solution.`);
          }
        } else if (block.kind === 'remark') {
          if (block.title !== undefined) {
            checkMathString(block.title, `${bw}.title`, errors, { inlineOnly: true });
          }
          checkList('body', block.body);
        } else if (block.kind === 'list') {
          if (!Array.isArray(block.items) || block.items.length === 0) {
            errors.push(`${bw}.items: expected non-empty items.`);
          } else {
            for (const [i, item] of block.items.entries()) {
              checkMathString(item, `${bw}.items[${i}]`, errors, { inlineOnly: true });
              if (wordCount(toPlainText(item)) === 0) emptyBlocks += 1;
            }
          }
        }
      }
    }
    if (definitions < 2) errors.push(`${where}: expected at least 2 definition blocks, found ${definitions}.`);
    if (theorems < 3) errors.push(`${where}: expected at least 3 theorem blocks, found ${theorems}.`);
    if (theoremsWithProof < 2) errors.push(`${where}: expected at least 2 proofs, found ${theoremsWithProof}.`);
    if (examples < 4) errors.push(`${where}: expected at least 4 worked examples, found ${examples}.`);
    if (examplesWithSolution !== examples) errors.push(`${where}: every worked example needs a solution.`);
    if (paragraphs === 0) errors.push(`${where}: expected explanatory paragraph blocks.`);
    totalExamples += examples;

    if (!Array.isArray(note.practice) || note.practice.length < MIN_PRACTICE) {
      errors.push(`${where}: expected at least ${MIN_PRACTICE} practice exercises.`);
    }
    for (const [index, exercise] of (note.practice ?? []).entries()) {
      const ew = `${where}.practice[${index}]`;
      totalMath += checkMathString(exercise.prompt, `${ew}.prompt`, errors);
      totalMath += checkMathString(exercise.answer, `${ew}.answer`, errors);
      if (exercise.hint !== undefined) {
        totalMath += checkMathString(exercise.hint, `${ew}.hint`, errors);
      }
      if (wordCount(toPlainText(exercise.answer)) < 12) {
        errors.push(`${ew}.answer: answer is too short to be a worked solution.`);
      }
    }
    totalExercises += note.practice?.length ?? 0;

    if (!Array.isArray(note.takeaways) || note.takeaways.length < MIN_TAKEAWAYS || note.takeaways.length > 8) {
      errors.push(`${where}: expected ${MIN_TAKEAWAYS}–8 takeaways.`);
    }
    for (const [index, item] of (note.takeaways ?? []).entries()) {
      totalMath += checkMathString(item, `${where}.takeaways[${index}]`, errors, { inlineOnly: true });
    }

    const plain = notePlainText(note);
    const words = wordCount(plain);
    totalWords += words;
    if (words < MIN_WORDS) {
      errors.push(`${where}: only ${words} words of prose; expected at least ${MIN_WORDS} for a complete note.`);
    }
    if (plain.length < 5000) errors.push(`${where}: searchable text is unexpectedly short.`);
  }

  // Prerequisite graph must be acyclic and respect study order.
  const state = new Map();
  const visit = (slug, trail) => {
    if (state.get(slug) === 'done') return;
    if (state.get(slug) === 'visiting') {
      errors.push(`Prerequisite cycle detected: ${[...trail, slug].join(' -> ')}.`);
      return;
    }
    state.set(slug, 'visiting');
    const note = noteBySlug[slug];
    for (const target of note?.prerequisites ?? []) visit(target, [...trail, slug]);
    state.set(slug, 'done');
  };
  for (const note of algebra1eNotes) visit(note.slug, []);
  for (const note of algebra1eNotes) {
    for (const target of note.prerequisites) {
      const targetNote = noteBySlug[target];
      if (targetNote && targetNote.order >= note.order) {
        errors.push(`Prerequisite "${target}" (order ${targetNote.order}) should come before "${note.slug}" (order ${note.order}).`);
      }
    }
  }

  return { totalWords, totalExercises, totalExamples, totalMath };
}

function checkModels(errors) {
  const course = {
    label: algebraOneExtended.title,
    href: '/courses/algebra-1-extended/',
    slug: 'algebra-1-extended',
  };
  const graph = buildNoteGraph(algebra1eNotes, noteStages, course);
  const slugs = new Set(algebra1eNotes.map((note) => note.slug));

  if (graph.nodes.length !== algebra1eNotes.length + noteStages.length + 1) {
    errors.push(`Graph node count ${graph.nodes.length} does not match notes + stages + course.`);
  }
  const nodeIds = new Set(graph.nodes.map((node) => node.id));
  if (nodeIds.size !== graph.nodes.length) errors.push('Graph contains duplicate node ids.');
  if (!nodeIds.has(COURSE_NODE_ID)) errors.push('Graph is missing the course node.');
  for (const stage of noteStages) {
    if (!nodeIds.has(stageNodeId(stage.number))) errors.push(`Graph is missing stage node ${stage.number}.`);
  }
  for (const note of algebra1eNotes) {
    const id = noteNodeId(note.slug);
    if (!nodeIds.has(id)) errors.push(`Graph is missing note node ${note.slug}.`);
    const node = graph.nodes.find((item) => item.id === id);
    if (node) {
      if (!node.href.startsWith('/notes/') || !node.href.endsWith('/')) {
        errors.push(`Graph note node ${note.slug} has unexpected href ${node.href}.`);
      }
      if (node.x < node.radius || node.x > graph.width - node.radius) {
        errors.push(`Graph note node ${note.slug} is outside the canvas horizontally.`);
      }
      if (node.y < node.radius || node.y > graph.height - node.radius) {
        errors.push(`Graph note node ${note.slug} is outside the canvas vertically.`);
      }
    }
  }
  for (const stage of noteStages) {
    const node = graph.nodes.find((item) => item.id === stageNodeId(stage.number));
    if (node && node.href !== `/courses/algebra-1-extended/${stage.slug}/`) {
      errors.push(`Graph stage node ${stage.number} has unexpected href ${node.href}.`);
    }
  }
  if (graph.panels.length !== 4) errors.push(`Expected 4 stage panels, found ${graph.panels.length}.`);

  // Circle overlap check.
  for (let i = 0; i < graph.nodes.length; i += 1) {
    for (let j = i + 1; j < graph.nodes.length; j += 1) {
      const a = graph.nodes[i];
      const b = graph.nodes[j];
      const distance = Math.hypot(a.x - b.x, a.y - b.y);
      if (distance < a.radius + b.radius + 6) {
        errors.push(`Graph nodes ${a.id} and ${b.id} overlap or touch (${distance.toFixed(1)}px).`);
      }
    }
  }
  for (const node of graph.nodes) {
    if (!Number.isFinite(node.x) || !Number.isFinite(node.y) || !Number.isFinite(node.labelX) || !Number.isFinite(node.labelY)) {
      errors.push(`Graph node ${node.id} has non-finite coordinates.`);
    }
    if (node.lines.length === 0 || node.lines.some((line) => !line)) {
      errors.push(`Graph node ${node.id} has empty label lines.`);
    }
  }

  const edgeIds = new Set();
  for (const edge of graph.edges) {
    if (edgeIds.has(edge.id)) errors.push(`Duplicate graph edge id ${edge.id}.`);
    edgeIds.add(edge.id);
    if (!nodeIds.has(edge.source) || !nodeIds.has(edge.target)) {
      errors.push(`Graph edge ${edge.id} references an unknown node.`);
    }
  }

  // Exact expected edge sets from the metadata.
  const expectedPairs = new Set();
  for (const stage of noteStages) {
    expectedPairs.add(edgeId('contains', COURSE_NODE_ID, stageNodeId(stage.number)));
  }
  for (const note of algebra1eNotes) {
    expectedPairs.add(edgeId('covers', stageNodeId(note.stage), noteNodeId(note.slug)));
  }
  const prereqPairs = new Set();
  for (const note of algebra1eNotes) {
    for (const target of note.prerequisites) {
      prereqPairs.add([note.slug, target].sort().join('|'));
      expectedPairs.add(edgeId('prerequisite', noteNodeId(target), noteNodeId(note.slug)));
    }
  }
  for (const note of algebra1eNotes) {
    const related = [...note.seeAlso, ...collectInlineTargets(note)];
    for (const target of related) {
      if (!slugs.has(target)) continue;
      const pair = [note.slug, target].sort().join('|');
      if (prereqPairs.has(pair)) continue;
      const [a, b] = [note.slug, target].sort();
      expectedPairs.add(edgeId('see-also', noteNodeId(a), noteNodeId(b)));
    }
  }
  const actualPairs = new Set(graph.edges.map((edge) => edge.id));
  for (const expected of expectedPairs) {
    if (!actualPairs.has(expected)) errors.push(`Graph is missing expected edge ${expected}.`);
  }
  for (const actual of actualPairs) {
    if (!expectedPairs.has(actual)) errors.push(`Graph contains unexpected edge ${actual}.`);
  }

  // Undirected connectivity.
  const adjacency = new Map(graph.nodes.map((node) => [node.id, new Set()]));
  for (const edge of graph.edges) {
    adjacency.get(edge.source)?.add(edge.target);
    adjacency.get(edge.target)?.add(edge.source);
  }
  const start = [...adjacency.keys()][0];
  const queue = [start];
  const visited = new Set([start]);
  while (queue.length > 0) {
    const current = queue.shift();
    for (const next of adjacency.get(current) ?? []) {
      if (!visited.has(next)) {
        visited.add(next);
        queue.push(next);
      }
    }
  }
  if (visited.size !== graph.nodes.length) {
    errors.push(`Graph is disconnected: reached ${visited.size} of ${graph.nodes.length} nodes.`);
  }
  for (const note of algebra1eNotes) {
    if ((adjacency.get(noteNodeId(note.slug))?.size ?? 0) < 3) {
      errors.push(`Note ${note.slug} has fewer than 3 graph connections.`);
    }
  }

  // Quartz all-notes graph content index: only published notes and real note-to-note links.
  const quartz = buildQuartzNoteGraph(publishedNotes);
  if (quartz.nodes.length !== publishedNotes.length) {
    errors.push(`Quartz graph node count ${quartz.nodes.length} != ${publishedNotes.length} published notes.`);
  }
  const expectedNoteEdgeCount = graph.edges.filter(
    (edge) => edge.kind === 'prerequisite' || edge.kind === 'see-also',
  ).length;
  if (quartz.edges.length !== expectedNoteEdgeCount) {
    errors.push(
      `Quartz graph edge count ${quartz.edges.length} != ${expectedNoteEdgeCount} note-note relationships.`,
    );
  }
  const expectedQuartzKeys = new Set(publishedNotes.map((note) => quartzNoteId(note.slug)));
  const quartzKeys = Object.keys(quartz.index);
  if (quartzKeys.length !== publishedNotes.length) {
    errors.push(`Quartz index has ${quartzKeys.length} entries, expected ${publishedNotes.length}.`);
  }
  for (const key of quartzKeys) {
    if (!expectedQuartzKeys.has(key)) errors.push(`Quartz index has unexpected non-note key "${key}".`);
    const entry = quartz.index[key];
    if (!entry || entry.slug !== key) errors.push(`Quartz index entry "${key}" has a mismatched slug.`);
    if (!entry || !Array.isArray(entry.tags) || entry.tags.length > 0) {
      errors.push(`Quartz index entry "${key}" must not contain tags.`);
    }
    if (!entry || entry.title !== noteBySlug[entry.slug?.replace(/^notes\//, '').replace(/\/$/, '')]?.title) {
      errors.push(`Quartz index entry "${key}" title does not match its note.`);
    }
    for (const link of entry?.links ?? []) {
      if (!expectedQuartzKeys.has(link)) {
        errors.push(`Quartz index entry "${key}" links to non-note "${link}".`);
      }
      if (link === key) errors.push(`Quartz index entry "${key}" links to itself.`);
    }
    if (/course|stage/i.test(key)) errors.push(`Quartz index key "${key}" must not encode course/stage nodes.`);
  }
  for (const key of expectedQuartzKeys) {
    if (!quartzKeys.includes(key)) errors.push(`Quartz index is missing note "${key}".`);
  }
  const quartzNodeSlugs = new Set(quartz.nodes.map((node) => node.slug));
  for (const note of publishedNotes) {
    if (!quartzNodeSlugs.has(note.slug)) errors.push(`Quartz graph nodes missing note ${note.slug}.`);
  }
  for (const edge of quartz.edges) {
    if (!expectedQuartzKeys.has(edge.source) || !expectedQuartzKeys.has(edge.target)) {
      errors.push(`Quartz graph edge ${edge.source} -> ${edge.target} is not a note-note edge.`);
    }
    if (edge.source === edge.target) errors.push(`Quartz graph edge ${edge.source} is a self-loop.`);
  }
  const quartzPairKeys = new Set(quartz.edges.map((edge) => [edge.source, edge.target].sort().join('|')));
  if (quartzPairKeys.size !== quartz.edges.length) {
    errors.push('Quartz graph contains duplicate undirected edges.');
  }
  const expectedQuartzPairs = new Set(
    graph.edges
      .filter((edge) => edge.kind === 'prerequisite' || edge.kind === 'see-also')
      .map((edge) => {
        const source = graph.nodes.find((node) => node.id === edge.source);
        const target = graph.nodes.find((node) => node.id === edge.target);
        return [quartzNoteId(source.slug), quartzNoteId(target.slug)].sort().join('|');
      }),
  );
  for (const pair of expectedQuartzPairs) {
    if (!quartzPairKeys.has(pair)) errors.push(`Quartz graph is missing note relationship ${pair}.`);
  }
  for (const pair of quartzPairKeys) {
    if (!expectedQuartzPairs.has(pair) && !pair.includes('synchronisation')) {
      // Only real-note pairs are expected here; synthetic checks happen below.
      const [a, b] = pair.split('|');
      if (expectedQuartzKeys.has(a) && expectedQuartzKeys.has(b)) {
        errors.push(`Quartz graph has unexpected note relationship ${pair}.`);
      }
    }
  }

  // Search model.
  const index = buildSearchIndex(publishedNotes);
  if (index.length !== publishedNotes.length) errors.push('Search index note count mismatch.');
  for (const entry of index) {
    const note = noteBySlug[entry.slug];
    if (!note) errors.push(`Search index contains unknown slug ${entry.slug}.`);
    if (entry.text.length < 5000) errors.push(`Search entry ${entry.slug} is too short.`);
    if (!entry.snippetText || entry.snippetText.length < 1500) {
      errors.push(`Search entry ${entry.slug} has no usable prose snippet text.`);
    } else if (/\\[A-Za-z]{2,}/.test(entry.snippetText)) {
      errors.push(`Search entry ${entry.slug} snippetText leaks TeX commands.`);
    }
    for (const keyword of entry.keywords) {
      if (!entry.text.toLowerCase().includes(keyword.toLowerCase())) {
        errors.push(`Search entry ${entry.slug} text does not include keyword "${keyword}".`);
      }
    }
  }
  const probes = [
    ['eigenvalue', 'diagonalization-and-minimal-polynomial'],
    ['rank-nullity', 'linear-transformations'],
    ['eisenstein', 'polynomials'],
    ['de moivre', 'real-and-complex-numbers'],
    ['direct sum', 'sums-and-direct-sums'],
    ['determinant', 'determinant'],
  ];
  for (const [query, expectedSlug] of probes) {
    const results = searchIndex(index, query);
    if (!results.some((result) => result.entry.slug === expectedSlug)) {
      errors.push(`Search probe "${query}" did not return ${expectedSlug}.`);
    }
  }
  if (searchIndex(index, 'zzzznotarealmathterm').length !== 0) {
    errors.push('Search probe for an absent term returned results.');
  }

  // New-note synchronisation: builders must pick up an additional note automatically.
  const synthetic = {
    slug: 'synchronisation-probe-note',
    order: algebra1eNotes.length + 1,
    stage: 4,
    title: 'Synchronisation Probe Note',
    summary: 'A synthetic note used only by the validator to check automatic graph and search wiring.',
    keywords: ['synchronisationprobe', 'probe'],
    prerequisites: ['basis'],
    seeAlso: ['determinant'],
    sections: [
      {
        id: 'probe',
        heading: 'Probe',
        blocks: [
          {
            kind: 'paragraph',
            text: 'A synthetic probe body with an inline [[Real and Complex Numbers|complex numbers]] link.',
          },
        ],
      },
    ],
    practice: [{ prompt: 'Probe?', answer: 'Probe answer with enough words to pass a basic length check.' }],
    takeaways: ['Synthetic notes flow into the graph and the search index without extra wiring.'],
  };
  const extendedNotes = [...algebra1eNotes, synthetic];
  const extendedGraph = buildNoteGraph(extendedNotes, noteStages, course);
  const syntheticNodeId = noteNodeId(synthetic.slug);
  if (!extendedGraph.nodes.some((node) => node.id === syntheticNodeId)) {
    errors.push('Sync check failed: new note was not added to graph nodes.');
  }
  const syntheticEdges = new Set(extendedGraph.edges.map((edge) => edge.id));
  for (const id of [
    edgeId('covers', stageNodeId(4), syntheticNodeId),
    edgeId('prerequisite', noteNodeId('basis'), syntheticNodeId),
    edgeId('see-also', noteNodeId('determinant'), syntheticNodeId),
    edgeId('see-also', noteNodeId('real-and-complex-numbers'), syntheticNodeId),
  ]) {
    if (!syntheticEdges.has(id)) errors.push(`Sync check failed: missing automatic edge ${id}.`);
  }
  const extendedQuartz = buildQuartzNoteGraph(extendedNotes);
  const syntheticKey = quartzNoteId(synthetic.slug);
  if (!(syntheticKey in extendedQuartz.index)) {
    errors.push('Sync check failed: new note was not added to the Quartz graph index.');
  }
  const syntheticQuartzEdges = extendedQuartz.edges.filter(
    (edge) => edge.source === syntheticKey || edge.target === syntheticKey,
  );
  if (syntheticQuartzEdges.length < 3) {
    errors.push('Sync check failed: new note did not receive its Quartz graph links.');
  }
  for (const key of Object.keys(extendedQuartz.index)) {
    if (key.includes('course') || key.includes('stage') || key.startsWith('tags/')) {
      errors.push(`Sync check failed: Quartz index contains non-note key ${key}.`);
    }
  }
  const extendedIndex = buildSearchIndex(extendedNotes);
  if (searchIndex(extendedIndex, 'synchronisationprobe').length !== 1) {
    errors.push('Sync check failed: new note was not searchable in the rebuilt index.');
  }

  return { graph, index };
}

/* -------------------------------------------------------------------------- */
/* Built-output checks (--dist)                                               */
/* -------------------------------------------------------------------------- */

function checkDist(errors, graph, searchModel) {
  if (!existsSync(DIST)) {
    errors.push('Missing dist/ directory. Run the production build first.');
    return { pagesChecked: 0, linksChecked: 0 };
  }

  const base = BASE;
  const baseNoSlash = base === '/' ? '' : base;
  const courseRoute = '/courses/algebra-1-extended/';
  const stats = { pagesChecked: 0, linksChecked: 0 };
  const htmlCache = new Map();
  const readHtml = (absPath) => {
    if (!htmlCache.has(absPath)) htmlCache.set(absPath, readFileSync(absPath, 'utf8'));
    return htmlCache.get(absPath);
  };
  const distFileForRoute = (relPath) => {
    const clean = relPath.split('#')[0].split('?')[0];
    if (clean.endsWith('/')) return join(DIST, clean.slice(1), 'index.html');
    return join(DIST, clean.slice(1));
  };
  const rootRelPath = (href) => {
    if (!href.startsWith('/')) return null;
    const clean = href.split('#')[0].split('?')[0];
    const stripped = stripBase(base, clean);
    return stripped;
  };

  const checkPageLinks = (html, pageLabel, currentFile) => {
    const anchors = parseAnchors(html);
    const linkTags = parseTags(html, 'link');
    const scriptTags = parseTags(html, 'script');
    const imgTags = parseTags(html, 'img');
    const pageHrefTargets = new Set();
    const checkUrl = (raw, kind, extra = '') => {
      if (!raw) return;
      if (/^https?:\/\//i.test(raw) || raw.startsWith('//')) {
        if (kind === 'anchor') {
          if (!ALLOWED_EXTERNAL_ANCHORS.some((prefix) => raw.startsWith(prefix))) {
            errors.push(`${pageLabel}: unexpected external anchor ${raw}.`);
          }
        } else {
          errors.push(`${pageLabel}: external ${kind} reference ${raw} is not allowed.`);
        }
        return;
      }
      if (raw.startsWith('mailto:') || raw.startsWith('data:')) return;
      if (raw.startsWith('#')) {
        const id = raw.slice(1);
        if (!hasId(html, id)) errors.push(`${pageLabel}: fragment #${id} does not exist on the page.`);
        return;
      }
      if (!raw.startsWith('/')) {
        errors.push(`${pageLabel}: non-root-relative URL ${raw} (${kind}) is not supported.`);
        return;
      }
      if (base !== '/' && !raw.startsWith(`${base}/`) && raw !== base) {
        errors.push(`${pageLabel}: URL ${raw} is missing the base path ${base}.`);
        return;
      }
      if (base === '/' && raw.startsWith('//')) {
        errors.push(`${pageLabel}: protocol-relative URL ${raw} is not allowed.`);
        return;
      }
      const rel = rootRelPath(raw);
      stats.linksChecked += 1;
      const targetPath = distFileForRoute(rel);
      if (!existsSync(targetPath) || !statSync(targetPath).isFile()) {
        errors.push(`${pageLabel}: broken ${kind} link ${raw} (expected ${relative(DIST, targetPath)}).`);
        return;
      }
      const hashIndex = raw.indexOf('#');
      if (hashIndex >= 0 && targetPath.endsWith('.html')) {
        const targetHtml = readHtml(targetPath);
        const id = raw.slice(hashIndex + 1);
        if (!hasId(targetHtml, id)) {
          errors.push(`${pageLabel}: fragment #${id} not found in ${rel}.`);
        }
      }
      if (kind === 'anchor') {
        const stripped = stripBase(base, raw.split('#')[0].split('?')[0]);
        pageHrefTargets.add(stripped);
      }
      return extra;
    };

    // Root-relative attribute sweep (covered separately from anchors).
    const markup = stripCodeBlocks(html);
    for (const match of markup.matchAll(/\b(href|src|data-index-url)="([^"]*)"/gi)) {
      const value = decodeEntities(match[2]);
      if (match[1] === 'href') continue; // anchors and links handled below
      checkUrl(value, match[1]);
    }
    for (const anchor of anchors) checkUrl(anchor.href, 'anchor');
    for (const tag of linkTags) {
      const rel = attrValue(tag.attrs, 'rel') ?? '';
      const href = attrValue(tag.attrs, 'href');
      if (rel.includes('canonical') || rel.includes('alternate')) continue;
      checkUrl(href, `link[${rel}]`);
    }
    for (const tag of scriptTags) {
      const src = attrValue(tag.attrs, 'src');
      if (src) checkUrl(src, 'script');
    }
    for (const tag of imgTags) {
      const src = attrValue(tag.attrs, 'src');
      if (src) checkUrl(src, 'img');
    }
    return pageHrefTargets;
  };

  const commonPageChecks = (html, pageLabel, expectedTitleText, expectedH1) => {
    stats.pagesChecked += 1;
    if (!/<html\b[^>]*\blang="en"/.test(html)) errors.push(`${pageLabel}: expected <html lang="en">.`);
    const title = html.match(/<title>([^<]+)<\/title>/i)?.[1]?.trim() ?? '';
    if (!title.includes(expectedTitleText) || !title.includes('KnowledgeBase')) {
      errors.push(`${pageLabel}: unexpected title "${title}".`);
    }
    const h1s = [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)].map((match) => visibleText(match[1]));
    if (h1s.length !== 1) errors.push(`${pageLabel}: expected exactly one h1, found ${h1s.length}.`);
    else if (h1s[0] !== expectedH1) errors.push(`${pageLabel}: h1 is "${h1s[0]}", expected "${expectedH1}".`);
    const description = attrValue(
      html.match(/<meta\b[^>]*name="description"[^>]*>/i)?.[0] ?? '',
      'content',
    );
    if (!description || description.length < 20) errors.push(`${pageLabel}: missing meta description.`);
    const canonical = html.match(/<link\b[^>]*rel="canonical"[^>]*>/i)?.[0] ?? '';
    if (!canonical) errors.push(`${pageLabel}: missing canonical link.`);
    if (/<link\b[^>]*rel="alternate"/i.test(html)) errors.push(`${pageLabel}: unexpected hreflang alternate on an English-only page.`);
    if (!hasId(html, 'main')) errors.push(`${pageLabel}: missing #main.`);
    if (!/class="skip-link"/.test(html)) errors.push(`${pageLabel}: missing skip link.`);
  };

  const checkCourseMap = (html, label) => {
    if (!hasId(html, 'course-map')) errors.push(`${label}: missing #course-map.`);
    const sectionTag = html.match(/<section\b([^>]*\bid="course-map"[^>]*)>/i);
    if (!sectionTag || !/\bdata-graph-page\b/.test(sectionTag[1])) {
      errors.push(`${label}: #course-map should be the [data-graph-page] course map section.`);
    }
    const anchors = parseAnchors(html);
    if (
      !anchors.some(
        (anchor) =>
          anchor.href === '#course-map' ||
          anchor.href === withBasePath(base, `${courseRoute}#course-map`),
      )
    ) {
      errors.push(`${label}: missing a link to the course map graph (#course-map).`);
    }
    const toolbarTag = parseTags(html, 'div').find((tag) =>
      /\bdata-graph-toolbar\b/.test(tag.attrs),
    );
    if (!toolbarTag) {
      errors.push(`${label}: missing course map graph toolbar.`);
    } else if (!/\bhidden\b/.test(toolbarTag.attrs)) {
      errors.push(`${label}: course map graph toolbar must start hidden for no-JS fallback.`);
    }
    if (!/data-graph-toolbar/.test(html) || !/data-graph-status/.test(html)) {
      errors.push(`${label}: missing course map status/toolbar markers.`);
    }
    const svgMatch = html.match(/<svg\b[^>]*data-graph-svg[\s\S]*?<\/svg>/i);
    if (!svgMatch) {
      errors.push(`${label}: missing course map graph SVG.`);
    } else {
      const svg = svgMatch[0];
      if (/NaN|Infinity/.test(svg)) {
        errors.push(`${label}: course map graph contains invalid coordinates.`);
      }
      const svgAnchors = parseAnchors(svg);
      const anchorHrefs = new Map();
      for (const anchor of svgAnchors) {
        const nodeId = attrValue(anchor.attrs, 'data-node-id');
        if (nodeId) anchorHrefs.set(nodeId, anchor.href);
      }
      for (const node of graph.nodes) {
        const href = anchorHrefs.get(node.id);
        if (!href) {
          errors.push(`${label}: course map graph node ${node.id} is not a link.`);
        } else if (href !== withBasePath(base, node.href)) {
          errors.push(
            `${label}: course map graph node ${node.id} href ${href} != ${withBasePath(base, node.href)}.`,
          );
        }
      }
      if (anchorHrefs.size !== graph.nodes.length) {
        errors.push(
          `${label}: expected ${graph.nodes.length} linked course map nodes, found ${anchorHrefs.size}.`,
        );
      }
      const edgeTags = parseTags(svg, 'path').filter((tag) => /\bdata-edge-id\b/.test(tag.attrs));
      const actualEdges = new Map();
      for (const tag of edgeTags) {
        const id = attrValue(tag.attrs, 'data-edge-id');
        const source = attrValue(tag.attrs, 'data-source');
        const target = attrValue(tag.attrs, 'data-target');
        const kind = attrValue(tag.attrs, 'data-kind');
        const d = attrValue(tag.attrs, 'd') ?? '';
        if (!id || !source || !target || !kind) {
          errors.push(`${label}: course map graph edge is missing data attributes.`);
        }
        if (!d.startsWith('M ') || d.length < 8) {
          errors.push(`${label}: course map graph edge ${id} has invalid path.`);
        }
        actualEdges.set(id, `${source}->${target}:${kind}`);
      }
      for (const edge of graph.edges) {
        if (!actualEdges.has(edge.id)) {
          errors.push(`${label}: course map graph SVG missing edge ${edge.id}.`);
        } else if (actualEdges.get(edge.id) !== `${edge.source}->${edge.target}:${edge.kind}`) {
          errors.push(`${label}: course map graph edge ${edge.id} endpoints/kind mismatch.`);
        }
      }
      if (actualEdges.size !== graph.edges.length) {
        errors.push(
          `${label}: course map graph SVG edge count ${actualEdges.size} != ${graph.edges.length}.`,
        );
      }
      const existingNoteNodeCount = parseTags(html, 'a').filter(
        (tag) => attrValue(tag.attrs, 'data-node-kind') === 'note',
      ).length;
      if (existingNoteNodeCount !== algebra1eNotes.length) {
        errors.push(
          `${label}: course map graph note-node count changed to ${existingNoteNodeCount}.`,
        );
      }
      const existingEdgeCount = parseTags(html, 'path').filter((tag) =>
        /\bdata-edge-id\b/.test(tag.attrs),
      ).length;
      if (existingEdgeCount !== graph.edges.length) {
        errors.push(
          `${label}: course map graph edge count changed to ${existingEdgeCount}.`,
        );
      }
    }
    const directoryStart = html.indexOf('id="course-map-directory"');
    if (directoryStart < 0) {
      errors.push(`${label}: missing #course-map-directory.`);
    } else {
      const directoryHtml = html.slice(directoryStart);
      for (const note of algebra1eNotes) {
        if (!directoryHtml.includes(`/notes/${note.slug}/`)) {
          errors.push(`${label}: course map directory is missing ${note.slug}.`);
        }
        if (!hasId(directoryHtml, `dir-note-${note.slug}`)) {
          errors.push(`${label}: course map directory is missing id="dir-note-${note.slug}".`);
        }
      }
      const directoryNotes = parseTags(directoryHtml, 'li').filter((tag) =>
        /\bdata-directory-note\b/.test(tag.attrs),
      );
      if (directoryNotes.length !== algebra1eNotes.length) {
        errors.push(
          `${label}: expected ${algebra1eNotes.length} course map directory note rows, found ${directoryNotes.length}.`,
        );
      }
      for (const stage of noteStages) {
        if (!hasId(directoryHtml, `dir-stage-${stage.number}`)) {
          errors.push(`${label}: course map directory is missing stage group ${stage.number}.`);
        }
      }
    }
    if (!/<script\b[^>]*>/i.test(html)) {
      errors.push(`${label}: missing progressive course map script.`);
    }
  };

  // Landing and Stage pages (existing routes but enhanced with note links).
  const landingPath = join(DIST, courseRoute.slice(1), 'index.html');
  if (!existsSync(landingPath)) {
    errors.push('Missing built course landing page.');
  } else {
    const html = readHtml(landingPath);
    const label = 'dist/courses/algebra-1-extended/index.html';
    commonPageChecks(html, label, 'Algebra 1/Extended', 'Algebra 1/Extended');
    for (const id of ['about', 'study-map', 'course-map', 'notes-and-graph']) {
      if (!hasId(html, id)) errors.push(`${label}: missing #${id}.`);
    }
    const links = checkPageLinks(html, label, landingPath);
    checkCourseMap(html, label);
    for (const stage of courseStages) {
      const href = `/courses/algebra-1-extended/${stage.slug}/`;
      if (!links.has(href)) errors.push(`${label}: missing link to ${href}.`);
    }
    for (const target of ['/courses/algebra-1-extended/notes/', '/info/license/']) {
      if (!links.has(target)) errors.push(`${label}: missing link to ${target}.`);
    }
    for (const note of algebra1eNotes) {
      if (!links.has(`/notes/${note.slug}/`)) {
        errors.push(`${label}: missing link to note /notes/${note.slug}/.`);
      }
      for (const target of requiredRelationSlugs(note)) {
        if (!links.has(`/notes/${target}/`)) {
          errors.push(`${label}: missing relation link to /notes/${target}/ (from ${note.slug}).`);
        }
      }
    }
  }

  for (const stage of courseStages) {
    const stagePath = join(DIST, 'courses/algebra-1-extended', stage.slug, 'index.html');
    const label = `dist/courses/algebra-1-extended/${stage.slug}/index.html`;
    if (!existsSync(stagePath)) {
      errors.push(`Missing built stage page ${label}.`);
      continue;
    }
    const html = readHtml(stagePath);
    commonPageChecks(html, label, `Stage ${stage.number}:`, `Stage ${stage.number} · ${stage.title}`);
    if (!new RegExp(`<h1\\b[^>]*>\\s*Stage ${stage.number} ·`).test(html)) {
      errors.push(`${label}: stage h1 format changed.`);
    }
    for (const id of [`checkpoint-${stage.number}`, 'stage-notes']) {
      if (!hasId(html, id)) errors.push(`${label}: missing #${id}.`);
    }
    const links = checkPageLinks(html, label, stagePath);
    const stageCourseMapHref = withBasePath(base, `${courseRoute}#course-map`);
    if (!parseAnchors(html).some((anchor) => anchor.href === stageCourseMapHref)) {
      errors.push(`${label}: missing course map graph link ${stageCourseMapHref}.`);
    }
    for (const note of algebra1eNotes.filter((item) => item.stage === stage.number)) {
      if (!links.has(`/notes/${note.slug}/`)) errors.push(`${label}: missing link to note ${note.slug}.`);
      for (const target of requiredRelationSlugs(note)) {
        if (!links.has(`/notes/${target}/`)) {
          errors.push(`${label}: missing relation link to ${target} for note ${note.slug}.`);
        }
      }
    }
    if (stage.number > 1) {
      if (!links.has(`/courses/algebra-1-extended/stage-${stage.number - 1}/`)) {
        errors.push(`${label}: missing previous-stage link.`);
      }
    }
    if (stage.number < courseStages.length) {
      if (!links.has(`/courses/algebra-1-extended/stage-${stage.number + 1}/`)) {
        errors.push(`${label}: missing next-stage link.`);
      }
    }
  }

  // Note pages.
  const notePageLinks = new Map();
  const notePageHtml = new Map();
  for (const note of algebra1eNotes) {
    const relPath = `/notes/${note.slug}/`;
    const filePath = join(DIST, 'notes', note.slug, 'index.html');
    const label = `dist${relPath}index.html`;
    if (!existsSync(filePath)) {
      errors.push(`Missing built note page ${label}.`);
      continue;
    }
    const html = readHtml(filePath);
    notePageHtml.set(note.slug, html);
    commonPageChecks(html, label, note.title, note.title);
    for (const id of ['practice', 'takeaways', 'connections', 'source', ...note.sections.map((section) => section.id)]) {
      if (!hasId(html, id)) errors.push(`${label}: missing #${id}.`);
    }
    const links = checkPageLinks(html, label, filePath);
    notePageLinks.set(note.slug, links);

    const required = [
      '/notes/',
      '/notes/graph/',
      '/courses/algebra-1-extended/notes/',
      courseRoute,
      `/courses/algebra-1-extended/stage-${note.stage}/`,
      '/info/license/',
      ...note.prerequisites.map((slug) => `/notes/${slug}/`),
    ];
    for (const target of required) {
      if (!links.has(target)) errors.push(`${label}: missing required link ${target}.`);
    }
    const obsidianNoteHref = withBasePath(base, `/notes/graph/?focus=${note.slug}#obsidian-graph`);
    if (!parseAnchors(html).some((anchor) => anchor.href === obsidianNoteHref)) {
      errors.push(`${label}: missing discoverable all-notes graph link ${obsidianNoteHref}.`);
    }
    const courseMapNoteHref = withBasePath(base, `${courseRoute}#graph-node-${noteNodeId(note.slug)}`);
    if (!parseAnchors(html).some((anchor) => anchor.href === courseMapNoteHref)) {
      errors.push(`${label}: missing discoverable course map graph link ${courseMapNoteHref}.`);
    }
    if (parseAnchors(html).some((anchor) => anchor.href === withBasePath(base, `/notes/graph/#graph-node-${noteNodeId(note.slug)}`))) {
      errors.push(`${label}: course map node link should point to the course page, not /notes/graph/.`);
    }
    // Unified See Also links: metadata in both directions plus inline wikilinks, excluding prereqs.
    const effectiveSeeAlso = effectiveSeeAlsoSlugs(note);
    for (const target of effectiveSeeAlso) {
      if (!links.has(`/notes/${target}/`)) errors.push(`${label}: missing See Also link ${target}.`);
    }

    // Inline Obsidian-style wikilinks render as real anchors and never as raw [[...]] text.
    const wikiEntries = collectNoteWikiEntries(note);
    const wikiAnchors = parseAnchors(html).filter((anchor) =>
      /\bclass="[^"]*\bwikilink\b/.test(anchor.attrs),
    );
    if (wikiAnchors.length < wikiEntries.length) {
      errors.push(`${label}: expected ${wikiEntries.length} inline wikilink anchors, found ${wikiAnchors.length}.`);
    }
    if (/wikilink--unresolved/.test(html)) errors.push(`${label}: unresolved wikilink marker rendered.`);
    for (const entry of wikiEntries) {
      if (!entry.link.resolved) continue;
      const expectedHref = entry.link.href.startsWith('/')
        ? withBasePath(base, entry.link.href)
        : entry.link.href;
      const matching = wikiAnchors.find(
        (anchor) =>
          attrValue(anchor.attrs, 'data-wikilink-target') === entry.link.slug &&
          (attrValue(anchor.attrs, 'data-wikilink-section') ?? null) === entry.link.sectionId &&
          anchor.href === expectedHref,
      );
      if (!matching) {
        errors.push(`${label}: wikilink [[${entry.inner}]] did not render as an anchor to ${expectedHref}.`);
      }
    }

    // KaTeX rendering and local fonts.
    const katexCount = (html.match(/class="katex"/g) ?? []).length;
    if (katexCount < 15) errors.push(`${label}: expected substantial rendered KaTeX math, found ${katexCount}.`);
    if (/katex-error/.test(html)) errors.push(`${label}: rendered KaTeX error markup found.`);
    if (!/application\/x-tex/.test(html)) errors.push(`${label}: missing MathML TeX annotations.`);
    const textWithoutMath = visibleText(html);
    if (textWithoutMath.includes('$$')) errors.push(`${label}: raw $$ leaked into visible text.`);
    if (textWithoutMath.includes('[[') || textWithoutMath.includes(']]')) {
      errors.push(`${label}: raw wikilink brackets leaked into visible text.`);
    }

    // Local graph uses the Quartz component with a note-only graph index and NO-JS fallback.
    const localHost = html.match(/<div\b([^>]*\bdata-quartz-graph="local"[^>]*)>/i);
    if (!localHost) {
      errors.push(`${label}: missing Quartz local graph wrapper.`);
    } else {
      const expectedIndexUrl = withBasePath(base, '/notes/graph-index.json');
      if (attrValue(localHost[1], 'data-graph-index-url') !== expectedIndexUrl) {
        errors.push(`${label}: local graph data-graph-index-url should be "${expectedIndexUrl}".`);
      }
      if (!attrValue(localHost[1], 'data-cfg') && !html.includes('class="graph-container"')) {
        errors.push(`${label}: local graph is missing the Quartz graph container.`);
      }
    }
    const connectionsIdx = html.indexOf('id="connections"');
    const connectionsHtml = connectionsIdx >= 0 ? html.slice(connectionsIdx) : '';
    if (!/\bdata-quartz-graph="local"/.test(connectionsHtml)) {
      errors.push(`${label}: local graph is not inside #connections.`);
    }
    if (!/\bclass="graph-container"/.test(connectionsHtml) || !/\bdata-cfg="/.test(connectionsHtml)) {
      errors.push(`${label}: local graph is missing the Quartz graph container/config.`);
    }
    if (!/data-quartz-graph="local"[\s\S]*?quartz-graph-fallback|quartz-graph-fallback/i.test(connectionsHtml)) {
      errors.push(`${label}: local graph is missing its no-JavaScript fallback.`);
    }
    const thirdPartyLicenseHref = withBasePath(base, '/info/license/#license-third-party');
    if (!parseAnchors(connectionsHtml).some((anchor) => anchor.href === thirdPartyLicenseHref)) {
      errors.push(`${label}: local graph should link the upstream license notice ${thirdPartyLicenseHref}.`);
    }
    if (/data-local-graph|data-obsidian-svg/.test(html)) {
      errors.push(`${label}: old handwritten local/Obsidian graph markup should be removed.`);
    }
    // Source and license text.
    if (!/CC BY-NC-SA 4\.0/.test(html)) errors.push(`${label}: missing CC BY-NC-SA 4.0 license statement.`);
    if (!/KnowledgeBase contributors/.test(html)) errors.push(`${label}: missing attribution to KnowledgeBase contributors.`);
    if (!/Xiangjun Liu, CC BY-SA 4.0/.test(html)) errors.push(`${label}: missing source statement.`);
    if (/data-notes-controls|data-graph-toolbar/.test(html)) {
      errors.push(`${label}: unexpected library/graph controls on note page.`);
    }
  }

  // Notes search page (/notes/).
  const searchPath = join(DIST, 'notes', 'index.html');
  if (!existsSync(searchPath)) {
    errors.push('Missing built notes search page dist/notes/index.html.');
  } else {
    const label = 'dist/notes/index.html';
    const html = readHtml(searchPath);
    commonPageChecks(html, label, 'Notes', 'Notes');
    const links = checkPageLinks(html, label, searchPath);
    for (const note of publishedNotes) {
      if (!links.has(`/notes/${note.slug}/`)) errors.push(`${label}: missing link to note ${note.slug}.`);
    }
    for (const target of ['/info/license/', '/info/contribute/']) {
      if (!links.has(target)) errors.push(`${label}: missing link ${target}.`);
    }
    if (!hasId(html, 'sources-and-license')) errors.push(`${label}: missing #sources-and-license.`);
    if (!/CC BY-NC-SA 4\.0/.test(html) || !/KnowledgeBase contributors/.test(html)) {
      errors.push(`${label}: missing license/attribution statement.`);
    }
    const items = parseTags(html, 'li').filter((tag) => /\bdata-note-item\b/.test(tag.attrs));
    if (items.length !== publishedNotes.length) {
      errors.push(`${label}: expected ${publishedNotes.length} static note items, found ${items.length}.`);
    }
    const itemSlugs = items.map((tag) => attrValue(tag.attrs, 'data-slug')).sort();
    const expectedSlugs = publishedNotes.map((note) => note.slug).sort();
    if (JSON.stringify(itemSlugs) !== JSON.stringify(expectedSlugs)) {
      errors.push(`${label}: static note items do not match the notes registry.`);
    }
    const expectedIndexUrl = withBasePath(base, '/notes/search-index.json');
    if (!html.includes(`data-index-url="${expectedIndexUrl}"`)) {
      errors.push(`${label}: data-index-url is not ${expectedIndexUrl}.`);
    }
    if (!/id="note-search"/.test(html) || !/\bname="q"/.test(html)) {
      errors.push(`${label}: missing search input named q.`);
    }
    if (/data-stage-filter|data-stage-group|data-notes-library|data-notes-controls/.test(html)) {
      errors.push(`${label}: removed notes library/stage filter hooks must not remain.`);
    }
    if (!/<script\b[^>]*>/i.test(html)) errors.push(`${label}: missing progressive search script.`);
    const text = visibleText(html);
    if (/lorem ipsum|coming soon|not built yet/i.test(text)) errors.push(`${label}: placeholder text detected.`);
  }

  // Search index endpoint.
  const searchJsonPath = join(DIST, 'notes', 'search-index.json');
  if (!existsSync(searchJsonPath)) {
    errors.push('Missing built search index dist/notes/search-index.json.');
  } else {
    try {
      const actual = JSON.parse(readFileSync(searchJsonPath, 'utf8'));
      if (!Array.isArray(actual) || actual.length !== searchModel.length) {
        errors.push('Built search index has the wrong number of entries.');
      } else {
        for (let i = 0; i < searchModel.length; i += 1) {
          const expected = searchModel[i];
          const entry = actual[i];
          for (const field of ['slug', 'title', 'stage', 'order', 'summary', 'text', 'snippetText']) {
            if (entry[field] !== expected[field]) {
              errors.push(`Search index entry ${expected.slug} differs in field ${field}.`);
            }
          }
          if (JSON.stringify(entry.keywords) !== JSON.stringify(expected.keywords)) {
            errors.push(`Search index entry ${expected.slug} differs in keywords.`);
          }
          if (JSON.stringify(entry.headings) !== JSON.stringify(expected.headings)) {
            errors.push(`Search index entry ${expected.slug} differs in headings.`);
          }
          if (
            !Array.isArray(entry.sections) ||
            JSON.stringify(entry.sections) !== JSON.stringify(expected.sections) ||
            entry.sections.some(
              (section) =>
                !section ||
                typeof section.id !== 'string' ||
                !section.id.trim() ||
                typeof section.heading !== 'string' ||
                !section.heading.trim(),
            )
          ) {
            errors.push(`Search index entry ${expected.slug} differs in sections or has empty section metadata.`);
          }
        }
      }
    } catch (error) {
      errors.push(`Built search index is not valid JSON: ${error.message}`);
    }
  }

  // All-notes graph page (/notes/graph/): site-wide Quartz notes graph + text directory.
  const graphPath = join(DIST, 'notes', 'graph', 'index.html');
  if (!existsSync(graphPath)) {
    errors.push('Missing built all-notes graph page dist/notes/graph/index.html.');
  } else {
    const label = 'dist/notes/graph/index.html';
    const html = readHtml(graphPath);
    commonPageChecks(html, label, 'All notes graph', 'All notes graph');
    const links = checkPageLinks(html, label, graphPath);
    for (const target of ['/notes/', '/info/license/']) {
      if (!links.has(target)) errors.push(`${label}: missing link ${target}.`);
    }
    // The course map graph lives on the course page, not on the all-notes graph route.
    if (/\bdata-graph-page\b|\bdata-graph-svg\b|\bdata-graph-toolbar\b|\bdata-node-kind=/.test(html)) {
      errors.push(`${label}: course map graph must live on the course page, not /notes/graph/.`);
    }
    if (hasId(html, 'graph')) errors.push(`${label}: remove the old #graph anchor from /notes/graph/.`);
    for (const note of publishedNotes) {
      if (!links.has(`/notes/${note.slug}/`)) errors.push(`${label}: missing note link to ${note.slug}.`);
    }
    const text = visibleText(html);
    if (text.includes('Algebra 1/Extended')) {
      errors.push(`${label}: all-notes graph page must not be bound to Algebra 1/Extended.`);
    }
    const notesSectionTag = html.match(/<section\b[^>]*\bid="obsidian-graph"[^>]*>/i);
    if (!notesSectionTag || !/\bdata-notes-graph\b/.test(notesSectionTag[0])) {
      errors.push(`${label}: missing #obsidian-graph[data-notes-graph] section.`);
    }
    if (!/id="obsidian-graph-heading"[^>]*>\s*Notes graph/i.test(html)) {
      errors.push(`${label}: missing Notes graph heading.`);
    }
    const quartzHost = html.match(/<div\b([^>]*\bdata-quartz-graph="full"[^>]*)>/i);
    if (!quartzHost) {
      errors.push(`${label}: missing Quartz full graph wrapper.`);
    } else {
      const expectedIndexUrl = withBasePath(base, '/notes/graph-index.json');
      if (attrValue(quartzHost[1], 'data-graph-index-url') !== expectedIndexUrl) {
        errors.push(`${label}: Quartz full graph data-graph-index-url should be "${expectedIndexUrl}".`);
      }
    }
    const graphIndexStart = html.indexOf('data-quartz-graph="full"');
    const graphIndexSection = graphIndexStart >= 0 ? html.slice(graphIndexStart) : '';
    if (!/\bclass="graph-container"/.test(graphIndexSection) || !/\bdata-cfg="/.test(graphIndexSection)) {
      errors.push(`${label}: Quartz graph container/config missing.`);
    }
    if (!/\bglobal-graph-icon\b/.test(graphIndexSection) || !/\bglobal-graph-container\b/.test(graphIndexSection)) {
      errors.push(`${label}: Quartz global graph overlay/icon missing.`);
    }
    if (!/quartz-graph-fallback/i.test(graphIndexSection)) {
      errors.push(`${label}: Quartz graph is missing its no-JavaScript fallback.`);
    }
    if (/\bdata-obsidian-toolbar\b|\bdata-obsidian-status\b|\bdata-obsidian-svg\b|\bobsidian-node\b/.test(html)) {
      errors.push(`${label}: old handwritten Obsidian graph hooks must be removed.`);
    }
    if (!/id="obsidian-graph"[\s\S]*?data-quartz-graph="full"/.test(html)) {
      errors.push(`${label}: Quartz graph is not inside #obsidian-graph.`);
    }
    for (const asset of [
      withBasePath(base, '/vendor/quartz-graph/d3.min.js'),
      withBasePath(base, '/vendor/quartz-graph/pixi.min.js'),
    ]) {
      if (!html.includes(asset)) {
        errors.push(`${label}: missing local Quartz graph asset reference "${asset}".`);
      }
    }
    if (/cdn\.jsdelivr\.net/i.test(html)) {
      errors.push(`${label}: Quartz graph still references the jsDelivr CDN.`);
    }
    if (!/\bdata-legacy-course-map\b/.test(html) || !/location\.replace/.test(html)) {
      errors.push(`${label}: missing compatibility redirect for legacy course-map anchors.`);
    }
    const thirdPartyLicenseHref = withBasePath(base, '/info/license/#license-third-party');
    if (!parseAnchors(html).some((anchor) => anchor.href === thirdPartyLicenseHref)) {
      errors.push(`${label}: missing upstream license link ${thirdPartyLicenseHref}.`);
    }
    if (!/data-graph-focus/.test(html) || !/URLSearchParams/.test(html)) {
      errors.push(`${label}: missing ?focus=<slug> support.`);
    }
    // Graph index JSON must contain only all published notes and their real links.
    const graphIndexPath = join(DIST, 'notes', 'graph-index.json');
    if (!existsSync(graphIndexPath)) {
      errors.push('Missing built Quartz graph index dist/notes/graph-index.json.');
    } else {
      try {
        const actual = JSON.parse(readFileSync(graphIndexPath, 'utf8'));
        const expected = buildQuartzNoteGraph(publishedNotes).index;
        const actualKeys = Object.keys(actual).sort();
        const expectedKeys = Object.keys(expected).sort();
        if (JSON.stringify(actualKeys) !== JSON.stringify(expectedKeys)) {
          errors.push('Built graph index keys do not match the all-notes Quartz index.');
        }
        for (const key of expectedKeys) {
          if (actual[key]?.title !== expected[key].title) {
            errors.push(`Built graph index title mismatch for ${key}.`);
          }
          if (JSON.stringify(actual[key]?.links) !== JSON.stringify(expected[key].links)) {
            errors.push(`Built graph index links mismatch for ${key}.`);
          }
          if (JSON.stringify(actual[key]?.tags) !== JSON.stringify(expected[key].tags)) {
            errors.push(`Built graph index tags mismatch for ${key}.`);
          }
          if (/course|stage/i.test(key)) {
            errors.push(`Built graph index key "${key}" must not encode course/stage nodes.`);
          }
        }
      } catch (error) {
        errors.push(`Built graph index is not valid JSON: ${error.message}`);
      }
    }
    // The text directory lists all published notes without course/stage grouping.
    const directoryStart = html.indexOf('id="directory"');
    if (directoryStart < 0) errors.push(`${label}: missing #directory section.`);
    else {
      const directoryHtml = html.slice(directoryStart);
      for (const note of publishedNotes) {
        if (!directoryHtml.includes(`/notes/${note.slug}/`)) {
          errors.push(`${label}: directory is missing ${note.slug}.`);
        }
        if (!hasId(directoryHtml, `dir-note-${note.slug}`)) {
          errors.push(`${label}: directory is missing id="dir-note-${note.slug}".`);
        }
      }
      const directoryNotes = parseTags(directoryHtml, 'li').filter((tag) =>
        /\bdata-directory-note\b/.test(tag.attrs),
      );
      if (directoryNotes.length !== publishedNotes.length) {
        errors.push(`${label}: expected ${publishedNotes.length} directory note rows, found ${directoryNotes.length}.`);
      }
      if (/\bdir-stage-\d|\bdata-directory-stage\b/.test(directoryHtml)) {
        errors.push(`${label}: all-notes directory must not group notes by course stage.`);
      }
    }
    if (!/<script\b[^>]*>/i.test(html)) errors.push(`${label}: missing progressive graph script.`);
  }

  // Every course-map note edge must mirror a real note-page link.
  if (existsSync(landingPath)) {
    for (const edge of graph.edges) {
      if (edge.kind === 'contains' || edge.kind === 'covers') continue;
      const sourceNode = graph.nodes.find((node) => node.id === edge.source);
      const targetNode = graph.nodes.find((node) => node.id === edge.target);
      if (!sourceNode || !targetNode) continue;
      if (edge.kind === 'prerequisite') {
        const dependent = notePageLinks.get(targetNode.slug);
        const prerequisite = notePageLinks.get(sourceNode.slug);
        if (!dependent?.has(`/notes/${sourceNode.slug}/`)) {
          errors.push(`Course map prerequisite edge ${edge.id} is not backed by a link on ${targetNode.slug}.`);
        }
        if (!prerequisite?.has(`/notes/${targetNode.slug}/`)) {
          errors.push(`Course map prerequisite edge ${edge.id} is not backed by a reverse link on ${sourceNode.slug}.`);
        }
      } else {
        const a = notePageLinks.get(sourceNode.slug);
        const b = notePageLinks.get(targetNode.slug);
        if (!a?.has(`/notes/${targetNode.slug}/`) && !b?.has(`/notes/${sourceNode.slug}/`)) {
          errors.push(`Course map See Also edge ${edge.id} is not backed by a note link.`);
        }
      }
    }
  }

  // Local KaTeX styles and fonts must exist as local assets.
  const astroDir = join(DIST, '_astro');
  if (existsSync(astroDir)) {
    const files = readdirSync(astroDir);
    const fonts = files.filter((file) => file.endsWith('.woff2'));
    if (fonts.length < 10) errors.push(`Expected local KaTeX .woff2 font files in dist/_astro, found ${fonts.length}.`);
    const cssFiles = files.filter((file) => file.endsWith('.css'));
    const cssText = cssFiles.map((file) => readFileSync(join(astroDir, file), 'utf8')).join('\n');
    if (!/KaTeX|katex/.test(cssText)) errors.push('Local stylesheet output does not include KaTeX styles.');
    for (const font of fonts) {
      if (!cssText.includes(font)) errors.push(`Font ${font} is not referenced by built CSS.`);
    }
  } else {
    errors.push('Missing dist/_astro asset directory.');
  }

  return stats;
}

function main() {
  const args = process.argv.slice(2);
  const checkBuilt = args.includes('--dist');
  const errors = [];

  const stats = checkNoteData(errors);
  const { graph, index } = checkModels(errors);

  if (errors.length === 0) {
    console.log(
      `Algebra 1E data OK: ${algebra1eNotes.length} notes, ${stats.totalWords} words, ${stats.totalExamples} worked examples, ${stats.totalExercises} exercises, ${stats.totalMath} math expressions, ${graph.nodes.length} graph nodes, ${graph.edges.length} edges.`,
    );
  }

  if (checkBuilt) {
    if (errors.length > 0) {
      console.log(`Skipping --dist checks because ${errors.length} source/content error(s) remain.`);
    } else {
      const distStats = checkDist(errors, graph, index);
      if (errors.length === 0) {
        console.log(
          `Algebra 1E dist OK (base ${BASE}): ${distStats.pagesChecked} pages, ${distStats.linksChecked} links checked.`,
        );
      }
    }
  }

  if (errors.length > 0) {
    console.error(`Algebra 1E validation failed with ${errors.length} error(s):`);
    for (const error of errors) console.error(`- ${error}`);
    process.exit(1);
  }
}

main();

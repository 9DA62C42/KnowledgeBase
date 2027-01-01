#!/usr/bin/env node
// SPDX-License-Identifier: MIT
// Built-output validation for the unified Subjects / Courses catalog pages.
// Run after `astro build`, with the same BASE_PATH used for the build:
//   node scripts/validate-catalog.mjs
// Optional env: DIST_DIR (defaults to dist), BASE_PATH (defaults to /KnowledgeBase).

import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { dirname, join, relative, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const distDir = resolve(root, process.env.DIST_DIR || 'dist');
const rawBase = process.env.BASE_PATH || '/KnowledgeBase';
const trimmedBase = String(rawBase).replace(/^\/+|\/+$/g, '');
const base = trimmedBase ? `/${trimmedBase}` : '/';
const basePath = base === '/' ? '' : base;

const catalogModule = await import(pathToFileURL(join(root, 'src/data/catalog.ts')).href);
const { subjectDirectory, courseDirectory, catalogNotes, catalog } = catalogModule;

const errors = [];
let pagesChecked = 0;
let linksChecked = 0;

function withBasePath(relRoute) {
  return base === '/' ? relRoute : `${base}${relRoute}`;
}

function escapeRegExp(value) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
}

function attrValue(attrs, name) {
  const match = attrs.match(new RegExp(`(?:^|\\s)${name}="([^"]*)"`, 'i'));
  return match ? match[1] : null;
}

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
    .replace(/\s+/g, ' ')
    .trim();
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
    text: visibleText(match[2]),
  }));
}

function fileForRelRoute(relRoute) {
  let rel = relRoute;
  if (!rel.startsWith('/')) rel = `/${rel}`;
  if (rel === '/') return join(distDir, 'index.html');
  if (rel.endsWith('/')) return join(distDir, rel.slice(1), 'index.html');
  if (/\.[a-z0-9]+$/i.test(rel)) return join(distDir, rel.slice(1));
  return join(distDir, rel.slice(1), 'index.html');
}

const htmlCache = new Map();
function readHtmlFile(file) {
  if (!htmlCache.has(file)) htmlCache.set(file, readFileSync(file, 'utf8'));
  return htmlCache.get(file);
}

function readPage(relRoute) {
  const file = fileForRelRoute(relRoute);
  if (!existsSync(file)) return null;
  return readHtmlFile(file);
}

function noteItems(fragment) {
  return [...fragment.matchAll(/<li\b([^>]*\bdata-note-slug="([^"]+)"[^>]*)>([\s\S]*?)<\/li>/gi)].map(
    (match) => {
      const attrs = match[1];
      const inner = match[3];
      const anchor = inner.match(/<a\b([^>]*)>([\s\S]*?)<\/a>/i);
      const titleSpan = inner.match(
        /<span\b[^>]*\bclass="[^"]*\bcatalog-note-title\b[^"]*"[^>]*>([\s\S]*?)<\/span>/i,
      );
      return {
        slug: match[2],
        order: Number(attrValue(attrs, 'data-note-order')),
        href: anchor ? attrValue(anchor[1], 'href') : null,
        title: titleSpan ? visibleText(titleSpan[1]) : anchor ? visibleText(anchor[2]) : '',
      };
    },
  );
}

function decodeEntities(text) {
  return text
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&#x27;/g, "'");
}

function expectNotes(where, fragment, expectedNotes, label = 'notes') {
  const items = noteItems(fragment);
  const expectedSlugs = expectedNotes.map((note) => note.slug);
  const actualSlugs = items.map((item) => item.slug);

  if (actualSlugs.join('|') !== expectedSlugs.join('|')) {
    errors.push(
      `${where}: ${label} order/set mismatch. Expected [${expectedSlugs.join(', ')}], found [${actualSlugs.join(', ')}].`,
    );
    return items;
  }

  expectedNotes.forEach((note, index) => {
    const item = items[index];
    if (item.order !== note.order) {
      errors.push(
        `${where}: note "${note.slug}" shows order ${item.order}, expected ${note.order}.`,
      );
    }
    if (item.href !== withBasePath(note.href)) {
      errors.push(
        `${where}: note "${note.slug}" links to "${item.href}", expected "${withBasePath(note.href)}".`,
      );
    }
    if (item.title !== note.title) {
      errors.push(
        `${where}: note "${note.slug}" title is "${item.title}", expected "${note.title}".`,
      );
    }
  });

  return items;
}

function checkInternalLinks(where, relRoute, html) {
  const pageUrlPath = withBasePath(relRoute);
  for (const match of stripCodeBlocks(html).matchAll(/\b(?:href|src)="([^"]*)"/g)) {
    const raw = match[1];
    if (!raw) continue;
    if (/^(?:[a-z][a-z0-9+.-]*:|\/\/)/i.test(raw)) continue;

    let resolved;
    try {
      resolved = new URL(raw, `https://catalog.invalid${pageUrlPath}`);
    } catch {
      errors.push(`${where}: invalid URL "${raw}".`);
      continue;
    }

    const { pathname, hash } = resolved;
    const withinBase = base === '/' || pathname === base || pathname.startsWith(`${base}/`);
    if (!withinBase) {
      errors.push(`${where}: internal link "${raw}" is missing the base path "${base}".`);
      continue;
    }

    linksChecked += 1;
    let rel = pathname.slice(basePath.length) || '/';
    try {
      rel = decodeURIComponent(rel);
    } catch {
      // Keep the raw route when it is not percent-encoded cleanly.
    }

    const targetFile = fileForRelRoute(rel);
    if (!targetFile.startsWith(distDir) || !existsSync(targetFile)) {
      errors.push(
        `${where}: internal link "${raw}" resolves to missing output "${relative(distDir, targetFile)}".`,
      );
      continue;
    }

    if (hash) {
      const id = decodeURIComponent(hash.slice(1));
      if (id && targetFile.endsWith('.html')) {
        const targetHtml = readHtmlFile(targetFile);
        if (!new RegExp(`\\bid="${escapeRegExp(id)}"`).test(targetHtml)) {
          errors.push(`${where}: link "${raw}" points at missing fragment "#${id}".`);
        }
      }
    }
  }
}

function commonPageChecks(relRoute, html, expectations) {
  const where = `dist${relRoute}index.html`;
  pagesChecked += 1;

  if (!new RegExp(`<html\\b[^>]*\\blang="${escapeRegExp(expectations.lang || 'en')}"`).test(html)) {
    errors.push(`${where}: expected <html lang="${expectations.lang || 'en'}">.`);
  }

  const titleMatch = html.match(/<title>([^<]+)<\/title>/i);
  const titleText = titleMatch ? decodeEntities(titleMatch[1].trim()) : '';
  if (!titleMatch) {
    errors.push(`${where}: missing <title>.`);
  } else if (expectations.title && titleText !== expectations.title) {
    errors.push(`${where}: title is "${titleText}", expected "${expectations.title}".`);
  }

  const descriptionMatch = html.match(/<meta\b[^>]*\bname="description"[^>]*\bcontent="([^"]+)"/i);
  if (!descriptionMatch) errors.push(`${where}: missing meta description.`);

  const h1Matches = [...html.matchAll(/<h1\b[^>]*>([\s\S]*?)<\/h1>/gi)];
  if (h1Matches.length !== 1) {
    errors.push(`${where}: expected exactly one h1, found ${h1Matches.length}.`);
  } else {
    const h1Text = visibleText(h1Matches[0][1]);
    if (expectations.h1 && h1Text !== expectations.h1) {
      errors.push(`${where}: h1 is "${h1Text}", expected "${expectations.h1}".`);
    }
  }

  const mainTag = html.match(/<main\b([^>]*)>/i);
  if (!mainTag || attrValue(mainTag[1], 'id') !== 'main') {
    errors.push(`${where}: missing <main id="main">.`);
  } else if (attrValue(mainTag[1], 'tabindex') !== '-1') {
    errors.push(`${where}: main should have tabindex="-1".`);
  }

  const skipLink = parseAnchors(html).find((anchor) =>
    /(?:^|\s)skip-link(?:\s|$)/.test(attrValue(anchor.attrs, 'class') || ''),
  );
  if (!skipLink || skipLink.href !== '#main') {
    errors.push(`${where}: missing skip link to "#main".`);
  }

  const canonical = [...html.matchAll(/<link\b([^>]*)\/?>/gi)]
    .map((match) => ({ rel: attrValue(match[1], 'rel'), href: attrValue(match[1], 'href') }))
    .find((link) => link.rel === 'canonical');
  if (!canonical) {
    errors.push(`${where}: missing canonical link.`);
  } else {
    try {
      const canonicalUrl = new URL(canonical.href);
      const expectedPath = withBasePath(relRoute);
      if (canonicalUrl.pathname !== expectedPath) {
        errors.push(
          `${where}: canonical path is "${canonicalUrl.pathname}", expected "${expectedPath}".`,
        );
      }
    } catch {
      errors.push(`${where}: canonical href is not an absolute URL.`);
    }
  }

  if (/\brel="alternate"/i.test(html)) {
    errors.push(`${where}: non-Info page must not declare language alternate links.`);
  }
  if (/class="info-header"/.test(html)) {
    errors.push(`${where}: non-Info page must not render the Info header.`);
  }
  if (/\bdata-info-section=|\bdata-lang-link=/.test(html)) {
    errors.push(`${where}: non-Info page must not render Info or language controls.`);
  }
  if (/cdn\.jsdelivr\.net|cdnjs\.cloudflare\.com|fonts\.googleapis\.com/i.test(html)) {
    errors.push(`${where}: must not load external CDN or font resources.`);
  }
  for (const match of html.matchAll(/<link\b([^>]*)\/?>/gi)) {
    if (attrValue(match[1], 'rel') === 'stylesheet' && /^https?:\/\//i.test(attrValue(match[1], 'href') || '')) {
      errors.push(`${where}: stylesheet must be local.`);
    }
  }
  if (/<script\b[^>]*\bsrc="https?:\/\//i.test(html)) {
    errors.push(`${where}: must not load external scripts.`);
  }

  const overviewAnchor = parseAnchors(html).find(
    (anchor) => attrValue(anchor.attrs, 'data-nav') === 'overview',
  );
  if (!overviewAnchor) {
    errors.push(`${where}: missing rail Overview link.`);
  } else {
    if (overviewAnchor.href !== withBasePath('/')) {
      errors.push(
        `${where}: Overview rail link is "${overviewAnchor.href}", expected "${withBasePath('/')}".`,
      );
    }
    if (attrValue(overviewAnchor.attrs, 'aria-current') !== expectations.activeCurrent) {
      errors.push(
        `${where}: Overview aria-current is "${attrValue(overviewAnchor.attrs, 'aria-current')}", expected "${expectations.activeCurrent}".`,
      );
    }
  }

  if (expectations.crumb) {
    const crumbMatch = html.match(/class="crumb-current"[^>]*>([\s\S]*?)</i);
    const crumbText = crumbMatch ? visibleText(crumbMatch[1]) : '';
    if (crumbText !== expectations.crumb) {
      errors.push(`${where}: top-bar crumb is "${crumbText}", expected "${expectations.crumb}".`);
    }
  }

  // Heading hierarchy: one h1, never skip a heading level going down.
  const headings = [...html.matchAll(/<h([1-6])\b[^>]*>([\s\S]*?)<\/h\1>/gi)].map((match) => ({
    level: Number(match[1]),
    text: visibleText(match[2]),
  }));
  let previousLevel = 0;
  for (const heading of headings) {
    if (previousLevel === 0 && heading.level !== 1) {
      errors.push(`${where}: first heading should be h1, found h${heading.level}.`);
    }
    if (heading.level > previousLevel + 1) {
      errors.push(
        `${where}: heading level jumps from h${previousLevel} to h${heading.level} at "${heading.text}".`,
      );
    }
    previousLevel = heading.level;
  }

  // Keyboard targets: every link has an accessible name and a non-empty href.
  for (const anchor of parseAnchors(html)) {
    if (!anchor.href) {
      errors.push(`${where}: anchor "${anchor.text}" has no href.`);
    }
    if (!anchor.text && !attrValue(anchor.attrs, 'aria-label')) {
      errors.push(`${where}: anchor "${anchor.href}" has no accessible name.`);
    }
  }

  checkInternalLinks(where, relRoute, html);
}

function hasOpenAttribute(attrs) {
  return /(?:^|\s)open(?:\s|=|$)/i.test(attrs);
}

function detailsByKey(fragment, key) {
  const regex = new RegExp(
    `<details\\b([^>]*\\bdata-persist-key="${escapeRegExp(key)}"[^>]*)>([\\s\\S]*?)<\\/details>`,
    'i',
  );
  const match = fragment.match(regex);
  return match ? { attrs: match[1], inner: match[2] } : null;
}

function summaryTextFrom(fragment, index) {
  const summary = fragment.slice(index).match(/<summary\b[^>]*>([\s\S]*?)<\/summary>/i);
  return summary ? decodeEntities(visibleText(summary[1])) : '';
}

function checkCollapsibleSubjectDirectory(where, fragment) {
  if (!/\bdata-collapsible="subjects"/.test(fragment)) {
    errors.push(`${where}: missing collapsible homepage subjects tree (data-collapsible="subjects").`);
  }

  const expectedSubjectIds = subjectDirectory.map((view) => view.subject.id);
  const actualSubjectIds = [
    ...new Set(
      [...fragment.matchAll(/\bdata-subject="([^"]+)"/gi)].map((match) => match[1]),
    ),
  ];
  if (actualSubjectIds.join('|') !== expectedSubjectIds.join('|')) {
    errors.push(
      `${where}: subject directory displays [${actualSubjectIds.join(', ')}], expected [${expectedSubjectIds.join(', ')}].`,
    );
  }

  const expectedFieldIds = [];
  for (const subjectView of subjectDirectory) {
    for (const fieldView of subjectView.fields) expectedFieldIds.push(fieldView.field.id);
  }
  const actualFieldIds = [
    ...new Set([...fragment.matchAll(/\bdata-field="([^"]+)"/gi)].map((match) => match[1])),
  ];
  if (actualFieldIds.sort().join('|') !== [...new Set(expectedFieldIds)].sort().join('|')) {
    errors.push(
      `${where}: field directory displays [${actualFieldIds.join(', ')}], expected [${[...new Set(expectedFieldIds)].join(', ')}].`,
    );
  }

  const allDetails = [...fragment.matchAll(/<details\b([^>]*)>/gi)].map((match) => ({
    attrs: match[1],
    index: match.index ?? 0,
  }));
  if (allDetails.length === 0) {
    errors.push(`${where}: subject tree should use native <details> disclosures.`);
  }
  for (const detail of allDetails) {
    if (!hasOpenAttribute(detail.attrs)) {
      errors.push(`${where}: collapsible homepage entries must start open (missing open attribute on <details>).`);
      break;
    }
    if (attrValue(detail.attrs, 'data-default-open') !== 'true') {
      errors.push(`${where}: collapsible homepage entries should declare data-default-open="true".`);
      break;
    }
  }
  const persistKeys = allDetails
    .map((detail) => attrValue(detail.attrs, 'data-persist-key'))
    .filter(Boolean);
  if (new Set(persistKeys).size !== persistKeys.length) {
    errors.push(`${where}: duplicate data-persist-key value in collapsible tree.`);
  }

  for (const subjectView of subjectDirectory) {
    const { subject } = subjectView;
    const subjectKey = `subject-${subject.id}`;
    const subjectDetail = allDetails.find(
      (detail) => attrValue(detail.attrs, 'data-persist-key') === subjectKey,
    );
    if (!subjectDetail) {
      errors.push(`${where}: missing subject disclosure data-persist-key="${subjectKey}".`);
    } else {
      if (attrValue(subjectDetail.attrs, 'data-subject') !== subject.id) {
        errors.push(`${where}: subject disclosure "${subjectKey}" needs data-subject="${subject.id}".`);
      }
      if (attrValue(subjectDetail.attrs, 'data-collapsible') !== 'subject') {
        errors.push(`${where}: subject disclosure "${subjectKey}" needs data-collapsible="subject".`);
      }
      const summaryText = summaryTextFrom(fragment, subjectDetail.index);
      if (!summaryText.includes(subject.name)) {
        errors.push(`${where}: subject summary is missing "${subject.name}".`);
      }
      const subjectCountText = `${subjectView.noteCount} ${subjectView.noteCount === 1 ? 'note' : 'notes'}`;
      if (!summaryText.includes(subjectCountText)) {
        errors.push(`${where}: subject summary for "${subject.name}" should show "${subjectCountText}".`);
      }
    }

    const nameRegex = new RegExp(
      `<(?:h[2-4]|span)\\b[^>]*\\bid="subject-${escapeRegExp(subject.id)}"[^>]*>([\\s\\S]*?)</(?:h[2-4]|span)>`,
      'i',
    );
    const nameMatch = fragment.match(nameRegex);
    if (!nameMatch || visibleText(nameMatch[1]) !== subject.name) {
      errors.push(`${where}: missing subject name "#subject-${subject.id}".`);
    }

    if (subjectView.fields.length === 0) {
      errors.push(`${where}: subject "${subject.name}" has no fields with real notes.`);
    }

    for (const fieldView of subjectView.fields) {
      const { field } = fieldView;
      const fieldKey = `field-${field.id}`;
      const fieldDetail = detailsByKey(fragment, fieldKey);
      if (!fieldDetail) {
        errors.push(`${where}: missing collapsible field disclosure data-persist-key="${fieldKey}".`);
        continue;
      }
      if (!hasOpenAttribute(fieldDetail.attrs)) {
        errors.push(`${where}: field "${field.name}" should start open.`);
      }
      if (attrValue(fieldDetail.attrs, 'data-default-open') !== 'true') {
        errors.push(`${where}: field "${field.name}" should declare data-default-open="true".`);
      }
      if (attrValue(fieldDetail.attrs, 'data-field') !== field.id) {
        errors.push(`${where}: field disclosure "${fieldKey}" needs data-field="${field.id}".`);
      }
      if (attrValue(fieldDetail.attrs, 'data-collapsible') !== 'field') {
        errors.push(`${where}: field disclosure "${fieldKey}" needs data-collapsible="field".`);
      }
      const summaryMatch = fieldDetail.inner.match(
        /<summary\b[^>]*>([\s\S]*?)<\/summary>/i,
      );
      const summaryText = summaryMatch ? decodeEntities(visibleText(summaryMatch[1])) : '';
      if (!summaryText.includes(field.name)) {
        errors.push(`${where}: field summary is missing "${field.name}".`);
      }
      const noteCountText = `${fieldView.notes.length} ${fieldView.notes.length === 1 ? 'note' : 'notes'}`;
      if (!summaryText.includes(noteCountText)) {
        errors.push(`${where}: field summary for "${field.name}" should show "${noteCountText}".`);
      }
      const fieldNameMatch = fieldDetail.inner.match(
        new RegExp(
          `<span\\b[^>]*\\bid="field-${escapeRegExp(field.id)}-name"[^>]*>([\\s\\S]*?)</span>`,
          'i',
        ),
      );
      if (!fieldNameMatch || visibleText(fieldNameMatch[1]) !== field.name) {
        errors.push(`${where}: field "${field.name}" is missing its name label.`);
      }
      const fieldText = decodeEntities(visibleText(fieldDetail.inner));
      if (!fieldText.includes(field.description)) {
        errors.push(`${where}: field "${field.name}" should show its description when opened.`);
      }
      expectNotes(
        `${where} (home field ${field.id})`,
        fieldDetail.inner,
        fieldView.notes,
        'field notes',
      );
      if (fieldView.notes.length === 0) {
        errors.push(`${where}: field "${field.name}" has no notes and should not be shown.`);
      }
    }
  }
}

function checkSubjectDirectory(where, fragment) {
  const expectedSubjectIds = subjectDirectory.map((view) => view.subject.id);
  const actualSubjectIds = [
    ...new Set(
      [...fragment.matchAll(/\bdata-subject="([^"]+)"/gi)].map((match) => match[1]),
    ),
  ];
  if (actualSubjectIds.join('|') !== expectedSubjectIds.join('|')) {
    errors.push(
      `${where}: subject directory displays [${actualSubjectIds.join(', ')}], expected [${expectedSubjectIds.join(', ')}].`,
    );
  }

  const expectedFieldIds = [];
  for (const subjectView of subjectDirectory) {
    for (const fieldView of subjectView.fields) expectedFieldIds.push(fieldView.field.id);
  }
  const actualFieldIds = [
    ...new Set([...fragment.matchAll(/\bdata-field="([^"]+)"/gi)].map((match) => match[1])),
  ];
  if (actualFieldIds.sort().join('|') !== [...new Set(expectedFieldIds)].sort().join('|')) {
    errors.push(
      `${where}: field directory displays [${actualFieldIds.join(', ')}], expected [${[...new Set(expectedFieldIds)].join(', ')}].`,
    );
  }

  for (const subjectView of subjectDirectory) {
    const { subject } = subjectView;
    const headingRegex = new RegExp(
      `<h[2-4]\\b[^>]*\\bid="subject-${escapeRegExp(subject.id)}"[^>]*>([\\s\\S]*?)</h[2-4]>`,
      'i',
    );
    const headingMatch = fragment.match(headingRegex);
    if (!headingMatch || visibleText(headingMatch[1]) !== subject.name) {
      errors.push(`${where}: missing subject heading "${subject.name}" (#subject-${subject.id}).`);
    }
    const subjectCountPattern = new RegExp(
      `${subjectView.noteCount} ${subjectView.noteCount === 1 ? 'note' : 'notes'}`,
      'i',
    );
    if (!subjectCountPattern.test(decodeEntities(visibleText(fragment)))) {
      errors.push(
        `${where}: subject "${subject.name}" should show its unique note count (${subjectView.noteCount}).`,
      );
    }

    if (subjectView.fields.length === 0) {
      errors.push(`${where}: subject "${subject.name}" has no fields with real notes.`);
    }

    for (const fieldView of subjectView.fields) {
      const { field } = fieldView;
      const sectionRegex = new RegExp(
        `<section\\b[^>]*\\bid="field-${escapeRegExp(field.id)}"[^>]*>([\\s\\S]*?)</section>`,
        'i',
      );
      const sectionMatch = fragment.match(sectionRegex);
      if (!sectionMatch) {
        errors.push(`${where}: missing field section #field-${field.id}.`);
        continue;
      }
      const sectionHtml = sectionMatch[1];
      const fieldHeading = sectionHtml.match(
        new RegExp(`<h[3-5]\\b[^>]*\\bid="field-${escapeRegExp(field.id)}-name"[^>]*>([\\s\\S]*?)</h[3-5]>`, 'i'),
      );
      if (!fieldHeading || visibleText(fieldHeading[1]) !== field.name) {
        errors.push(`${where}: field "${field.name}" is missing its heading.`);
      }
      const fieldText = decodeEntities(visibleText(sectionHtml));
      if (!fieldText.includes(field.name) || !fieldText.includes(field.description)) {
        errors.push(`${where}: field "${field.name}" should show its name and description.`);
      }
      const noteCountText = `${fieldView.notes.length} ${fieldView.notes.length === 1 ? 'note' : 'notes'}`;
      if (!fieldText.includes(noteCountText)) {
        errors.push(`${where}: field "${field.name}" should show "${noteCountText}".`);
      }

      expectNotes(
        `${where} (/subjects/ field ${field.id})`,
        sectionHtml,
        fieldView.notes,
        'field notes',
      );
      if (fieldView.notes.length === 0) {
        errors.push(`${where}: field "${field.name}" has no notes and should not be shown.`);
      }
    }
  }
}

function checkCourseActions(where, fragment, view) {
  const { course } = view;
  const anchors = parseAnchors(fragment);
  const hrefs = anchors.map((anchor) => anchor.href);
  for (const [label, target] of [
    ['Study Map', course.studyMapHref],
    ['course notes', course.notesHref],
    ['course map graph', course.graphHref],
  ]) {
    if (!target) continue;
    if (!hrefs.includes(withBasePath(target))) {
      errors.push(`${where}: missing ${label} link to "${withBasePath(target)}".`);
    }
  }
  const studyMapLinks = anchors.filter(
    (anchor) => anchor.href === withBasePath(course.studyMapHref),
  );
  if (studyMapLinks.length !== 1) {
    errors.push(
      `${where}: expected exactly one Study Map entry, found ${studyMapLinks.length}.`,
    );
  }
  if (hrefs.includes(withBasePath(course.href))) {
    errors.push(
      `${where}: merge the Open course link into the single Study Map entry (${withBasePath(course.href)}).`,
    );
  }
  const text = decodeEntities(visibleText(fragment));
  if (/\bOpen course\b/i.test(text)) {
    errors.push(`${where}: remove the separate Open course action.`);
  }
  if (/\bNotes library\b/i.test(text)) {
    errors.push(`${where}: remove the redundant Notes library action.`);
  }
  if (!text.includes(course.title)) {
    errors.push(`${where}: missing course title "${course.title}".`);
  }
  const stageText = `${course.stages} ${course.stages === 1 ? 'stage' : 'stages'}`;
  const noteText = `${view.noteCount} ${view.noteCount === 1 ? 'note' : 'notes'}`;
  if (!text.includes(stageText)) errors.push(`${where}: missing "${stageText}".`);
  if (!text.includes(noteText)) errors.push(`${where}: missing "${noteText}".`);
  if (!text.includes(course.language)) errors.push(`${where}: missing language "${course.language}".`);

  const disclosureKey = `course-${course.id}`;
  const disclosureRegex = new RegExp(
    `<details\\b([^>]*\\bdata-persist-key="${escapeRegExp(disclosureKey)}"[^>]*)>([\\s\\S]*?)<\\/details>`,
    'i',
  );
  const disclosure = fragment.match(disclosureRegex);
  if (!disclosure) {
    errors.push(`${where}: missing expandable course disclosure data-persist-key="${disclosureKey}".`);
    return;
  }
  if (!hasOpenAttribute(disclosure[1])) {
    errors.push(`${where}: course "${course.id}" disclosure should start open.`);
  }
  if (attrValue(disclosure[1], 'data-default-open') !== 'true') {
    errors.push(`${where}: course "${course.id}" should declare data-default-open="true".`);
  }
  if (attrValue(disclosure[1], 'data-collapsible') !== 'course') {
    errors.push(`${where}: course "${course.id}" needs data-collapsible="course".`);
  }
  const inner = disclosure[2];
  const summary = inner.match(/<summary\b[^>]*>([\s\S]*?)<\/summary>/i);
  const summaryText = summary ? decodeEntities(visibleText(summary[1])) : '';
  if (!summaryText.includes(course.title)) {
    errors.push(`${where}: course summary is missing "${course.title}".`);
  }
  const summaryStageText = `${course.stages} ${course.stages === 1 ? 'stage' : 'stages'}`;
  const summaryNoteText = `${view.noteCount} ${view.noteCount === 1 ? 'note' : 'notes'}`;
  if (!summaryText.includes(summaryStageText) || !summaryText.includes(summaryNoteText)) {
    errors.push(`${where}: course summary should show "${summaryStageText}" and "${summaryNoteText}".`);
  }
  if (/<table\b/i.test(inner)) {
    errors.push(`${where}: course "${course.id}" must use a stage link list, not a table.`);
  }
  if (/\bdata-note-slug\b/.test(inner)) {
    errors.push(`${where}: course "${course.id}" should link to its notes index instead of embedding the complete notes list.`);
  }
  const stageList = inner.match(
    /<ol\b[^>]*\bclass="[^"]*\bcourse-stage-links\b[^"]*"[^>]*>([\s\S]*?)<\/ol>/i,
  );
  if (!stageList) {
    errors.push(`${where}: course "${course.id}" is missing its stage link list.`);
  } else {
    const stageAnchors = parseAnchors(stageList[1]);
    const expectedStages = view.stages;
    if (stageAnchors.length !== expectedStages.length) {
      errors.push(
        `${where}: course "${course.id}" stage list has ${stageAnchors.length} links, expected ${expectedStages.length}.`,
      );
    }
    expectedStages.forEach((stage, index) => {
      const anchor = stageAnchors[index];
      const expectedHref = withBasePath(`${course.href}stage-${stage.number}/`);
      if (!anchor) return;
      if (anchor.href !== expectedHref) {
        errors.push(
          `${where}: course "${course.id}" stage ${stage.number} link is "${anchor.href}", expected "${expectedHref}".`,
        );
      }
      if (!anchor.text.includes(`Stage ${stage.number}`) || !anchor.text.includes(stage.title)) {
        errors.push(
          `${where}: course "${course.id}" stage ${stage.number} link text should include "Stage ${stage.number}" and "${stage.title}".`,
        );
      }
    });
  }
}

function checkCourseNotesStages(where, containerHtml, view) {
  const stageMatches = [
    ...containerHtml.matchAll(
      /<section\b[^>]*\bdata-stage="(\d+)"[^>]*>([\s\S]*?)<\/section>/gi,
    ),
  ];
  const renderedNumbers = stageMatches.map((match) => Number(match[1]));
  const expectedNumbers = view.stages.map((stage) => stage.number);
  if (renderedNumbers.join('|') !== expectedNumbers.join('|')) {
    errors.push(
      `${where}: stage groups are [${renderedNumbers.join(', ')}], expected [${expectedNumbers.join(', ')}].`,
    );
  }
  const renderedNotes = [];
  for (const stage of view.stages) {
    const match = stageMatches.find((item) => Number(item[1]) === stage.number);
    if (!match) {
      errors.push(`${where}: missing stage ${stage.number} notes group.`);
      continue;
    }
    const stageText = decodeEntities(visibleText(match[2]));
    if (!stageText.includes(stage.title)) {
      errors.push(`${where}: stage ${stage.number} should show its title "${stage.title}".`);
    }
    const countText = `${stage.notes.length} ${stage.notes.length === 1 ? 'note' : 'notes'}`;
    if (!stageText.includes(countText)) {
      errors.push(`${where}: stage ${stage.number} should show "${countText}".`);
    }
    const items = expectNotes(
      `${where} (stage ${stage.number})`,
      match[2],
      stage.notes,
      'stage notes',
    );
    renderedNotes.push(...items.map((item) => item.slug));
  }
  const expectedSlugs = view.notes.map((note) => note.slug);
  if (renderedNotes.join('|') !== expectedSlugs.join('|')) {
    errors.push(
      `${where}: complete course note order is [${renderedNotes.join(', ')}], expected [${expectedSlugs.join(', ')}].`,
    );
  }
  if (new Set(renderedNotes).size !== renderedNotes.length) {
    errors.push(`${where}: course notes contain duplicate entries.`);
  }
}

// ---------------------------------------------------------------------------
// 1. Homepage
// ---------------------------------------------------------------------------
const home = readPage('/');
if (!home) {
  errors.push('Missing built page: dist/index.html (/).');
} else {
  commonPageChecks('/', home, {
    title: 'KnowledgeBase',
    h1: 'KnowledgeBase',
    activeCurrent: 'page',
    crumb: 'Overview',
  });

  const mainHtml = home.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1] || '';
  const anchors = parseAnchors(mainHtml);

  if (/\bdata-entry=|\bclass="[^"]*\bhome-entries\b/.test(mainHtml)) {
    errors.push('dist/index.html: remove the duplicate top Subjects/Courses entry cards.');
  }
  if (/\bOpen (?:Subjects|Courses)\b/i.test(decodeEntities(visibleText(mainHtml)))) {
    errors.push('dist/index.html: remove duplicate Open Subjects/Open Courses calls to action.');
  }

  const subjectsStart = mainHtml.search(/<section\b[^>]*\bid="subjects"[^>]*>/i);
  const coursesStart = mainHtml.search(/<section\b[^>]*\bid="courses"[^>]*>/i);
  if (subjectsStart === -1) errors.push('dist/index.html: missing #subjects section.');
  if (coursesStart === -1) errors.push('dist/index.html: missing #courses section.');
  if (subjectsStart !== -1 && coursesStart !== -1 && subjectsStart < coursesStart) {
    const subjectsSlice = mainHtml.slice(subjectsStart, coursesStart);
    const coursesSlice = mainHtml.slice(coursesStart);
    checkCollapsibleSubjectDirectory('dist/index.html', subjectsSlice);
    if (!/\bclass="[^"]*\bhome-directories\b/.test(mainHtml)) {
      errors.push('dist/index.html: missing the two-column home directories layout.');
    }
    if (!/\bdata-collapsible="courses"/.test(coursesSlice)) {
      errors.push('dist/index.html: missing collapsible homepage courses list (data-collapsible="courses").');
    }

    const subjectHeading = subjectsSlice.match(/<h2\b[^>]*\bid="subjects-title"[^>]*>([\s\S]*?)<\/h2>/i);
    if (!subjectHeading || visibleText(subjectHeading[1]) !== 'Subjects') {
      errors.push('dist/index.html: missing Subjects heading.');
    }
    const courseHeading = coursesSlice.match(/<h2\b[^>]*\bid="courses-title"[^>]*>([\s\S]*?)<\/h2>/i);
    if (!courseHeading || visibleText(courseHeading[1]) !== 'Courses') {
      errors.push('dist/index.html: missing Courses heading.');
    }

    const courseArticles = [
      ...coursesSlice.matchAll(/<article\b([^>]*\bdata-course="([^"]+)"[^>]*)>([\s\S]*?)<\/article>/gi),
    ];
    const renderedCourseIds = courseArticles.map((match) => match[2]);
    const expectedCourseIds = courseDirectory.map((view) => view.course.id);
    if (renderedCourseIds.join('|') !== expectedCourseIds.join('|')) {
      errors.push(
        `dist/index.html: course cards are [${renderedCourseIds.join(', ')}], expected [${expectedCourseIds.join(', ')}].`,
      );
    }
    if ((coursesSlice.match(/\bclass="[^"]*\bcourse-card\b/g) || []).length !== courseDirectory.length) {
      errors.push(`dist/index.html: expected ${courseDirectory.length} course card(s).`);
    }
    for (const view of courseDirectory) {
      const article = courseArticles.find((match) => match[2] === view.course.id);
      if (!article) {
        errors.push(`dist/index.html: missing course card for "${view.course.id}".`);
        continue;
      }
      checkCourseActions(`dist/index.html course ${view.course.id}`, article[3], view);
      if (/\bdata-course-notes=/.test(article[3])) {
        errors.push(`dist/index.html: course card "${view.course.id}" should link to, not embed, the full course notes.`);
      }
    }
    // Collapsible courses: open by default, one disclosure per subject.
    const courseSubjectIds = [
      ...new Set(courseDirectory.map((view) => view.subject.id)),
    ];
    for (const subjectId of courseSubjectIds) {
      const courseViews = courseDirectory.filter((view) => view.subject.id === subjectId);
      const noteCount = new Set(
        courseViews.flatMap((view) => view.notes.map((note) => note.slug)),
      ).size;
      const detail = detailsByKey(coursesSlice, `courses-${subjectId}`);
      if (!detail) {
        errors.push(
          `dist/index.html: missing collapsible courses disclosure data-persist-key="courses-${subjectId}".`,
        );
        continue;
      }
      if (!hasOpenAttribute(detail.attrs)) {
        errors.push(`dist/index.html: courses disclosure "courses-${subjectId}" should start open.`);
      }
      if (attrValue(detail.attrs, 'data-default-open') !== 'true') {
        errors.push(`dist/index.html: courses disclosure "courses-${subjectId}" should declare data-default-open="true".`);
      }
      if (attrValue(detail.attrs, 'data-subject') !== subjectId) {
        errors.push(`dist/index.html: courses disclosure needs data-subject="${subjectId}".`);
      }
      if (attrValue(detail.attrs, 'data-collapsible') !== 'course-subject') {
        errors.push('dist/index.html: courses disclosure needs data-collapsible="course-subject".');
      }
      const summaryText = decodeEntities(visibleText(detail.inner.split('</summary>')[0]));
      const subject = courseViews[0]?.subject;
      if (subject && !summaryText.includes(subject.name)) {
        errors.push(`dist/index.html: courses summary is missing "${subject.name}".`);
      }
      const courseCountText = `${courseViews.length} ${courseViews.length === 1 ? 'course' : 'courses'}`;
      if (!summaryText.includes(courseCountText)) {
        errors.push(`dist/index.html: courses summary should show "${courseCountText}".`);
      }
      const notesText = `${noteCount} ${noteCount === 1 ? 'note' : 'notes'}`;
      if (!summaryText.includes(notesText)) {
        errors.push(`dist/index.html: courses summary should show "${notesText}".`);
      }
      for (const view of courseViews) {
        if (!detail.inner.includes(`data-course="${view.course.id}"`)) {
          errors.push(
            `dist/index.html: courses disclosure "courses-${subjectId}" is missing course "${view.course.id}".`,
          );
        }
      }
    }

    if (!/\bkb-home-directory\b/.test(home) || !/\blocalStorage\b/.test(home)) {
      errors.push('dist/index.html: missing lightweight localStorage persistence for the homepage disclosures.');
    }
    if (!/details\[data-persist-key\]/.test(home) || !/addEventListener\('toggle'/.test(home)) {
      errors.push('dist/index.html: homepage persistence script should restore and save details open state.');
    }
  } else if (subjectsStart !== -1 && coursesStart !== -1) {
    errors.push('dist/index.html: Subjects section should come before Courses.');
  }
}

// ---------------------------------------------------------------------------
// 2. /subjects/
// ---------------------------------------------------------------------------
const subjectsPage = readPage('/subjects/');
if (!subjectsPage) {
  errors.push('Missing built page: dist/subjects/index.html (/subjects/).');
} else {
  commonPageChecks('/subjects/', subjectsPage, {
    title: 'Subjects · KnowledgeBase',
    h1: 'Subjects',
    activeCurrent: 'true',
    crumb: 'Subjects',
  });
  const mainHtml = subjectsPage.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1] || '';
  if (!/\bdata-subject-directory\b/.test(mainHtml)) {
    errors.push('dist/subjects/index.html: missing subject directory.');
  }
  checkSubjectDirectory('dist/subjects/index.html', mainHtml);
  const subjectH2 = [
    ...mainHtml.matchAll(/<h2\b[^>]*\bid="subject-([^"]+)"[^>]*>/gi),
  ].map((match) => match[1]);
  if (subjectH2.join('|') !== subjectDirectory.map((view) => view.subject.id).join('|')) {
    errors.push(`dist/subjects/index.html: subject names should be h2, found [${subjectH2.join(', ')}].`);
  }
  for (const view of subjectDirectory) {
    for (const fieldView of view.fields) {
      if (
        !new RegExp(`<h3\\b[^>]*\\bid="field-${escapeRegExp(fieldView.field.id)}-name"`, 'i').test(
          mainHtml,
        )
      ) {
        errors.push(
          `dist/subjects/index.html: field "${fieldView.field.id}" should use an h3 heading.`,
        );
      }
    }
  }
  for (const target of ['/courses/', '/notes/graph/']) {
    if (!parseAnchors(mainHtml).some((anchor) => anchor.href === withBasePath(target))) {
      errors.push(`dist/subjects/index.html: missing link to "${withBasePath(target)}".`);
    }
  }
}

// ---------------------------------------------------------------------------
// 3. /courses/
// ---------------------------------------------------------------------------
const coursesPage = readPage('/courses/');
if (!coursesPage) {
  errors.push('Missing built page: dist/courses/index.html (/courses/).');
} else {
  commonPageChecks('/courses/', coursesPage, {
    title: 'Courses · KnowledgeBase',
    h1: 'Courses',
    activeCurrent: 'true',
    crumb: 'Courses',
  });
  const mainHtml = coursesPage.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1] || '';
  if (!/\bdata-course-directory\b/.test(mainHtml)) {
    errors.push('dist/courses/index.html: missing course directory.');
  }
  if (!/\bdata-collapsible="courses"/.test(mainHtml)) {
    errors.push('dist/courses/index.html: missing collapsible Math course group (data-collapsible="courses").');
  }
  const subjectIds = [
    ...new Set([...mainHtml.matchAll(/\bdata-subject="([^"]+)"/gi)].map((match) => match[1])),
  ];
  const expectedSubjectIds = [
    ...new Set(courseDirectory.map((view) => view.subject.id)),
  ];
  if (subjectIds.join('|') !== expectedSubjectIds.join('|')) {
    errors.push(
      `dist/courses/index.html: course subjects are [${subjectIds.join(', ')}], expected [${expectedSubjectIds.join(', ')}].`,
    );
  }
  // /courses/ is the full directory: each subject group is a native details
  // disclosure that starts open but can be collapsed (also without JS).
  for (const subjectId of expectedSubjectIds) {
    const subjectViews = courseDirectory.filter((view) => view.subject.id === subjectId);
    const noteCount = new Set(
      subjectViews.flatMap((view) => view.notes.map((note) => note.slug)),
    ).size;
    const detail = detailsByKey(mainHtml, `courses-${subjectId}`);
    if (!detail) {
      errors.push(
        `dist/courses/index.html: missing subject disclosure data-persist-key="courses-${subjectId}".`,
      );
      continue;
    }
    if (!hasOpenAttribute(detail.attrs)) {
      errors.push(`dist/courses/index.html: "courses-${subjectId}" disclosure should start open.`);
    }
    if (attrValue(detail.attrs, 'data-default-open') !== 'true') {
      errors.push(`dist/courses/index.html: "courses-${subjectId}" should declare data-default-open="true".`);
    }
    if (attrValue(detail.attrs, 'data-subject') !== subjectId) {
      errors.push(`dist/courses/index.html: subject disclosure needs data-subject="${subjectId}".`);
    }
    if (attrValue(detail.attrs, 'data-collapsible') !== 'course-subject') {
      errors.push('dist/courses/index.html: subject disclosure needs data-collapsible="course-subject".');
    }
    const summary = detail.inner.match(/<summary\b[^>]*>([\s\S]*?)<\/summary>/i);
    const summaryText = summary ? decodeEntities(visibleText(summary[1])) : '';
    const subject = subjectViews[0]?.subject;
    if (subject && !summaryText.includes(subject.name)) {
      errors.push(`dist/courses/index.html: subject summary is missing "${subject.name}".`);
    }
    const courseCountText = `${subjectViews.length} ${subjectViews.length === 1 ? 'course' : 'courses'}`;
    if (!summaryText.includes(courseCountText)) {
      errors.push(`dist/courses/index.html: subject summary should show "${courseCountText}".`);
    }
    const notesText = `${noteCount} ${noteCount === 1 ? 'note' : 'notes'}`;
    if (!summaryText.includes(notesText)) {
      errors.push(`dist/courses/index.html: subject summary should show "${notesText}".`);
    }
    if (
      !new RegExp(
        `<h2\\b[^>]*\\bid="courses-subject-${escapeRegExp(subjectId)}"[^>]*>([\\s\\S]*?)</h2>`,
        'i',
      ).test(detail.inner)
    ) {
      errors.push(
        `dist/courses/index.html: subject "${subjectId}" should keep its h2 heading inside the summary.`,
      );
    }
    for (const view of subjectViews) {
      if (!detail.inner.includes(`data-course="${view.course.id}"`)) {
        errors.push(
          `dist/courses/index.html: subject disclosure "courses-${subjectId}" is missing course "${view.course.id}".`,
        );
      }
    }
  }
  if (!/\bkb-home-directory\b/.test(coursesPage) || !/\blocalStorage\b/.test(coursesPage)) {
    errors.push('dist/courses/index.html: missing lightweight localStorage persistence for the collapsible course groups.');
  }
  if (!/details\[data-persist-key\]/.test(coursesPage) || !/addEventListener\('toggle'/.test(coursesPage)) {
    errors.push('dist/courses/index.html: courses persistence script should restore and save details open state.');
  }
  const courseArticles = [
    ...mainHtml.matchAll(/<article\b([^>]*\bdata-course="([^"]+)"[^>]*)>([\s\S]*?)<\/article>/gi),
  ];
  const renderedCourseIds = courseArticles.map((match) => match[2]);
  const expectedCourseIds = courseDirectory.map((view) => view.course.id);
  if (renderedCourseIds.join('|') !== expectedCourseIds.join('|')) {
    errors.push(
      `dist/courses/index.html: course cards are [${renderedCourseIds.join(', ')}], expected [${expectedCourseIds.join(', ')}].`,
    );
  }
  for (const view of courseDirectory) {
    const article = courseArticles.find((match) => match[2] === view.course.id);
    if (!article) {
      errors.push(`dist/courses/index.html: missing course "${view.course.id}".`);
      continue;
    }
    const articleId = attrValue(article[1], 'id');
    if (articleId !== `course-${view.course.id}`) {
      errors.push(
        `dist/courses/index.html: course "${view.course.id}" article id is "${articleId}", expected "course-${view.course.id}".`,
      );
    }
    checkCourseActions(`dist/courses/index.html course ${view.course.id}`, article[3], view);
  }
  if (/\bNotes library\b/i.test(decodeEntities(visibleText(mainHtml)))) {
    errors.push('dist/courses/index.html: remove the redundant Notes library entry.');
  }
  const coursesHrefs = parseAnchors(mainHtml).map((anchor) => anchor.href);
  if (!coursesHrefs.includes(withBasePath('/subjects/'))) {
    errors.push(`dist/courses/index.html: missing link to "${withBasePath('/subjects/')}".`);
  }
  if (!coursesHrefs.some((href) => href && href.startsWith(withBasePath('/notes/graph/')))) {
    errors.push(`dist/courses/index.html: missing link to "${withBasePath('/notes/graph/')}".`);
  }
}

// ---------------------------------------------------------------------------
// 4. Course-scoped complete notes index (/courses/algebra-1-extended/notes/)
// ---------------------------------------------------------------------------
const courseNotesViews = courseDirectory.filter((view) => view.course.notesHref !== '/notes/');
for (const view of courseNotesViews) {
  const { course } = view;
  const relRoute = course.notesHref;
  const html = readPage(relRoute);
  const where = `dist${relRoute}index.html`;
  if (!html) {
    errors.push(`Missing built page: ${where} (${withBasePath(relRoute)}).`);
    continue;
  }
  commonPageChecks(relRoute, html, {
    title: `${course.title} Notes Index · KnowledgeBase`,
    h1: `${course.title} — Notes index`,
    activeCurrent: 'true',
    crumb: 'Courses',
  });
  const mainHtml = html.match(/<main\b[^>]*>([\s\S]*?)<\/main>/i)?.[1] || '';
  if (!/\bid="course-notes"/.test(mainHtml)) {
    errors.push(`${where}: missing #course-notes section.`);
  }
  const heading = mainHtml.match(/<h2\b[^>]*\bid="course-notes-title"[^>]*>([\s\S]*?)<\/h2>/i);
  if (!heading || visibleText(heading[1]) !== 'All course notes') {
    errors.push(`${where}: missing "All course notes" heading.`);
  }
  checkCourseNotesStages(where, mainHtml, view);
  const notePageAnchors = parseAnchors(mainHtml);
  const notePageHrefs = notePageAnchors.map((anchor) => anchor.href);
  for (const [label, target] of [['Study Map', course.studyMapHref]]) {
    if (target && !notePageHrefs.includes(withBasePath(target))) {
      errors.push(`${where}: missing ${label} link to "${withBasePath(target)}".`);
    }
  }
  if (course.graphHref) {
    const graphHref = withBasePath(course.graphHref);
    if (!notePageHrefs.includes(graphHref)) {
      errors.push(`${where}: missing course map graph link "${graphHref}".`);
    }
  }
  if (/\bNotes library\b/i.test(decodeEntities(visibleText(mainHtml)))) {
    errors.push(`${where}: remove the redundant Notes library entry.`);
  }
  const notePageText = decodeEntities(visibleText(mainHtml));
  if (!notePageText.includes(`${view.noteCount} notes`)) {
    errors.push(`${where}: missing the ${view.noteCount}-note count.`);
  }
  if (!notePageText.includes(`${view.stages.length} stages`)) {
    errors.push(`${where}: missing the ${view.stages.length}-stage count.`);
  }
  const allNoteLinks = notePageAnchors.filter(
    (anchor) => anchor.href && anchor.href.startsWith(withBasePath('/notes/')),
  );
  const expectedNoteLinks = view.notes
    .map((note) => withBasePath(note.href))
    .filter((href) => parseAnchors(mainHtml).some((anchor) => anchor.href === href));
  if (expectedNoteLinks.length !== view.notes.length) {
    errors.push(
      `${where}: expected links to all ${view.notes.length} canonical note pages, found ${expectedNoteLinks.length}.`,
    );
  }
}

// ---------------------------------------------------------------------------
// 5. Every target reachable from the catalog must exist (notes, graph, course)
// ---------------------------------------------------------------------------
const landingHtml = readPage('/courses/algebra-1-extended/');
if (!landingHtml) {
  errors.push('Missing built page: dist/courses/algebra-1-extended/index.html.');
} else if (!/\bid="study-map"/.test(landingHtml)) {
  errors.push('dist/courses/algebra-1-extended/index.html: missing #study-map fragment target.');
}
for (const stageSlug of ['stage-1', 'stage-2', 'stage-3', 'stage-4']) {
  if (!readPage(`/courses/algebra-1-extended/${stageSlug}/`)) {
    errors.push(`Missing built stage page: /courses/algebra-1-extended/${stageSlug}/.`);
  }
}
if (!readPage('/notes/')) {
  errors.push('Missing built notes search page: /notes/.');
}
if (!readPage('/notes/graph/')) {
  errors.push('Missing built all-notes graph page: /notes/graph/.');
}
for (const note of catalogNotes) {
  const noteHtml = readPage(note.href);
  if (!noteHtml) {
    errors.push(`Missing built note page: ${withBasePath(note.href)}.`);
  } else if (!/<h1\b/i.test(noteHtml)) {
    errors.push(`${withBasePath(note.href)}: note page should contain an h1.`);
  }
}

// ---------------------------------------------------------------------------
// 6. Theme and responsive safeguards from source scoped styles
// ---------------------------------------------------------------------------
const scopedStyleFiles = [
  'src/pages/index.astro',
  'src/pages/subjects/index.astro',
  'src/pages/courses/index.astro',
  'src/pages/courses/algebra-1-extended/notes.astro',
  'src/components/CatalogNoteList.astro',
  'src/components/SubjectDirectory.astro',
  'src/components/CourseDirectory.astro',
  'src/components/CourseEntry.astro',
];

const persistenceFile = join(root, 'src/components/DirectoryPersistence.astro');
if (!existsSync(persistenceFile)) {
  errors.push('Missing catalog source file: src/components/DirectoryPersistence.astro.');
}
for (const relativePath of scopedStyleFiles) {
  const file = join(root, relativePath);
  if (!existsSync(file)) {
    errors.push(`Missing catalog source file: ${relativePath}.`);
    continue;
  }
  const source = readFileSync(file, 'utf8');
  const style = source.match(/<style>([\s\S]*?)<\/style>/i)?.[1] || '';
  const rawColor = style.match(/#[0-9a-fA-F]{3,8}\b/);
  if (rawColor) {
    errors.push(
      `${relativePath}: scoped styles should use theme variables, found raw color "${rawColor[0]}".`,
    );
  }
}
const globalCssFile = join(root, 'src/styles/global.css');
if (existsSync(globalCssFile)) {
  const globalCss = readFileSync(globalCssFile, 'utf8');
  if (!/prefers-color-scheme:\s*dark/.test(globalCss)) {
    errors.push('src/styles/global.css: missing dark theme media query.');
  }
  if (!/--subject-color:\s*#3b5f8c/.test(globalCss) || !/--subject-color:\s*#80a1c9/.test(globalCss)) {
    errors.push('src/styles/global.css: missing light/dark Math subject colors.');
  }
}

let builtCss = '';
const assetsDir = join(distDir, '_astro');
if (existsSync(assetsDir)) {
  const files = readdirSync(assetsDir, { recursive: true }).map(String);
  for (const name of files) {
    if (name.endsWith('.css')) {
      builtCss += readFileSync(join(assetsDir, name), 'utf8');
    }
  }
}
// Astro inlines component-scoped CSS into page <style> blocks; include them.
if (existsSync(distDir)) {
  const walkHtml = (dir) => {
    for (const entry of readdirSync(dir, { withFileTypes: true })) {
      const full = join(dir, entry.name);
      if (entry.isDirectory()) walkHtml(full);
      else if (entry.isFile() && entry.name.endsWith('.html')) {
        const html = readFileSync(full, 'utf8');
        for (const match of html.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)) {
          builtCss += match[1];
        }
      }
    }
  };
  walkHtml(distDir);
}
if (!builtCss) {
  errors.push('No built CSS assets found in dist/_astro.');
} else {
  if (!/prefers-color-scheme:\s*dark/.test(builtCss)) {
    errors.push('Built CSS is missing the dark theme media query.');
  }
  for (const selector of [
    'home-directories',
    'catalog-note-list',
    'catalog-note-item',
    'subject-directory',
    'field-card',
    'nn-subject',
    'nn-field',
    'nn-course-subject',
    'nn-summary',
    'course-notes',
    'course-card',
    'stage-block',
    'quartz-graph-host',
  ]) {
    if (!builtCss.includes(selector)) {
      errors.push(`Built CSS is missing the "${selector}" scoped styles.`);
    }
  }
  for (const [label, pattern] of [
    ['mobile home-directories breakpoint', /@media[^{]*(?:max-width:\s*760px|width\s*<=\s*760px)/],
    ['44px subject disclosure target', /min-height:\s*44px/],
    ['40px link target', /min-height:\s*40px/],
  ]) {
    if (!pattern.test(builtCss)) {
      errors.push(`Built CSS is missing the ${label}.`);
    }
  }
}

if (errors.length > 0) {
  console.error(`Catalog validation failed with ${errors.length} ${errors.length === 1 ? 'problem' : 'problems'}:`);
  for (const error of errors) console.error(`  - ${error}`);
  process.exit(1);
}

console.log('Catalog validation passed.');
console.log(
  `  base "${base}": ${pagesChecked} catalog pages, ${linksChecked} internal links resolve; ${subjectDirectory.length} subject(s), ${courseDirectory.length} course(s), ${catalogNotes.length} notes in study order; notes search, graph, and all ${catalogNotes.length} canonical note pages exist`,
);
console.log(
  `  subject/field/course ids: ${catalog.subjects
    .flatMap((view) => view.fields.map((fieldView) => `${view.subject.id}/${fieldView.field.id}`))
    .join(', ')}; courses: ${catalog.courses.map((view) => view.course.id).join(', ')}`,
);

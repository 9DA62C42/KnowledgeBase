// SPDX-License-Identifier: MIT
// Obsidian-style wikilink parsing, resolution, and extraction.
// Supported forms: [[Note Title]], [[Note Title|alias]], [[Note Title#Heading]],
// [[Note Title#Heading|alias]], [[#Heading]], and the same with § before a heading.
// Links only resolve to real notes and section ids; unresolved links never become anchors.

import type { Note, NoteSection } from '../data/algebra-1e-notes/types.ts';
import { publishedNotes } from '../data/published-notes.ts';
import { toPlainText } from './notes-search.ts';

export interface ResolvedWikiLink {
  /** Full source text, including brackets. */
  raw: string;
  /** Text between the brackets. */
  inner: string;
  targetText: string;
  sectionText: string | null;
  alias: string | null;
  /** Visible link text. */
  label: string;
  /** Resolved note slug, or null when unresolved. */
  slug: string | null;
  sectionId: string | null;
  /** Root-relative href (or #fragment for same-note links), or null when unresolved. */
  href: string | null;
  resolved: boolean;
  sameNote: boolean;
  error?: string;
}

export type WikiSegment =
  | { type: 'text'; value: string }
  | { type: 'math'; value: string }
  | { type: 'wikilink'; value: string; inner: string };

export function normalizeWikiKey(value: string): string {
  return value
    .toLowerCase()
    .replace(/[_\-–—]+/g, ' ')
    .replace(/[^\p{L}\p{N}\s]/gu, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Split text into plain text, math segments (kept verbatim), and wikilinks. */
export function scanWikiSegments(text: string): WikiSegment[] {
  const segments: WikiSegment[] = [];
  let buffer = '';
  let index = 0;

  const flush = () => {
    if (buffer) {
      segments.push({ type: 'text', value: buffer });
      buffer = '';
    }
  };

  while (index < text.length) {
    if (text[index] === '\\' && text[index + 1] === '$') {
      buffer += '\\$';
      index += 2;
      continue;
    }
    if (text[index] === '$') {
      flush();
      const display = text[index + 1] === '$';
      const delimiter = display ? '$$' : '$';
      let end = index + delimiter.length;
      while (end < text.length) {
        if (text[end] === '\\') {
          end += 2;
          continue;
        }
        if (text.startsWith(delimiter, end)) {
          end += delimiter.length;
          break;
        }
        if (!display && text[end] === '\n') break;
        end += 1;
      }
      segments.push({ type: 'math', value: text.slice(index, end) });
      index = end;
      continue;
    }
    if (text.startsWith('[[', index)) {
      const close = text.indexOf(']]', index + 2);
      if (close > index + 2) {
        const inner = text.slice(index + 2, close);
        if (!inner.includes('$') && !inner.includes('\n') && !inner.includes('[[')) {
          flush();
          segments.push({ type: 'wikilink', value: text.slice(index, close + 2), inner });
          index = close + 2;
          continue;
        }
      }
    }
    buffer += text[index];
    index += 1;
  }
  flush();
  return segments;
}

export function extractWikiLinkInners(text: string): string[] {
  return scanWikiSegments(text)
    .filter((segment): segment is Extract<WikiSegment, { type: 'wikilink' }> => segment.type === 'wikilink')
    .map((segment) => segment.inner);
}

function findNote(targetText: string, notes: Note[]): Note | null {
  const trimmed = targetText.trim();
  if (!trimmed) return null;
  const lower = trimmed.toLowerCase();
  const key = normalizeWikiKey(trimmed);
  return (
    notes.find((note) => note.slug === lower || note.slug === trimmed) ??
    notes.find((note) => note.title === trimmed) ??
    notes.find((note) => normalizeWikiKey(note.title) === key) ??
    null
  );
}

function sectionKeys(section: NoteSection): string[] {
  const heading = toPlainText(section.heading);
  const withoutNumber = heading.replace(/^\d+(?:\.\d+)*\s+/, '');
  return [
    section.id,
    normalizeWikiKey(section.id),
    normalizeWikiKey(heading),
    normalizeWikiKey(withoutNumber),
  ];
}

function findSection(sectionText: string, note: Note): NoteSection | null {
  const trimmed = sectionText.trim();
  if (!trimmed) return null;
  const key = normalizeWikiKey(trimmed);
  const kebab = trimmed.toLowerCase().replace(/\s+/g, '-');
  for (const section of note.sections) {
    const keys = sectionKeys(section);
    if (keys.includes(key) || section.id === kebab || section.id === trimmed) return section;
  }
  return null;
}

export function resolveWikiLink(
  inner: string,
  currentSlug: string,
  notes: Note[] = publishedNotes,
): ResolvedWikiLink {
  const raw = `[[${inner}]]`;
  const pipeIndex = inner.indexOf('|');
  const leftRaw = pipeIndex >= 0 ? inner.slice(0, pipeIndex) : inner;
  const aliasRaw = pipeIndex >= 0 ? inner.slice(pipeIndex + 1).trim() : null;
  const alias = aliasRaw ? aliasRaw : null;
  const headingIndex = leftRaw.search(/[#§]/);
  const targetText = (headingIndex >= 0 ? leftRaw.slice(0, headingIndex) : leftRaw).trim();
  const sectionText =
    headingIndex >= 0 ? leftRaw.slice(headingIndex + 1).trim() || null : null;
  const sameNote = targetText.length === 0;
  const resolvedNote = sameNote
    ? notes.find((note) => note.slug === currentSlug) ?? null
    : findNote(targetText, notes);

  if (!resolvedNote) {
    return {
      raw,
      inner,
      targetText,
      sectionText,
      alias,
      label: alias ?? (targetText || inner),
      slug: null,
      sectionId: null,
      href: null,
      resolved: false,
      sameNote,
      error: `Unknown note target "${targetText || '(empty)'}"`,
    };
  }

  if (sectionText) {
    const section = findSection(sectionText, resolvedNote);
    if (!section) {
      return {
        raw,
        inner,
        targetText,
        sectionText,
        alias,
        label: alias ?? (targetText ? `${resolvedNote.title} § ${sectionText}` : sectionText),
        slug: resolvedNote.slug,
        sectionId: null,
        href: null,
        resolved: false,
        sameNote,
        error: `Unknown section "${sectionText}" in note "${resolvedNote.slug}"`,
      };
    }
    const headingPlain = toPlainText(section.heading);
    return {
      raw,
      inner,
      targetText,
      sectionText,
      alias,
      label: alias ?? (sameNote ? headingPlain : `${resolvedNote.title} § ${headingPlain}`),
      slug: resolvedNote.slug,
      sectionId: section.id,
      href: sameNote ? `#${section.id}` : `/notes/${resolvedNote.slug}/#${section.id}`,
      resolved: true,
      sameNote,
    };
  }

  if (sameNote) {
    return {
      raw,
      inner,
      targetText,
      sectionText,
      alias,
      label: alias ?? currentSlug,
      slug: resolvedNote.slug,
      sectionId: null,
      href: null,
      resolved: false,
      sameNote,
      error: 'Same-note wikilinks need a #heading target',
    };
  }

  return {
    raw,
    inner,
    targetText,
    sectionText,
    alias,
    label: alias ?? resolvedNote.title,
    slug: resolvedNote.slug,
    sectionId: null,
    href: `/notes/${resolvedNote.slug}/`,
    resolved: true,
    sameNote,
  };
}

export interface WikiLinkOccurrence {
  inner: string;
  where: string;
  link: ResolvedWikiLink;
}

/** All wikilink occurrences in the renderable note content, with their location. */
export function collectNoteWikiEntries(note: Note): WikiLinkOccurrence[] {
  const entries: WikiLinkOccurrence[] = [];
  const visit = (text: string | undefined, where: string) => {
    if (!text) return;
    for (const inner of extractWikiLinkInners(text)) {
      entries.push({ inner, where, link: resolveWikiLink(inner, note.slug) });
    }
  };
  const visitList = (values: string[] | undefined, where: string) => {
    for (const [index, value] of (values ?? []).entries()) visit(value, `${where}[${index}]`);
  };

  for (const [sectionIndex, section] of note.sections.entries()) {
    const sw = `sections[${sectionIndex}]`;
    visit(section.heading, `${sw}.heading`);
    for (const [blockIndex, block] of section.blocks.entries()) {
      const bw = `${sw}.blocks[${blockIndex}]`;
      if (block.kind === 'paragraph') visit(block.text, `${bw}.text`);
      else if (block.kind === 'definition') {
        visit(block.title, `${bw}.title`);
        visitList(block.body, `${bw}.body`);
      } else if (block.kind === 'theorem') {
        visit(block.title, `${bw}.title`);
        visitList(block.body, `${bw}.body`);
        visitList(block.proof, `${bw}.proof`);
      } else if (block.kind === 'example') {
        visit(block.title, `${bw}.title`);
        visitList(block.body, `${bw}.body`);
        visitList(block.solution, `${bw}.solution`);
      } else if (block.kind === 'remark') {
        visit(block.title, `${bw}.title`);
        visitList(block.body, `${bw}.body`);
      } else if (block.kind === 'list') {
        visitList(block.items, `${bw}.items`);
      }
    }
  }
  for (const [index, exercise] of note.practice.entries()) {
    visit(exercise.prompt, `practice[${index}].prompt`);
    visit(exercise.hint, `practice[${index}].hint`);
    visit(exercise.answer, `practice[${index}].answer`);
  }
  for (const [index, item] of note.takeaways.entries()) visit(item, `takeaways[${index}]`);
  return entries;
}

/** Distinct other notes linked from the body of this note (root-relative targets). */
export function collectInlineTargets(note: Note, notes: Note[] = publishedNotes): string[] {
  const targets: string[] = [];
  for (const entry of collectNoteWikiEntries(note)) {
    const link = resolveWikiLink(entry.inner, note.slug, notes);
    if (!link.resolved || !link.slug || link.slug === note.slug) continue;
    if (!targets.includes(link.slug)) targets.push(link.slug);
  }
  return targets;
}

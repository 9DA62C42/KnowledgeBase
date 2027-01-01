// SPDX-License-Identifier: MIT
// Shared helpers for the Algebra 1/Extended notes routes and navigation.

import { noteStages } from '../data/algebra-1e-notes/index.ts';
import type { Note, NoteStageNumber } from '../data/algebra-1e-notes/types.ts';
import { publishedNoteBySlug, publishedNotes } from '../data/published-notes.ts';
import { notePlainText, toPlainText } from './notes-search.ts';
import { collectInlineTargets, collectNoteWikiEntries } from './wikilinks.ts';

export const NOTES_ROUTE = '/notes/';
export const NOTES_GRAPH_ROUTE = '/notes/graph/';
export const NOTES_SEARCH_INDEX_ROUTE = '/notes/search-index.json';
export const NOTES_GRAPH_INDEX_ROUTE = '/notes/graph-index.json';
export const COURSE_ROUTE = '/courses/algebra-1-extended/';

/** All published notes across the site (single source for graph, search, notes). */
export const notes = publishedNotes;
export const stages = noteStages;

export function getNote(slug: string): Note | undefined {
  return publishedNoteBySlug[slug];
}

export function noteHref(slug: string): string {
  return `/notes/${slug}/`;
}

export function stageHref(stageNumber: NoteStageNumber | number): string {
  return `/courses/algebra-1-extended/stage-${stageNumber}/`;
}

export function notesForStage(stageNumber: NoteStageNumber | number): Note[] {
  return notes.filter((note) => note.stage === stageNumber);
}

export function stageTitle(stageNumber: NoteStageNumber | number): string {
  return stages.find((stage) => stage.number === stageNumber)?.focus ?? `Stage ${stageNumber}`;
}

export function stageGraphLabel(stageNumber: NoteStageNumber | number): string {
  return stages.find((stage) => stage.number === stageNumber)?.graphLabel ?? `Stage ${stageNumber}`;
}

/** Approximate silent reading time in minutes (about 190 words per minute). */
export function readingMinutes(note: Note): number {
  const words = notePlainText(note).split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 190));
}

/** Word count of the prose (plain-text approximation used for metadata and checks). */
export function noteWordCount(note: Note): number {
  return notePlainText(note).split(/\s+/).filter(Boolean).length;
}

export function noteSummaryText(note: Note): string {
  return toPlainText(note.summary);
}

/** Every note-linking relationship in both directions, grouped for reading. */
export interface NoteConnections {
  prerequisites: Note[];
  /** Notes that list the current note as a prerequisite. */
  unlocks: Note[];
  seeAlso: Note[];
  /** Notes that list the current note under See Also. */
  referencedBy: Note[];
}

export interface NoteBacklink {
  note: Note;
  sectionId: string | null;
  sectionHeading: string | null;
  where: string;
}

/**
 * Section-level backlinks from other notes that mention this note via inline
 * [[wikilinks]], deduplicated per source note and section in study order.
 */
export function getBacklinkMentions(slug: string): NoteBacklink[] {
  if (!publishedNoteBySlug[slug]) return [];
  const mentions: NoteBacklink[] = [];
  const seen = new Set<string>();
  const orderedNotes = [...notes].sort(
    (a, b) => a.order - b.order || a.slug.localeCompare(b.slug),
  );

  for (const candidate of orderedNotes) {
    if (candidate.slug === slug) continue;
    for (const entry of collectNoteWikiEntries(candidate)) {
      if (!entry.link.resolved || entry.link.slug !== slug) continue;
      let sectionId: string | null = null;
      let sectionHeading: string | null = null;
      const sectionMatch = entry.where.match(/^sections\[(\d+)\]/);
      if (sectionMatch) {
        const section = candidate.sections[Number(sectionMatch[1])];
        if (section) {
          sectionId = section.id;
          sectionHeading = toPlainText(section.heading);
        }
      } else if (entry.where.startsWith('practice[')) {
        sectionId = 'practice';
        sectionHeading = 'Practice';
      } else if (entry.where.startsWith('takeaways[')) {
        sectionId = 'takeaways';
        sectionHeading = 'Key takeaways';
      }
      const key = `${candidate.slug}#${sectionId ?? ''}`;
      if (seen.has(key)) continue;
      seen.add(key);
      mentions.push({ note: candidate, sectionId, sectionHeading, where: entry.where });
    }
  }
  return mentions;
}

/**
 * Every note joined to this note by a See Also relationship, whether listed in
 * metadata or created by an inline [[wikilink]] in either note's body, excluding
 * pairs that are already connected by a prerequisite in either direction.
 * Matches the See Also edges in the knowledge graph.
 */
export function getSeeAlsoNeighbours(slug: string): Note[] {
  const note = publishedNoteBySlug[slug];
  if (!note) return [];
  const unlocks = notes.filter((candidate) => candidate.prerequisites.includes(slug));
  const prerequisitePartners = new Set([
    ...note.prerequisites,
    ...unlocks.map((candidate) => candidate.slug),
  ]);
  const ordered: string[] = [];
  const add = (target: string) => {
    if (!target || target === slug || prerequisitePartners.has(target) || ordered.includes(target)) return;
    if (publishedNoteBySlug[target]) ordered.push(target);
  };

  for (const target of note.seeAlso) add(target);
  for (const candidate of notes) {
    if (candidate.seeAlso.includes(slug)) add(candidate.slug);
  }
  for (const target of collectInlineTargets(note)) add(target);
  for (const candidate of notes) {
    if (candidate.slug !== slug && collectInlineTargets(candidate).includes(slug)) add(candidate.slug);
  }
  return ordered.map((target) => publishedNoteBySlug[target]);
}

/** See Also neighbours that are not already related by a prerequisite in either direction. */
export function effectiveSeeAlso(note: Note): Note[] {
  return getSeeAlsoNeighbours(note.slug);
}

export function getConnections(slug: string): NoteConnections {
  const note = publishedNoteBySlug[slug];
  const resolve = (slugs: string[]) =>
    slugs
      .map((target) => publishedNoteBySlug[target])
      .filter((target): target is Note => Boolean(target));

  if (!note) {
    return { prerequisites: [], unlocks: [], seeAlso: [], referencedBy: [] };
  }

  const unlocks = notes.filter((candidate) => candidate.prerequisites.includes(slug));
  return {
    prerequisites: resolve(note.prerequisites),
    unlocks,
    seeAlso: effectiveSeeAlso(note),
    // See Also neighbours now include reverse metadata and inline mentions.
    referencedBy: [],
  };
}

export const NOTE_SOURCE_STATEMENT =
  'Original KnowledgeBase study note, independently written for this guide. Scope and conventions follow the Algebra 1E 15-topic Study Map and the local Algebra 1/Extended lecture material (Xiangjun Liu, CC BY-SA 4.0). All explanations, worked examples, exercises, and diagrams are original, and the mathematics was independently reviewed. No third-party text, exercises, slides, or figures are reproduced.';

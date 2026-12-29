// SPDX-License-Identifier: CC-BY-NC-SA-4.0
// Original content schema for the Algebra 1/Extended study notes.

export type NoteStageNumber = 1 | 2 | 3 | 4;

export type NoteStageSlug = 'stage-1' | 'stage-2' | 'stage-3' | 'stage-4';

/** A plain paragraph block. May contain inline `$...$` and display `$$...$$` math. */
export interface NoteParagraphBlock {
  kind: 'paragraph';
  text: string;
}

/** A highlighted definition. Each body string is rendered with paragraph + display math support. */
export interface NoteDefinitionBlock {
  kind: 'definition';
  title: string;
  body: string[];
}

/** A theorem or proposition with an optional proof shown as a nested proof block. */
export interface NoteTheoremBlock {
  kind: 'theorem';
  title: string;
  body: string[];
  proof?: string[];
}

/** A worked example. The solution is always visible on the page. */
export interface NoteExampleBlock {
  kind: 'example';
  title: string;
  body: string[];
  solution?: string[];
}

/** A short remark or warning. */
export interface NoteRemarkBlock {
  kind: 'remark';
  title?: string;
  body: string[];
}

/** A list whose items contain inline `$...$` math only (no display `$$...$$`). */
export interface NoteListBlock {
  kind: 'list';
  ordered?: boolean;
  items: string[];
}

export type NoteBlock =
  | NoteParagraphBlock
  | NoteDefinitionBlock
  | NoteTheoremBlock
  | NoteExampleBlock
  | NoteRemarkBlock
  | NoteListBlock;

export interface NoteSection {
  /** Stable kebab-case anchor id, unique within the note. */
  id: string;
  /** Section heading; inline `$...$` math is allowed. */
  heading: string;
  blocks: NoteBlock[];
}

export interface NoteExercise {
  prompt: string;
  hint?: string;
  /** Full worked answer shown inside a collapsible "Show answer" element. */
  answer: string;
}

export interface Note {
  /** URL slug under /notes/; kebab-case and unique. */
  slug: string;
  /** Study order 1..15. */
  order: number;
  /** Unit 1..4. */
  stage: NoteStageNumber;
  title: string;
  /** One or two sentences for cards and meta descriptions; inline math is allowed. */
  summary: string;
  /** Lowercase search terms and topic labels (no markup). */
  keywords: string[];
  /** Slugs of notes that should be studied first. */
  prerequisites: string[];
  /** Slugs of related notes worth reading next. */
  seeAlso: string[];
  sections: NoteSection[];
  practice: NoteExercise[];
  takeaways: string[];
}

export interface NoteStage {
  number: NoteStageNumber;
  slug: NoteStageSlug;
  /** Short label used on graph nodes and stage chips. */
  graphLabel: string;
  /** Short unit label used with the stage title. */
  focus: string;
}

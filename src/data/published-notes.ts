// SPDX-License-Identifier: CC-BY-NC-SA-4.0
// Site-wide published notes registry, in study order. The all-notes Quartz
// graph, graph/search index endpoints, notes search page, and note routes read
// this list so the site-wide graph is never bound to a single course. Currently
// Algebra 1/Extended is the only published course; add further published notes
// to the registry when another course is added.

import { algebra1eNotes, noteBySlug } from './algebra-1e-notes/index.ts';
import type { Note } from './algebra-1e-notes/types.ts';

export const publishedNotes: Note[] = algebra1eNotes;
export const publishedNoteBySlug: Record<string, Note> = noteBySlug;

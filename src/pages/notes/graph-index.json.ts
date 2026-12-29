// SPDX-License-Identifier: MIT
import type { APIRoute } from 'astro';
import { publishedNotes } from '../../data/published-notes.ts';
import { buildQuartzNoteGraph } from '../../lib/notes-graph';

export const GET: APIRoute = () => {
  const body = JSON.stringify(buildQuartzNoteGraph(publishedNotes).index);
  return new Response(body, {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=0, must-revalidate',
    },
  });
};

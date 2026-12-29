// SPDX-License-Identifier: MIT
import type { APIRoute } from 'astro';
import { publishedNotes } from '../../data/published-notes.ts';
import { buildSearchIndex } from '../../lib/notes-search';

export const GET: APIRoute = () => {
  const body = JSON.stringify(buildSearchIndex(publishedNotes));
  return new Response(body, {
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'public, max-age=0, must-revalidate',
    },
  });
};

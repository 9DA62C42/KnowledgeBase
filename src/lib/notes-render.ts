// SPDX-License-Identifier: MIT
// Render note prose with build-time KaTeX math and Obsidian-style wikilinks.
// Wikilink placeholders are substituted after KaTeX renders, so math segments
// stay untouched and links only become anchors when they resolve to real notes.

import { renderMathInline, renderMathText } from './math';
import { getNote } from './notes';
import { toPlainText } from './notes-search';
import { withBase } from './site';
import { resolveWikiLink, scanWikiSegments } from './wikilinks';

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function anchorFor(inner: string, currentSlug: string): string {
  const link = resolveWikiLink(inner, currentSlug);
  if (!link.resolved || !link.href) {
    return `<span class="wikilink wikilink--unresolved" title="${escapeHtml(link.error ?? 'Unresolved note link')}">${escapeHtml(link.raw)}</span>`;
  }
  const href = link.href.startsWith('/') ? withBase(link.href) : link.href;
  const targetNote = link.slug ? getNote(link.slug) : undefined;
  let titleAttr = '';
  if (targetNote) {
    const targetSection = link.sectionId
      ? targetNote.sections.find((section) => section.id === link.sectionId)
      : undefined;
    const titleText = targetSection
      ? `${targetNote.title} § ${toPlainText(targetSection.heading)}`
      : `${targetNote.title} (Note ${targetNote.order})`;
    titleAttr = `title="${escapeHtml(titleText)}"`;
  }
  const targetAttrs = [
    `data-wikilink-target="${escapeHtml(link.slug ?? '')}"`,
    link.sectionId ? `data-wikilink-section="${escapeHtml(link.sectionId)}"` : '',
    titleAttr,
  ]
    .filter(Boolean)
    .join(' ');
  return `<a class="wikilink" href="${escapeHtml(href)}" ${targetAttrs}>${escapeHtml(link.label)}</a>`;
}

function substitute(text: string, currentSlug: string): { prepared: string; replacements: Map<string, string> } {
  const pieces: string[] = [];
  const replacements = new Map<string, string>();
  let counter = 0;
  for (const segment of scanWikiSegments(text)) {
    if (segment.type === 'wikilink') {
      let token = `KBWIKILINKTOKEN${counter}END`;
      while (text.includes(token)) token = `KBWIKILINKTOKEN${counter}XEND`;
      replacements.set(token, anchorFor(segment.inner, currentSlug));
      pieces.push(token);
      counter += 1;
    } else {
      pieces.push(segment.value);
    }
  }
  return { prepared: pieces.join(''), replacements };
}

function applyReplacements(html: string, replacements: Map<string, string>): string {
  let output = html;
  for (const [token, anchor] of replacements) {
    output = output.split(token).join(anchor);
  }
  return output;
}

/** Render note prose with paragraphs, display math, inline math, and wikilinks. */
export function renderNoteText(text: string, currentSlug: string): string {
  const { prepared, replacements } = substitute(text, currentSlug);
  return applyReplacements(renderMathText(prepared), replacements);
}

/** Render a single inline note string with inline math and wikilinks. */
export function renderNoteInline(text: string, currentSlug: string): string {
  const { prepared, replacements } = substitute(text, currentSlug);
  return applyReplacements(renderMathInline(prepared), replacements);
}

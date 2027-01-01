// SPDX-License-Identifier: MIT
// Build-time plain-text extraction and search index for the Algebra 1/Extended
// notes. The browser search reads the JSON produced from these functions.

import type { Note, NoteBlock } from '../data/algebra-1e-notes/types.ts';

export interface NoteSearchSection {
  id: string;
  heading: string;
}

export interface NoteSearchEntry {
  slug: string;
  title: string;
  stage: number;
  order: number;
  summary: string;
  keywords: string[];
  headings: string[];
  sections: NoteSearchSection[];
  text: string;
  /** Prose-only plain text (math removed) used for readable search snippets. */
  snippetText: string;
}

const STOP_TEX_COMMANDS = new Set([
  'left',
  'right',
  'big',
  'Big',
  'bigl',
  'bigr',
  'Bigl',
  'Bigr',
  'bigg',
  'Bigg',
  'biggl',
  'biggr',
  'Biggl',
  'Biggr',
  'displaystyle',
  'textstyle',
  'scriptstyle',
  'limits',
  'nolimits',
  'quad',
  'qquad',
  'begin',
  'end',
  'hline',
]);

const TEXT_COMMANDS = new Set([
  'operatorname',
  'mathrm',
  'mathbf',
  'mathbb',
  'mathcal',
  'mathsf',
  'mathit',
  'text',
  'textbf',
  'textit',
  'textrm',
  'boldsymbol',
  'vec',
  'hat',
  'bar',
  'overline',
  'underline',
  'boxed',
  'sqrt',
  'frac',
  'dfrac',
  'tfrac',
]);

/** Convert a TeX fragment into rough plain words for indexing and snippets. */
export function texToPlain(tex: string): string {
  let text = tex;

  // Unwrap \text{...} and similar wrapper commands (keep their words).
  text = text.replace(/\\([A-Za-z]+)\s*\{([^{}]*)\}/g, (match, command: string, inner: string) => {
    if (TEXT_COMMANDS.has(command)) return ` ${inner} `;
    return match;
  });
  // Remaining environments and visual spacing commands.
  text = text.replace(/\\begin\s*\{[^{}]*\}/g, ' ').replace(/\\end\s*\{[^{}]*\}/g, ' ');
  text = text.replace(/\\\\(?:\[[^\]]*\])?/g, ' ');
  text = text.replace(/\\([A-Za-z]+)/g, (match, command: string) => {
    if (STOP_TEX_COMMANDS.has(command)) return ' ';
    // Keep command names such as lambda, det, ker, oplus as searchable words.
    return ` ${command} `;
  });
  text = text.replace(/\\[,;:! ]/g, ' ');
  text = text.replace(/[{}^_&$~]/g, ' ');
  text = text.replace(/[|]/g, ' ');
  return text.replace(/\s+/g, ' ').trim();
}

function convertPlainText(input: string, includeMath: boolean): string {
  let output = '';
  let index = 0;
  while (index < input.length) {
    if (input.startsWith('[[', index)) {
      const close = input.indexOf(']]', index + 2);
      if (close > index + 2) {
        const inner = input.slice(index + 2, close);
        if (!inner.includes('$') && !inner.includes('\n')) {
          const pipe = inner.indexOf('|');
          let label = '';
          if (pipe >= 0) {
            label = inner.slice(pipe + 1);
          } else {
            const headingIndex = inner.search(/[#§]/);
            const target = headingIndex >= 0 ? inner.slice(0, headingIndex) : inner;
            const section = headingIndex >= 0 ? inner.slice(headingIndex + 1) : '';
            label = target ? (section ? `${target} § ${section}` : target) : section;
          }
          output += ` ${label.replace(/[_\-–—]+/g, ' ')} `;
          index = close + 2;
          continue;
        }
      }
    }
    if (input[index] === '$') {
      const display = input[index + 1] === '$';
      const delimiter = display ? '$$' : '$';
      const start = index + delimiter.length;
      let end = start;
      let closed = false;
      while (end < input.length) {
        if (input[end] === '\\') {
          end += 2;
          continue;
        }
        if (input.startsWith(delimiter, end)) {
          closed = true;
          break;
        }
        end += 1;
      }
      if (!closed) {
        output += ` ${input.slice(index)} `;
        break;
      }
      if (includeMath) output += ` ${texToPlain(input.slice(start, end))} `;
      else output += ' ';
      index = end + delimiter.length;
    } else {
      output += input[index];
      index += 1;
    }
  }
  return output.replace(/\s+/g, ' ').trim();
}

/** Strip math delimiters and markup from a prose string with `$...$` / `$$...$$`. */
export function toPlainText(input: string): string {
  return convertPlainText(input, true);
}

/** Prose-only plain text with math expressions omitted (for readable snippets). */
export function toReadableText(input: string): string {
  return convertPlainText(input, false);
}

export function blockPlainText(block: NoteBlock): string {
  switch (block.kind) {
    case 'paragraph':
      return toPlainText(block.text);
    case 'definition':
    case 'remark':
      return [toPlainText(block.title ?? ''), ...block.body.map(toPlainText)]
        .filter(Boolean)
        .join(' ');
    case 'theorem':
      return [toPlainText(block.title), ...block.body.map(toPlainText), ...(block.proof ?? []).map(toPlainText)]
        .filter(Boolean)
        .join(' ');
    case 'example':
      return [
        toPlainText(block.title),
        ...block.body.map(toPlainText),
        ...(block.solution ?? []).map(toPlainText),
      ]
        .filter(Boolean)
        .join(' ');
    case 'list':
      return block.items.map(toPlainText).join(' ');
    default:
      return '';
  }
}

export function noteHeadings(note: Note): string[] {
  const headings: string[] = [];
  for (const section of note.sections) {
    headings.push(toPlainText(section.heading));
    for (const block of section.blocks) {
      if (block.kind !== 'paragraph' && block.kind !== 'list' && block.title) {
        headings.push(toPlainText(block.title));
      }
    }
  }
  return headings.filter(Boolean);
}

function blockReadableText(block: NoteBlock): string {
  switch (block.kind) {
    case 'paragraph':
      return toReadableText(block.text);
    case 'definition':
    case 'remark':
      return [toReadableText(block.title ?? ''), ...block.body.map(toReadableText)]
        .filter(Boolean)
        .join(' ');
    case 'theorem':
      return [
        toReadableText(block.title),
        ...block.body.map(toReadableText),
        ...(block.proof ?? []).map(toReadableText),
      ]
        .filter(Boolean)
        .join(' ');
    case 'example':
      return [
        toReadableText(block.title),
        ...block.body.map(toReadableText),
        ...(block.solution ?? []).map(toReadableText),
      ]
        .filter(Boolean)
        .join(' ');
    case 'list':
      return block.items.map(toReadableText).join(' ');
    default:
      return '';
  }
}

export function notePlainText(note: Note): string {
  const parts: string[] = [note.title, toPlainText(note.summary), ...note.keywords];
  for (const section of note.sections) {
    parts.push(toPlainText(section.heading));
    for (const block of section.blocks) {
      parts.push(blockPlainText(block));
    }
  }
  for (const exercise of note.practice) {
    parts.push(toPlainText(exercise.prompt));
    parts.push(toPlainText(exercise.answer));
  }
  parts.push(...note.takeaways.map(toPlainText));
  return parts.filter(Boolean).join(' ').replace(/\s+/g, ' ').trim();
}

/** Prose-only text for readable search snippets (math expressions are omitted). */
export function noteSnippetText(note: Note): string {
  const parts: string[] = [
    note.title,
    toReadableText(note.summary),
    ...note.keywords,
  ];
  for (const section of note.sections) {
    parts.push(toReadableText(section.heading));
    for (const block of section.blocks) {
      parts.push(blockReadableText(block));
    }
  }
  for (const exercise of note.practice) {
    parts.push(toReadableText(exercise.prompt));
    parts.push(toReadableText(exercise.answer));
  }
  parts.push(...note.takeaways.map(toReadableText));
  return parts.filter(Boolean).join(' ').replace(/\s+/g, ' ').trim();
}

export function buildSearchIndex(notes: Note[]): NoteSearchEntry[] {
  return [...notes]
    .sort((a, b) => a.order - b.order)
    .map((note) => ({
      slug: note.slug,
      title: note.title,
      stage: note.stage,
      order: note.order,
      summary: toPlainText(note.summary),
      keywords: [...note.keywords],
      headings: noteHeadings(note),
      sections: note.sections.map((section) => ({
        id: section.id,
        heading: toPlainText(section.heading),
      })),
      text: notePlainText(note),
      snippetText: noteSnippetText(note),
    }));
}

export interface SearchResult {
  entry: NoteSearchEntry;
  score: number;
  matchedHeadings: string[];
}

/** Reference search implementation used by tests; the page script follows the same rules. */
export function searchIndex(index: NoteSearchEntry[], rawQuery: string): SearchResult[] {
  const query = rawQuery.trim().toLowerCase().replace(/\s+/g, ' ');
  if (!query) {
    return index.map((entry) => ({ entry, score: 0, matchedHeadings: [] }));
  }
  const tokens = query.split(' ').filter(Boolean);
  const results: SearchResult[] = [];

  for (const entry of index) {
    const title = entry.title.toLowerCase();
    const keywords = entry.keywords.map((keyword) => keyword.toLowerCase());
    const headings = entry.headings.map((heading) => heading.toLowerCase());
    const summary = entry.summary.toLowerCase();
    const text = entry.text.toLowerCase();
    const keywordText = keywords.join(' ');
    const headingText = headings.join(' ');
    const haystack = `${title} ${keywordText} ${headingText} ${summary} ${text}`;

    if (!tokens.every((token) => haystack.includes(token))) continue;

    let score = 0;
    for (const token of tokens) {
      if (title.includes(token)) score += 14;
      if (keywordText.includes(token)) score += 9;
      if (headingText.includes(token)) score += 5;
      if (summary.includes(token)) score += 3;
      if (text.includes(token)) score += 1;
    }
    if (title.includes(query)) score += 18;
    if (keywordText.includes(query)) score += 10;
    if (headingText.includes(query)) score += 6;
    if (summary.includes(query)) score += 4;

    const matchedHeadings = entry.headings.filter((heading) =>
      tokens.some((token) => heading.toLowerCase().includes(token)),
    );
    results.push({ entry, score, matchedHeadings });
  }

  return results.sort((a, b) => b.score - a.score || a.entry.order - b.entry.order);
}

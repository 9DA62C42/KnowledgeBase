import katex from 'katex';

/**
 * Math conventions follow the original KnowledgeBase vault:
 * - inline math uses single dollar delimiters: $...$
 * - display math uses $$...$$ on its own line (or a $$ ... $$ block)
 * - \vv is the shared vector macro from the vault math preamble
 */
export const mathMacros: Record<string, string> = {
  '\\vv': '\\mathbf{v}',
};

export interface TexRenderOptions {
  displayMode?: boolean;
}

/** Render a single TeX expression to accessible KaTeX HTML + MathML. */
export function renderTex(tex: string, options: TexRenderOptions = {}): string {
  return katex.renderToString(tex.trim(), {
    displayMode: options.displayMode ?? false,
    throwOnError: true,
    strict: 'ignore',
    trust: false,
    output: 'htmlAndMathml',
    macros: { ...mathMacros },
  });
}

function escapeHtml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&#39;');
}

function renderInlineSegment(text: string): string {
  let output = '';
  let index = 0;
  let plainStart = 0;

  const flushPlain = (end: number) => {
    if (end > plainStart) {
      output += escapeHtml(text.slice(plainStart, end));
    }
  };

  while (index < text.length) {
    if (text[index] === '\\' && text[index + 1] === '$') {
      // Literal dollar sign.
      flushPlain(index);
      output += '$';
      index += 2;
      plainStart = index;
      continue;
    }

    if (text[index] === '$') {
      if (text[index + 1] === '$') {
        throw new Error(`Display math must be on its own line: ${text.slice(index, index + 60)}`);
      }
      const start = index + 1;
      let end = start;
      let found = false;
      while (end < text.length) {
        if (text[end] === '\\') {
          end += 2;
          continue;
        }
        if (text[end] === '$') {
          if (text[end + 1] === '$') {
            throw new Error(`Unexpected $$ inside a paragraph: ${text.slice(index, end + 20)}`);
          }
          found = true;
          break;
        }
        if (text[end] === '\n') break;
        end += 1;
      }
      if (!found) {
        throw new Error(`Unmatched inline math delimiter: ${text.slice(index, index + 60)}`);
      }
      flushPlain(index);
      const tex = text.slice(start, end);
      if (!tex.trim()) throw new Error('Empty inline math expression.');
      output += `<span class="math-inline">${renderTex(tex)}</span>`;
      index = end + 1;
      plainStart = index;
      continue;
    }

    index += 1;
  }

  flushPlain(text.length);
  return output;
}

/** Render text containing inline $...$ math only (no paragraph wrappers). */
export function renderMathInline(text: string): string {
  return renderInlineSegment(text.replace(/\s*\n\s*/g, ' ').trim());
}

/**
 * Render a block of text using inline $...$ and display $$...$$ math.
 * Blank lines separate paragraphs; display math blocks must sit on their own lines.
 */
export function renderMathText(text: string): string {
  const lines = text.replace(/\r\n?/g, '\n').split('\n');
  const output: string[] = [];
  let paragraph: string[] = [];

  const flushParagraph = () => {
    if (paragraph.length === 0) return;
    const joined = paragraph.join(' ').replace(/\s+/g, ' ').trim();
    paragraph = [];
    if (!joined) return;
    output.push(`<p>${renderInlineSegment(joined)}</p>`);
  };

  let index = 0;
  while (index < lines.length) {
    const line = lines[index];
    const trimmed = line.trim();

    if (!trimmed) {
      flushParagraph();
      index += 1;
      continue;
    }

    if (trimmed.startsWith('$$')) {
      flushParagraph();
      const rest = trimmed.slice(2);
      let tex = '';
      let closed = false;

      if (rest.endsWith('$$') && rest.length >= 2) {
        tex = rest.slice(0, -2);
        closed = true;
        index += 1;
      } else {
        const parts: string[] = [];
        if (rest) parts.push(rest);
        index += 1;
        while (index < lines.length) {
          const current = lines[index];
          const currentTrimmed = current.trim();
          index += 1;
          if (currentTrimmed.endsWith('$$')) {
            const before = currentTrimmed.slice(0, -2);
            if (before) parts.push(before);
            closed = true;
            break;
          }
          parts.push(current);
        }
        tex = parts.join('\n');
      }

      if (!closed) throw new Error(`Unclosed display math block: ${text.slice(0, 80)}`);
      if (!tex.trim()) throw new Error('Empty display math expression.');
      output.push(
        `<div class="math-display" role="region" aria-label="Equation" tabindex="0">${renderTex(tex, { displayMode: true })}</div>`,
      );
      continue;
    }

    paragraph.push(line);
    index += 1;
  }

  flushParagraph();
  return output.join('\n');
}

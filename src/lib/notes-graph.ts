// SPDX-License-Identifier: MIT
// Build-time graph models and deterministic layouts for the site's graphs.
// The course map graph derives every node and edge from real course data and
// links (course -> stage -> note, note -> prerequisite, note -> see also). The
// Quartz notes graph contains only published notes and real note-to-note links
// (prerequisite, See Also, and inline wikilinks), never course or stage nodes.

import type { Note, NoteStage, NoteStageNumber } from '../data/algebra-1e-notes/types.ts';
import { collectInlineTargets } from './wikilinks.ts';

export type GraphNodeKind = 'course' | 'stage' | 'note';
export type GraphEdgeKind = 'contains' | 'covers' | 'prerequisite' | 'see-also';

export interface GraphNode {
  id: string;
  kind: GraphNodeKind;
  /** Note slug for note nodes, stage slug for stage nodes. */
  slug?: string;
  label: string;
  lines: string[];
  /** Root-relative href (without base path). */
  href: string;
  stage?: NoteStageNumber;
  order?: number;
  x: number;
  y: number;
  radius: number;
  labelX: number;
  labelY: number;
  labelAnchor: 'start' | 'middle' | 'end';
}

export interface GraphEdge {
  id: string;
  source: string;
  target: string;
  kind: GraphEdgeKind;
}

export interface GraphPanel {
  stage: NoteStageNumber;
  x: number;
  y: number;
  width: number;
  height: number;
}

export interface NoteGraph {
  width: number;
  height: number;
  nodes: GraphNode[];
  edges: GraphEdge[];
  panels: GraphPanel[];
}

export interface CourseGraphInfo {
  label: string;
  href: string;
  slug: string;
}

export const NOTE_GRAPH_WIDTH = 1200;
const COL_LEFT = (index: number) => 24 + index * 288;
const COL_WIDTH = 278;
const HUB_Y = 146;
const ROW_Y0 = 212;
const ROW_GAP = 66;

export function noteNodeId(slug: string): string {
  return `note-${slug}`;
}

export function stageNodeId(stage: number): string {
  return `stage-${stage}`;
}

export const COURSE_NODE_ID = 'course';

/** Greedy word-wrap used for SVG labels; keeps single long words intact. */
export function wrapLabel(text: string, maxChars: number): string[] {
  const words = text.replace(/\s+/g, ' ').trim().split(' ').filter(Boolean);
  const lines: string[] = [];
  let current = '';

  for (const word of words) {
    if (!current) {
      current = word;
    } else if (`${current} ${word}`.length <= maxChars) {
      current = `${current} ${word}`;
    } else {
      lines.push(current);
      current = word;
    }
  }
  if (current) lines.push(current);
  return lines.length > 0 ? lines : [''];
}

/** Attribute-safe, human-readable edge id (no angle brackets). */
function edgeKey(kind: GraphEdgeKind, source: string, target: string): string {
  return `${kind}|${source}|${target}`;
}

/**
 * Build the full knowledge graph for a list of notes and stages.
 * Callers pass data so tests can verify that a new note joins the graph with
 * no further wiring: stages, notes, prerequisites and See Also all come from
 * the note metadata.
 */
export function buildNoteGraph(
  notes: Note[],
  stages: NoteStage[],
  course: CourseGraphInfo,
): NoteGraph {
  const sortedStages = [...stages].sort((a, b) => a.number - b.number);
  const sortedNotes = [...notes].sort(
    (a, b) => a.order - b.order || a.slug.localeCompare(b.slug),
  );
  const noteSlugs = new Set(sortedNotes.map((note) => note.slug));
  const courseBase = course.href.endsWith('/') ? course.href : `${course.href}/`;

  const stageColumns = sortedStages.map((stage) => ({
    stage,
    notes: sortedNotes.filter((note) => note.stage === stage.number),
  }));
  const maxRows = Math.max(1, ...stageColumns.map((column) => column.notes.length));
  const width = NOTE_GRAPH_WIDTH;
  const height = Math.max(620, ROW_Y0 + (maxRows - 1) * ROW_GAP + 96);

  const nodes: GraphNode[] = [];
  const edges: GraphEdge[] = [];
  const seenEdges = new Set<string>();
  const pairKey = (a: string, b: string) => [a, b].sort().join('|');
  const prerequisitePairs = new Set<string>();

  const pushEdge = (kind: GraphEdgeKind, source: string, target: string) => {
    const id = edgeKey(kind, source, target);
    if (seenEdges.has(id)) return;
    seenEdges.add(id);
    edges.push({ id, source, target, kind });
  };

  const courseLines = wrapLabel(course.label, 22);
  nodes.push({
    id: COURSE_NODE_ID,
    kind: 'course',
    slug: course.slug,
    label: course.label,
    lines: courseLines,
    href: course.href,
    x: width / 2,
    y: 40,
    radius: 17,
    labelX: width / 2,
    labelY: 73,
    labelAnchor: 'middle',
  });

  const panels: GraphPanel[] = [];

  stageColumns.forEach(({ stage, notes: stageNotes }, index) => {
    const left = COL_LEFT(index);
    panels.push({
      stage: stage.number,
      x: left - 10,
      y: 102,
      width: COL_WIDTH,
      height: height - 120,
    });

    const hubX = left + 26;
    nodes.push({
      id: stageNodeId(stage.number),
      kind: 'stage',
      slug: stage.slug,
      label: stage.graphLabel,
      lines: wrapLabel(stage.graphLabel, 24),
      href: `${courseBase}${stage.slug}/`,
      stage: stage.number,
      x: hubX,
      y: HUB_Y,
      radius: 13,
      labelX: hubX + 20,
      labelY: HUB_Y,
      labelAnchor: 'start',
    });
    pushEdge('contains', COURSE_NODE_ID, stageNodeId(stage.number));

    stageNotes.forEach((note, rowIndex) => {
      const y = ROW_Y0 + rowIndex * ROW_GAP;
      nodes.push({
        id: noteNodeId(note.slug),
        kind: 'note',
        slug: note.slug,
        label: note.title,
        lines: wrapLabel(note.title, 20),
        href: `/notes/${note.slug}/`,
        stage: note.stage,
        order: note.order,
        x: hubX,
        y,
        radius: 9.5,
        labelX: hubX + 20,
        labelY: y,
        labelAnchor: 'start',
      });
      pushEdge('covers', stageNodeId(stage.number), noteNodeId(note.slug));
    });
  });

  // Prerequisite edges: prerequisite note -> dependent note.
  for (const note of sortedNotes) {
    for (const prerequisite of note.prerequisites) {
      if (!noteSlugs.has(prerequisite) || prerequisite === note.slug) continue;
      prerequisitePairs.add(pairKey(prerequisite, note.slug));
      pushEdge('prerequisite', noteNodeId(prerequisite), noteNodeId(note.slug));
    }
  }

  // See-also edges are undirected and come from the same relationship data as
  // the note pages: metadata See Also lists plus inline [[wikilinks]] in prose.
  const seeAlsoPairs: Array<[string, string]> = [];
  for (const note of sortedNotes) {
    for (const target of note.seeAlso) {
      if (noteSlugs.has(target) && target !== note.slug) seeAlsoPairs.push([note.slug, target]);
    }
    for (const target of collectInlineTargets(note, sortedNotes)) {
      if (noteSlugs.has(target) && target !== note.slug) seeAlsoPairs.push([note.slug, target]);
    }
  }
  for (const [from, to] of seeAlsoPairs) {
    if (prerequisitePairs.has(pairKey(from, to))) continue;
    const [a, b] = [from, to].sort();
    pushEdge('see-also', noteNodeId(a), noteNodeId(b));
  }

  return { width, height, nodes, edges, panels };
}

/** True when an edge joins two notes (used to style relationship lines). */
export function isNoteEdge(edge: GraphEdge): boolean {
  return edge.kind === 'prerequisite' || edge.kind === 'see-also';
}

/** Stable deterministic hash to separate coincident curves. */
export function edgeOffset(edge: GraphEdge): number {
  let hash = 0;
  for (let i = 0; i < edge.id.length; i += 1) {
    hash = (hash * 31 + edge.id.charCodeAt(i)) >>> 0;
  }
  return (hash % 13) - 6;
}

/** Build an SVG path between two nodes for the global graph. */
export function globalEdgePath(edge: GraphEdge, nodes: GraphNode[]): string | null {
  const byId = new Map(nodes.map((node) => [node.id, node]));
  const source = byId.get(edge.source);
  const target = byId.get(edge.target);
  if (!source || !target) return null;

  const dx = target.x - source.x;
  const dy = target.y - source.y;
  const distance = Math.hypot(dx, dy) || 1;

  if (edge.kind === 'contains' || edge.kind === 'covers') {
    return `M ${source.x} ${source.y} L ${target.x} ${target.y}`;
  }

  // Same-column note edges bow into the left gutter so they stay clear of titles.
  if (Math.abs(dx) < 1) {
    const bend = 16 + Math.abs(edgeOffset(edge));
    return `M ${source.x} ${source.y} Q ${source.x - bend} ${(source.y + target.y) / 2} ${target.x} ${target.y}`;
  }

  const nx = -dy / distance;
  const ny = dx / distance;
  const kindShift = edge.kind === 'prerequisite' ? -10 : 10;
  const bend = kindShift + edgeOffset(edge);
  const mx = (source.x + target.x) / 2 + nx * bend;
  const my = (source.y + target.y) / 2 + ny * bend;
  return `M ${source.x} ${source.y} Q ${mx} ${my} ${target.x} ${target.y}`;
}

/** Label lines for a node centred vertically on its anchor point. */
export function lineY(baseY: number, lineCount: number, lineHeight = 14): number[] {
  const first = baseY - ((lineCount - 1) * lineHeight) / 2;
  return Array.from({ length: lineCount }, (_, index) => first + index * lineHeight);
}

export interface QuartzGraphNode {
  /** Quartz page id, matching the content-index key and the note route. */
  id: string;
  slug: string;
  title: string;
  href: string;
  links: string[];
}

export interface QuartzGraphEdge {
  source: string;
  target: string;
}

export interface QuartzNoteGraph {
  index: Record<
    string,
    {
      slug: string;
      title: string;
      links: string[];
      tags: string[];
    }
  >;
  nodes: QuartzGraphNode[];
  edges: QuartzGraphEdge[];
}

/** Quartz page id for a note, matching its trailing-slash route below the base path. */
export function quartzNoteId(slug: string): string {
  return `notes/${slug}/`;
}

/**
 * Build the Quartz content index for the notes graph. It contains only real
 * notes and their note-to-note relationships (prerequisites, See Also entries,
 * and inline wikilinks) — never course or stage hierarchy nodes or tags.
 * Each unordered relationship is stored on the earlier note so the upstream
 * Quartz graph draws one line per relationship while depth-1 local views still
 * see both directions.
 */
export function buildQuartzNoteGraph(notes: Note[]): QuartzNoteGraph {
  const sorted = [...notes].sort(
    (a, b) => a.order - b.order || a.slug.localeCompare(b.slug),
  );
  const bySlug = new Map(sorted.map((note) => [note.slug, note]));
  const slugs = new Set(sorted.map((note) => note.slug));
  const prerequisitePairs = new Set<string>();
  const pairKey = (a: string, b: string) => [a, b].sort().join('|');

  for (const note of sorted) {
    for (const target of note.prerequisites) {
      if (slugs.has(target) && target !== note.slug) {
        prerequisitePairs.add(pairKey(note.slug, target));
      }
    }
  }

  const pairs = new Map<string, [string, string]>();
  const addPair = (a: string, b: string) => {
    if (!slugs.has(a) || !slugs.has(b) || a === b) return;
    const key = pairKey(a, b);
    if (pairs.has(key)) return;
    const first = bySlug.get(a)!;
    const second = bySlug.get(b)!;
    const firstBefore =
      first.order < second.order ||
      (first.order === second.order && first.slug.localeCompare(second.slug) <= 0);
    pairs.set(key, firstBefore ? [a, b] : [b, a]);
  };

  for (const note of sorted) {
    for (const target of note.prerequisites) addPair(note.slug, target);
  }
  for (const note of sorted) {
    for (const target of note.seeAlso) {
      if (!slugs.has(target) || prerequisitePairs.has(pairKey(note.slug, target))) continue;
      addPair(note.slug, target);
    }
    for (const target of collectInlineTargets(note, sorted)) {
      if (!slugs.has(target) || prerequisitePairs.has(pairKey(note.slug, target))) continue;
      addPair(note.slug, target);
    }
  }

  const orderedPairs = [...pairs.values()].sort((left, right) => {
    const leftFirst = bySlug.get(left[0])!;
    const rightFirst = bySlug.get(right[0])!;
    if (leftFirst.order !== rightFirst.order) return leftFirst.order - rightFirst.order;
    const leftSecond = bySlug.get(left[1])!;
    const rightSecond = bySlug.get(right[1])!;
    if (leftSecond.order !== rightSecond.order) return leftSecond.order - rightSecond.order;
    return leftSecond.slug.localeCompare(rightSecond.slug);
  });

  const linksBySlug = new Map(sorted.map((note) => [note.slug, [] as string[]]));
  const edges: QuartzGraphEdge[] = [];
  for (const [source, target] of orderedPairs) {
    linksBySlug.get(source)!.push(quartzNoteId(target));
    edges.push({ source: quartzNoteId(source), target: quartzNoteId(target) });
  }

  const index: QuartzNoteGraph['index'] = {};
  const nodes: QuartzGraphNode[] = sorted.map((note) => {
    const id = quartzNoteId(note.slug);
    const links = [...(linksBySlug.get(note.slug) ?? [])];
    index[id] = {
      slug: id,
      title: note.title,
      links,
      tags: [],
    };
    return {
      id,
      slug: note.slug,
      title: note.title,
      href: `/notes/${note.slug}/`,
      links,
    };
  });

  return { index, nodes, edges };
}

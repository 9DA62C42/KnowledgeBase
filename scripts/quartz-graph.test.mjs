// SPDX-License-Identifier: MIT
// Node 24 tests for the note-only Quartz graph content index.

import test from 'node:test';
import assert from 'node:assert/strict';
import { algebra1eNotes, noteStages } from '../src/data/algebra-1e-notes/index.ts';
import { publishedNotes } from '../src/data/published-notes.ts';
import {
  buildNoteGraph,
  buildQuartzNoteGraph,
  noteNodeId,
  quartzNoteId,
  stageNodeId,
} from '../src/lib/notes-graph.ts';

test('Quartz graph index contains only real notes and note-to-note links', () => {
  const quartz = buildQuartzNoteGraph(algebra1eNotes);
  const noteKeys = new Set(algebra1eNotes.map((note) => quartzNoteId(note.slug)));

  assert.equal(quartz.nodes.length, algebra1eNotes.length);
  assert.equal(Object.keys(quartz.index).length, algebra1eNotes.length);
  for (const key of Object.keys(quartz.index)) {
    assert.match(key, /^notes\/[a-z0-9-]+\/$/);
    assert.ok(noteKeys.has(key), `unexpected non-note key ${key}`);
    assert.doesNotMatch(key, /course|stage|tags/);
    const entry = quartz.index[key];
    assert.deepEqual(entry.tags, []);
    assert.equal(entry.slug, key);
    for (const link of entry.links) {
      assert.ok(noteKeys.has(link), `non-note link ${link}`);
      assert.notEqual(link, key, 'notes must not link to themselves');
    }
  }

  for (const note of algebra1eNotes) {
    const key = quartzNoteId(note.slug);
    assert.equal(quartz.index[key]?.title, note.title);
    const node = quartz.nodes.find((item) => item.slug === note.slug);
    assert.ok(node, `missing Quartz node for ${note.slug}`);
    assert.equal(node.href, `/notes/${note.slug}/`);
  }

  // Every prerequisite and See Also/inline relationship is represented once.
  const courseGraph = buildNoteGraph(algebra1eNotes, noteStages, {
    label: 'Algebra 1/Extended',
    href: '/courses/algebra-1-extended/',
    slug: 'algebra-1-extended',
  });
  const expectedPairs = new Set(
    courseGraph.edges
      .filter((edge) => edge.kind === 'prerequisite' || edge.kind === 'see-also')
      .map((edge) => {
        const source = courseGraph.nodes.find((node) => node.id === edge.source);
        const target = courseGraph.nodes.find((node) => node.id === edge.target);
        return [quartzNoteId(source.slug), quartzNoteId(target.slug)].sort().join('|');
      }),
  );
  const actualPairs = new Set(
    quartz.edges.map((edge) => [edge.source, edge.target].sort().join('|')),
  );
  assert.equal(quartz.edges.length, expectedPairs.size);
  assert.deepEqual([...actualPairs].sort(), [...expectedPairs].sort());

  // Links in the index and edges agree; each pair is stored only once.
  const indexPairs = [];
  for (const [source, entry] of Object.entries(quartz.index)) {
    for (const target of entry.links) indexPairs.push([source, target].sort().join('|'));
  }
  assert.equal(indexPairs.length, actualPairs.size);
  assert.equal(new Set(indexPairs).size, indexPairs.length);

  // Treating links as undirected keeps all notes connected.
  const adjacency = new Map([...noteKeys].map((key) => [key, new Set()]));
  for (const [source, target] of indexPairs.map((pair) => pair.split('|'))) {
    adjacency.get(source)?.add(target);
    adjacency.get(target)?.add(source);
  }
  const queue = [[...noteKeys][0]];
  const seen = new Set(queue);
  while (queue.length > 0) {
    for (const next of adjacency.get(queue.shift()) ?? []) {
      if (!seen.has(next)) {
        seen.add(next);
        queue.push(next);
      }
    }
  }
  assert.equal(seen.size, noteKeys.size);
});

test('new notes join the Quartz graph automatically without course or stage nodes', () => {
  const extra = {
    slug: 'probe-note',
    order: algebra1eNotes.length + 1,
    stage: 4,
    title: 'Probe Note',
    summary: 'Probe.',
    keywords: ['probe'],
    prerequisites: ['basis'],
    seeAlso: ['determinant'],
    sections: [],
    practice: [],
    takeaways: [],
  };
  const quartz = buildQuartzNoteGraph([...algebra1eNotes, extra]);
  const probeKey = quartzNoteId('probe-note');
  assert.ok(probeKey in quartz.index);
  assert.equal(quartz.nodes.length, algebra1eNotes.length + 1);
  assert.ok(
    quartz.edges.some((edge) => edge.source === probeKey || edge.target === probeKey),
    'new note should receive graph links',
  );
  for (const key of Object.keys(quartz.index)) {
    assert.ok(key.startsWith('notes/'), `non-note key ${key}`);
  }
});

test('all published notes drive the site-wide graph', () => {
  const quartz = buildQuartzNoteGraph(publishedNotes);
  assert.equal(quartz.nodes.length, publishedNotes.length);
  assert.deepEqual(
    Object.keys(quartz.index).sort(),
    publishedNotes.map((note) => quartzNoteId(note.slug)).sort(),
  );
  for (const note of publishedNotes) {
    assert.equal(quartz.index[quartzNoteId(note.slug)]?.title, note.title);
  }
});

test('site-wide graph handles notes from multiple courses, shared notes, and order ties', () => {
  const base = {
    summary: 'Synthetic graph probe note.',
    keywords: ['probe'],
    sections: [],
    practice: [],
    takeaways: [],
  };
  const courseANote = {
    ...base,
    slug: 'alpha-note',
    order: 1,
    stage: 1,
    title: 'Course A Note',
    prerequisites: [],
    seeAlso: ['shared-note', 'beta-note', 'missing-note'],
  };
  const courseBNote = {
    ...base,
    slug: 'beta-note',
    order: 1,
    stage: 1,
    title: 'Course B Note',
    prerequisites: ['alpha-note'],
    seeAlso: [],
  };
  const sharedNote = {
    ...base,
    slug: 'shared-note',
    order: 2,
    stage: 1,
    title: 'Shared Note',
    prerequisites: ['beta-note'],
    seeAlso: ['alpha-note'],
  };
  const multi = buildQuartzNoteGraph([sharedNote, courseBNote, courseANote]);
  const keys = [
    quartzNoteId('alpha-note'),
    quartzNoteId('beta-note'),
    quartzNoteId('shared-note'),
  ].sort();
  assert.deepEqual(Object.keys(multi.index).sort(), keys);
  assert.equal(multi.nodes.length, 3);
  assert.ok(!Object.keys(multi.index).some((key) => /course|stage/.test(key)));
  const expectedPairs = [
    [quartzNoteId('alpha-note'), quartzNoteId('beta-note')].sort().join('|'),
    [quartzNoteId('alpha-note'), quartzNoteId('shared-note')].sort().join('|'),
    [quartzNoteId('beta-note'), quartzNoteId('shared-note')].sort().join('|'),
  ].sort();
  const actualPairs = multi.edges
    .map((edge) => [edge.source, edge.target].sort().join('|'))
    .sort();
  assert.deepEqual(actualPairs, expectedPairs);
  assert.equal(new Set(actualPairs).size, actualPairs.length);
  // Tie-broken ordering is deterministic regardless of input order.
  assert.deepEqual(buildQuartzNoteGraph([courseANote, sharedNote, courseBNote]), multi);
});

test('course map graph derives stage links from the passed course route', () => {
  const notes = [
    {
      slug: 'probe-a',
      order: 1,
      stage: 1,
      title: 'Probe A',
      summary: 'Probe.',
      keywords: ['probe'],
      prerequisites: [],
      seeAlso: ['probe-b'],
      sections: [],
      practice: [],
      takeaways: [],
    },
    {
      slug: 'probe-b',
      order: 2,
      stage: 1,
      title: 'Probe B',
      summary: 'Probe.',
      keywords: ['probe'],
      prerequisites: ['probe-a'],
      seeAlso: [],
      sections: [],
      practice: [],
      takeaways: [],
    },
  ];
  const stages = [{ number: 1, slug: 'stage-1', graphLabel: 'Stage 1', focus: 'Start' }];
  const graph = buildNoteGraph(notes, stages, {
    label: 'Demo Course',
    href: '/courses/demo/',
    slug: 'demo',
  });
  assert.equal(
    graph.nodes.find((node) => node.id === stageNodeId(1))?.href,
    '/courses/demo/stage-1/',
  );
  assert.equal(
    graph.nodes.find((node) => node.id === noteNodeId('probe-a'))?.href,
    '/notes/probe-a/',
  );
});

test('same-column course map note edges bow left clear of node labels', async () => {
  const { globalEdgePath } = await import('../src/lib/notes-graph.ts');
  const courseGraph = buildNoteGraph(algebra1eNotes, noteStages, {
    label: 'Algebra 1/Extended',
    href: '/courses/algebra-1-extended/',
    slug: 'algebra-1-extended',
  });
  const byId = new Map(courseGraph.nodes.map((node) => [node.id, node]));
  const sameColumnEdges = courseGraph.edges.filter((edge) => {
    if (edge.kind !== 'prerequisite' && edge.kind !== 'see-also') return false;
    const source = byId.get(edge.source);
    const target = byId.get(edge.target);
    return source && target && Math.abs(target.x - source.x) < 1;
  });
  assert.ok(sameColumnEdges.length > 0, 'expected same-column note edges in Algebra 1/Extended');
  for (const edge of sameColumnEdges) {
    const source = byId.get(edge.source);
    const path = globalEdgePath(edge, courseGraph.nodes);
    assert.ok(path, `expected path for ${edge.id}`);
    const match = path.match(/^M [\d.-]+ [\d.-]+ Q ([\d.-]+) [\d.-]+ [\d.-]+ [\d.-]+$/);
    assert.ok(match, `expected quadratic curve for ${edge.id}, got "${path}"`);
    const controlX = Number(match[1]);
    assert.ok(controlX < source.x, `expected controlX (${controlX}) < source.x (${source.x}) for ${edge.id}`);
  }
});

test('renderQuartzGraph script includes ?focus= slug normalization hook', async () => {
  const { renderQuartzGraph } = await import('../src/lib/quartz-graph.ts');
  const rendered = renderQuartzGraph({
    variant: 'full',
    basePath: '/KnowledgeBase',
    fallbackHtml: '<p>Fallback</p>',
  });
  assert.match(rendered.script, /if\(m==="notes\/graph\/"\)\{var _kbF=new URLSearchParams\(window\.location\.search\)\.get\("focus"\);if\(_kbF&&\/\^\[a-z0-9-\]\+\$\/\.test\(_kbF\)\)m="notes\/"\+_kbF\+"\/";\}/);
  assert.doesNotMatch(rendered.script, /cdn\.jsdelivr\.net/);
});

test('getBacklinkMentions returns deduplicated section-level backlinks in study order', async () => {
  const { getBacklinkMentions } = await import('../src/lib/notes.ts');
  const mentions = getBacklinkMentions('basis');
  assert.ok(mentions.length > 0, 'expected inline backlinks pointing to basis');
  const keys = mentions.map((m) => `${m.note.slug}#${m.sectionId ?? ''}`);
  assert.equal(new Set(keys).size, keys.length, 'backlinks must be deduplicated per source note and section');
  assert.ok(mentions.every((m) => m.note.slug !== 'basis'), 'backlinks must not include self-references');
  for (let i = 1; i < mentions.length; i += 1) {
    assert.ok(mentions[i - 1].note.order <= mentions[i].note.order, 'backlinks should follow study order');
  }
  assert.ok(
    mentions.every((m) => m.sectionId === null || (typeof m.sectionHeading === 'string' && m.sectionHeading.length > 0)),
    'section backlinks should carry plain-text headings',
  );
  assert.deepEqual(getBacklinkMentions('nonexistent-slug'), []);
});

test('buildSearchIndex emits section id and plain heading pairs matching note sections', async () => {
  const { buildSearchIndex, toPlainText } = await import('../src/lib/notes-search.ts');
  const index = buildSearchIndex(publishedNotes);
  assert.equal(index.length, publishedNotes.length);
  for (const note of publishedNotes) {
    const entry = index.find((item) => item.slug === note.slug);
    assert.ok(entry, `missing search index entry for ${note.slug}`);
    assert.deepEqual(
      entry.sections,
      note.sections.map((section) => ({
        id: section.id,
        heading: toPlainText(section.heading),
      })),
    );
  }
});


// SPDX-License-Identifier: MIT
// Node 24 tests for the unified catalog: synthetic multi-field / multi-course
// fixtures plus the real Algebra 1/Extended content dataset.

import test from 'node:test';
import assert from 'node:assert/strict';
import { buildCatalog, primaryFieldForNote, validateCatalogInput } from '../src/lib/catalog.ts';

const ALGEBRA_SLUGS = [
  'real-and-complex-numbers',
  'fields-and-finite-fields',
  'vectors',
  'matrices',
  'vector-spaces-and-subspaces',
  'span-and-generating-systems',
  'linear-dependence-and-independence',
  'basis',
  'dimension',
  'sums-and-direct-sums',
  'linear-transformations',
  'coordinate-and-matrix-representation',
  'determinant',
  'polynomials',
  'diagonalization-and-minimal-polynomial',
];

function note(slug, overrides = {}) {
  return {
    slug,
    title: `Note ${slug}`,
    summary: `Summary for ${slug}`,
    stage: 1,
    order: 1,
    fields: ['algebra'],
    courses: [],
    href: `/notes/${slug}/`,
    prerequisites: [],
    ...overrides,
  };
}

function course(id, overrides = {}) {
  return {
    id,
    title: `Course ${id}`,
    subject: 'math',
    href: `/courses/${id}/`,
    studyMapHref: `/courses/${id}/#study-map`,
    notesHref: `/courses/${id}/notes/`,
    graphHref: `/courses/${id}/#course-map`,
    scope: `Scope for ${id}`,
    stages: 1,
    language: 'English',
    order: 1,
    ...overrides,
  };
}

function field(id, overrides = {}) {
  return {
    id,
    name: `Field ${id}`,
    subjects: ['math'],
    order: 1,
    description: `Description for ${id}`,
    ...overrides,
  };
}

function fixture() {
  return {
    subjects: [
      { id: 'math', name: 'Math', order: 1 },
      { id: 'physics', name: 'Physics', order: 2 },
      { id: 'chemistry', name: 'Chemistry', order: 3 },
    ],
    fields: [
      field('algebra', { name: 'Algebra', order: 1 }),
      field('shared', {
        name: 'Mathematical Physics',
        subjects: ['math', 'physics'],
        order: 2,
      }),
      // No notes: must stay out of the subject directory, but remain in the raw registry.
      field('calculus', { name: 'Calculus', order: 3 }),
    ],
    courses: [
      course('course-a', {
        title: 'Course A',
        stages: 2,
        order: 1,
        href: '/courses/a/',
        studyMapHref: '/courses/a/#study-map',
      }),
      course('course-b', {
        title: 'Course B',
        subject: 'physics',
        stages: 1,
        order: 1,
      }),
    ],
    notes: [
      note('n1', {
        title: 'One',
        stage: 1,
        order: 1,
        fields: ['algebra', 'shared'],
        courses: ['course-a', 'course-b'],
      }),
      note('n2', {
        title: 'Two',
        stage: 1,
        order: 2,
        fields: ['shared'],
        courses: ['course-a'],
        prerequisites: ['n1'],
      }),
      note('n3', {
        title: 'Three',
        stage: 2,
        order: 3,
        fields: ['algebra'],
        courses: ['course-a'],
        prerequisites: ['n2'],
      }),
      note('n4', {
        title: 'Four',
        stage: 1,
        order: 2,
        fields: ['algebra'],
        courses: ['course-b'],
        prerequisites: ['n1'],
      }),
      // A note with no course still belongs to a field and appears in the subject directory.
      note('n5', { title: 'Five', stage: 1, order: 5, fields: ['algebra'] }),
    ],
    stageTitles: {
      'course-a': { 1: 'Foundations', 2: 'Advanced' },
    },
  };
}

test('synthetic catalog derives multi-field and multi-course relationships', () => {
  const catalog = buildCatalog(fixture());

  assert.deepEqual(validateCatalogInput(fixture()), []);

  // Subject directory: only real subjects/fields with content, in declared order.
  assert.deepEqual(
    catalog.subjects.map((view) => view.subject.id),
    ['math', 'physics'],
  );
  const math = catalog.subjects[0];
  assert.equal(math.subject.name, 'Math');
  assert.deepEqual(
    math.fields.map((view) => view.field.id),
    ['algebra', 'shared'],
  );
  assert.deepEqual(
    math.fields[0].notes.map((item) => item.slug),
    ['n1', 'n4', 'n3', 'n5'],
  );
  assert.deepEqual(
    math.fields[1].notes.map((item) => item.slug),
    ['n1', 'n2'],
  );
  // n1 is in two fields but counted once for Math.
  assert.equal(math.noteCount, 5);
  assert.equal(math.fieldCount, 2);
  assert.deepEqual(
    math.notes.map((item) => item.slug),
    ['n1', 'n2', 'n4', 'n3', 'n5'],
  );

  const physics = catalog.subjects[1];
  assert.equal(physics.subject.name, 'Physics');
  assert.deepEqual(
    physics.fields.map((view) => view.field.id),
    ['shared'],
  );
  assert.deepEqual(
    physics.notes.map((item) => item.slug),
    ['n1', 'n2'],
  );
  assert.equal(physics.noteCount, 2);

  // Chemistry has no fields; calculus has no notes. Neither is shown in the directory.
  assert.equal(catalog.subjects.some((view) => view.subject.id === 'chemistry'), false);
  assert.equal(math.fields.some((view) => view.field.id === 'calculus'), false);
  // The raw field registry still lists calculus with zero notes.
  assert.equal(catalog.fields.find((view) => view.field.id === 'calculus')?.notes.length, 0);

  // Course directory: course membership is independent from field subject.
  assert.deepEqual(
    catalog.courses.map((view) => view.course.id),
    ['course-a', 'course-b'],
  );
  const courseA = catalog.courses[0];
  assert.equal(courseA.subject.id, 'math');
  assert.deepEqual(
    courseA.notes.map((item) => item.slug),
    ['n1', 'n2', 'n3'],
  );
  assert.equal(courseA.noteCount, 3);
  assert.deepEqual(
    courseA.stages.map((stage) => ({
      number: stage.number,
      title: stage.title,
      notes: stage.notes.map((item) => item.slug),
    })),
    [
      { number: 1, title: 'Foundations', notes: ['n1', 'n2'] },
      { number: 2, title: 'Advanced', notes: ['n3'] },
    ],
  );

  const courseB = catalog.courses[1];
  assert.equal(courseB.subject.id, 'physics');
  assert.deepEqual(
    courseB.notes.map((item) => item.slug),
    ['n1', 'n4'],
  );
  assert.deepEqual(
    courseB.stages.map((stage) => ({
      number: stage.number,
      title: stage.title,
      notes: stage.notes.map((item) => item.slug),
    })),
    [{ number: 1, title: 'Stage 1', notes: ['n1', 'n4'] }],
  );
  assert.equal(courseB.noteCount, 2);

  // Shared note keeps both course memberships and both field memberships.
  const sharedNote = catalog.noteBySlug.get('n1');
  assert.deepEqual(sharedNote.fields, ['algebra', 'shared']);
  assert.deepEqual(sharedNote.courses, ['course-a', 'course-b']);
  assert.equal(primaryFieldForNote(catalog, 'n1')?.field.id, 'algebra');
  assert.equal(primaryFieldForNote(catalog, 'n2')?.field.id, 'shared');
  assert.equal(primaryFieldForNote(catalog, 'missing'), null);
});

test('synthetic catalog orders subjects, fields, and notes by declared order', () => {
  const input = fixture();
  input.subjects = [
    { id: 'physics', name: 'Physics', order: 2 },
    { id: 'math', name: 'Math', order: 1 },
  ];
  input.fields = [
    field('shared', {
      name: 'Mathematical Physics',
      subjects: ['math', 'physics'],
      order: 2,
    }),
    field('algebra', { name: 'Algebra', order: 1 }),
  ];
  const catalog = buildCatalog(input);
  assert.deepEqual(
    catalog.subjects.map((view) => view.subject.id),
    ['math', 'physics'],
  );
  assert.deepEqual(
    catalog.subjects[0].fields.map((view) => view.field.id),
    ['algebra', 'shared'],
  );
});

test('catalog validation catches broken relationships and sequences', () => {
  const cases = [
    [
      'duplicate subject',
      (input) => input.subjects.push({ id: 'math', name: 'Math again', order: 9 }),
      /Duplicate subject id "math"/,
    ],
    [
      'field without subject',
      (input) => {
        input.fields[0].subjects = [];
      },
      /must belong to at least one subject/,
    ],
    [
      'field with unknown subject',
      (input) => {
        input.fields[0].subjects = ['biology'];
      },
      /unknown subject "biology"/,
    ],
    [
      'duplicate field',
      (input) => input.fields.push(field('algebra')),
      /Duplicate field id "algebra"/,
    ],
    [
      'note without field',
      (input) => {
        input.notes[0].fields = [];
      },
      /must belong to at least one field/,
    ],
    [
      'note with unknown field',
      (input) => {
        input.notes[0].fields = ['analysis'];
      },
      /unknown field "analysis"/,
    ],
    [
      'note with repeated field',
      (input) => {
        input.notes[0].fields = ['algebra', 'algebra'];
      },
      /repeats field\(s\): algebra/,
    ],
    [
      'note with unknown course',
      (input) => {
        input.notes[0].courses = ['course-z'];
      },
      /unknown course "course-z"/,
    ],
    [
      'note href mismatch',
      (input) => {
        input.notes[0].href = '/notes/other/';
      },
      /href must be "\/notes\/n1\/"/,
    ],
    [
      'duplicate note slug',
      (input) => input.notes.push(note('n1')),
      /Duplicate note slug "n1"/,
    ],
    [
      'unknown prerequisite',
      (input) => {
        input.notes[0].prerequisites = ['missing'];
      },
      /unknown prerequisite "missing"/,
    ],
    [
      'self prerequisite',
      (input) => {
        input.notes[0].prerequisites = ['n1'];
      },
      /cannot list itself as a prerequisite/,
    ],
    [
      'course without notes',
      (input) => input.courses.push(course('course-empty')),
      /Course "course-empty" has no notes/,
    ],
    [
      'unknown course display subject',
      (input) => {
        input.courses[0].subject = 'biology';
      },
      /unknown display subject "biology"/,
    ],
    [
      'duplicate order in course',
      (input) => {
        input.notes[1].order = 1;
      },
      /more than one note numbered 1/,
    ],
    [
      'non-contiguous order in course',
      (input) => {
        input.notes[2].order = 5;
      },
      /numbering must run continuously from 1 to 3/,
    ],
    [
      'stage outside course range',
      (input) => {
        input.notes[2].stage = 3;
      },
      /outside 1\.\.2/,
    ],
    [
      'declared stage has no notes',
      (input) => {
        input.courses[0].stages = 3;
      },
      /stage 3 has no notes/,
    ],
    [
      'order runs backwards across stages',
      (input) => {
        input.notes[1].stage = 2;
        input.notes[2].stage = 1;
      },
      /runs backwards across stages/,
    ],
  ];

  for (const [label, mutate, pattern] of cases) {
    const input = fixture();
    mutate(input);
    const errors = validateCatalogInput(input);
    assert.ok(
      errors.some((message) => pattern.test(message)),
      `${label}: expected error matching ${pattern}, got: ${errors.join(' | ') || '(none)'}`,
    );
    assert.throws(
      () => buildCatalog(input),
      /Invalid catalog/,
      `${label}: buildCatalog should throw`,
    );
  }
});

test('real Algebra 1/Extended catalog covers every note exactly once', async () => {
  const data = await import('../src/data/catalog.ts');
  const { algebra1eNotes } = await import('../src/data/algebra-1e-notes/index.ts');

  assert.deepEqual(data.catalogErrors(), []);
  assert.deepEqual(
    data.subjects.map((subject) => subject.id),
    ['math'],
  );
  assert.deepEqual(
    data.fields.map((field) => ({
      id: field.id,
      name: field.name,
      subjects: field.subjects,
    })),
    [{ id: 'algebra', name: 'Algebra', subjects: ['math'] }],
  );
  assert.equal(data.fields.some((field) => field.id === 'calculus'), false);
  assert.equal(data.courses.length, 1);
  assert.equal(data.courses[0].id, 'algebra-1-extended');
  assert.equal(data.courses[0].subject, 'math');

  assert.deepEqual(
    data.catalogNotes.map((item) => item.slug),
    ALGEBRA_SLUGS,
  );
  assert.deepEqual(
    algebra1eNotes.map((item) => item.slug),
    ALGEBRA_SLUGS,
  );
  assert.deepEqual(
    data.catalogNotes.map((item) => item.order),
    Array.from({ length: 15 }, (_, index) => index + 1),
  );
  assert.deepEqual(
    Object.keys(data.noteTaxonomy),
    ALGEBRA_SLUGS,
  );

  for (const item of data.catalogNotes) {
    assert.ok(item.title.trim().length > 0, `${item.slug} title`);
    assert.ok(item.summary.trim().length > 0, `${item.slug} summary`);
    assert.equal(item.href, `/notes/${item.slug}/`);
    assert.deepEqual(item.fields, ['algebra']);
    assert.deepEqual(item.courses, ['algebra-1-extended']);
  }

  // Math -> Algebra -> 15 notes in study order, with no duplicate links.
  assert.equal(data.subjectDirectory.length, 1);
  const math = data.subjectDirectory[0];
  assert.equal(math.subject.name, 'Math');
  assert.equal(math.fieldCount, 1);
  assert.deepEqual(
    math.fields.map((view) => view.field.id),
    ['algebra'],
  );
  assert.equal(math.noteCount, 15);
  assert.equal(math.notes.length, 15);
  assert.deepEqual(
    math.fields[0].notes.map((item) => item.slug),
    ALGEBRA_SLUGS,
  );
  assert.deepEqual(
    math.notes.map((item) => item.slug),
    ALGEBRA_SLUGS,
  );

  // Course -> full notes list in study order, grouped into 4 real stages.
  assert.equal(data.courseDirectory.length, 1);
  const course = data.courseDirectory[0];
  assert.equal(course.course.title, 'Algebra 1/Extended');
  assert.equal(course.subject.name, 'Math');
  assert.equal(course.course.stages, 4);
  assert.equal(course.stages.length, 4);
  assert.equal(course.noteCount, 15);
  assert.deepEqual(
    course.stages.map((stage) => stage.notes.length),
    [4, 6, 3, 2],
  );
  assert.deepEqual(
    course.stages.map((stage) => stage.number),
    [1, 2, 3, 4],
  );
  assert.ok(course.stages.every((stage) => stage.title.trim().length > 0));
  assert.deepEqual(
    course.notes.map((item) => item.slug),
    ALGEBRA_SLUGS,
  );
  assert.equal(course.course.notesHref, '/courses/algebra-1-extended/notes/');
  assert.equal(course.course.graphHref, '/courses/algebra-1-extended/#course-map');

  assert.equal(data.catalog.noteBySlug.size, 15);
  assert.equal(data.catalog.notes.length, 15);
});

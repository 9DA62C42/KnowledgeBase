// SPDX-License-Identifier: CC-BY-NC-SA-4.0
// Single source of truth for the site's subject -> field -> note and
// course -> note catalog. Subjects, fields, courses, and per-note taxonomy are
// declared once here; every directory view is derived by buildCatalog().

import { algebra1eNotes, noteStages } from './algebra-1e-notes/index.ts';
import type {
  Catalog,
  CatalogInput,
  CatalogNote,
  Course,
  CourseView,
  Field,
  FieldView,
  Subject,
  SubjectView,
} from '../lib/catalog.ts';
import { buildCatalog, validateCatalogInput } from '../lib/catalog.ts';

export type SubjectId = 'math';
export type FieldId = 'algebra';
export type CourseId = 'algebra-1-extended';

export const subjects: Subject[] = [
  {
    id: 'math',
    name: 'Math',
    order: 1,
  },
];

export const fields: Field[] = [
  {
    id: 'algebra',
    name: 'Algebra',
    subjects: ['math'],
    order: 1,
    description:
      'Fields, vector spaces, linear maps, polynomials, and diagonalisation, ordered from first definitions to advanced topics.',
  },
];

export const courses: Course[] = [
  {
    id: 'algebra-1-extended',
    title: 'Algebra 1/Extended',
    subject: 'math',
    href: '/courses/algebra-1-extended/',
    studyMapHref: '/courses/algebra-1-extended/#study-map',
    notesHref: '/courses/algebra-1-extended/notes/',
    graphHref: '/courses/algebra-1-extended/#course-map',
    scope:
      'Fields and complex numbers, vectors and matrices, vector spaces and bases, linear maps and determinants, polynomials and diagonalisation.',
    stages: 4,
    language: 'English',
    order: 1,
  },
];

/**
 * Note taxonomy. Every published note is classified once here; a note may
 * belong to several fields and several courses, and course membership stays
 * independent of the field/subject classification.
 */
export const noteTaxonomy: Record<string, { fields: FieldId[]; courses: CourseId[] }> = {
  'real-and-complex-numbers': { fields: ['algebra'], courses: ['algebra-1-extended'] },
  'fields-and-finite-fields': { fields: ['algebra'], courses: ['algebra-1-extended'] },
  vectors: { fields: ['algebra'], courses: ['algebra-1-extended'] },
  matrices: { fields: ['algebra'], courses: ['algebra-1-extended'] },
  'vector-spaces-and-subspaces': { fields: ['algebra'], courses: ['algebra-1-extended'] },
  'span-and-generating-systems': { fields: ['algebra'], courses: ['algebra-1-extended'] },
  'linear-dependence-and-independence': { fields: ['algebra'], courses: ['algebra-1-extended'] },
  basis: { fields: ['algebra'], courses: ['algebra-1-extended'] },
  dimension: { fields: ['algebra'], courses: ['algebra-1-extended'] },
  'sums-and-direct-sums': { fields: ['algebra'], courses: ['algebra-1-extended'] },
  'linear-transformations': { fields: ['algebra'], courses: ['algebra-1-extended'] },
  'coordinate-and-matrix-representation': {
    fields: ['algebra'],
    courses: ['algebra-1-extended'],
  },
  determinant: { fields: ['algebra'], courses: ['algebra-1-extended'] },
  polynomials: { fields: ['algebra'], courses: ['algebra-1-extended'] },
  'diagonalization-and-minimal-polynomial': {
    fields: ['algebra'],
    courses: ['algebra-1-extended'],
  },
};

const stageTitles: Record<string, Record<number, string>> = {
  'algebra-1-extended': Object.fromEntries(noteStages.map((stage) => [stage.number, stage.focus])),
};

const catalogNotes: CatalogNote[] = algebra1eNotes.map((note) => {
  const taxonomy = noteTaxonomy[note.slug];
  if (!taxonomy) {
    throw new Error(
      `Note "${note.slug}" is missing from noteTaxonomy in src/data/catalog.ts. Add its field and course membership there.`,
    );
  }
  return {
    slug: note.slug,
    title: note.title,
    summary: note.summary,
    stage: note.stage,
    order: note.order,
    fields: [...taxonomy.fields],
    courses: [...taxonomy.courses],
    href: `/notes/${note.slug}/`,
    prerequisites: [...note.prerequisites],
  };
});

const unknownTaxonomySlugs = Object.keys(noteTaxonomy).filter(
  (slug) => !algebra1eNotes.some((note) => note.slug === slug),
);

export const catalogInput: CatalogInput = {
  subjects,
  fields,
  courses,
  notes: catalogNotes,
  stageTitles,
};

export function catalogErrors(): string[] {
  const errors = validateCatalogInput(catalogInput);
  for (const slug of unknownTaxonomySlugs) {
    errors.push(`noteTaxonomy lists unknown note "${slug}".`);
  }
  return errors;
}

const initialErrors = catalogErrors();
if (initialErrors.length > 0) {
  throw new Error(`Invalid content catalog:\n- ${initialErrors.join('\n- ')}`);
}

export const catalog: Catalog = buildCatalog(catalogInput);
export const subjectDirectory: SubjectView[] = catalog.subjects;
export const fieldDirectory: FieldView[] = catalog.fields;
export const courseDirectory: CourseView[] = catalog.courses;
export { catalogNotes };

export const subjectAnchor = (id: string): string => `subject-${id}`;
export const fieldAnchor = (id: string): string => `field-${id}`;
export const courseAnchor = (id: string): string => `course-${id}`;

export type {
  Catalog,
  CatalogInput,
  CatalogNote,
  Course,
  CourseView,
  Field,
  FieldView,
  Subject,
  SubjectView,
};

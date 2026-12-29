// SPDX-License-Identifier: CC-BY-NC-SA-4.0
// Backward-compatible re-exports. The unified subject/field/course/note
// catalog lives in src/data/catalog.ts.

export {
  catalog,
  catalogErrors,
  catalogInput,
  catalogNotes,
  courseAnchor,
  courseDirectory,
  courses,
  fieldAnchor,
  fieldDirectory,
  fields,
  noteTaxonomy,
  subjectAnchor,
  subjectDirectory,
  subjects,
} from './catalog.ts';

export type {
  Catalog,
  CatalogInput,
  CatalogNote,
  Course,
  CourseId,
  CourseView,
  Field,
  FieldId,
  FieldView,
  Subject,
  SubjectId,
  SubjectView,
} from './catalog.ts';

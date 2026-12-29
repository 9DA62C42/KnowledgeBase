// SPDX-License-Identifier: CC-BY-NC-SA-4.0
// Registry for the Algebra 1/Extended study notes. Add a new note module here
// (and to the array below) to publish it in the library, search, and graph.

import type { Note } from './types.ts';
import { realAndComplexNumbers } from './real-and-complex-numbers.ts';
import { fieldsAndFiniteFields } from './fields-and-finite-fields.ts';
import { vectors } from './vectors.ts';
import { matrices } from './matrices.ts';
import { vectorSpacesAndSubspaces } from './vector-spaces-and-subspaces.ts';
import { spanAndGeneratingSystems } from './span-and-generating-systems.ts';
import { linearDependenceAndIndependence } from './linear-dependence-and-independence.ts';
import { basis } from './basis.ts';
import { dimension } from './dimension.ts';
import { sumsAndDirectSums } from './sums-and-direct-sums.ts';
import { linearTransformations } from './linear-transformations.ts';
import { coordinateAndMatrixRepresentation } from './coordinate-and-matrix-representation.ts';
import { determinant } from './determinant.ts';
import { polynomials } from './polynomials.ts';
import { diagonalizationAndMinimalPolynomial } from './diagonalization-and-minimal-polynomial.ts';

export { noteStages } from './stages.ts';
export type {
  Note,
  NoteBlock,
  NoteDefinitionBlock,
  NoteExampleBlock,
  NoteExercise,
  NoteListBlock,
  NoteParagraphBlock,
  NoteRemarkBlock,
  NoteSection,
  NoteStage,
  NoteStageNumber,
  NoteStageSlug,
  NoteTheoremBlock,
} from './types.ts';

/** All Algebra 1/Extended notes in study order. */
export const algebra1eNotes: Note[] = [
  realAndComplexNumbers,
  fieldsAndFiniteFields,
  vectors,
  matrices,
  vectorSpacesAndSubspaces,
  spanAndGeneratingSystems,
  linearDependenceAndIndependence,
  basis,
  dimension,
  sumsAndDirectSums,
  linearTransformations,
  coordinateAndMatrixRepresentation,
  determinant,
  polynomials,
  diagonalizationAndMinimalPolynomial,
].sort((a, b) => a.order - b.order);

export const noteBySlug: Record<string, Note> = Object.fromEntries(
  algebra1eNotes.map((note) => [note.slug, note]),
);

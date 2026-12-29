// SPDX-License-Identifier: CC-BY-NC-SA-4.0
import type { NoteStage } from './types.ts';

export const noteStages: NoteStage[] = [
  {
    number: 1,
    slug: 'stage-1',
    graphLabel: 'Stage 1 · Fields & complex numbers',
    focus: 'Fields, complex numbers, vectors, and matrices',
  },
  {
    number: 2,
    slug: 'stage-2',
    graphLabel: 'Stage 2 · Vector spaces & bases',
    focus: 'Vector spaces, spanning, independence, bases, and dimension',
  },
  {
    number: 3,
    slug: 'stage-3',
    graphLabel: 'Stage 3 · Linear maps & determinants',
    focus: 'Linear maps, coordinates, and determinants',
  },
  {
    number: 4,
    slug: 'stage-4',
    graphLabel: 'Stage 4 · Polynomials & diagonalisation',
    focus: 'Polynomials, eigenvalues, and the minimal polynomial',
  },
];

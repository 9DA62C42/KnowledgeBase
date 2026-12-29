// SPDX-License-Identifier: MIT
// Pure builder and validator for the unified subject -> field -> note and
// course -> note catalog. No framework imports so Node 24 tests can exercise
// the real data as well as synthetic multi-field / multi-course fixtures.

export interface Subject {
  id: string;
  name: string;
  order: number;
}

export interface Field {
  id: string;
  name: string;
  /** Fields may belong to several subjects. */
  subjects: string[];
  order: number;
  description: string;
}

export interface Course {
  id: string;
  title: string;
  /** Display subject for the course; independent of note field subjects. */
  subject: string;
  href: string;
  studyMapHref: string;
  /** Complete course-scoped notes index/view. */
  notesHref: string;
  /** Course-scoped course map graph location (route, optionally with #fragment). */
  graphHref?: string;
  scope: string;
  stages: number;
  language: string;
  order: number;
}

export interface CatalogNote {
  slug: string;
  title: string;
  summary: string;
  stage: number;
  /** Study order within the note's course(s), 1..N. */
  order: number;
  /** Fields this note belongs to (many-to-many). */
  fields: string[];
  /** Courses this note belongs to (many-to-many, independent of fields). */
  courses: string[];
  href: string;
  prerequisites: string[];
}

export interface CatalogInput {
  subjects: Subject[];
  fields: Field[];
  courses: Course[];
  notes: CatalogNote[];
  /** Optional stage titles: course id -> stage number -> title. */
  stageTitles?: Record<string, Record<number, string>>;
}

export interface FieldView {
  field: Field;
  notes: CatalogNote[];
}

export interface SubjectView {
  subject: Subject;
  /** Only fields that have at least one real note, in display order. */
  fields: FieldView[];
  /** Distinct notes across the subject's fields; a note is counted once. */
  noteCount: number;
  fieldCount: number;
  notes: CatalogNote[];
}

export interface CourseStageView {
  number: number;
  title: string;
  notes: CatalogNote[];
}

export interface CourseView {
  course: Course;
  subject: Subject;
  stages: CourseStageView[];
  notes: CatalogNote[];
  noteCount: number;
}

export interface Catalog {
  /** Real subjects -> fields -> notes for directory views. */
  subjects: SubjectView[];
  /** Every field with its notes, including fields not attached to a subject. */
  fields: FieldView[];
  courses: CourseView[];
  notes: CatalogNote[];
  noteBySlug: Map<string, CatalogNote>;
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}

function isPositiveInteger(value: unknown): value is number {
  return typeof value === 'number' && Number.isInteger(value) && value > 0;
}

function duplicates(values: string[]): string[] {
  const seen = new Set<string>();
  const dup = new Set<string>();
  for (const value of values) {
    if (seen.has(value)) dup.add(value);
    seen.add(value);
  }
  return [...dup];
}

/**
 * Validate every relationship in the catalog and return readable errors.
 * An empty array means the catalog is internally consistent.
 */
export function validateCatalogInput(input: CatalogInput): string[] {
  const errors: string[] = [];
  const { subjects, fields, courses, notes } = input;

  const subjectIds = new Set<string>();
  for (const subject of subjects) {
    if (!isNonEmptyString(subject.id)) errors.push('Subject id must be a non-empty string.');
    else if (subjectIds.has(subject.id)) errors.push(`Duplicate subject id "${subject.id}".`);
    else subjectIds.add(subject.id);
    if (!isNonEmptyString(subject.name)) {
      errors.push(`Subject "${subject.id ?? '?'}" needs a name.`);
    }
    if (!Number.isFinite(subject.order)) {
      errors.push(`Subject "${subject.id ?? '?'}" needs a numeric order.`);
    }
  }

  const fieldIds = new Set<string>();
  for (const field of fields) {
    const where = `Field "${field.id ?? '?'}"`;
    if (!isNonEmptyString(field.id)) errors.push('Field id must be a non-empty string.');
    else if (fieldIds.has(field.id)) errors.push(`Duplicate field id "${field.id}".`);
    else fieldIds.add(field.id);
    if (!isNonEmptyString(field.name)) errors.push(`${where} needs a name.`);
    if (!isNonEmptyString(field.description)) errors.push(`${where} needs a description.`);
    if (!Number.isFinite(field.order)) errors.push(`${where} needs a numeric order.`);
    if (!Array.isArray(field.subjects) || field.subjects.length === 0) {
      errors.push(`${where} must belong to at least one subject.`);
    } else {
      for (const subjectId of field.subjects) {
        if (!subjectIds.has(subjectId)) {
          errors.push(`${where} references unknown subject "${subjectId}".`);
        }
      }
      const repeated = duplicates(field.subjects);
      if (repeated.length > 0) {
        errors.push(`${where} repeats subject(s): ${repeated.join(', ')}.`);
      }
    }
  }

  const courseIds = new Set<string>();
  for (const course of courses) {
    const where = `Course "${course.id ?? '?'}"`;
    if (!isNonEmptyString(course.id)) errors.push('Course id must be a non-empty string.');
    else if (courseIds.has(course.id)) errors.push(`Duplicate course id "${course.id}".`);
    else courseIds.add(course.id);
    if (!isNonEmptyString(course.title)) errors.push(`${where} needs a title.`);
    if (!isNonEmptyString(course.scope)) errors.push(`${where} needs a scope description.`);
    if (!isNonEmptyString(course.language)) errors.push(`${where} needs a language.`);
    if (!subjectIds.has(course.subject)) {
      errors.push(`${where} references unknown display subject "${course.subject}".`);
    }
    if (!isPositiveInteger(course.stages)) {
      errors.push(`${where} must declare a positive integer stage count.`);
    }
    for (const [key, value] of [
      ['href', course.href],
      ['studyMapHref', course.studyMapHref],
      ['notesHref', course.notesHref],
      ['graphHref', course.graphHref],
    ]) {
      if (value === undefined) continue;
      if (!isNonEmptyString(value) || !value.startsWith('/')) {
        errors.push(`${where} ${key} must be a root-relative path.`);
      }
    }
    if (!Number.isFinite(course.order)) errors.push(`${where} needs a numeric order.`);
  }

  const allNoteSlugs = new Set(notes.map((note) => note.slug));
  const seenNoteSlugs = new Set<string>();
  for (const note of notes) {
    const where = `Note "${note.slug ?? '?'}"`;
    if (!isNonEmptyString(note.slug)) errors.push('Note slug must be a non-empty string.');
    else if (seenNoteSlugs.has(note.slug)) errors.push(`Duplicate note slug "${note.slug}".`);
    else seenNoteSlugs.add(note.slug);
    if (!isNonEmptyString(note.title)) errors.push(`${where} needs a title.`);
    if (!isNonEmptyString(note.summary)) errors.push(`${where} needs a summary.`);
    if (!isPositiveInteger(note.stage)) errors.push(`${where} needs a positive integer stage.`);
    if (!isPositiveInteger(note.order)) errors.push(`${where} needs a positive integer order.`);
    if (!isNonEmptyString(note.href) || !note.href.startsWith('/')) {
      errors.push(`${where} href must be a root-relative path.`);
    } else if (isNonEmptyString(note.slug) && note.href !== `/notes/${note.slug}/`) {
      errors.push(`${where} href must be "/notes/${note.slug}/", found "${note.href}".`);
    }
    if (!Array.isArray(note.fields) || note.fields.length === 0) {
      errors.push(`${where} must belong to at least one field.`);
    } else {
      for (const fieldId of note.fields) {
        if (!fieldIds.has(fieldId)) {
          errors.push(`${where} references unknown field "${fieldId}".`);
        }
      }
      const repeated = duplicates(note.fields);
      if (repeated.length > 0) {
        errors.push(`${where} repeats field(s): ${repeated.join(', ')}.`);
      }
    }
    if (!Array.isArray(note.courses)) {
      errors.push(`${where} courses must be an array.`);
    } else {
      for (const courseId of note.courses) {
        if (!courseIds.has(courseId)) {
          errors.push(`${where} references unknown course "${courseId}".`);
        }
      }
      const repeated = duplicates(note.courses);
      if (repeated.length > 0) {
        errors.push(`${where} repeats course(s): ${repeated.join(', ')}.`);
      }
    }
    if (!Array.isArray(note.prerequisites)) {
      errors.push(`${where} prerequisites must be an array.`);
    } else {
      for (const prerequisite of note.prerequisites) {
        if (prerequisite === note.slug) {
          errors.push(`${where} cannot list itself as a prerequisite.`);
        } else if (!allNoteSlugs.has(prerequisite)) {
          errors.push(`${where} references unknown prerequisite "${prerequisite}".`);
        }
      }
      const repeated = duplicates(note.prerequisites);
      if (repeated.length > 0) {
        errors.push(`${where} repeats prerequisite(s): ${repeated.join(', ')}.`);
      }
    }
  }

  // Per-course membership, numbering, and stage sequence.
  for (const course of courses) {
    const where = `Course "${course.id}"`;
    const members = notes
      .filter((note) => Array.isArray(note.courses) && note.courses.includes(course.id))
      .sort((a, b) => a.order - b.order || a.slug.localeCompare(b.slug));

    if (members.length === 0) {
      errors.push(`${where} has no notes; remove it instead of showing an empty course.`);
      continue;
    }

    const repeatedOrders = duplicates(members.map((note) => String(note.order)));
    for (const order of repeatedOrders) {
      errors.push(`${where} has more than one note numbered ${order}.`);
    }

    const expectedOrders = members.map((_, index) => index + 1);
    const actualOrders = members.map((note) => note.order);
    if (actualOrders.some((order, index) => order !== expectedOrders[index])) {
      errors.push(
        `${where} note numbering must run continuously from 1 to ${members.length}; found ${actualOrders.join(', ')}.`,
      );
    }

    let previousStage = 0;
    for (const note of members) {
      if (!isPositiveInteger(note.stage) || note.stage > course.stages) {
        errors.push(
          `${where} note "${note.slug}" has stage ${note.stage}, outside 1..${course.stages}.`,
        );
      }
      if (note.stage < previousStage) {
        errors.push(
          `${where} note order runs backwards across stages at "${note.slug}" (stage ${note.stage} after ${previousStage}).`,
        );
      }
      previousStage = Math.max(previousStage, note.stage);
    }

    if (isPositiveInteger(course.stages)) {
      for (let stage = 1; stage <= course.stages; stage += 1) {
        if (!members.some((note) => note.stage === stage)) {
          errors.push(`${where} declares ${course.stages} stages but stage ${stage} has no notes.`);
        }
      }
    }
  }

  return errors;
}

/**
 * Build the derived directories from one unified catalog input.
 * Throws when validation errors are present so builds fail loudly.
 */
export function buildCatalog(input: CatalogInput): Catalog {
  const errors = validateCatalogInput(input);
  if (errors.length > 0) {
    throw new Error(`Invalid catalog:\n- ${errors.join('\n- ')}`);
  }

  const noteBySlug = new Map(input.notes.map((note) => [note.slug, note]));
  const sortedSubjects = [...input.subjects].sort(
    (a, b) => a.order - b.order || a.name.localeCompare(b.name),
  );
  const sortedFields = [...input.fields].sort(
    (a, b) => a.order - b.order || a.name.localeCompare(b.name),
  );
  const sortedNotes = [...input.notes].sort(
    (a, b) => a.order - b.order || a.slug.localeCompare(b.slug),
  );

  const fieldViews: FieldView[] = sortedFields.map((field) => ({
    field,
    notes: sortedNotes.filter((note) => note.fields.includes(field.id)),
  }));

  const subjects: SubjectView[] = sortedSubjects
    .map((subject) => {
      const subjectFields = fieldViews
        .filter(
          (view) => view.notes.length > 0 && view.field.subjects.includes(subject.id),
        )
        .sort(
          (a, b) =>
            a.field.order - b.field.order || a.field.name.localeCompare(b.field.name),
        );
      const uniqueSlugs = new Set<string>();
      for (const view of subjectFields) {
        for (const note of view.notes) uniqueSlugs.add(note.slug);
      }
      const subjectNotes = sortedNotes.filter((note) => uniqueSlugs.has(note.slug));
      return {
        subject,
        fields: subjectFields,
        noteCount: subjectNotes.length,
        fieldCount: subjectFields.length,
        notes: subjectNotes,
      };
    })
    .filter((view) => view.fields.length > 0);

  const subjectById = new Map(sortedSubjects.map((subject) => [subject.id, subject]));
  const courses: CourseView[] = [...input.courses]
    .sort((a, b) => {
      const orderA = subjectById.get(a.subject)?.order ?? 0;
      const orderB = subjectById.get(b.subject)?.order ?? 0;
      return orderA - orderB || a.order - b.order || a.title.localeCompare(b.title);
    })
    .map((course) => {
      const courseNotes = sortedNotes
        .filter((note) => note.courses.includes(course.id))
        .sort((a, b) => a.order - b.order || a.slug.localeCompare(b.slug));
      const stageTitles = input.stageTitles?.[course.id] ?? {};
      const stages: CourseStageView[] = Array.from({ length: course.stages }, (_, index) => {
        const number = index + 1;
        return {
          number,
          title: stageTitles[number] ?? `Stage ${number}`,
          notes: courseNotes.filter((note) => note.stage === number),
        };
      });
      return {
        course,
        subject: subjectById.get(course.subject) ?? {
          id: course.subject,
          name: course.subject,
          order: 0,
        },
        stages,
        notes: courseNotes,
        noteCount: courseNotes.length,
      };
    });

  return {
    subjects,
    fields: fieldViews,
    courses,
    notes: sortedNotes,
    noteBySlug,
  };
}

/** Find the first field view that lists a note (useful for compact card labels). */
export function primaryFieldForNote(catalog: Catalog, slug: string): FieldView | null {
  const note = catalog.noteBySlug.get(slug);
  if (!note) return null;
  for (const fieldId of note.fields) {
    const view = catalog.fields.find((item) => item.field.id === fieldId);
    if (view) return view;
  }
  return null;
}

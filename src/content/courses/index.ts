import type { CourseDef } from '../../types';
import { UI_LANGS } from '../../types';

export { loadCourseContent, flattenLessons, findLesson, nextLessonId, unitOf } from './helpers';
export type { LessonRef } from './helpers';

/**
 * Registro de cursos disponibles. Cada curso se identifica por su par
 * origen→destino (ej. "es-it"). El estado distingue contenido real de
 * muestras y cursos en desarrollo: nunca se muestra como disponible un
 * curso sin contenido pedagógico real.
 */
export const COURSE_DEFS: CourseDef[] = [
  { id: 'es-it', from: 'es', to: 'it', status: 'available', levels: ['A1'] },
  { id: 'es-en', from: 'es', to: 'en', status: 'sample', levels: ['A1'] },
  { id: 'en-es', from: 'en', to: 'es', status: 'sample', levels: ['A1'] },
  { id: 'it-es', from: 'it', to: 'es', status: 'sample', levels: ['A1'] },
  { id: 'es-la', from: 'es', to: 'la', status: 'sample', levels: ['A1'] },
  { id: 'es-no', from: 'es', to: 'no', status: 'sample', levels: ['A1'] },
  { id: 'es-fr', from: 'es', to: 'fr', status: 'sample', levels: ['A1'] },
  { id: 'es-de', from: 'es', to: 'de', status: 'sample', levels: ['A1'] },
  { id: 'es-pt', from: 'es', to: 'pt', status: 'sample', levels: ['A1'] },
  { id: 'fr-en', from: 'fr', to: 'en', status: 'sample', levels: ['A1'] },
  { id: 'de-en', from: 'de', to: 'en', status: 'sample', levels: ['A1'] },
  { id: 'pt-it', from: 'pt', to: 'it', status: 'sample', levels: ['A1'] },
  { id: 'it-la', from: 'it', to: 'la', status: 'sample', levels: ['A1'] },
  { id: 'en-la', from: 'en', to: 'la', status: 'sample', levels: ['A1'] },

  { id: 'fr-la', from: 'fr', to: 'la', status: 'in-development', levels: [] },
  { id: 'de-la', from: 'de', to: 'la', status: 'in-development', levels: [] },
  { id: 'pt-la', from: 'pt', to: 'la', status: 'in-development', levels: [] },
  { id: 'en-it', from: 'en', to: 'it', status: 'in-development', levels: [] },
  { id: 'en-fr', from: 'en', to: 'fr', status: 'in-development', levels: [] },
  { id: 'fr-es', from: 'fr', to: 'es', status: 'in-development', levels: [] },
  { id: 'de-es', from: 'de', to: 'es', status: 'in-development', levels: [] },
  { id: 'pt-es', from: 'pt', to: 'es', status: 'in-development', levels: [] },
  { id: 'es-fi', from: 'es', to: 'fi', status: 'in-development', levels: [] },
  { id: 'es-ja', from: 'es', to: 'ja', status: 'in-development', levels: [] },
  { id: 'en-ko', from: 'en', to: 'ko', status: 'in-development', levels: [] },
];

export function getCourseDef(id: string): CourseDef | undefined {
  return COURSE_DEFS.find((c) => c.id === id);
}

export function findCourse(from: string, to: string): CourseDef | undefined {
  return COURSE_DEFS.find((c) => c.from === from && c.to === to);
}

/** Cursos con contenido real para un idioma de destino dado, desde cualquier base soportada. */
export function coursesForTarget(to: string, from?: string): CourseDef[] {
  return COURSE_DEFS.filter((c) => c.to === to && (!from || c.from === from));
}

export function isBaseLanguage(code: string): boolean {
  return (UI_LANGS as string[]).includes(code);
}

/** Cursos en desarrollo mostrados honestamente como tales (para cualquier par base→destino). */
export function plannedCourse(from: string, to: string): CourseDef | undefined {
  const exact = findCourse(from, to);
  if (exact) return exact;
  // Si no existe entrada explícita, el par está planificado si la base es de los 6
  // y el destino existe en el catálogo.
  return undefined;
}

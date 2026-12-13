import type { CourseContent, Lesson } from '../../types';

const loaders: Record<string, () => Promise<CourseContent>> = {
  'es-it': async () => (await import('./es-it')).default,
  'es-en': async () => (await import('./es-en')).default,
  'en-es': async () => (await import('./en-es')).default,
  'it-es': async () => (await import('./it-es')).default,
  'es-la': async () => (await import('./es-la')).default,
  'es-no': async () => (await import('./es-no')).default,
  'es-fr': async () => (await import('./es-fr')).default,
  'es-de': async () => (await import('./es-de')).default,
  'es-pt': async () => (await import('./es-pt')).default,
  'fr-en': async () => (await import('./fr-en')).default,
  'de-en': async () => (await import('./de-en')).default,
  'pt-it': async () => (await import('./pt-it')).default,
  'it-la': async () => (await import('./it-la')).default,
  'en-la': async () => (await import('./en-la')).default,
};

const cache = new Map<string, CourseContent>();

/** Carga dinámica de contenido de curso (code-splitting por curso). */
export async function loadCourseContent(courseId: string): Promise<CourseContent | null> {
  const hit = cache.get(courseId);
  if (hit) return hit;
  const loader = loaders[courseId];
  if (!loader) return null;
  const content = await loader();
  cache.set(courseId, content);
  return content;
}

export interface LessonRef {
  lesson: Lesson;
  unitId: string;
  unitTitle: string;
  level: string;
  index: number; // índice global en el recorrido
}

/** Recorrido plano: nivel → unidades → lecciones, en orden. */
export function flattenLessons(content: CourseContent): LessonRef[] {
  const out: LessonRef[] = [];
  let index = 0;
  for (const level of content.levels) {
    for (const unit of level.units) {
      for (const lesson of unit.lessons) {
        out.push({ lesson, unitId: unit.id, unitTitle: unit.title, level: level.level, index: index++ });
      }
    }
  }
  return out;
}

export function findLesson(content: CourseContent, lessonId: string): LessonRef | undefined {
  return flattenLessons(content).find((r) => r.lesson.id === lessonId);
}

export function nextLessonId(content: CourseContent, lessonId: string): string | null {
  const flat = flattenLessons(content);
  const i = flat.findIndex((r) => r.lesson.id === lessonId);
  if (i < 0 || i + 1 >= flat.length) return null;
  return flat[i + 1].lesson.id;
}

export function unitOf(content: CourseContent, unitId: string) {
  for (const level of content.levels) {
    const u = level.units.find((u) => u.id === unitId);
    if (u) return { unit: u, level: level.level };
  }
  return undefined;
}

export function levelOfLesson(content: CourseContent, lessonId: string): string | null {
  return findLesson(content, lessonId)?.level ?? null;
}

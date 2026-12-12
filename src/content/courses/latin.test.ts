import { describe, expect, it } from 'vitest';
import esLa from './es-la';
import itLa from './it-la';
import enLa from './en-la';
import { COURSE_DEFS, loadCourseContent } from './index';
import type { CourseContent, Exercise } from '../../types';

const latinCourses: Array<[string, CourseContent]> = [
  ['es-la', esLa],
  ['it-la', itLa],
  ['en-la', enLa],
];

function allExercises(content: CourseContent): Exercise[] {
  return content.levels.flatMap((l) => l.units.flatMap((u) => u.lessons.flatMap((le) => le.exercises)));
}

describe('cursos de latín', () => {
  it('tienen contenido real y ejercicios con id único', () => {
    for (const [id, content] of latinCourses) {
      expect(content.courseId).toBe(id);
      const exs = allExercises(content);
      expect(exs.length).toBeGreaterThan(0);
      const ids = exs.map((e) => e.id);
      expect(new Set(ids).size).toBe(ids.length);
    }
  });

  it('no dependen de TTS: no hay ejercicios de escucha ni dictado', () => {
    for (const [, content] of latinCourses) {
      const audio = allExercises(content).filter(
        (e) => e.type === 'listening' || e.type === 'dictation',
      );
      expect(audio).toEqual([]);
    }
  });

  it('las respuestas están bien formadas', () => {
    for (const [, content] of latinCourses) {
      for (const ex of allExercises(content)) {
        expect(ex.prompt.trim().length).toBeGreaterThan(0);

        if (
          ex.type === 'choice' ||
          ex.type === 'reading' ||
          ex.type === 'listening' ||
          ex.type === 'verb-tense' ||
          ex.type === 'dialogue'
        ) {
          expect(ex.answer).toBeGreaterThanOrEqual(0);
          expect(ex.answer).toBeLessThan(ex.options.length);
        }

        if (ex.type === 'fill-blank' && ex.options) {
          expect(ex.answerIndex).toBeGreaterThanOrEqual(0);
          expect(ex.answerIndex!).toBeLessThan(ex.options.length);
        }

        if (ex.type === 'translate' || ex.type === 'dictation') {
          expect(ex.accepted.length).toBeGreaterThan(0);
          expect(ex.accepted.every((a) => a.trim().length > 0)).toBe(true);
        }

        if (ex.type === 'order-words') {
          expect(ex.words.length).toBeGreaterThan(0);
          expect(ex.answer.trim().length).toBeGreaterThan(0);
        }

        if (ex.type === 'match-pairs') {
          expect(ex.pairs.length).toBeGreaterThan(1);
        }

        if (ex.type === 'conversation') {
          expect(ex.steps.some((s) => s.options)).toBe(true);
          for (const step of ex.steps) {
            if (step.options) expect(step.options.some((o) => o.correct)).toBe(true);
          }
        }
      }
    }
  });

  it('todos los cursos con contenido real se cargan dinámicamente', async () => {
    const real = COURSE_DEFS.filter((c) => c.status !== 'in-development');
    for (const def of real) {
      const content = await loadCourseContent(def.id);
      expect(content).not.toBeNull();
      expect(content!.courseId).toBe(def.id);
    }
  });
});

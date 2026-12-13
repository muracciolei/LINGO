import { describe, expect, it } from 'vitest';
import { COURSE_DEFS, loadCourseContent } from './index';
import { getLanguage } from '../languages';
import type { CourseContent, Exercise } from '../../types';

function allExercises(content: CourseContent): Exercise[] {
  return content.levels.flatMap((l) => l.units.flatMap((u) => u.lessons.flatMap((le) => le.exercises)));
}

const norm = (s: string) => s.toLowerCase().replace(/[.,!?¿¡;:"“”‘’'()-–—]/g, '').trim();
const tokens = (s: string) => s.split(' ').map(norm).filter((t) => t.length > 0).sort().join(' ');

/** Cursos con contenido real (available + sample). */
const realDefs = COURSE_DEFS.filter((c) => c.status !== 'in-development');

describe('todos los cursos con contenido real', () => {
  it('hay cursos reales registrados y cada uno declara niveles', () => {
    expect(realDefs.length).toBeGreaterThan(0);
    for (const def of realDefs) {
      expect(def.levels.length).toBeGreaterThan(0);
      expect(getLanguage(def.from)).toBeDefined();
      expect(getLanguage(def.to)).toBeDefined();
    }
  });

  it('cargan dinámicamente y tienen ids únicos (curso, unidad, lección, ejercicio)', async () => {
    for (const def of realDefs) {
      const content = await loadCourseContent(def.id);
      expect(content, `loadCourseContent(${def.id})`).not.toBeNull();
      expect(content!.courseId).toBe(def.id);

      const exs = allExercises(content!);
      expect(exs.length, `${def.id} sin ejercicios`).toBeGreaterThan(0);

      const ids = new Set<string>();
      for (const level of content!.levels) {
        for (const unit of level.units) {
          ids.add(unit.id);
          for (const lesson of unit.lessons) {
            ids.add(lesson.id);
            for (const ex of lesson.exercises) ids.add(ex.id);
          }
        }
      }
      const total =
        content!.levels.reduce((n, l) => n + l.units.length, 0) +
        content!.levels.reduce((n, l) => n + l.units.reduce((m, u) => m + u.lessons.length, 0), 0) +
        exs.length;
      expect(ids.size, `${def.id} tiene ids duplicados`).toBe(total);
    }
  });

  it('todas las respuestas están bien formadas según el motor de ejercicios', async () => {
    for (const def of realDefs) {
      const content = (await loadCourseContent(def.id))!;
      for (const ex of allExercises(content)) {
        const ctx = `${def.id}/${ex.id}`;
        expect(ex.prompt.trim().length, ctx).toBeGreaterThan(0);
        expect(ex.xp, ctx).toBeGreaterThan(0);
        expect(ex.difficulty >= 1 && ex.difficulty <= 3, ctx).toBe(true);

        if (ex.type === 'translate' || ex.type === 'dictation' || (ex.type === 'fill-blank' && !ex.options)) {
          expect(ex.accepted.length, ctx).toBeGreaterThan(0);
          expect(ex.accepted.every((a) => a.trim().length > 0), ctx).toBe(true);
        }
        if (ex.type === 'translate') expect(['to-target', 'to-base']).toContain(ex.direction);

        if (ex.type === 'choice' || ex.type === 'reading' || ex.type === 'listening' || ex.type === 'verb-tense' || ex.type === 'dialogue') {
          expect(ex.answer >= 0 && ex.answer < ex.options.length, ctx).toBe(true);
          expect(ex.options.length >= 2, ctx).toBe(true);
        }

        if (ex.type === 'image-match') {
          expect(ex.answer >= 0 && ex.answer < ex.images.length, ctx).toBe(true);
          expect(ex.images.length >= 2, ctx).toBe(true);
        }

        if (ex.type === 'fill-blank' && ex.options) {
          expect(ex.answerIndex! >= 0 && ex.answerIndex! < ex.options.length, ctx).toBe(true);
          expect(ex.accepted.length > 0, ctx).toBe(true);
        }

        if (ex.type === 'order-words') {
          expect(tokens(ex.words.join(' ')), ctx).toBe(tokens(ex.answer));
        }

        if (ex.type === 'match-pairs') {
          expect(ex.pairs.length > 1, ctx).toBe(true);
          const rights = ex.pairs.map((p) => p.right);
          expect(new Set(rights).size, ctx).toBe(rights.length);
        }

        if (ex.type === 'error-spot') {
          const words = ex.sentence.split(' ');
          expect(ex.errorIndex >= 0 && ex.errorIndex < words.length, ctx).toBe(true);
          expect(ex.correction.trim().length > 0, ctx).toBe(true);
        }

        if (ex.type === 'dialogue') {
          expect(ex.lines[ex.missingIndex].text, ctx).toBeNull();
          expect(ex.answer >= 0 && ex.answer < ex.options.length, ctx).toBe(true);
        }

        if (ex.type === 'conversation') {
          expect(ex.steps.some((s) => s.options), ctx).toBe(true);
          for (const step of ex.steps) {
            if (step.options) expect(step.options.some((o) => o.correct), ctx).toBe(true);
          }
        }

        if (ex.type === 'listening' || ex.type === 'dictation') {
          expect(ex.audioText.trim().length > 0, ctx).toBe(true);
        }
      }
    }
  });

  it('los cursos sin TTS en el idioma destino no usan escucha ni dictado', async () => {
    for (const def of realDefs) {
      const target = getLanguage(def.to);
      if (target && !target.hasTts) {
        const content = (await loadCourseContent(def.id))!;
        const audio = allExercises(content).filter((e) => e.type === 'listening' || e.type === 'dictation');
        expect(audio, `${def.id} depende de TTS pero ${def.to} no lo tiene`).toEqual([]);
      }
    }
  });

  it('cada lengua base (es, en, it, fr, de, pt) tiene al menos un curso real', () => {
    for (const base of ['es', 'en', 'it', 'fr', 'de', 'pt']) {
      expect(realDefs.some((c) => c.from === base), `falta curso real desde ${base}`).toBe(true);
    }
  });
});

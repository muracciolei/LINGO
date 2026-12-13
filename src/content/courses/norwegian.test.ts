import { describe, expect, it } from 'vitest';
import esNo from './es-no';
import { COURSE_DEFS, loadCourseContent, findCourse } from './index';
import { getLanguage } from '../languages';
import type { CourseContent, Exercise } from '../../types';

function allExercises(content: CourseContent): Exercise[] {
  return content.levels.flatMap((l) => l.units.flatMap((u) => u.lessons.flatMap((le) => le.exercises)));
}

describe('curso es-no (español → noruego)', () => {
  it('está registrado como sample con nivel A1', () => {
    const def = findCourse('es', 'no');
    expect(def).toBeDefined();
    expect(def!.status).toBe('sample');
    expect(def!.levels).toContain('A1');
    expect(getLanguage('no')?.hasTts).toBe(true); // voz nb-NO disponible
  });

  it('tiene contenido real y ejercicios con id único', () => {
    expect(esNo.courseId).toBe('es-no');
    const exs = allExercises(esNo);
    expect(exs.length).toBeGreaterThan(20);
    const ids = exs.map((e) => e.id);
    expect(new Set(ids).size).toBe(ids.length);
    // ids de lección únicos también
    const lessonIds = esNo.levels.flatMap((l) => l.units.flatMap((u) => u.lessons.map((le) => le.id)));
    expect(new Set(lessonIds).size).toBe(lessonIds.length);
  });

  it('las respuestas están bien formadas', () => {
    for (const ex of allExercises(esNo)) {
      expect(ex.prompt.trim().length).toBeGreaterThan(0);
      expect(ex.xp).toBeGreaterThan(0);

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

      if (ex.type === 'image-match') {
        expect(ex.answer).toBeGreaterThanOrEqual(0);
        expect(ex.answer).toBeLessThan(ex.images.length);
      }

      if (ex.type === 'fill-blank' && ex.options) {
        expect(ex.answerIndex).toBeGreaterThanOrEqual(0);
        expect(ex.answerIndex!).toBeLessThan(ex.options.length);
      }

      if (ex.type === 'translate' || ex.type === 'dictation' || (ex.type === 'fill-blank' && !ex.options)) {
        expect(ex.accepted.length).toBeGreaterThan(0);
        expect(ex.accepted.every((a) => a.trim().length > 0)).toBe(true);
      }

      if (ex.type === 'order-words') {
        expect(ex.words.length).toBeGreaterThan(0);
        // las palabras desordenadas son las mismas que la respuesta
        const norm = (s: string) => s.toLowerCase().replace(/[.,!?¿¡]/g, '').trim();
        const tokens = (s: string) => s.split(' ').map(norm).filter((t) => t.length > 0).sort().join(' ');
        expect(tokens(ex.words.join(' '))).toBe(tokens(ex.answer));
      }

      if (ex.type === 'match-pairs') {
        expect(ex.pairs.length).toBeGreaterThan(1);
      }

      if (ex.type === 'error-spot') {
        const words = ex.sentence.split(' ');
        expect(ex.errorIndex).toBeGreaterThanOrEqual(0);
        expect(ex.errorIndex).toBeLessThan(words.length);
        expect(ex.correction.trim().length).toBeGreaterThan(0);
      }

      if (ex.type === 'dialogue') {
        expect(ex.lines[ex.missingIndex].text).toBeNull();
      }

      if (ex.type === 'conversation') {
        expect(ex.steps.some((s) => s.options)).toBe(true);
        for (const step of ex.steps) {
          if (step.options) expect(step.options.some((o) => o.correct)).toBe(true);
        }
      }
    }
  });

  it('aprovecha el TTS del noruego: incluye escucha y dictado', () => {
    const exs = allExercises(esNo);
    expect(exs.some((e) => e.type === 'listening')).toBe(true);
    expect(exs.some((e) => e.type === 'dictation')).toBe(true);
    for (const ex of exs) {
      if (ex.type === 'listening' || ex.type === 'dictation') {
        expect(ex.audioText.trim().length).toBeGreaterThan(0);
      }
    }
  });

  it('se carga dinámicamente desde el registro', async () => {
    const def = COURSE_DEFS.find((c) => c.id === 'es-no')!;
    const content = await loadCourseContent(def.id);
    expect(content).not.toBeNull();
    expect(content!.courseId).toBe('es-no');
  });
});

import type { VocabProgress, VocabState } from '../../types';

/**
 * Repetición espaciada inspirada en SM-2.
 * - Acierto: el intervalo crece (1d → 3d → intervalo × ease).
 * - Error: el intervalo se reinicia y la palabra pasa a "needs-review".
 * Las fechas usan la hora local del dispositivo.
 */

const DAY = 24 * 60 * 60 * 1000;

export function newVocab(word: string, translation: string, now = new Date()): VocabProgress {
  return {
    word,
    translation,
    state: 'new',
    correct: 0,
    errors: 0,
    repetitions: 0,
    lastPracticed: now.toISOString(),
    nextReview: now.toISOString(), // disponible de inmediato
    ease: 2.5,
    intervalDays: 0,
  };
}

export function reviewVocab(v: VocabProgress, correct: boolean, now = new Date()): VocabProgress {
  const ease = Math.max(1.3, v.ease + (correct ? 0.1 : -0.2));
  let intervalDays: number;
  let repetitions: number;
  if (!correct) {
    intervalDays = 0;
    repetitions = 0;
  } else if (v.repetitions === 0) {
    intervalDays = 1;
    repetitions = 1;
  } else if (v.repetitions === 1) {
    intervalDays = 3;
    repetitions = 2;
  } else {
    intervalDays = Math.max(1, Math.round(v.intervalDays * ease));
    repetitions = v.repetitions + 1;
  }

  const nextReview = new Date(now.getTime() + intervalDays * DAY).toISOString();

  let state: VocabState;
  if (!correct) state = 'needs-review';
  else if (repetitions >= 4) state = 'mastered';
  else if (repetitions >= 2) state = 'progressing';
  else state = 'learning';

  return {
    ...v,
    state,
    correct: v.correct + (correct ? 1 : 0),
    errors: v.errors + (correct ? 0 : 1),
    repetitions,
    lastPracticed: now.toISOString(),
    nextReview,
    ease,
    intervalDays,
  };
}

export function isDue(v: VocabProgress, now = new Date()): boolean {
  if (v.state === 'needs-review') return true;
  return new Date(v.nextReview).getTime() <= now.getTime();
}

export function dueWords(vocab: Record<string, VocabProgress>, now = new Date()): VocabProgress[] {
  return Object.values(vocab)
    .filter((v) => isDue(v, now))
    .sort((a, b) => new Date(a.nextReview).getTime() - new Date(b.nextReview).getTime());
}

export function vocabKey(word: string): string {
  return word.trim().toLowerCase();
}

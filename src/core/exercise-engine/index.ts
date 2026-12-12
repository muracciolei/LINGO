import type { Exercise } from '../../types';

/**
 * Motor de ejercicios: validación pura de respuestas por tipo.
 * No depende de React: se puede probar con Vitest.
 */

/** Normaliza texto para comparar: minúsculas, sin puntuación final, espacios simples. */
export function normalizeText(s: string): string {
  return s
    .toLowerCase()
    .trim()
    .replace(/[.,!?¡¿;:'"“”‘’()\-–—]/g, '')
    .replace(/\s+/g, ' ')
    .trim();
}

export function textEquals(input: string, accepted: string[]): boolean {
  const n = normalizeText(input);
  return accepted.some((a) => normalizeText(a) === n);
}

export type Answer =
  | string // texto libre (translate, fill-blank sin opciones, dictation)
  | number // índice de opción
  | number[] // secuencia de índices (conversation)
  | string[] // palabras ordenadas (order-words)
  | Record<string, string>; // match-pairs: left -> right

export interface ValidationResult {
  correct: boolean;
  expected?: string;
}

export function validateExercise(ex: Exercise, answer: Answer): ValidationResult {
  switch (ex.type) {
    case 'translate':
      return { correct: textEquals(String(answer), ex.accepted) };

    case 'choice':
    case 'listening':
    case 'reading':
    case 'verb-tense':
    case 'dialogue':
      return {
        correct: Number(answer) === ex.answer,
        expected: ex.options[ex.answer],
      };

    case 'image-match':
      return {
        correct: Number(answer) === ex.answer,
        expected: ex.images[ex.answer],
      };

    case 'fill-blank': {
      if (ex.options && typeof answer === 'number') {
        return { correct: answer === ex.answerIndex, expected: ex.options[ex.answerIndex ?? 0] };
      }
      return { correct: textEquals(String(answer), ex.accepted), expected: ex.accepted[0] };
    }

    case 'order-words': {
      const words = Array.isArray(answer) ? answer : [];
      return { correct: normalizeText(words.join(' ')) === normalizeText(ex.answer), expected: ex.answer };
    }

    case 'match-pairs': {
      const map = (answer ?? {}) as Record<string, string>;
      const allCorrect = ex.pairs.every((p) => map[p.left] === p.right);
      return { correct: allCorrect };
    }

    case 'error-spot':
      return {
        correct: Number(answer) === ex.errorIndex,
        expected: ex.correction,
      };

    case 'conversation': {
      const picks = (Array.isArray(answer) ? answer : []) as number[];
      let ok = true;
      let userIdx = 0;
      for (const step of ex.steps) {
        if (step.options) {
          const chosen = step.options[picks[userIdx]];
          if (!chosen || !chosen.correct) ok = false;
          userIdx++;
        }
      }
      return { correct: ok };
    }

    case 'dictation':
      return { correct: textEquals(String(answer), ex.accepted), expected: ex.audioText };

    default:
      return { correct: false };
  }
}

/** Baraja una copia del array (para opciones/orden de palabras). */
export function shuffle<T>(arr: T[], rand: () => number = Math.random): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

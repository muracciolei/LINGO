import { describe, expect, it } from 'vitest';
import { normalizeText, shuffle, textEquals, validateExercise } from './index';
import type { Exercise } from '../../types';

describe('normalizeText / textEquals', () => {
  it('ignora mayúsculas, espacios y puntuación', () => {
    expect(normalizeText('  Mi chiamo Ana. ')).toBe('mi chiamo ana');
    expect(textEquals('¡CIAO!', ['ciao'])).toBe(true);
    expect(textEquals('adiós', ['adiós', 'hasta luego'])).toBe(true);
    expect(textEquals('hola', ['adiós'])).toBe(false);
  });
});

describe('validateExercise', () => {
  it('translate acepta cualquiera de las respuestas válidas', () => {
    const ex: Exercise = {
      id: 't1', type: 'translate', prompt: ' Traduce', text: 'Adiós',
      direction: 'to-target', accepted: ['arrivederci', 'ciao'], xp: 10, difficulty: 1, tags: [],
    };
    expect(validateExercise(ex, 'Arrivederci!').correct).toBe(true);
    expect(validateExercise(ex, 'nos vemos').correct).toBe(false);
  });

  it('choice compara el índice', () => {
    const ex: Exercise = {
      id: 't2', type: 'choice', prompt: '', question: '¿7?',
      options: ['sette', 'sei'], answer: 0, xp: 10, difficulty: 1, tags: [],
    };
    expect(validateExercise(ex, 0).correct).toBe(true);
    expect(validateExercise(ex, 1).correct).toBe(false);
  });

  it('order-words compara la oración normalizada', () => {
    const ex: Exercise = {
      id: 't3', type: 'order-words', prompt: '', words: ['stai', 'Come', '?'],
      answer: 'Come stai?', xp: 10, difficulty: 1, tags: [],
    };
    expect(validateExercise(ex, ['Come', 'stai', '?']).correct).toBe(true);
    expect(validateExercise(ex, ['stai', 'Come', '?']).correct).toBe(false);
  });

  it('match-pairs exige todas las parejas correctas', () => {
    const ex: Exercise = {
      id: 't4', type: 'match-pairs', prompt: '',
      pairs: [{ left: 'Hola', right: 'Ciao' }, { left: 'Gracias', right: 'Grazie' }],
      xp: 10, difficulty: 1, tags: [],
    };
    expect(validateExercise(ex, { Hola: 'Ciao', Gracias: 'Grazie' }).correct).toBe(true);
    expect(validateExercise(ex, { Hola: 'Ciao', Gracias: 'Ciao' }).correct).toBe(false);
  });

  it('conversation valida cada paso', () => {
    const ex: Exercise = {
      id: 't5', type: 'conversation', prompt: '',
      steps: [
        { speaker: 'tutor', text: 'Ciao' },
        { speaker: 'user', options: [{ text: 'Ciao!', correct: true }, { text: 'No', correct: false }] },
      ],
      xp: 10, difficulty: 1, tags: [],
    };
    expect(validateExercise(ex, [0]).correct).toBe(true);
    expect(validateExercise(ex, [1]).correct).toBe(false);
  });

  it('error-spot detecta la palabra incorrecta', () => {
    const ex: Exercise = {
      id: 't6', type: 'error-spot', prompt: '', sentence: 'Mi chiamo sono Ana',
      errorIndex: 2, correction: 'quitar «sono»', xp: 10, difficulty: 1, tags: [],
    };
    expect(validateExercise(ex, 2).correct).toBe(true);
    expect(validateExercise(ex, 0).correct).toBe(false);
  });
});

describe('shuffle', () => {
  it('no muta el array original y conserva los elementos', () => {
    const src = [1, 2, 3, 4, 5];
    const out = shuffle(src, () => 0.5);
    expect(src).toEqual([1, 2, 3, 4, 5]);
    expect([...out].sort()).toEqual([1, 2, 3, 4, 5]);
  });
});

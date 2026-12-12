import { describe, expect, it } from 'vitest';
import { dueWords, isDue, newVocab, reviewVocab, vocabKey } from './index';

describe('spaced repetition (SM-2 adaptado)', () => {
  it('una palabra nueva está disponible de inmediato', () => {
    const v = newVocab('ciao', 'hola');
    expect(v.state).toBe('new');
    expect(isDue(v)).toBe(true);
  });

  it('los aciertos agrandan el intervalo: 1d, 3d, luego ×ease', () => {
    const now = new Date('2026-12-12T10:00:00');
    let v = newVocab('ciao', 'hola', now);
    v = reviewVocab(v, true, now);
    expect(v.intervalDays).toBe(1);
    expect(v.state).toBe('learning');
    const later = new Date('2026-12-13T10:00:00');
    v = reviewVocab(v, true, later);
    expect(v.intervalDays).toBe(3);
    expect(v.state).toBe('progressing');
    const later2 = new Date('2026-12-16T10:00:00');
    v = reviewVocab(v, true, later2);
    expect(v.intervalDays).toBeGreaterThanOrEqual(7);
  });

  it('un error reinicia el intervalo y marca needs-review', () => {
    let v = newVocab('grazie', 'gracias');
    v = reviewVocab(v, true);
    v = reviewVocab(v, true);
    v = reviewVocab(v, false);
    expect(v.state).toBe('needs-review');
    expect(v.intervalDays).toBe(0);
    expect(isDue(v)).toBe(true);
  });

  it('tras varias repeticiones correctas la palabra queda dominada', () => {
    let v = newVocab('mela', 'manzana');
    const t = new Date('2026-01-01T00:00:00');
    for (let i = 0; i < 5; i++) v = reviewVocab(v, true, new Date(t.getTime() + i * 30 * 86400000));
    expect(v.state).toBe('mastered');
  });

  it('dueWords devuelve solo las pendientes ordenadas por fecha', () => {
    const now = new Date('2026-12-12T12:00:00');
    const a = reviewVocab(newVocab('uno', 'uno', now), false, now); // needs-review
    const b = { ...newVocab('due', 'dos', now), nextReview: new Date('2027-01-01').toISOString() }; // futura
    const c = reviewVocab(newVocab('tre', 'tres', now), false, now); // needs-review → pendiente
    const due = dueWords({ [vocabKey('uno')]: a, [vocabKey('due')]: b, [vocabKey('tre')]: c }, now);
    expect(due.map((d) => d.word)).toEqual(['uno', 'tre']);
  });
});

import { describe, expect, it } from 'vitest';
import { localDayKey, touchStreak, xpForExercise, computeNewBadges } from './index';
import type { UserProfile } from '../../types';

function baseProfile(over: Partial<UserProfile> = {}): UserProfile {
  return {
    id: 'u1', name: 'Ana', avatar: '🦊', uiLanguage: 'es', createdAt: '2026-01-01',
    goal: 'goalGeneral', dailyMinutes: 10, dailyXpGoal: 20,
    preferences: { hearts: true, sound: true, reduceMotion: false, theme: 'system' },
    courses: {}, activeCourseId: null, xp: 0, coins: 0, dailyXp: {},
    lastActiveDate: null, streak: 0, bestStreak: 0, badges: [],
    ...over,
  };
}

describe('racha diaria (fecha local)', () => {
  it('la primera actividad inicia la racha en 1', () => {
    const p = baseProfile();
    const now = new Date('2026-12-12T10:00:00');
    const r = touchStreak(p, now);
    expect(r.streak).toBe(1);
    expect(r.gained).toBe(true);
  });

  it('actividad el mismo día no duplica', () => {
    const today = localDayKey(new Date('2026-12-12T09:00:00'));
    const p = baseProfile({ lastActiveDate: today, streak: 5 });
    const r = touchStreak(p, new Date('2026-12-12T18:00:00'));
    expect(r.streak).toBe(5);
    expect(r.gained).toBe(false);
  });

  it('actividad al día siguiente incrementa; si no, se reinicia', () => {
    const p = baseProfile({ lastActiveDate: localDayKey(new Date('2026-12-11T10:00:00')), streak: 4 });
    expect(touchStreak(p, new Date('2026-12-12T08:00:00')).streak).toBe(5);
    const old = baseProfile({ lastActiveDate: localDayKey(new Date('2026-12-09T10:00:00')), streak: 9 });
    expect(touchStreak(old, new Date('2026-12-12T08:00:00')).streak).toBe(1);
  });
});

describe('XP', () => {
  it('sin acierto no hay XP; la dificultad multiplica', () => {
    expect(xpForExercise(10, 1, false)).toBe(0);
    expect(xpForExercise(10, 1, true)).toBe(10);
    expect(xpForExercise(10, 3, true)).toBe(20);
  });
});

describe('insignias', () => {
  it('firstLesson se otorga al completar una lección', () => {
    const p = baseProfile({
      courses: {
        'es-it': {
          courseId: 'es-it', level: 'A1', completedLessons: ['x'], unlockedLessons: [], completedUnits: [],
          vocabulary: {}, totals: { exercises: 5, correct: 5, xp: 50, lessons: 1, units: 0, seconds: 60, skills: {} },
          lastSession: null, startedAt: '2026-01-01',
        },
      },
    });
    expect(computeNewBadges(p)).toContain('firstLesson');
    expect(computeNewBadges(p)).toContain('perfect');
  });
});

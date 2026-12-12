import type { UserProfile } from '../../types';

/** Devuelve la fecha local del dispositivo en formato YYYY-MM-DD (sin problemas de zona horaria). */
export function localDayKey(d = new Date()): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function yesterdayKey(d = new Date()): string {
  return localDayKey(new Date(d.getTime() - 24 * 60 * 60 * 1000));
}

/**
 * Actualiza la racha usando la fecha local. Devuelve {streak, gained}.
 * - Si hoy ya hubo actividad: no cambia.
 * - Si la última actividad fue ayer: +1.
 * - Si fue antes: se reinicia a 1.
 */
export function touchStreak(profile: UserProfile, now = new Date()): { streak: number; gained: boolean } {
  const today = localDayKey(now);
  if (profile.lastActiveDate === today) return { streak: profile.streak, gained: false };
  const streak = profile.lastActiveDate === yesterdayKey(now) ? profile.streak + 1 : 1;
  return { streak, gained: true };
}

export const DAILY_GOALS = {
  casual: 10,
  normal: 20,
  intense: 30,
  extreme: 50,
} as const;

export type DailyGoalKey = keyof typeof DAILY_GOALS;

/** XP otorgados por un ejercicio según dificultad y acierto. */
export function xpForExercise(baseXp: number, difficulty: number, correct: boolean): number {
  if (!correct) return 0;
  const mult = 1 + (difficulty - 1) * 0.5;
  return Math.round(baseXp * mult);
}

export const LESSON_BONUS = 10;
export const UNIT_BONUS = 50;
export const PERFECT_BONUS = 15;
export const DAILY_GOAL_BONUS = 20;

/** Monedas: solo por aprendizaje efectivo. */
export function coinsFor(correct: boolean, lessonCompleted: boolean): number {
  let c = 0;
  if (correct) c += 1;
  if (lessonCompleted) c += 5;
  return c;
}

// ---------- Insignias ----------

export interface BadgeDef {
  id: string;
  check: (p: UserProfile) => boolean;
}

export const BADGES: BadgeDef[] = [
  {
    id: 'firstLesson',
    check: (p) => totalLessons(p) >= 1,
  },
  {
    id: 'firstUnit',
    check: (p) => totalUnits(p) >= 1,
  },
  {
    id: 'words100',
    check: (p) => learnedWords(p) >= 100,
  },
  {
    id: 'words500',
    check: (p) => learnedWords(p) >= 500,
  },
  {
    id: 'week',
    check: (p) => p.bestStreak >= 7,
  },
  {
    id: 'days30',
    check: (p) => p.bestStreak >= 30,
  },
  {
    id: 'lessons100',
    check: (p) => totalLessons(p) >= 100,
  },
  {
    id: 'firstLevel',
    check: (p) => Object.values(p.courses).some((c) => c.completedUnits.length >= 4 && Object.values(p.courses).length > 0 && levelCompleted(c)),
  },
  {
    id: 'perfect',
    check: (p) => Object.values(p.courses).some((c) => c.totals.exercises > 0 && c.totals.correct === c.totals.exercises && c.totals.lessons >= 1),
  },
  {
    id: 'vocabMaster',
    check: (p) => masteredWords(p) >= 50,
  },
];

function totalLessons(p: UserProfile): number {
  return Object.values(p.courses).reduce((a, c) => a + c.totals.lessons, 0);
}
function totalUnits(p: UserProfile): number {
  return Object.values(p.courses).reduce((a, c) => a + c.totals.units, 0);
}
export function learnedWords(p: UserProfile): number {
  return Object.values(p.courses).reduce(
    (a, c) => a + Object.values(c.vocabulary).filter((v) => v.state !== 'new' && v.correct > 0).length,
    0,
  );
}
export function masteredWords(p: UserProfile): number {
  return Object.values(p.courses).reduce(
    (a, c) => a + Object.values(c.vocabulary).filter((v) => v.state === 'mastered').length,
    0,
  );
}
export function seenWords(p: UserProfile): number {
  return Object.values(p.courses).reduce((a, c) => a + Object.keys(c.vocabulary).length, 0);
}
function levelCompleted(c: { completedUnits: string[] }): boolean {
  // Un nivel se considera completado cuando todas sus unidades están hechas:
  // se evalúa en el store con el contenido real; aquí usamos >= 4 unidades como aproximación
  // y el store lo verifica contra el contenido del curso.
  return c.completedUnits.length >= 4;
}

export function computeNewBadges(p: UserProfile): string[] {
  return BADGES.filter((b) => !p.badges.includes(b.id) && b.check(p)).map((b) => b.id);
}

import type { CourseProgress, SessionRecord, UserProfile } from '../../types';
import { localDayKey } from '../gamification';

/** Estadísticas agregadas a partir de datos reales (perfil + sesiones). */

export interface AggregatedStats {
  totalXp: number;
  weeklyXp: number;
  lessons: number;
  units: number;
  wordsSeen: number;
  wordsLearned: number;
  wordsMastered: number;
  studySeconds: number;
  streak: number;
  bestStreak: number;
  accuracy: number; // 0..1
  xpByDay: { day: string; xp: number }[]; // últimos 7 días
  accuracyBySession: { label: string; accuracy: number }[]; // últimas 10 sesiones
  skillDistribution: { skill: string; count: number }[]; // por tags de ejercicios
  activityByDay: { day: string; minutes: number }[];
}

function lastNDays(n: number): string[] {
  const out: string[] = [];
  for (let i = n - 1; i >= 0; i--) out.push(localDayKey(new Date(Date.now() - i * 86400000)));
  return out;
}

export function aggregateStats(profile: UserProfile, sessions: SessionRecord[], skillCounts: Record<string, number>): AggregatedStats {
  const courses = Object.values(profile.courses);
  const totals = courses.reduce(
    (a, c) => ({
      exercises: a.exercises + c.totals.exercises,
      correct: a.correct + c.totals.correct,
      seconds: a.seconds + c.totals.seconds,
      lessons: a.lessons + c.totals.lessons,
      units: a.units + c.totals.units,
    }),
    { exercises: 0, correct: 0, seconds: 0, lessons: 0, units: 0 },
  );

  const wordsSeen = courses.reduce((a, c) => a + Object.keys(c.vocabulary).length, 0);
  const wordsLearned = courses.reduce(
    (a, c) => a + Object.values(c.vocabulary).filter((v) => v.correct > 0 && v.state !== 'new').length,
    0,
  );
  const wordsMastered = courses.reduce(
    (a, c) => a + Object.values(c.vocabulary).filter((v) => v.state === 'mastered').length,
    0,
  );

  const days = lastNDays(7);
  const xpByDay = days.map((d) => ({ day: d.slice(5), xp: profile.dailyXp[d] ?? 0 }));
  const activityByDay = days.map((d) => ({
    day: d.slice(5),
    minutes: Math.round(
      sessions.filter((s) => s.date === d).reduce((a, s) => a + s.seconds, 0) / 60,
    ),
  }));

  const weekStart = localDayKey(new Date(Date.now() - 6 * 86400000));
  const weeklyXp = Object.entries(profile.dailyXp)
    .filter(([d]) => d >= weekStart)
    .reduce((a, [, xp]) => a + xp, 0);

  const recent = [...sessions].slice(-10);
  const accuracyBySession = recent.map((s, i) => ({
    label: `#${sessions.length - recent.length + i + 1}`,
    accuracy: s.total > 0 ? Math.round((s.correct / s.total) * 100) : 0,
  }));

  const skillDistribution = Object.entries(skillCounts)
    .map(([skill, count]) => ({ skill, count }))
    .sort((a, b) => b.count - a.count)
    .slice(0, 6);

  return {
    totalXp: profile.xp,
    weeklyXp,
    lessons: totals.lessons,
    units: totals.units,
    wordsSeen,
    wordsLearned,
    wordsMastered,
    studySeconds: totals.seconds,
    streak: profile.streak,
    bestStreak: profile.bestStreak,
    accuracy: totals.exercises > 0 ? totals.correct / totals.exercises : 0,
    xpByDay,
    accuracyBySession,
    skillDistribution,
    activityByDay,
  };
}

export function formatDuration(seconds: number): string {
  if (seconds < 60) return `${seconds}s`;
  const m = Math.floor(seconds / 60);
  if (m < 60) return `${m}m`;
  const h = Math.floor(m / 60);
  return `${h}h ${m % 60}m`;
}

export type { CourseProgress };

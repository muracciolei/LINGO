import { create } from 'zustand';
import type {
  CourseProgress,
  Exercise,
  SessionRecord,
  UILang,
  UserProfile,
} from '../types';
import { resolveUILanguage, persistUILanguage } from '../services/language-detection';
import {
  addSession,
  clearSessions,
  deleteProfile,
  exportData,
  getAllSessions,
  importData,
  loadProfile,
  saveProfile,
} from '../services/storage';
import { newVocab, reviewVocab, vocabKey } from '../core/spaced-repetition';
import {
  computeNewBadges,
  coinsFor,
  DAILY_GOAL_BONUS,
  LESSON_BONUS,
  localDayKey,
  PERFECT_BONUS,
  touchStreak,
  UNIT_BONUS,
  xpForExercise,
} from '../core/gamification';
import { findLesson, flattenLessons, loadCourseContent, nextLessonId, unitOf } from '../content/courses';
import { getCourseDef } from '../content/courses';

export interface ExerciseOutcome {
  correct: boolean;
  xpGained: number;
  coinsGained: number;
  newBadges: string[];
}

export interface LessonOutcome {
  xpGained: number;
  accuracy: number;
  newWords: string[];
  nextLessonId: string | null;
  unitCompleted: boolean;
  newBadges: string[];
  perfect: boolean;
}

interface OnboardingInput {
  name: string;
  avatar: string;
  uiLanguage: UILang;
  courseId: string;
  level: string;
  goal: string;
  dailyMinutes: number;
  dailyXpGoal: number;
}

interface AppState {
  ready: boolean;
  profile: UserProfile | null;
  uiLang: UILang;
  sessions: SessionRecord[];

  hydrate: () => Promise<void>;
  setUILang: (lang: UILang) => void;
  createProfile: (input: OnboardingInput) => Promise<void>;
  updateProfile: (patch: Partial<Pick<UserProfile, 'name' | 'avatar' | 'goal' | 'dailyMinutes' | 'dailyXpGoal'>>) => void;
  setPreference: <K extends keyof UserProfile['preferences']>(key: K, value: UserProfile['preferences'][K]) => void;
  addCourse: (courseId: string) => Promise<void>;
  setActiveCourse: (courseId: string) => void;
  removeCourse: (courseId: string) => void;
  setCourseLevel: (courseId: string, level: string) => void;

  recordExercise: (opts: { courseId: string; exercise: Exercise; correct: boolean }) => ExerciseOutcome;
  startLesson: (courseId: string, lessonId: string) => void;
  finishLesson: (
    courseId: string,
    lessonId: string,
    results: { exercise: Exercise; correct: boolean }[],
    durationSec: number,
  ) => Promise<LessonOutcome>;

  exportJson: () => Promise<string>;
  importJson: (text: string) => Promise<void>;
  resetAll: () => Promise<void>;
}

function emptyCourseProgress(courseId: string): CourseProgress {
  return {
    courseId,
    level: 'Pre-A1',
    completedLessons: [],
    unlockedLessons: [],
    completedUnits: [],
    vocabulary: {},
    totals: { exercises: 0, correct: 0, xp: 0, lessons: 0, units: 0, seconds: 0, skills: {} },
    lastSession: null,
    startedAt: new Date().toISOString(),
  };
}

let persistTimer: ReturnType<typeof setTimeout> | null = null;

function schedulePersist(get: () => UserProfile | null) {
  if (persistTimer) clearTimeout(persistTimer);
  persistTimer = setTimeout(() => {
    const p = get();
    if (p) saveProfile(p).catch(() => {});
  }, 150);
}

export const useAppStore = create<AppState>((set, get) => ({
  ready: false,
  profile: null,
  uiLang: resolveUILanguage(),
  sessions: [],

  hydrate: async () => {
    const [profile, sessions] = await Promise.all([loadProfile(), getAllSessions().catch(() => [] as SessionRecord[])]);
    set({ profile, sessions, uiLang: profile?.uiLanguage ?? resolveUILanguage(), ready: true });
  },

  setUILang: (lang) => {
    persistUILanguage(lang);
    set({ uiLang: lang });
    const p = get().profile;
    if (p) {
      const next = { ...p, uiLanguage: lang };
      set({ profile: next });
      schedulePersist(() => get().profile);
    }
  },

  createProfile: async (input) => {
    const courseId = input.courseId;
    const progress = emptyCourseProgress(courseId);
    // Desbloquea la primera lección del curso real
    const content = await loadCourseContent(courseId);
    if (content) {
      const flat = flattenLessons(content);
      if (flat.length > 0) progress.unlockedLessons = [flat[0].lesson.id];
    }
    progress.level = input.level;
    const profile: UserProfile = {
      id: `u_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`,
      name: input.name.trim() || 'Learner',
      avatar: input.avatar,
      uiLanguage: input.uiLanguage,
      createdAt: new Date().toISOString(),
      goal: input.goal,
      dailyMinutes: input.dailyMinutes,
      dailyXpGoal: input.dailyXpGoal,
      preferences: { hearts: true, sound: true, reduceMotion: false, theme: 'system' },
      courses: { [courseId]: progress },
      activeCourseId: courseId,
      xp: 0,
      coins: 0,
      dailyXp: {},
      lastActiveDate: null,
      streak: 0,
      bestStreak: 0,
      badges: [],
    };
    persistUILanguage(input.uiLanguage);
    await saveProfile(profile);
    set({ profile, uiLang: input.uiLanguage, ready: true });
  },

  updateProfile: (patch) => {
    const p = get().profile;
    if (!p) return;
    set({ profile: { ...p, ...patch } });
    schedulePersist(() => get().profile);
  },

  setPreference: (key, value) => {
    const p = get().profile;
    if (!p) return;
    set({ profile: { ...p, preferences: { ...p.preferences, [key]: value } } });
    schedulePersist(() => get().profile);
  },

  addCourse: async (courseId) => {
    const p = get().profile;
    if (!p || p.courses[courseId]) return;
    const progress = emptyCourseProgress(courseId);
    const content = await loadCourseContent(courseId);
    if (content) {
      const flat = flattenLessons(content);
      if (flat.length > 0) progress.unlockedLessons = [flat[0].lesson.id];
    }
    set({ profile: { ...p, courses: { ...p.courses, [courseId]: progress }, activeCourseId: p.activeCourseId ?? courseId } });
    schedulePersist(() => get().profile);
  },

  setActiveCourse: (courseId) => {
    const p = get().profile;
    if (!p || !p.courses[courseId]) return;
    set({ profile: { ...p, activeCourseId: courseId } });
    schedulePersist(() => get().profile);
  },

  removeCourse: (courseId) => {
    const p = get().profile;
    if (!p) return;
    const courses = { ...p.courses };
    delete courses[courseId];
    const activeCourseId =
      p.activeCourseId === courseId ? (Object.keys(courses)[0] ?? null) : p.activeCourseId;
    set({ profile: { ...p, courses, activeCourseId } });
    schedulePersist(() => get().profile);
  },

  setCourseLevel: (courseId, level) => {
    const p = get().profile;
    if (!p || !p.courses[courseId]) return;
    set({
      profile: {
        ...p,
        courses: { ...p.courses, [courseId]: { ...p.courses[courseId], level } },
      },
    });
    schedulePersist(() => get().profile);
  },

  recordExercise: ({ courseId, exercise, correct }) => {
    const p = get().profile;
    if (!p) return { correct, xpGained: 0, coinsGained: 0, newBadges: [] };
    const cp = p.courses[courseId];
    if (!cp) return { correct, xpGained: 0, coinsGained: 0, newBadges: [] };

    const today = localDayKey();
    const { streak, gained } = touchStreak(p);
    const xpGained = xpForExercise(exercise.xp, exercise.difficulty, correct);
    const coinsGained = coinsFor(correct, false);

    const vocabulary = { ...cp.vocabulary };
    for (const item of exercise.vocabulary ?? []) {
      const k = vocabKey(item.word);
      const current = vocabulary[k] ?? newVocab(item.word, item.translation);
      vocabulary[k] = reviewVocab(current, correct);
    }

    const skills = { ...cp.totals.skills };
    for (const tag of exercise.tags) skills[tag] = (skills[tag] ?? 0) + 1;

    const nextCp: CourseProgress = {
      ...cp,
      vocabulary,
      totals: {
        exercises: cp.totals.exercises + 1,
        correct: cp.totals.correct + (correct ? 1 : 0),
        xp: cp.totals.xp + xpGained,
        lessons: cp.totals.lessons,
        units: cp.totals.units,
        seconds: cp.totals.seconds,
        skills,
      },
    };

    let next: UserProfile = {
      ...p,
      xp: p.xp + xpGained,
      coins: p.coins + coinsGained,
      dailyXp: { ...p.dailyXp, [today]: (p.dailyXp[today] ?? 0) + xpGained },
      lastActiveDate: today,
      streak,
      bestStreak: Math.max(p.bestStreak, streak),
      courses: { ...p.courses, [courseId]: nextCp },
    };

    // Bono de objetivo diario (una vez al día)
    if (gained || (next.dailyXp[today] ?? 0) >= p.dailyXpGoal) {
      const before = p.dailyXp[today] ?? 0;
      if (before < p.dailyXpGoal && (next.dailyXp[today] ?? 0) >= p.dailyXpGoal) {
        next = { ...next, xp: next.xp + DAILY_GOAL_BONUS, dailyXp: { ...next.dailyXp, [today]: (next.dailyXp[today] ?? 0) + DAILY_GOAL_BONUS } };
      }
    }

    const newBadges = computeNewBadges(next);
    if (newBadges.length) next = { ...next, badges: [...next.badges, ...newBadges] };

    set({ profile: next });
    schedulePersist(() => get().profile);
    return { correct, xpGained, coinsGained, newBadges };
  },

  startLesson: (courseId, lessonId) => {
    const p = get().profile;
    if (!p || !p.courses[courseId]) return;
    const cp = p.courses[courseId];
    set({
      profile: {
        ...p,
        courses: { ...p.courses, [courseId]: { ...cp, lastSession: { lessonId, exerciseIndex: 0 } } },
      },
    });
    schedulePersist(() => get().profile);
  },

  finishLesson: async (courseId, lessonId, results, durationSec) => {
    const p = get().profile!;
    const cp = p.courses[courseId];
    const content = await loadCourseContent(courseId);
    const ref = content ? findLesson(content, lessonId) : undefined;

    const correctCount = results.filter((r) => r.correct).length;
    const total = results.length;
    const accuracy = total > 0 ? correctCount / total : 0;
    const perfect = total > 0 && correctCount === total;

    let xpGained = LESSON_BONUS + (perfect ? PERFECT_BONUS : 0) + Math.round(accuracy * 10);

    const completedLessons = cp.completedLessons.includes(lessonId)
      ? cp.completedLessons
      : [...cp.completedLessons, lessonId];

    const unlockedLessons = [...cp.unlockedLessons];
    const nextId = content ? nextLessonId(content, lessonId) : null;
    if (nextId && !unlockedLessons.includes(nextId)) unlockedLessons.push(nextId);

    // Unidad completada cuando todas sus lecciones están hechas
    let unitCompleted = false;
    let completedUnits = [...cp.completedUnits];
    if (content && ref) {
      const u = unitOf(content, ref.unitId);
      if (u && u.unit.lessons.every((l) => completedLessons.includes(l.id)) && !completedUnits.includes(ref.unitId)) {
        completedUnits.push(ref.unitId);
        unitCompleted = true;
        xpGained += UNIT_BONUS;
      }
    }

    const newWords = results
      .flatMap((r) => r.exercise.vocabulary ?? [])
      .map((v) => v.word)
      .filter((w, i, arr) => arr.indexOf(w) === i);

    const today = localDayKey();
    const session: SessionRecord = {
      date: today,
      courseId,
      lessonId,
      xp: results.reduce((a, r) => a + xpForExercise(r.exercise.xp, r.exercise.difficulty, r.correct), 0) + LESSON_BONUS,
      correct: correctCount,
      total,
      seconds: durationSec,
    };
    await addSession(session);

    const nextCp: CourseProgress = {
      ...cp,
      completedLessons,
      unlockedLessons,
      completedUnits,
      lastSession: null,
      totals: {
        ...cp.totals,
        lessons: cp.totals.lessons + 1,
        units: cp.totals.units + (unitCompleted ? 1 : 0),
        seconds: cp.totals.seconds + durationSec,
      },
    };

    let next: UserProfile = {
      ...p,
      xp: p.xp + xpGained,
      coins: p.coins + coinsFor(true, true),
      dailyXp: { ...p.dailyXp, [today]: (p.dailyXp[today] ?? 0) + xpGained },
      lastActiveDate: today,
      streak: p.lastActiveDate === today ? p.streak : p.streak, // ya tocada en recordExercise
      courses: { ...p.courses, [courseId]: nextCp },
    };
    next = { ...next, bestStreak: Math.max(next.bestStreak, next.streak) };

    const newBadges = computeNewBadges(next);
    if (newBadges.length) next = { ...next, badges: [...next.badges, ...newBadges] };

    set({ profile: next, sessions: [...get().sessions, { ...session, id: get().sessions.length + 1 }] });
    await saveProfile(next);

    return { xpGained, accuracy, newWords, nextLessonId: nextId, unitCompleted, newBadges, perfect };
  },

  exportJson: async () => {
    const bundle = await exportData();
    return JSON.stringify(bundle, null, 2);
  },

  importJson: async (text) => {
    const parsed = JSON.parse(text);
    const profile = await importData(parsed);
    const sessions = await getAllSessions();
    set({ profile, sessions, uiLang: profile.uiLanguage });
  },

  resetAll: async () => {
    await deleteProfile();
    await clearSessions();
    try {
      localStorage.clear();
    } catch {}
    set({ profile: null, sessions: [], uiLang: resolveUILanguage() });
  },
}));

/** Helper para páginas: contenido del curso activo ya cargado. */
export async function loadActiveCourse() {
  const p = useAppStore.getState().profile;
  const id = p?.activeCourseId;
  if (!id) return null;
  return { courseId: id, content: await loadCourseContent(id), def: getCourseDef(id) };
}

import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAppStore } from '../store';
import { useT } from '../hooks/useT';
import { Mascot } from '../components/common/Mascot';
import { getLanguage } from '../content/languages';
import { getCourseDef, loadCourseContent, flattenLessons } from '../content/courses';
import type { CourseContent } from '../types';
import { dueWords } from '../core/spaced-repetition';
import { localDayKey } from '../core/gamification';

export default function Home() {
  const t = useT();
  const navigate = useNavigate();
  const profile = useAppStore((s) => s.profile);
  const [content, setContent] = useState<CourseContent | null>(null);

  const courseId = profile?.activeCourseId ?? null;
  const cp = courseId ? profile?.courses[courseId] : undefined;
  const def = courseId ? getCourseDef(courseId) : undefined;

  useEffect(() => {
    let alive = true;
    if (courseId) loadCourseContent(courseId).then((c) => alive && setContent(c));
    return () => { alive = false; };
  }, [courseId]);

  const flat = useMemo(() => (content ? flattenLessons(content) : []), [content]);
  const nextLesson = useMemo(() => {
    if (!cp || flat.length === 0) return null;
    if (cp.lastSession?.lessonId && cp.unlockedLessons.includes(cp.lastSession.lessonId)) {
      return flat.find((r) => r.lesson.id === cp.lastSession!.lessonId) ?? null;
    }
    const first = flat.find((r) => cp.unlockedLessons.includes(r.lesson.id) && !cp.completedLessons.includes(r.lesson.id));
    return first ?? flat.find((r) => cp.unlockedLessons.includes(r.lesson.id)) ?? null;
  }, [cp, flat]);

  const due = cp ? dueWords(cp.vocabulary) : [];
  const todayXp = profile ? (profile.dailyXp[localDayKey()] ?? 0) : 0;
  const goal = profile?.dailyXpGoal ?? 20;
  const goalPct = Math.min(100, Math.round((todayXp / goal) * 100));

  if (!profile) return null;

  const from = courseId ? getLanguage(def?.from ?? '') : undefined;
  const to = courseId ? getLanguage(def?.to ?? '') : undefined;

  const todayCorrect = cp ? cp.totals.correct : 0;
  const todayTotal = cp ? cp.totals.exercises : 0;

  return (
    <div>
      <div className="row space-between">
        <div>
          <h1 className="page-title">{t('home.greeting', { name: profile.name })}</h1>
          {courseId && from && to && (
            <p className="page-sub" style={{ marginBottom: 0 }}>
              {from.flag} {from.nameNative} → {to.flag} {to.nameNative} · {t('progress.level')} {cp?.level}
            </p>
          )}
        </div>
        <Mascot mood={profile.streak >= 3 ? 'celebrating' : 'happy'} size={64} />
      </div>

      {courseId && cp && nextLesson ? (
        <div className="card mt-16">
          <div className="row space-between">
            <div>
              <div className="text-muted" style={{ fontSize: '.8rem', fontWeight: 700 }}>{nextLesson.unitTitle}</div>
              <strong style={{ fontSize: '1.1rem' }}>{nextLesson.lesson.icon} {nextLesson.lesson.title}</strong>
            </div>
            <span className="chip primary">{t('path.exercises', { count: nextLesson.lesson.exercises.length })}</span>
          </div>
          <div className="progress-track mt-12">
            <div
              className="progress-fill"
              style={{ width: `${(cp.completedLessons.length / Math.max(1, flat.length)) * 100}%` }}
            />
          </div>
          <p className="text-muted mt-8" style={{ fontSize: '.8rem' }}>
            {cp.completedLessons.length}/{flat.length} {t('path.lessons')}
          </p>
          <button
            type="button"
            className="btn btn-primary btn-block mt-12"
            onClick={() => navigate(`/lesson/${courseId}/${nextLesson.lesson.id}`)}
          >
            {cp.lastSession ? t('home.resume') : t('home.continueLearning')} →
          </button>
        </div>
      ) : (
        <div className="card mt-16 text-center">
          <p className="mb-12">{t('home.noCourseYet')}</p>
          <Link className="btn btn-primary" to="/courses">{t('home.pickCourse')}</Link>
        </div>
      )}

      {/* Racha y meta diaria */}
      <div className="grid-2 mt-12">
        <div className="card stat-card">
          <div className="stat-value">🔥 {profile.streak}</div>
          <div className="stat-label">{t('home.streak')} · {t('home.days')}</div>
          <div className="text-muted" style={{ fontSize: '.72rem' }}>🏆 {profile.bestStreak}</div>
        </div>
        <div className="card stat-card">
          <div className="stat-value" style={{ color: 'var(--primary-strong)' }}>{todayXp}/{goal} {t('home.xp')}</div>
          <div className="stat-label">{t('home.dailyGoal')}</div>
          <div className="progress-track mt-8">
            <div className="progress-fill reward" style={{ width: `${goalPct}%` }} />
          </div>
        </div>
      </div>

      {/* Stats de hoy */}
      <div className="grid-3 mt-12">
        <div className="card stat-card">
          <div className="stat-value">{cp?.totals.lessons ?? 0}</div>
          <div className="stat-label">{t('home.lessons')}</div>
        </div>
        <div className="card stat-card">
          <div className="stat-value">{todayTotal > 0 ? Math.round((todayCorrect / todayTotal) * 100) : 0}%</div>
          <div className="stat-label">{t('home.accuracy')}</div>
        </div>
        <div className="card stat-card">
          <div className="stat-value">{Object.keys(cp?.vocabulary ?? {}).length}</div>
          <div className="stat-label">{t('home.words')}</div>
        </div>
      </div>

      {/* Repaso pendiente */}
      <Link to="/review" className="card mt-12 row space-between" style={{ display: 'flex', color: 'inherit' }}>
        <div className="row">
          <span style={{ fontSize: '1.6rem' }}>🔁</span>
          <div>
            <strong>{t('review.title')}</strong>
            <div className="text-muted" style={{ fontSize: '.85rem' }}>
              {due.length > 0 ? t('home.reviewDue', { count: due.length }) : t('review.empty')}
            </div>
          </div>
        </div>
        {due.length > 0 && <span className="chip primary">{t('review.start')} →</span>}
      </Link>

      <div className="grid-2 mt-12">
        <Link to="/learn" className="card stat-card" style={{ color: 'inherit' }}>
          <div className="big-emoji">🗺️</div>
          <div className="stat-label mt-8">{t('nav.learn')}</div>
        </Link>
        <Link to="/courses" className="card stat-card" style={{ color: 'inherit' }}>
          <div className="big-emoji">➕</div>
          <div className="stat-label mt-8">{t('home.addCourse')}</div>
        </Link>
      </div>

      <p className="text-center text-muted mt-24" style={{ fontSize: '.8rem' }}>
        🪙 {profile.coins} {t('profile.coins')} · ⚡ {profile.xp} {t('home.xp')}
      </p>
    </div>
  );
}

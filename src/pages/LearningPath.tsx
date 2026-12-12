import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAppStore } from '../store';
import { useT } from '../hooks/useT';
import { getLanguage } from '../content/languages';
import { getCourseDef, loadCourseContent, flattenLessons } from '../content/courses';
import type { CourseContent } from '../types';

export default function LearningPath() {
  const t = useT();
  const navigate = useNavigate();
  const profile = useAppStore((s) => s.profile);
  const setActiveCourse = useAppStore((s) => s.setActiveCourse);
  const [content, setContent] = useState<CourseContent | null>(null);

  const courseId = profile?.activeCourseId ?? Object.keys(profile?.courses ?? {})[0] ?? null;
  const cp = courseId ? profile?.courses[courseId] : undefined;

  useEffect(() => {
    let alive = true;
    if (courseId) {
      setActiveCourse(courseId);
      loadCourseContent(courseId).then((c) => alive && setContent(c));
    }
    return () => { alive = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [courseId]);

  const flat = useMemo(() => (content ? flattenLessons(content) : []), [content]);
  const def = courseId ? getCourseDef(courseId) : undefined;

  if (!profile || !courseId || !cp || !content) {
    return (
      <div className="text-center mt-24">
        <p className="mb-12">{t('home.noCourseYet')}</p>
        <Link className="btn btn-primary" to="/courses">{t('home.pickCourse')}</Link>
      </div>
    );
  }

  const courseIds = Object.keys(profile.courses);

  return (
    <div>
      <h1 className="page-title">{t('path.title')}</h1>
      {courseIds.length > 1 && (
        <div className="row wrap mt-8 mb-12">
          {courseIds.map((id) => {
            const d = getCourseDef(id);
            return (
              <button
                key={id}
                type="button"
                className={`chip${id === courseId ? ' primary' : ''}`}
                style={{ padding: '8px 14px', cursor: 'pointer', border: id === courseId ? 'none' : '2px solid var(--border)', background: id === courseId ? 'var(--primary-soft)' : 'var(--surface)' }}
                onClick={() => setActiveCourse(id)}
              >
                {d ? `${getLanguage(d.from)?.flag}→${getLanguage(d.to)?.flag}` : id}
              </button>
            );
          })}
        </div>
      )}

      {content.levels.map((level) => (
        <section key={level.level} className="mt-16">
          <h2 style={{ fontSize: '1.1rem' }}>{t('path.level', { level: level.level })}</h2>
          <p className="text-muted" style={{ fontSize: '.85rem' }}>{level.label}</p>

          {level.units.map((unit, ui) => {
            const unitDone = cp.completedUnits.includes(unit.id);
            return (
              <div key={unit.id} className="mt-16">
                <div className="card row space-between">
                  <div>
                    <strong>{t('path.unit', { n: ui + 1 })}: {unit.title}</strong>
                    <div className="text-muted" style={{ fontSize: '.82rem' }}>{unit.description}</div>
                  </div>
                  {unitDone && <span className="chip reward">✓ {t('path.unitDone')}</span>}
                </div>

                <div className="mt-8">
                  {unit.lessons.map((lesson, li) => {
                    const ref = flat.find((r) => r.lesson.id === lesson.id)!;
                    const completed = cp.completedLessons.includes(lesson.id);
                    const unlocked = cp.unlockedLessons.includes(lesson.id);
                    const isCurrent = !completed && unlocked && !flat.slice(0, ref.index).some((r) => cp.unlockedLessons.includes(r.lesson.id) && !cp.completedLessons.includes(r.lesson.id));
                    const state = completed ? 'completed' : unlocked ? (isCurrent ? 'current' : 'available') : 'locked';
                    return (
                      <div key={lesson.id}>
                        {li > 0 && <div className={`path-connector${cp.completedLessons.includes(unit.lessons[li - 1].id) ? ' done' : ''}`} />}
                        <div className="path-node-wrap">
                          <button
                            type="button"
                            className={`path-node ${state}`}
                            disabled={!unlocked}
                            onClick={() => unlocked && navigate(`/lesson/${courseId}/${lesson.id}`)}
                            aria-label={`${lesson.title} — ${t(`path.${state}`)}`}
                          >
                            {completed ? '✓' : unlocked ? lesson.icon : '🔒'}
                          </button>
                        </div>
                        <div className="text-center mb-8">
                          <strong>{lesson.title}</strong>
                          <div className="text-muted" style={{ fontSize: '.78rem' }}>
                            {t(`path.${state}`)} · {t('path.exercises', { count: lesson.exercises.length })}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </section>
      ))}

      <div className="text-center mt-16">
        <Link to="/courses" className="btn btn-secondary">➕ {t('home.addCourse')}</Link>
      </div>
    </div>
  );
}

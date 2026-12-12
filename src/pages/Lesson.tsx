import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { useAppStore } from '../store';
import { useT } from '../hooks/useT';
import { Mascot, type MascotMood } from '../components/common/Mascot';
import { ExerciseView } from '../components/exercises/ExerciseView';
import { loadCourseContent, findLesson, getCourseDef } from '../content/courses';
import { validateExercise, type Answer } from '../core/exercise-engine';
import type { CourseContent, Exercise, Lesson as LessonType } from '../types';
import { getLanguage } from '../content/languages';

type Phase = 'answering' | 'checked' | 'results';

export default function Lesson() {
  const { courseId = '', lessonId = '' } = useParams();
  const navigate = useNavigate();
  const t = useT();
  const profile = useAppStore((s) => s.profile);
  const recordExercise = useAppStore((s) => s.recordExercise);
  const startLesson = useAppStore((s) => s.startLesson);
  const finishLesson = useAppStore((s) => s.finishLesson);

  const [content, setContent] = useState<CourseContent | null>(null);
  const [lesson, setLesson] = useState<LessonType | null>(null);
  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState<Answer | null>(null);
  const [phase, setPhase] = useState<Phase>('answering');
  const [validation, setValidation] = useState<{ correct: boolean; expected?: string } | null>(null);
  const [results, setResults] = useState<{ exercise: Exercise; correct: boolean }[]>([]);
  const [outcome, setOutcome] = useState<Awaited<ReturnType<typeof finishLesson>> | null>(null);
  const [hearts, setHearts] = useState(5);
  const startedAt = useRef(Date.now());

  const heartsEnabled = profile?.preferences.hearts ?? true;

  useEffect(() => {
    let alive = true;
    loadCourseContent(courseId).then((c) => {
      if (!alive || !c) return;
      setContent(c);
      const ref = findLesson(c, lessonId);
      if (ref) {
        setLesson(ref.lesson);
        const cp = useAppStore.getState().profile?.courses[courseId];
        const saved = cp?.lastSession?.lessonId === lessonId ? cp.lastSession.exerciseIndex : 0;
        setIndex(saved);
      }
    });
    startLesson(courseId, lessonId);
    return () => { alive = false; };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [courseId, lessonId]);

  const ex = lesson?.exercises[index] ?? null;
  const def = getCourseDef(courseId);
  const targetLang = def ? getLanguage(def.to) : undefined;
  const baseLang = def ? getLanguage(def.from) : undefined;
  const targetVoice = targetLang?.voice ?? def?.to ?? 'en';
  const baseVoice = baseLang?.voice ?? def?.from ?? 'es';

  const progress = lesson ? ((phase === 'results' ? lesson.exercises.length : index) / lesson.exercises.length) * 100 : 0;

  function check() {
    if (!ex || answer === null) return;
    const v = validateExercise(ex, answer);
    setValidation(v);
    setPhase('checked');
    const outcome = recordExercise({ courseId, exercise: ex, correct: v.correct });
    if (!v.correct && heartsEnabled) setHearts((h) => Math.max(0, h - 1));
    setResults((r) => [...r, { exercise: ex, correct: v.correct }]);
    void outcome;
  }

  async function next() {
    if (!lesson) return;
    if (index + 1 >= lesson.exercises.length || hearts === 0) {
      const durationSec = Math.max(1, Math.round((Date.now() - startedAt.current) / 1000));
      const res = await finishLesson(courseId, lessonId, results, durationSec);
      setOutcome(res);
      setPhase('results');
    } else {
      setIndex(index + 1);
      setAnswer(null);
      setValidation(null);
      setPhase('answering');
    }
  }

  const mood: MascotMood = useMemo(() => {
    if (phase === 'results') return (outcome?.perfect ?? false) ? 'celebrating' : 'cheering';
    if (phase === 'checked') return validation?.correct ? 'happy' : 'thinking';
    return 'motivated';
  }, [phase, validation, outcome]);

  if (!lesson || !ex) {
    return <div className="text-center mt-24">{t('common.loading')}</div>;
  }

  if (phase === 'results' && outcome) {
    const acc = Math.round(outcome.accuracy * 100);
    const concepts = [...new Set(results.flatMap((r) => r.exercise.tags))];
    return (
      <div className="text-center fade-in">
        <Mascot mood={outcome.perfect ? 'celebrating' : 'cheering'} size={130} />
        <h1 className="page-title mt-12">{t('lesson.results')}</h1>
        <p className="text-muted mt-8">
          {outcome.perfect ? t('lesson.perfect') : acc >= 80 ? t('lesson.great') : t('lesson.good')}
        </p>

        <div className="grid-2 mt-16">
          <div className="card stat-card">
            <div className="stat-value" style={{ color: 'var(--reward)' }}>+{outcome.xpGained}</div>
            <div className="stat-label">{t('home.xp')}</div>
          </div>
          <div className="card stat-card">
            <div className="stat-value">{acc}%</div>
            <div className="stat-label">{t('lesson.accuracy')}</div>
          </div>
        </div>

        {outcome.newWords.length > 0 && (
          <div className="card mt-12 text-left">
            <strong>✨ {t('lesson.newWords')} ({outcome.newWords.length})</strong>
            <div className="row wrap mt-8">
              {outcome.newWords.slice(0, 12).map((w) => <span key={w} className="chip primary">{w}</span>)}
            </div>
          </div>
        )}

        <div className="card mt-12 text-left">
          <strong>🧠 {t('lesson.concepts')}</strong>
          <div className="row wrap mt-8">
            {concepts.map((c) => <span key={c} className="chip">{c}</span>)}
          </div>
        </div>

        {outcome.newBadges.length > 0 && (
          <div className="card mt-12 text-left">
            <strong>🏅 {outcome.newBadges.map((b) => t(`badge.${b}`)).join(', ')}</strong>
          </div>
        )}

        <div className="mt-24">
          {outcome.nextLessonId && (
            <button type="button" className="btn btn-primary btn-block" onClick={() => navigate(`/lesson/${courseId}/${outcome.nextLessonId}`)}>
              {t('lesson.next')} →
            </button>
          )}
          <button type="button" className="btn btn-ghost btn-block mt-8" onClick={() => navigate('/learn')}>
            {t('lesson.backToPath')}
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      <div className="lesson-header">
        <div className="row space-between">
          <button type="button" className="btn btn-ghost" style={{ minHeight: 40, padding: '8px 10px' }} onClick={() => navigate('/learn')} aria-label={t('lesson.exit')}>
            ✕
          </button>
          <div className="progress-track" style={{ flex: 1, margin: '0 12px' }}>
            <div className="progress-fill" style={{ width: `${progress}%` }} />
          </div>
          {heartsEnabled && (
            <span className="chip" style={{ color: 'var(--danger)' }} aria-label={t('home.hearts')}>
              ❤️ {hearts}
            </span>
          )}
        </div>
      </div>

      <div className="fade-in" key={ex.id}>
        <p className="text-muted" style={{ fontWeight: 800, fontSize: '.85rem', textTransform: 'uppercase', letterSpacing: '.5px' }}>
          {ex.prompt}
        </p>
        <div className="mt-12">
          <ExerciseView
            key={ex.id}
            exercise={ex}
            targetVoice={targetVoice}
            baseVoice={baseVoice}
            targetTts={targetLang?.hasTts ?? true}
            onAnswer={phase === 'answering' ? setAnswer : () => {}}
          />
        </div>
      </div>

      {phase === 'checked' && validation && (
        <div className={`feedback-banner fade-in ${validation.correct ? 'ok' : 'bad'}`} role="status">
          <Mascot mood={validation.correct ? 'happy' : 'thinking'} size={44} />
          <div style={{ flex: 1 }}>
            <strong>{validation.correct ? t('lesson.correct') : t('lesson.incorrect')}</strong>
            {validation.correct ? (
              <span className="chip reward" style={{ marginLeft: 8 }}>+{ex.xp} XP</span>
            ) : (
              validation.expected && (
                <p style={{ fontSize: '.85rem', marginTop: 4 }}>
                  {t('lesson.expected')}: <strong>{validation.expected}</strong>
                </p>
              )
            )}
            {ex.explanation && (
              <p style={{ fontSize: '.9rem', marginTop: 6 }}>
                <strong>{t('lesson.explanation')}:</strong> {ex.explanation}
              </p>
            )}
          </div>
        </div>
      )}

      <div className="mt-16">
        {phase === 'answering' ? (
          <button type="button" className="btn btn-primary btn-block" disabled={answer === null} onClick={check}>
            {t('common.check')}
          </button>
        ) : (
          <button type="button" className="btn btn-primary btn-block" onClick={next}>
            {index + 1 >= lesson.exercises.length || hearts === 0 ? t('lesson.results') : t('common.next')}
          </button>
        )}
        {heartsEnabled && hearts === 0 && phase === 'answering' && (
          <p className="text-center text-muted mt-8" style={{ fontSize: '.85rem' }}>{t('lesson.heartsLeft', { n: 0 })}</p>
        )}
      </div>

      <div className="text-center mt-16">
        <Mascot mood={mood} size={72} />
      </div>
    </div>
  );
}

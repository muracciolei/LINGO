import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAppStore } from '../store';
import { useT } from '../hooks/useT';
import { Mascot } from '../components/common/Mascot';
import { ExerciseView } from '../components/exercises/ExerciseView';
import { dueWords } from '../core/spaced-repetition';
import { validateExercise, shuffle, type Answer } from '../core/exercise-engine';
import { getCourseDef } from '../content/courses';
import { getLanguage } from '../content/languages';
import type { Exercise, VocabProgress } from '../types';

/** Genera ejercicios reales a partir del vocabulario pendiente (SRS). */
function buildReviewExercises(due: VocabProgress[], all: VocabProgress[]): Exercise[] {
  return due.map((v, i) => {
    const distractors = shuffle(all.filter((o) => o.word !== v.word).map((o) => o.word)).slice(0, 3);
    if (i % 2 === 0) {
      return {
        id: `rev-${i}-${v.word}`,
        type: 'translate',
        prompt: 'Traduce al idioma que estás aprendiendo',
        text: v.translation,
        direction: 'to-target',
        accepted: [v.word],
        xp: 5,
        difficulty: 1,
        tags: ['vocabulario', 'repaso'],
        explanation: `"${v.translation}" se dice "${v.word}".`,
        vocabulary: [{ word: v.word, translation: v.translation }],
      } as Exercise;
    }
    const options = shuffle([v.word, ...distractors]);
    return {
      id: `rev-${i}-${v.word}`,
      type: 'choice',
      prompt: '¿Qué significa esta palabra?',
      question: v.translation,
      options,
      answer: options.indexOf(v.word),
      xp: 5,
      difficulty: 1,
      tags: ['vocabulario', 'repaso'],
      explanation: `"${v.translation}" = "${v.word}".`,
      vocabulary: [{ word: v.word, translation: v.translation }],
    } as Exercise;
  });
}

export default function Review() {
  const t = useT();
  const navigate = useNavigate();
  const profile = useAppStore((s) => s.profile);
  const recordExercise = useAppStore((s) => s.recordExercise);

  const courseId = profile?.activeCourseId ?? Object.keys(profile?.courses ?? {})[0];
  const cp = courseId ? profile?.courses[courseId] : undefined;
  const def = courseId ? getCourseDef(courseId) : undefined;

  const due = useMemo(() => (cp ? dueWords(cp.vocabulary) : []), [cp]);
  const all = useMemo(() => (cp ? Object.values(cp.vocabulary) : []), [cp]);

  const [session, setSession] = useState<Exercise[] | null>(null);
  const [index, setIndex] = useState(0);
  const [answer, setAnswer] = useState<Answer | null>(null);
  const [checked, setChecked] = useState(false);
  const [validation, setValidation] = useState<{ correct: boolean; expected?: string } | null>(null);
  const [score, setScore] = useState(0);

  if (!profile || !courseId || !cp) return null;

  const targetLang = def ? getLanguage(def.to) : undefined;
  const baseLang = def ? getLanguage(def.from) : undefined;
  const targetVoice = targetLang?.voice ?? def?.to ?? 'en';
  const baseVoice = baseLang?.voice ?? def?.from ?? 'es';

  function start() {
    const exs = buildReviewExercises(due.slice(0, 10), all);
    setSession(exs);
    setIndex(0);
    setAnswer(null);
    setChecked(false);
    setValidation(null);
    setScore(0);
  }

  function check() {
    const ex = session?.[index];
    if (!ex || answer === null) return;
    const v = validateExercise(ex, answer);
    setValidation(v);
    setChecked(true);
    if (v.correct) setScore((s) => s + 1);
    recordExercise({ courseId, exercise: ex, correct: v.correct });
  }

  function next() {
    if (!session) return;
    if (index + 1 >= session.length) {
      setSession(null);
    } else {
      setIndex(index + 1);
      setAnswer(null);
      setChecked(false);
      setValidation(null);
    }
  }

  const ex = session?.[index] ?? null;

  if (session && ex) {
    return (
      <div>
        <div className="row space-between">
          <button type="button" className="btn btn-ghost" style={{ minHeight: 40 }} onClick={() => setSession(null)}>✕</button>
          <div className="progress-track" style={{ flex: 1, margin: '0 12px' }}>
            <div className="progress-fill reward" style={{ width: `${((index + (checked ? 1 : 0)) / session.length) * 100}%` }} />
          </div>
          <span className="chip reward">⭐ {score}/{index + (checked ? 1 : 0)}</span>
        </div>
        <div className="fade-in mt-12" key={ex.id}>
          <p className="text-muted" style={{ fontWeight: 800, fontSize: '.85rem', textTransform: 'uppercase' }}>{ex.prompt}</p>
          <div className="mt-12">
            <ExerciseView key={ex.id} exercise={ex} targetVoice={targetVoice} baseVoice={baseVoice} targetTts={targetLang?.hasTts ?? true} onAnswer={checked ? () => {} : setAnswer} />
          </div>
        </div>
        {checked && validation && (
          <div className={`feedback-banner fade-in ${validation.correct ? 'ok' : 'bad'}`}>
            <strong>{validation.correct ? t('lesson.correct') : t('lesson.incorrect')}</strong>
            {validation.expected && <span className="text-muted"> · {validation.expected}</span>}
            {ex.explanation && <span style={{ fontSize: '.9rem' }}> — {ex.explanation}</span>}
          </div>
        )}
        <div className="mt-16">
          {checked ? (
            <button type="button" className="btn btn-primary btn-block" onClick={next}>{t('common.next')}</button>
          ) : (
            <button type="button" className="btn btn-primary btn-block" disabled={answer === null} onClick={check}>{t('common.check')}</button>
          )}
        </div>
      </div>
    );
  }

  return (
    <div>
      <h1 className="page-title">{t('review.title')}</h1>
      <p className="page-sub">{t('review.due')}: {due.length}</p>
      {due.length === 0 ? (
        <div className="text-center mt-24">
          <Mascot mood="happy" size={110} />
          <h2 className="mt-12">{t('review.empty')}</h2>
          <p className="text-muted mt-8">{t('review.emptySub')}</p>
          <button type="button" className="btn btn-secondary mt-16" onClick={() => navigate('/learn')}>{t('lesson.backToPath')}</button>
        </div>
      ) : (
        <div>
          <div className="card">
            <div className="row">
              <Mascot mood="motivated" size={64} />
              <div>
                <strong>{t('review.due')}: {due.length} {t('common.words')}</strong>
                <p className="text-muted" style={{ fontSize: '.85rem' }}>{t('review.emptySub')}</p>
              </div>
            </div>
            <button type="button" className="btn btn-primary btn-block mt-12" onClick={start}>{t('review.start')}</button>
          </div>
          <div className="card mt-12">
            <strong>{t('review.word')} → {t('review.translation')}</strong>
            <div className="mt-8" style={{ maxHeight: 260, overflowY: 'auto' }}>
              {due.slice(0, 20).map((v) => (
                <div key={v.word} className="row space-between" style={{ padding: '6px 0', borderBottom: '1px solid var(--border)' }}>
                  <span lang={targetVoice} style={{ fontWeight: 700 }}>{v.word}</span>
                  <span className="text-muted">{v.translation}</span>
                  <span className={`chip${v.state === 'needs-review' ? '' : ' primary'}`}>{v.state}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { UILang, Exercise } from '../types';
import { UI_LANGS } from '../types';
import { useAppStore } from '../store';
import { useT } from '../hooks/useT';
import { Logo } from '../components/common/Logo';
import { Mascot } from '../components/common/Mascot';
import { LANGUAGES, getLanguage, popularLanguages, POPULAR_CODES } from '../content/languages';
import { COURSE_DEFS, findCourse, loadCourseContent } from '../content/courses';
import { detectUILanguage } from '../services/language-detection';
import { DAILY_GOALS } from '../core/gamification';
import { validateExercise } from '../core/exercise-engine';

const AVATARS = ['🦊', '🐼', '🦁', '🐸', '🐯', '🦄', '🐙', '🦉', '🐨', '🐷'];
const LEVEL_KEYS = ['levelBeginner', 'levelBasic', 'levelIntermediate', 'levelAdvanced', 'levelUnsure'] as const;
const LEVEL_VALUES = ['Pre-A1', 'A1', 'A2', 'B1', 'unsure'] as const;
const GOAL_KEYS = ['goalTravel', 'goalWork', 'goalStudy', 'goalConversation', 'goalDailyLife', 'goalCulture', 'goalGeneral'] as const;
const TIMES = [5, 10, 15, 20, 30];

export default function Onboarding() {
  const t = useT();
  const navigate = useNavigate();
  const createProfile = useAppStore((s) => s.createProfile);

  const [step, setStep] = useState(0);
  const [name, setName] = useState('');
  const [avatar, setAvatar] = useState(AVATARS[0]);
  const [uiLang, setUiLang] = useState<UILang>(detectUILanguage());
  const [base, setBase] = useState<UILang>(detectUILanguage());
  const [target, setTarget] = useState('it');
  const [levelIdx, setLevelIdx] = useState(0);
  const [goalIdx, setGoalIdx] = useState(6);
  const [minutes, setMinutes] = useState(10);
  const [xpGoal, setXpGoal] = useState<number>(DAILY_GOALS.normal);
  const [creating, setCreating] = useState(false);

  // Prueba de nivel opcional
  const [placement, setPlacement] = useState<'idle' | 'running' | 'done'>('idle');
  const [placementQuestions, setPlacementQuestions] = useState<Exercise[]>([]);
  const [placementIdx, setPlacementIdx] = useState(0);
  const [placementSel, setPlacementSel] = useState<number | null>(null);
  const [placementScore, setPlacementScore] = useState(0);
  const [placementDone, setPlacementDone] = useState(false);

  const course = useMemo(() => findCourse(base, target), [base, target]);
  const totalSteps = 7;

  async function startPlacement() {
    const content = await loadCourseContent(course?.id ?? '');
    if (!content) return;
    const all = content.levels.flatMap((l) => l.units.flatMap((u) => u.lessons.flatMap((le) => le.exercises)));
    const candidates = all.filter((e) => e.type === 'choice' || e.type === 'translate');
    const picked = candidates.slice(0, 5);
    setPlacementQuestions(picked);
    setPlacement('running');
    setPlacementIdx(0);
    setPlacementSel(null);
    setPlacementScore(0);
    setPlacementDone(false);
  }

  function answerPlacement() {
    const q = placementQuestions[placementIdx];
    if (!q || placementSel === null) return;
    const answer = q.type === 'choice' ? placementSel : '';
    const ok = validateExercise(q, answer).correct;
    const score = placementScore + (ok ? 1 : 0);
    setPlacementScore(score);
    if (placementIdx + 1 >= placementQuestions.length) {
      setPlacement('done');
      setPlacementDone(true);
      // Estima el nivel declarado (el contenido A1 define el arranque real)
      const lvl = score >= 4 ? 2 : score >= 2 ? 1 : 0; // A2 / A1 / Pre-A1
      setLevelIdx(lvl);
    } else {
      setPlacementIdx(placementIdx + 1);
      setPlacementSel(null);
    }
  }

  async function finish() {
    if (creating) return;
    setCreating(true);
    const level = LEVEL_VALUES[levelIdx] === 'unsure' ? 'Pre-A1' : LEVEL_VALUES[levelIdx];
    await createProfile({
      name,
      avatar,
      uiLanguage: uiLang,
      courseId: course?.id ?? `${base}-${target}`,
      level,
      goal: GOAL_KEYS[goalIdx],
      dailyMinutes: minutes,
      dailyXpGoal: xpGoal,
    });
    navigate('/home');
  }

  const canNext = step !== 2 || (!!course && course.status !== 'in-development');

  return (
    <div className="app-main" style={{ maxWidth: 520 }}>
      <div className="text-center mt-16">
        <Logo size={64} withWordmark />
      </div>

      <p className="text-center text-muted mt-8">
        {t('onb.stepOf', { current: step + 1, total: totalSteps })}
      </p>
      <div className="progress-track mt-8">
        <div className="progress-fill" style={{ width: `${((step + 1) / totalSteps) * 100}%` }} />
      </div>

      {/* Paso 0: bienvenida + nombre */}
      {step === 0 && (
        <div className="fade-in mt-16">
          <div className="text-center"><Mascot mood="happy" size={110} /></div>
          <h1 className="page-title text-center mt-12">{t('onb.welcome')}</h1>
          <p className="text-center text-muted mt-8">{t('onb.welcomeSub')}</p>
          <div className="card mt-16">
            <label className="text-muted" style={{ fontWeight: 700, fontSize: '.9rem' }}>{t('onb.namePrompt')}</label>
            <input className="input mt-8" value={name} onChange={(e) => setName(e.target.value)} placeholder={t('onb.namePlaceholder')} maxLength={24} />
            <p className="text-muted mt-16" style={{ fontWeight: 700, fontSize: '.9rem' }}>{t('onb.avatarPrompt')}</p>
            <div className="avatar-picker mt-8">
              {AVATARS.map((a) => (
                <button key={a} type="button" className={`avatar-opt${avatar === a ? ' selected' : ''}`} onClick={() => setAvatar(a)} aria-label={a}>{a}</button>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* Paso 1: idioma de interfaz */}
      {step === 1 && (
        <div className="fade-in mt-16">
          <h1 className="page-title">{t('onb.uiLang')}</h1>
          <p className="page-sub">{t('onb.uiLangHint')}</p>
          <div className="lang-grid">
            {UI_LANGS.map((code) => {
              const l = getLanguage(code)!;
              return (
                <button key={code} type="button" className={`lang-cell${uiLang === code ? ' selected' : ''}`} onClick={() => { setUiLang(code); useAppStore.getState().setUILang(code); }}>
                  <span className="flag">{l.flag}</span>
                  <span>{l.nameNative}</span>
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Paso 2: curso (base + destino) */}
      {step === 2 && (
        <div className="fade-in mt-16">
          <h1 className="page-title">{t('onb.targetLang')}</h1>
          <p className="page-sub">{t('onb.baseLangHint')}</p>
          <div className="row wrap mb-12">
            {UI_LANGS.map((code) => {
              const l = getLanguage(code)!;
              return (
                <button
                  key={code}
                  type="button"
                  className={`chip${base === code ? ' primary' : ''}`}
                  style={{ padding: '8px 14px', fontSize: '.95rem', cursor: 'pointer', border: base === code ? 'none' : '2px solid var(--border)', background: base === code ? 'var(--primary-soft)' : 'var(--surface)' }}
                  onClick={() => setBase(code)}
                >
                  {l.flag} {l.nameNative}
                </button>
              );
            })}
          </div>
          <div className="lang-grid">
            {popularLanguages().map((l) => (
              <button
                key={l.code}
                type="button"
                className={`lang-cell${target === l.code ? ' selected' : ''}`}
                onClick={() => setTarget(l.code)}
              >
                <span className="flag">{l.flag}</span>
                <span>{l.nameNative}</span>
              </button>
            ))}
          </div>
          {course && (
            <div className="card mt-16 row">
              <span style={{ fontSize: '1.6rem' }}>{getLanguage(course.from)?.flag} → {getLanguage(course.to)?.flag}</span>
              <div>
                <strong>{getLanguage(course.from)?.nameNative} → {getLanguage(course.to)?.nameNative}</strong>
                <div className="text-muted" style={{ fontSize: '.85rem' }}>
                  {course.status === 'available' ? t('courses.available') : course.status === 'sample' ? t('courses.sample') : t('courses.inDev')}
                  {course.levels.length > 0 && ` · ${course.levels.join(', ')}`}
                </div>
              </div>
            </div>
          )}
          {!course && (
            <div className="card mt-16 text-muted">{t('courses.noCourses')}</div>
          )}
        </div>
      )}

      {/* Paso 3: nivel + prueba opcional */}
      {step === 3 && (
        <div className="fade-in mt-16">
          <h1 className="page-title">{t('onb.level')}</h1>
          <div className="lang-grid mt-12">
            {LEVEL_KEYS.map((k, i) => (
              <button key={k} type="button" className={`lang-cell${levelIdx === i ? ' selected' : ''}`} onClick={() => setLevelIdx(i)}>
                {t(`onb.${k}`)}
              </button>
            ))}
          </div>
          <div className="card mt-16">
            <div className="row space-between">
              <div>
                <strong>{t('onb.placement')}</strong>
                <p className="text-muted mt-8" style={{ fontSize: '.85rem' }}>{t('onb.placementSub')}</p>
              </div>
              <span className="chip">{t('common.optional')}</span>
            </div>
            {placement === 'idle' && course && course.status !== 'in-development' && (
              <button type="button" className="btn btn-secondary mt-12" onClick={startPlacement}>{t('onb.placementStart')}</button>
            )}
            {placement === 'running' && placementQuestions[placementIdx] && (
              <div className="mt-12">
                <p style={{ fontWeight: 700 }}>{placementIdx + 1}. {placementQuestions[placementIdx].type === 'choice' ? (placementQuestions[placementIdx] as { question: string }).question : (placementQuestions[placementIdx] as { text: string }).text}</p>
                {(placementQuestions[placementIdx].type === 'choice' ? (placementQuestions[placementIdx] as { options: string[] }).options : []).map((o, i) => (
                  <button key={i} type="button" className={`option-btn${placementSel === i ? ' selected' : ''}`} onClick={() => setPlacementSel(i)}>{o}</button>
                ))}
                {placementQuestions[placementIdx].type === 'translate' && (
                  <input className="input mt-8" placeholder={t('ex.writeTranslation')} onChange={() => setPlacementSel(0)} aria-label="respuesta" />
                )}
                <button type="button" className="btn btn-primary btn-block mt-12" disabled={placementSel === null} onClick={answerPlacement}>{t('common.check')}</button>
              </div>
            )}
            {placement === 'done' && (
              <p className="mt-12" style={{ fontWeight: 700, color: 'var(--primary-strong)' }}>
                {t('onb.placementResult', { level: LEVEL_VALUES[levelIdx] })}
              </p>
            )}
          </div>
        </div>
      )}

      {/* Paso 4: objetivo */}
      {step === 4 && (
        <div className="fade-in mt-16">
          <h1 className="page-title">{t('onb.goal')}</h1>
          <div className="lang-grid mt-12">
            {GOAL_KEYS.map((k, i) => (
              <button key={k} type="button" className={`lang-cell${goalIdx === i ? ' selected' : ''}`} onClick={() => setGoalIdx(i)}>
                {t(`onb.${k}`)}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Paso 5: tiempo diario */}
      {step === 5 && (
        <div className="fade-in mt-16">
          <h1 className="page-title">{t('onb.dailyTime')}</h1>
          <div className="lang-grid mt-12">
            {TIMES.map((m) => (
              <button key={m} type="button" className={`lang-cell${minutes === m ? ' selected' : ''}`} onClick={() => setMinutes(m)}>
                {m} {t('common.minutes')}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Paso 6: meta de XP */}
      {step === 6 && (
        <div className="fade-in mt-16">
          <h1 className="page-title">{t('onb.dailyXp')}</h1>
          <div className="lang-grid mt-12">
            {(Object.keys(DAILY_GOALS) as (keyof typeof DAILY_GOALS)[]).map((k) => (
              <button key={k} type="button" className={`lang-cell${xpGoal === DAILY_GOALS[k] ? ' selected' : ''}`} onClick={() => setXpGoal(DAILY_GOALS[k])}>
                {t(`settings.goal${k[0].toUpperCase()}${k.slice(1)}`, { xp: DAILY_GOALS[k] })}
              </button>
            ))}
          </div>
          <div className="text-center mt-24">
            <Mascot mood="cheering" size={100} />
          </div>
        </div>
      )}

      {/* Botones de navegación */}
      <div className="row mt-24" style={{ gap: 12 }}>
        {step > 0 && (
          <button type="button" className="btn btn-ghost" onClick={() => setStep(step - 1)}>{t('common.back')}</button>
        )}
        {step < totalSteps - 1 ? (
          <button type="button" className="btn btn-primary btn-block" disabled={!canNext} onClick={() => setStep(step + 1)}>{t('common.next')}</button>
        ) : (
          <button type="button" className="btn btn-primary btn-block" onClick={finish} disabled={creating}>
            {creating ? t('onb.creating') : t('onb.finish')}
          </button>
        )}
      </div>
    </div>
  );
}

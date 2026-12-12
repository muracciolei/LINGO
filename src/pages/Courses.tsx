import { useMemo, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { UI_LANGS } from '../types';
import type { UILang } from '../types';
import { useAppStore } from '../store';
import { useT } from '../hooks/useT';
import { getLanguage, popularLanguages, POPULAR_CODES } from '../content/languages';
import { findCourse, COURSE_DEFS } from '../content/courses';

export default function Courses() {
  const t = useT();
  const navigate = useNavigate();
  const profile = useAppStore((s) => s.profile);
  const addCourse = useAppStore((s) => s.addCourse);
  const setActiveCourse = useAppStore((s) => s.setActiveCourse);

  const [base, setBase] = useState<UILang>(profile?.uiLanguage ?? 'es');
  const [target, setTarget] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const course = useMemo(() => (target ? findCourse(base, target) : undefined), [base, target]);
  const added = profile ? Object.keys(profile.courses) : [];
  const popular = popularLanguages().filter((l) => POPULAR_CODES.includes(l.code));
  const others = popularLanguages().filter((l) => !POPULAR_CODES.includes(l.code));

  async function addSelected() {
    if (!course || busy) return;
    setBusy(true);
    await addCourse(course.id);
    setActiveCourse(course.id);
    setBusy(false);
    navigate('/learn');
  }

  return (
    <div>
      <h1 className="page-title">{t('courses.title')}</h1>
      <p className="page-sub">{t('courses.subtitle')}</p>

      {/* Mis cursos actuales */}
      {added.length > 0 && (
        <div className="mb-16">
          <h2 style={{ fontSize: '1rem' }} className="mb-8">{t('profile.courses')}</h2>
          {added.map((id) => {
            const d = findCourse(id.split('-')[0], id.split('-')[1]) ?? COURSE_DEFS.find((c) => c.id === id);
            const cp = profile!.courses[id];
            return (
              <div key={id} className="card row space-between">
                <div className="row">
                  <span style={{ fontSize: '1.5rem' }}>
                    {d ? `${getLanguage(d.from)?.flag} → ${getLanguage(d.to)?.flag}` : '🌐'}
                  </span>
                  <div>
                    <strong>{d ? `${getLanguage(d.from)?.nameNative} → ${getLanguage(d.to)?.nameNative}` : id}</strong>
                    <div className="text-muted" style={{ fontSize: '.8rem' }}>
                      {t('progress.level')} {cp.level} · {cp.totals.lessons} {t('home.lessons').toLowerCase()} · {cp.totals.xp} XP
                    </div>
                  </div>
                </div>
                <button type="button" className="btn btn-secondary" onClick={() => { setActiveCourse(id); navigate('/learn'); }}>
                  {t('courses.startLearning')}
                </button>
              </div>
            );
          })}
        </div>
      )}

      <h2 style={{ fontSize: '1rem' }} className="mb-8">{t('courses.from')}</h2>
      <div className="row wrap mb-12">
        {UI_LANGS.map((code) => {
          const l = getLanguage(code)!;
          return (
            <button
              key={code}
              type="button"
              onClick={() => { setBase(code); setTarget(null); }}
              style={{
                padding: '8px 14px', borderRadius: 999, fontWeight: 800, cursor: 'pointer',
                border: base === code ? 'none' : '2px solid var(--border)',
                background: base === code ? 'var(--primary-soft)' : 'var(--surface)',
                color: base === code ? 'var(--primary-strong)' : 'inherit',
              }}
            >
              {l.flag} {l.nameNative}
            </button>
          );
        })}
      </div>

      <h2 style={{ fontSize: '1rem' }} className="mb-8 mt-16">{t('courses.to')}</h2>
      <h3 className="text-muted mb-8" style={{ fontSize: '.85rem' }}>{t('courses.popular')}</h3>
      <div className="lang-grid">
        {popular.map((l) => (
          <button key={l.code} type="button" className={`lang-cell${target === l.code ? ' selected' : ''}`} onClick={() => setTarget(l.code)}>
            <span className="flag">{l.flag}</span>
            <span>{l.nameNative}</span>
          </button>
        ))}
      </div>
      <h3 className="text-muted mb-8 mt-16" style={{ fontSize: '.85rem' }}>{t('courses.others')}</h3>
      <div className="lang-grid">
        {others.map((l) => (
          <button key={l.code} type="button" className={`lang-cell${target === l.code ? ' selected' : ''}`} onClick={() => setTarget(l.code)}>
            <span className="flag">{l.flag}</span>
            <span>{l.nameNative}</span>
          </button>
        ))}
      </div>

      {target && (
        <div className="card mt-16 fade-in">
          {course ? (
            <div className="row space-between">
              <div className="row">
                <span style={{ fontSize: '1.6rem' }}>{getLanguage(course.from)?.flag} → {getLanguage(course.to)?.flag}</span>
                <div>
                  <strong>{getLanguage(course.from)?.nameNative} → {getLanguage(course.to)?.nameNative}</strong>
                  <div className="text-muted" style={{ fontSize: '.85rem' }}>
                    {course.status === 'available' ? t('courses.available') : course.status === 'sample' ? t('courses.sample') : t('courses.inDev')}
                    {course.levels.length > 0 && ` · ${course.levels.join(', ')}`}
                  </div>
                </div>
              </div>
              {course.status === 'in-development' ? (
                <span className="chip">🔧 {t('courses.inDev')}</span>
              ) : added.includes(course.id) ? (
                <span className="chip primary">✓ {t('courses.alreadyAdded')}</span>
              ) : (
                <button type="button" className="btn btn-primary" disabled={busy} onClick={addSelected}>{t('courses.add')}</button>
              )}
            </div>
          ) : (
            <div className="text-muted">{t('courses.noCourses')}</div>
          )}
        </div>
      )}
    </div>
  );
}

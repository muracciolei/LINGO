import { useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { UI_LANGS } from '../types';
import { useAppStore } from '../store';
import { useT } from '../hooks/useT';
import { Mascot } from '../components/common/Mascot';
import { getLanguage } from '../content/languages';
import { findCourse } from '../content/courses';
import { getCourseDef } from '../content/courses';
import { masteredWords, learnedWords, seenWords } from '../core/gamification';

const AVATARS = ['🦊', '🐼', '🦁', '🐸', '🐯', '🦄', '🐙', '🦉', '🐨', '🐷'];
const BADGE_IDS = ['firstLesson', 'firstUnit', 'words100', 'words500', 'week', 'days30', 'lessons100', 'firstLevel', 'perfect', 'vocabMaster'];
const BADGE_ICONS: Record<string, string> = {
  firstLesson: '🌱', firstUnit: '🏰', words100: '💯', words500: '📚', week: '🔥',
  days30: '💎', lessons100: '🎓', firstLevel: '🏅', perfect: '✨', vocabMaster: '🧠',
};

export default function Profile() {
  const t = useT();
  const navigate = useNavigate();
  const profile = useAppStore((s) => s.profile);
  const updateProfile = useAppStore((s) => s.updateProfile);
  const setUILang = useAppStore((s) => s.setUILang);
  const exportJson = useAppStore((s) => s.exportJson);
  const importJson = useAppStore((s) => s.importJson);
  const [editing, setEditing] = useState(false);
  const [name, setName] = useState(profile?.name ?? '');
  const [avatar, setAvatar] = useState(profile?.avatar ?? AVATARS[0]);
  const [msg, setMsg] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  if (!profile) return null;

  async function doExport() {
    const json = await exportJson();
    const blob = new Blob([json], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `lingo-backup-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    setMsg(t('common.done'));
  }

  async function doImport(file: File) {
    try {
      await importJson(await file.text());
      setMsg(t('profile.importOk'));
      setTimeout(() => navigate('/home'), 800);
    } catch {
      setMsg(t('profile.importErr'));
    }
  }

  return (
    <div>
      <div className="row space-between">
        <h1 className="page-title">{t('profile.title')}</h1>
        <button type="button" className="btn btn-ghost" onClick={() => setEditing((e) => !e)}>{t('common.edit')}</button>
      </div>

      <div className="card mt-12 text-center">
        <div style={{ fontSize: '3rem' }}>{profile.avatar}</div>
        <h2 className="mt-8">{profile.name}</h2>
        <p className="text-muted" style={{ fontSize: '.85rem' }}>
          🪙 {profile.coins} {t('profile.coins')} · ⚡ {profile.xp} {t('home.xp')} · 🔥 {profile.streak} {t('home.days')}
        </p>
        <p className="text-muted mt-8" style={{ fontSize: '.8rem' }}>
          {seenWords(profile)} {t('progress.wordsSeen').toLowerCase()} · {learnedWords(profile)} {t('progress.wordsLearned').toLowerCase()} · {masteredWords(profile)} {t('progress.wordsMastered').toLowerCase()}
        </p>
      </div>

      {editing && (
        <div className="card mt-12 fade-in">
          <label className="text-muted" style={{ fontWeight: 700, fontSize: '.9rem' }}>{t('profile.name')}</label>
          <input className="input mt-8" value={name} onChange={(e) => setName(e.target.value)} maxLength={24} />
          <p className="text-muted mt-12" style={{ fontWeight: 700, fontSize: '.9rem' }}>{t('profile.avatar')}</p>
          <div className="avatar-picker mt-8">
            {AVATARS.map((a) => (
              <button key={a} type="button" className={`avatar-opt${avatar === a ? ' selected' : ''}`} onClick={() => setAvatar(a)}>{a}</button>
            ))}
          </div>
          <button
            type="button"
            className="btn btn-primary btn-block mt-12"
            onClick={() => { updateProfile({ name: name.trim() || profile.name, avatar }); setEditing(false); }}
          >
            {t('common.save')}
          </button>
        </div>
      )}

      <div className="card mt-12">
        <label className="text-muted" style={{ fontWeight: 700, fontSize: '.9rem' }}>{t('profile.uiLang')}</label>
        <select className="select mt-8" value={profile.uiLanguage} onChange={(e) => setUILang(e.target.value as typeof profile.uiLanguage)}>
          {UI_LANGS.map((c) => (
            <option key={c} value={c}>{getLanguage(c)?.flag} {getLanguage(c)?.nameNative}</option>
          ))}
        </select>
      </div>

      <div className="mt-16">
        <h2 style={{ fontSize: '1.05rem' }} className="mb-8">{t('profile.courses')}</h2>
        {Object.keys(profile.courses).map((id) => {
          const d = getCourseDef(id) ?? findCourse(...id.split('-') as [string, string]);
          const cp = profile.courses[id];
          return (
            <div key={id} className="card row space-between">
              <div className="row">
                <span style={{ fontSize: '1.5rem' }}>{d ? `${getLanguage(d.from)?.flag} → ${getLanguage(d.to)?.flag}` : '🌐'}</span>
                <div>
                  <strong>{d ? `${getLanguage(d.from)?.nameNative} → ${getLanguage(d.to)?.nameNative}` : id}</strong>
                  <div className="text-muted" style={{ fontSize: '.8rem' }}>
                    {t('progress.level')} {cp.level} · {cp.completedLessons.length} {t('home.lessons').toLowerCase()} · {cp.totals.xp} XP
                  </div>
                </div>
              </div>
            </div>
          );
        })}
        <Link to="/courses" className="btn btn-secondary btn-block mt-12">➕ {t('home.addCourse')}</Link>
      </div>

      <div className="mt-16">
        <h2 style={{ fontSize: '1.05rem' }} className="mb-8">{t('profile.badges')}</h2>
        <div className="badge-grid">
          {BADGE_IDS.map((id) => {
            const earned = profile.badges.includes(id);
            return (
              <div key={id} className={`badge-cell${earned ? ' earned' : ''}`} title={t(`badge.${id}Desc`)}>
                <span className="b-ico" style={{ filter: earned ? 'none' : 'grayscale(1)', opacity: earned ? 1 : 0.4 }}>{BADGE_ICONS[id]}</span>
                {t(`badge.${id}`)}
              </div>
            );
          })}
        </div>
      </div>

      <div className="card mt-16">
        <strong>{t('common.export')} / {t('common.import')}</strong>
        <p className="text-muted mt-8" style={{ fontSize: '.85rem' }}>{t('profile.localData')}</p>
        <div className="row mt-12" style={{ gap: 10 }}>
          <button type="button" className="btn btn-secondary" onClick={doExport}>{t('profile.exportData')}</button>
          <button type="button" className="btn btn-secondary" onClick={() => fileRef.current?.click()}>{t('profile.importData')}</button>
          <input ref={fileRef} type="file" accept="application/json" style={{ display: 'none' }} onChange={(e) => { const f = e.target.files?.[0]; if (f) doImport(f); e.target.value = ''; }} />
        </div>
        {msg && <p className="mt-8" style={{ fontWeight: 700, color: 'var(--primary-strong)' }}>{msg}</p>}
      </div>

      <div className="row mt-16" style={{ gap: 10 }}>
        <Link to="/settings" className="btn btn-ghost">⚙️ {t('settings.title')}</Link>
      </div>

      <div className="text-center mt-24">
        <Mascot mood="happy" size={80} />
        <p className="text-muted mt-8" style={{ fontSize: '.8rem' }}>LINGO v0.1.0 · {t('profile.about')}</p>
      </div>
    </div>
  );
}

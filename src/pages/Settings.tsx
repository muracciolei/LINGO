import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { UI_LANGS } from '../types';
import type { ThemePref } from '../types';
import { useAppStore } from '../store';
import { useT } from '../hooks/useT';
import { getLanguage } from '../content/languages';
import { DAILY_GOALS } from '../core/gamification';

function Toggle({ label, hint, checked, onChange }: { label: string; hint?: string; checked: boolean; onChange: (v: boolean) => void }) {
  return (
    <div className="switch-row">
      <div>
        <div style={{ fontWeight: 700 }}>{label}</div>
        {hint && <div className="text-muted" style={{ fontSize: '.8rem' }}>{hint}</div>}
      </div>
      <label className="switch">
        <input type="checkbox" checked={checked} onChange={(e) => onChange(e.target.checked)} aria-label={label} />
        <span className="track" />
        <span className="thumb" />
      </label>
    </div>
  );
}

export default function Settings() {
  const t = useT();
  const navigate = useNavigate();
  const profile = useAppStore((s) => s.profile);
  const setPreference = useAppStore((s) => s.setPreference);
  const setUILang = useAppStore((s) => s.setUILang);
  const updateProfile = useAppStore((s) => s.updateProfile);
  const resetAll = useAppStore((s) => s.resetAll);
  const [confirmReset, setConfirmReset] = useState(false);

  if (!profile) return null;
  const p = profile.preferences;

  async function doReset() {
    await resetAll();
    navigate('/onboarding');
  }

  return (
    <div>
      <h1 className="page-title">{t('settings.title')}</h1>

      <div className="card mt-12">
        <strong>{t('settings.appearance')}</strong>
        <div className="mt-8">
          <label className="text-muted" style={{ fontWeight: 700, fontSize: '.9rem' }}>{t('settings.theme')}</label>
          <div className="row wrap mt-8">
            {(['light', 'dark', 'system'] as ThemePref[]).map((th) => (
              <button
                key={th}
                type="button"
                onClick={() => setPreference('theme', th)}
                style={{
                  padding: '10px 16px', borderRadius: 12, fontWeight: 800, cursor: 'pointer',
                  border: p.theme === th ? '2px solid var(--primary)' : '2px solid var(--border)',
                  background: p.theme === th ? 'var(--primary-soft)' : 'var(--surface)',
                }}
              >
                {t(`settings.theme${th[0].toUpperCase()}${th.slice(1)}`)}
              </button>
            ))}
          </div>
        </div>
        <div className="mt-12">
          <Toggle label={t('settings.sound')} checked={p.sound} onChange={(v) => setPreference('sound', v)} />
          <Toggle label={t('settings.hearts')} hint={t('settings.heartsHint')} checked={p.hearts} onChange={(v) => setPreference('hearts', v)} />
          <Toggle label={t('settings.reduceMotion')} checked={p.reduceMotion} onChange={(v) => setPreference('reduceMotion', v)} />
        </div>
      </div>

      <div className="card mt-12">
        <strong>{t('settings.language')}</strong>
        <select className="select mt-8" value={profile.uiLanguage} onChange={(e) => setUILang(e.target.value as typeof profile.uiLanguage)}>
          {UI_LANGS.map((c) => (
            <option key={c} value={c}>{getLanguage(c)?.flag} {getLanguage(c)?.nameNative}</option>
          ))}
        </select>
      </div>

      <div className="card mt-12">
        <strong>{t('settings.dailyGoal')}</strong>
        <div className="row wrap mt-8">
          {(Object.keys(DAILY_GOALS) as (keyof typeof DAILY_GOALS)[]).map((k) => (
            <button
              key={k}
              type="button"
              onClick={() => updateProfile({ dailyXpGoal: DAILY_GOALS[k] })}
              style={{
                padding: '10px 14px', borderRadius: 12, fontWeight: 800, cursor: 'pointer',
                border: profile.dailyXpGoal === DAILY_GOALS[k] ? '2px solid var(--reward)' : '2px solid var(--border)',
                background: profile.dailyXpGoal === DAILY_GOALS[k] ? 'var(--reward-soft)' : 'var(--surface)',
              }}
            >
              {t(`settings.goal${k[0].toUpperCase()}${k.slice(1)}`, { xp: DAILY_GOALS[k] })}
            </button>
          ))}
        </div>
      </div>

      <div className="card mt-12">
        <strong>{t('settings.privacy')}</strong>
        <p className="text-muted mt-8" style={{ fontSize: '.88rem', lineHeight: 1.5 }}>{t('settings.privacyText')}</p>
      </div>

      <div className="card mt-12">
        <strong style={{ color: 'var(--danger)' }}>{t('settings.resetData')}</strong>
        <p className="text-muted mt-8" style={{ fontSize: '.85rem' }}>{t('settings.resetConfirm')}</p>
        {confirmReset ? (
          <div className="row mt-12" style={{ gap: 10 }}>
            <button type="button" className="btn btn-danger" onClick={doReset}>{t('common.confirm')}</button>
            <button type="button" className="btn btn-ghost" onClick={() => setConfirmReset(false)}>{t('common.cancel')}</button>
          </div>
        ) : (
          <button type="button" className="btn btn-danger mt-12" onClick={() => setConfirmReset(true)}>{t('common.delete')}</button>
        )}
      </div>

      <p className="text-center text-muted mt-16" style={{ fontSize: '.8rem' }}>{t('settings.version')} 0.1.0</p>
    </div>
  );
}

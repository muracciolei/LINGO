import type { ReactNode } from 'react';
import { NavLink } from 'react-router-dom';
import { useT } from '../../hooks/useT';
import { Logo } from '../common/Logo';
import { useAppStore } from '../../store';
import { dueWords } from '../../core/spaced-repetition';

const NAV_ITEMS: { to: string; icon: string; key: string; showBadge?: boolean }[] = [
  { to: '/home', icon: '🏠', key: 'nav.home' },
  { to: '/learn', icon: '📚', key: 'nav.learn' },
  { to: '/review', icon: '🔁', key: 'nav.review', showBadge: true },
  { to: '/progress', icon: '📊', key: 'nav.progress' },
  { to: '/profile', icon: '👤', key: 'nav.profile' },
];

export function Layout({ children }: { children: ReactNode }) {
  const t = useT();
  const profile = useAppStore((s) => s.profile);
  const dueCount = profile?.activeCourseId
    ? dueWords(profile.courses[profile.activeCourseId]?.vocabulary ?? {}).length
    : 0;

  return (
    <div className="app-shell">
      <nav className="side-nav" aria-label="LINGO">
        <div style={{ padding: '0 8px 16px' }}>
          <Logo size={36} withWordmark />
        </div>
        {NAV_ITEMS.map((item) => (
          <NavLink key={item.to} to={item.to} className={({ isActive }) => (isActive ? 'active' : '')}>
            <span className="nav-ico" aria-hidden="true">{item.icon}</span>
            {t(item.key)}
            {item.showBadge && dueCount > 0 && (
              <span className="chip primary" style={{ marginLeft: 'auto', padding: '1px 8px' }}>{dueCount}</span>
            )}
          </NavLink>
        ))}
      </nav>
      <main className="app-main">{children}</main>
      <nav className="bottom-nav" aria-label={t('app.tagline')}>
        {NAV_ITEMS.map((item) => (
          <NavLink key={item.to} to={item.to} className={({ isActive }) => (isActive ? 'active' : '')}>
            <span className="nav-ico" aria-hidden="true" style={{ position: 'relative' }}>
              {item.icon}
              {item.showBadge && dueCount > 0 && (
                <span
                  style={{
                    position: 'absolute', top: -4, right: -10,
                    background: 'var(--danger)', color: '#fff',
                    fontSize: '.62rem', fontWeight: 800,
                    borderRadius: 999, padding: '1px 5px', minWidth: 16, textAlign: 'center',
                  }}
                >
                  {dueCount > 99 ? '99+' : dueCount}
                </span>
              )}
            </span>
            {t(item.key)}
          </NavLink>
        ))}
      </nav>
    </div>
  );
}

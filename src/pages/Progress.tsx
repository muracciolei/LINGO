import { useMemo } from 'react';
import { Bar, BarChart, CartesianGrid, Line, LineChart, Pie, PieChart, Cell, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import { useAppStore } from '../store';
import { useT } from '../hooks/useT';
import { aggregateStats, formatDuration } from '../core/statistics';
import { getCourseDef } from '../content/courses';
import { getLanguage } from '../content/languages';

const PIE_COLORS = ['#0ea371', '#3b82f6', '#f5b301', '#8b5cf6', '#ef4444', '#14b8a6'];

export default function Progress() {
  const t = useT();
  const profile = useAppStore((s) => s.profile);
  const sessions = useAppStore((s) => s.sessions);

  const stats = useMemo(() => {
    if (!profile) return null;
    const skillCounts = Object.values(profile.courses).reduce<Record<string, number>>((acc, c) => {
      for (const [k, v] of Object.entries(c.totals.skills)) acc[k] = (acc[k] ?? 0) + v;
      return acc;
    }, {});
    return aggregateStats(profile, sessions, skillCounts);
  }, [profile, sessions]);

  if (!profile || !stats) return null;

  const cards: { value: string; label: string }[] = [
    { value: String(stats.totalXp), label: t('progress.totalXp') },
    { value: String(stats.weeklyXp), label: t('progress.weekXp') },
    { value: String(stats.lessons), label: t('progress.lessonsDone') },
    { value: String(stats.units), label: t('progress.unitsDone') },
    { value: String(stats.wordsSeen), label: t('progress.wordsSeen') },
    { value: String(stats.wordsLearned), label: t('progress.wordsLearned') },
    { value: String(stats.wordsMastered), label: t('progress.wordsMastered') },
    { value: formatDuration(stats.studySeconds), label: t('progress.studyTime') },
    { value: `🔥 ${stats.streak}`, label: t('progress.streak') },
    { value: `🏆 ${stats.bestStreak}`, label: t('progress.bestStreak') },
    { value: `${Math.round(stats.accuracy * 100)}%`, label: t('progress.accuracy') },
  ];

  return (
    <div>
      <h1 className="page-title">{t('progress.title')}</h1>
      <p className="page-sub">
        {profile.activeCourseId && getCourseDef(profile.activeCourseId)
          ? `${getLanguage(getCourseDef(profile.activeCourseId)!.from)?.flag}→${getLanguage(getCourseDef(profile.activeCourseId)!.to)?.flag} · ${t('progress.level')} ${profile.courses[profile.activeCourseId]?.level}`
          : t('app.tagline')}
      </p>

      <div className="grid-2">
        {cards.map((c) => (
          <div key={c.label} className="card stat-card">
            <div className="stat-value">{c.value}</div>
            <div className="stat-label">{c.label}</div>
          </div>
        ))}
      </div>

      {/* Vocabulario: vistas / aprendidas / dominadas */}
      <div className="card mt-16">
        <strong>{t('progress.vocab')}</strong>
        <ResponsiveContainer width="100%" height={180}>
          <BarChart
            data={[
              { name: t('progress.wordsSeen'), v: stats.wordsSeen, fill: PIE_COLORS[1] },
              { name: t('progress.wordsLearned'), v: stats.wordsLearned, fill: PIE_COLORS[0] },
              { name: t('progress.wordsMastered'), v: stats.wordsMastered, fill: PIE_COLORS[2] },
            ]}
            layout="vertical"
            margin={{ left: 8, right: 16 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
            <XAxis type="number" stroke="var(--text-muted)" fontSize={12} />
            <YAxis type="category" dataKey="name" stroke="var(--text-muted)" fontSize={12} width={110} />
            <Tooltip contentStyle={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12 }} />
            <Bar dataKey="v" radius={[0, 8, 8, 0]}>
              {[
                { name: t('progress.wordsSeen'), v: stats.wordsSeen, fill: PIE_COLORS[1] },
                { name: t('progress.wordsLearned'), v: stats.wordsLearned, fill: PIE_COLORS[0] },
                { name: t('progress.wordsMastered'), v: stats.wordsMastered, fill: PIE_COLORS[2] },
              ].map((d, i) => <Cell key={i} fill={d.fill} />)}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="card mt-12">
        <strong>{t('progress.xpByDay')}</strong>
        <ResponsiveContainer width="100%" height={200}>
          <BarChart data={stats.xpByDay} margin={{ left: -16, right: 8 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
            <XAxis dataKey="day" stroke="var(--text-muted)" fontSize={11} />
            <YAxis stroke="var(--text-muted)" fontSize={11} />
            <Tooltip contentStyle={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12 }} />
            <Bar dataKey="xp" fill="#0ea371" radius={[6, 6, 0, 0]} name="XP" />
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="card mt-12">
        <strong>{t('progress.activity')}</strong>
        <ResponsiveContainer width="100%" height={180}>
          <BarChart data={stats.activityByDay} margin={{ left: -16, right: 8 }}>
            <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
            <XAxis dataKey="day" stroke="var(--text-muted)" fontSize={11} />
            <YAxis stroke="var(--text-muted)" fontSize={11} />
            <Tooltip contentStyle={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12 }} />
            <Bar dataKey="minutes" fill="#3b82f6" radius={[6, 6, 0, 0]} name={t('common.minutes')} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {stats.accuracyBySession.length > 0 && (
        <div className="card mt-12">
          <strong>{t('progress.accuracyTrend')}</strong>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={stats.accuracyBySession} margin={{ left: -16, right: 8 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="var(--border)" />
              <XAxis dataKey="label" stroke="var(--text-muted)" fontSize={11} />
              <YAxis domain={[0, 100]} stroke="var(--text-muted)" fontSize={11} />
              <Tooltip contentStyle={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12 }} />
              <Line type="monotone" dataKey="accuracy" stroke="#f5b301" strokeWidth={3} dot={{ r: 4 }} name="%" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}

      {stats.skillDistribution.length > 0 && (
        <div className="card mt-12">
          <strong>{t('progress.skillDist')}</strong>
          <ResponsiveContainer width="100%" height={220}>
            <PieChart>
              <Pie data={stats.skillDistribution} dataKey="count" nameKey="skill" innerRadius={50} outerRadius={80} label={({ skill }) => skill}>
                {stats.skillDistribution.map((_, i) => <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />)}
              </Pie>
              <Tooltip contentStyle={{ background: 'var(--surface)', border: '1px solid var(--border)', borderRadius: 12 }} />
            </PieChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}

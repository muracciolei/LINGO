import { useEffect } from 'react';
import { HashRouter, Navigate, Outlet, Route, Routes } from 'react-router-dom';
import { useAppStore } from '../store';
import { Layout } from '../components/navigation/Layout';
import Onboarding from '../pages/Onboarding';
import Home from '../pages/Home';
import LearningPath from '../pages/LearningPath';
import Courses from '../pages/Courses';
import Lesson from '../pages/Lesson';
import Review from '../pages/Review';
import Progress from '../pages/Progress';
import Profile from '../pages/Profile';
import Settings from '../pages/Settings';

function ThemeManager() {
  const theme = useAppStore((s) => s.profile?.preferences.theme ?? 'system');
  const reduceMotion = useAppStore((s) => s.profile?.preferences.reduceMotion ?? false);
  const uiLang = useAppStore((s) => s.uiLang);

  useEffect(() => {
    const root = document.documentElement;
    const apply = () => {
      const dark =
        theme === 'dark' ||
        (theme === 'system' && window.matchMedia('(prefers-color-scheme: dark)').matches);
      root.dataset.theme = dark ? 'dark' : 'light';
    };
    apply();
    const mq = window.matchMedia('(prefers-color-scheme: dark)');
    mq.addEventListener('change', apply);
    return () => mq.removeEventListener('change', apply);
  }, [theme]);

  useEffect(() => {
    document.documentElement.classList.toggle('reduce-motion', reduceMotion);
  }, [reduceMotion]);

  useEffect(() => {
    document.documentElement.lang = uiLang;
  }, [uiLang]);

  return null;
}

export default function App() {
  const ready = useAppStore((s) => s.ready);
  const profile = useAppStore((s) => s.profile);

  useEffect(() => {
    useAppStore.getState().hydrate();
  }, []);

  if (!ready) {
    return (
      <div style={{ display: 'flex', height: '100%', alignItems: 'center', justifyContent: 'center', fontWeight: 700 }}>
        LINGO…
      </div>
    );
  }

  return (
    <HashRouter>
      <ThemeManager />
      <Routes>
        <Route path="/onboarding" element={<Onboarding />} />
        <Route
          element={
            profile ? (
              <Layout>
                <Outlet />
              </Layout>
            ) : (
              <Navigate to="/onboarding" replace />
            )
          }
        >
          <Route path="/" element={<Navigate to="/home" replace />} />
          <Route path="/home" element={<Home />} />
          <Route path="/learn" element={<LearningPath />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/lesson/:courseId/:lessonId" element={<Lesson />} />
          <Route path="/review" element={<Review />} />
          <Route path="/progress" element={<Progress />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/settings" element={<Settings />} />
        </Route>
        <Route path="*" element={<Navigate to={profile ? '/home' : '/onboarding'} replace />} />
      </Routes>
    </HashRouter>
  );
}

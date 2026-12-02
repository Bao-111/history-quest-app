import React, { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { ErrorBoundary } from './components/ErrorBoundary';
import { AppShell } from './components/AppShell';
import { AuthPage } from './pages/AuthPage';
import { OnboardingPage } from './pages/OnboardingPage';
import { HomePage } from './pages/HomePage';
import { LibraryPage } from './pages/LibraryPage';
import { ArenaPage } from './pages/ArenaPage';
import { TimelinePage } from './pages/TimelinePage';
import { AchievementsPage } from './pages/AchievementsPage';
import { ProfilePage } from './pages/ProfilePage';

function ScrollToTop() {
  const { pathname, search } = useLocation();
  const { loading, firebaseUser } = useAuth();

  useEffect(() => {
    const scrollTop = () => {
      window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
      document.documentElement.scrollTop = 0;
      document.body.scrollTop = 0;
    };
    scrollTop();
    const rafId = window.requestAnimationFrame(scrollTop);
    return () => window.cancelAnimationFrame(rafId);
  }, [pathname, search, loading, firebaseUser?.uid]);

  return null;
}

function MuseumLoader() {
  return (
    <div className="min-h-screen bg-[#101827] text-[#F4F0E7] flex flex-col items-center justify-center gap-4 p-6">
      <Loader2 className="w-8 h-8 text-[#C6A15B] animate-spin" />
      <p className="font-museum text-lg tracking-wider text-[#F0D08A]">
        Đang khôi phục phiên Bảo tàng HISTORY QUEST...
      </p>
    </div>
  );
}

function RequireAuth({ children }: { children: React.ReactNode }) {
  const { firebaseUser, profile, loading } = useAuth();
  const location = useLocation();

  if (loading) return <MuseumLoader />;
  if (!firebaseUser) {
    return <Navigate to="/login" state={{ from: location }} replace />;
  }
  if (profile && !profile.onboardingCompleted && location.pathname !== '/onboarding') {
    return <Navigate to="/onboarding" replace />;
  }
  return <>{children}</>;
}

function RedirectIfAuthenticated({ children }: { children: React.ReactNode }) {
  const { firebaseUser, profile, loading } = useAuth();
  if (loading) return <MuseumLoader />;
  if (firebaseUser) {
    if (profile && !profile.onboardingCompleted) {
      return <Navigate to="/onboarding" replace />;
    }
    return <Navigate to="/" replace />;
  }
  return <>{children}</>;
}

export default function App() {
  return (
    <ErrorBoundary>
      <AuthProvider>
        <BrowserRouter>
          <ScrollToTop />
          <Routes>
            {/* Public routes — strictly Login & Register only */}
            <Route
              path="/login"
              element={
                <RedirectIfAuthenticated>
                  <AuthPage initialMode="login" />
                </RedirectIfAuthenticated>
              }
            />
            <Route
              path="/register"
              element={
                <RedirectIfAuthenticated>
                  <AuthPage initialMode="register" />
                </RedirectIfAuthenticated>
              }
            />

            {/* Mandatory post-registration onboarding */}
            <Route
              path="/onboarding"
              element={
                <RequireAuth>
                  <OnboardingPage />
                </RequireAuth>
              }
            />

            {/* Protected Museum Application Routes */}
            <Route
              element={
                <RequireAuth>
                  <AppShell />
                </RequireAuth>
              }
            >
              <Route path="/" element={<HomePage />} />
              <Route path="/library" element={<LibraryPage />} />
              <Route path="/arena" element={<ArenaPage />} />
              <Route path="/timeline" element={<TimelinePage />} />
              <Route path="/achievements" element={<AchievementsPage />} />
              <Route path="/profile" element={<ProfilePage />} />
            </Route>

            {/* Fallback route */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </BrowserRouter>
      </AuthProvider>
    </ErrorBoundary>
  );
}

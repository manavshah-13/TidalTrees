import React, { Suspense, lazy, useEffect, useState } from 'react';
import {
  BrowserRouter,
  Routes,
  Route,
  useLocation,
  useSearchParams,
} from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { Navbar } from './components/layout/Navbar';
import { Footer } from './components/layout/Footer';
import { ErrorBoundary } from './components/ui/ErrorBoundary';
import { Dashboard } from './pages/Dashboard';
import { MultiStepReportModal } from './components/reports/MultiStepReportModal';
import { AuthModal } from './components/auth/AuthModal';
import { useAuthStore } from './store/useAuthStore';

const MapExplorer = lazy(() =>
  import('./pages/MapExplorer').then((m) => ({ default: m.MapExplorer }))
);
const AiValidation = lazy(() =>
  import('./pages/AiValidation').then((m) => ({ default: m.AiValidation }))
);
const Community = lazy(() =>
  import('./pages/Community').then((m) => ({ default: m.Community }))
);
const Leaderboard = lazy(() =>
  import('./pages/Leaderboard').then((m) => ({ default: m.Leaderboard }))
);
const Contact = lazy(() =>
  import('./pages/Contact').then((m) => ({ default: m.Contact }))
);
const NotFound = lazy(() =>
  import('./pages/NotFound').then((m) => ({ default: m.NotFound }))
);

const RouteLoader: React.FC = () => (
  <div className="mx-auto flex min-h-[55vh] max-w-7xl items-center justify-center px-4">
    <p className="font-mono-data text-xs uppercase tracking-[0.16em] text-[#5d6e67]">
      Loading atlas view…
    </p>
  </div>
);

const AppShell: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const location = useLocation();
  const [isReportModalOpen, setIsReportModalOpen] = useState(
    () => searchParams.get('report') === 'open'
  );
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(
    () => searchParams.get('auth') === 'login'
  );
  const { fetchCurrentUser } = useAuthStore();

  useEffect(() => {
    fetchCurrentUser();
  }, [fetchCurrentUser]);

  // Scroll to top on route navigation
  useEffect(() => {
    if (typeof window !== 'undefined' && typeof window.scrollTo === 'function') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }, [location.pathname]);

  const reportOpen = isReportModalOpen || searchParams.get('report') === 'open';
  const authOpen = isAuthModalOpen || searchParams.get('auth') === 'login';

  const closeReportModal = () => {
    setIsReportModalOpen(false);
    if (searchParams.has('report')) {
      const next = new URLSearchParams(searchParams);
      next.delete('report');
      setSearchParams(next, { replace: true });
    }
  };

  const closeAuthModal = () => {
    setIsAuthModalOpen(false);
    if (searchParams.has('auth')) {
      const next = new URLSearchParams(searchParams);
      next.delete('auth');
      setSearchParams(next, { replace: true });
    }
  };

  const isMapFullscreen = location.pathname === '/map';

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#0f1419]">
      <Toaster
        position="top-right"
        toastOptions={{
          style: {
            background: '#ffffff',
            color: '#0f1419',
            border: '1px solid #e2e5e3',
            fontSize: '13px',
            borderRadius: '8px',
          },
          success: {
            iconTheme: { primary: '#0d6e4f', secondary: '#ffffff' },
          },
          error: {
            style: {
              background: '#fdf2f1',
              color: '#b42318',
              border: '1px solid #f3c6c2',
            },
            iconTheme: { primary: '#c8372d', secondary: '#fdf2f1' },
          },
        }}
      />

      <Navbar
        onOpenReportModal={() => setIsReportModalOpen(true)}
        onOpenAuthModal={() => setIsAuthModalOpen(true)}
      />

      <main className="flex-1">
        <div key={location.pathname} className="animate-page-enter">
          <Suspense fallback={<RouteLoader />}>
            <Routes>
              <Route
                path="/"
                element={
                  <Dashboard
                    onOpenReportModal={() => setIsReportModalOpen(true)}
                    onOpenAuthModal={() => setIsAuthModalOpen(true)}
                  />
                }
              />
              <Route
                path="/map"
                element={
                  <MapExplorer onOpenReportModal={() => setIsReportModalOpen(true)} />
                }
              />
              <Route
                path="/ai-validation"
                element={
                  <AiValidation onOpenReportModal={() => setIsReportModalOpen(true)} />
                }
              />
              <Route path="/community" element={<Community />} />
              <Route path="/leaderboard" element={<Leaderboard />} />
              <Route path="/contact" element={<Contact />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </Suspense>
        </div>
      </main>

      {!isMapFullscreen && (
        <Footer onOpenReportModal={() => setIsReportModalOpen(true)} />
      )}

      <MultiStepReportModal
        isOpen={reportOpen}
        onClose={closeReportModal}
      />
      <AuthModal isOpen={authOpen} onClose={closeAuthModal} />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <AppShell />
      </BrowserRouter>
    </ErrorBoundary>
  );
};

export default App;

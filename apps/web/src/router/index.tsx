import { createBrowserRouter, Navigate } from 'react-router-dom';
import { lazy, Suspense } from 'react';
import Layout from '../components/layout/Layout';

// Lazy load all pages for code splitting
const HomePage = lazy(() => import('../pages/HomePage'));
const HistoryPage = lazy(() => import('../pages/HistoryPage'));
const TrophiesPage = lazy(() => import('../pages/TrophiesPage'));
const SquadPage = lazy(() => import('../pages/SquadPage'));
const PlayerDetailPage = lazy(() => import('../pages/PlayerDetailPage'));
const FixturesPage = lazy(() => import('../pages/FixturesPage'));
const ClassicMatchesPage = lazy(() => import('../pages/ClassicMatchesPage'));
const MatchDetailPage = lazy(() => import('../pages/MatchDetailPage'));
const NewsPage = lazy(() => import('../pages/NewsPage'));
const NewsDetailPage = lazy(() => import('../pages/NewsDetailPage'));
const StatsPage = lazy(() => import('../pages/StatsPage'));
const NotFoundPage = lazy(() => import('../pages/NotFoundPage'));

function PageLoading() {
  return (
    <div className="flex items-center justify-center py-20">
      <div className="flex flex-col items-center gap-3">
        <div className="w-8 h-8 border-3 border-barca-blue border-t-transparent rounded-full animate-spin"></div>
        <span className="text-gray-400 text-sm">加载中...</span>
      </div>
    </div>
  );
}

function SuspenseWrapper({ children }: { children: React.ReactNode }) {
  return <Suspense fallback={<PageLoading />}>{children}</Suspense>;
}

export const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />,
    children: [
      {
        index: true,
        element: <SuspenseWrapper><HomePage /></SuspenseWrapper>,
      },
      {
        path: 'history',
        element: <SuspenseWrapper><HistoryPage /></SuspenseWrapper>,
      },
      {
        path: 'trophies',
        element: <SuspenseWrapper><TrophiesPage /></SuspenseWrapper>,
      },
      {
        path: 'squad',
        element: <SuspenseWrapper><SquadPage /></SuspenseWrapper>,
      },
      {
        path: 'squad/:id',
        element: <SuspenseWrapper><PlayerDetailPage /></SuspenseWrapper>,
      },
      {
        path: 'fixtures',
        element: <SuspenseWrapper><FixturesPage /></SuspenseWrapper>,
      },
      {
        path: 'classic-matches',
        element: <SuspenseWrapper><ClassicMatchesPage /></SuspenseWrapper>,
      },
      {
        path: 'classic-matches/:id',
        element: <SuspenseWrapper><MatchDetailPage /></SuspenseWrapper>,
      },
      {
        path: 'news',
        element: <SuspenseWrapper><NewsPage /></SuspenseWrapper>,
      },
      {
        path: 'news/:id',
        element: <SuspenseWrapper><NewsDetailPage /></SuspenseWrapper>,
      },
      {
        path: 'stats',
        element: <SuspenseWrapper><StatsPage /></SuspenseWrapper>,
      },
      {
        path: '404',
        element: <SuspenseWrapper><NotFoundPage /></SuspenseWrapper>,
      },
      {
        path: '*',
        element: <Navigate to="/404" replace />,
      },
    ],
  },
]);

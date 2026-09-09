import { createBrowserRouter } from 'react-router-dom';
import Layout from '../components/layout/Layout';
import HomePage from '../pages/HomePage';
import SquadPage from '../pages/SquadPage';
import PlayerDetailPage from '../pages/PlayerDetailPage';
import NewsPage from '../pages/NewsPage';
import NewsDetailPage from '../pages/NewsDetailPage';
import FixturesPage from '../pages/FixturesPage';
import ClassicMatchesPage from '../pages/ClassicMatchesPage';
import MatchDetailPage from '../pages/MatchDetailPage';
import StatsPage from '../pages/StatsPage';
import HistoryPage from '../pages/HistoryPage';
import TrophiesPage from '../pages/TrophiesPage';

// Admin
import AdminLayout from '../admin/components/AdminLayout';
import AdminLogin from '../admin/pages/AdminLogin';
import AdminDashboard from '../admin/pages/AdminDashboard';
import AdminPlayers from '../admin/pages/AdminPlayers';
import AdminNews from '../admin/pages/AdminNews';
import AdminTrophies from '../admin/pages/AdminTrophies';
import AdminMatches from '../admin/pages/AdminMatches';
import { RequireAuth } from '../admin/components/RequireAuth';
import AdminPlayerDetail from '../admin/pages/AdminPlayerDetail';


export const router = createBrowserRouter([
  // 前台页面
  {
    path: '/',
    element: <Layout />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'squad', element: <SquadPage /> },
      { path: 'squad/:id', element: <PlayerDetailPage /> },
      { path: 'news', element: <NewsPage /> },
      { path: 'news/:id', element: <NewsDetailPage /> },
      { path: 'fixtures', element: <FixturesPage /> },
      { path: 'classic-matches', element: <ClassicMatchesPage /> },
      { path: 'classic-matches/:id', element: <MatchDetailPage /> },
      { path: 'stats', element: <StatsPage /> },
      { path: 'history', element: <HistoryPage /> },
      { path: 'trophies', element: <TrophiesPage /> },
    ],
  },
  // 管理员登录（独立路由）
  {
    path: '/admin/login',
    element: <AdminLogin />,
  },
  // 管理后台（需要登录）
  {
    path: '/admin',
    element: <RequireAuth />,
    children: [
      {
        element: <AdminLayout />,
        children: [
          { index: true, element: <AdminDashboard /> },
          { path: 'players', element: <AdminPlayers /> },
          { path: 'news', element: <AdminNews /> },
          { path: 'trophies', element: <AdminTrophies /> },
          { path: 'matches', element: <AdminMatches /> },
          { path: 'players/:id', element: <AdminPlayerDetail /> },
        ],
      },
    ],
  },
]);
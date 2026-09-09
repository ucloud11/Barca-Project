import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { usePlayers } from '../../api/hooks';
import { useNews } from '../../api/hooks';
import { useTrophies } from '../../api/hooks';
import Loading from '../../components/common/Loading';

export default function AdminDashboard() {
  const { user } = useAuth();
  const { data: players, isLoading: playersLoading } = usePlayers();
  const { data: news, isLoading: newsLoading } = useNews();
  const { data: trophies, isLoading: trophiesLoading } = useTrophies();

  if (playersLoading || newsLoading || trophiesLoading) {
    return <Loading type="skeleton" />;
  }

  const stats = [
    { label: '球员', count: players?.length || 0, path: '/admin/players', icon: '⚽' },
    { label: '新闻', count: news?.length || 0, path: '/admin/news', icon: '📰' },
    { label: '奖杯', count: trophies?.length || 0, path: '/admin/trophies', icon: '🏆' },
    { label: '比赛', count: 0, path: '/admin/matches', icon: '📅' },
  ];

  return (
    <>
      <Helmet>
        <title>管理后台 - FC Barcelona</title>
      </Helmet>

      <div>
        <div className="mb-6">
          <h1 className="text-2xl font-heading font-bold text-gray-900">
            欢迎回来，{user?.displayName} 👋
          </h1>
          <p className="text-gray-500 text-sm mt-1">管理你的巴塞罗那足球俱乐部数据</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat) => (
            <Link
              key={stat.path}
              to={stat.path}
              className="bg-white rounded-xl border border-gray-200 p-6 hover:shadow-md transition-shadow"
            >
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-2xl font-heading font-bold text-gray-900">
                    {stat.count}
                  </p>
                  <p className="text-sm text-gray-500">{stat.label}</p>
                </div>
                <span className="text-3xl">{stat.icon}</span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
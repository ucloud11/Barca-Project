import { Helmet } from 'react-helmet-async';
import { useClassicMatches } from '../api/hooks';
import ClassicMatchCard from '../components/matches/ClassicMatchCard';
import Loading from '../components/common/Loading';
import EmptyState from '../components/common/EmptyState';

export default function ClassicMatchesPage() {
  const { data: matches, isLoading, error } = useClassicMatches();

  if (isLoading) return <Loading type="skeleton" />;
  if (error || !matches) {
    return <EmptyState icon="⚽" title="加载失败" description="无法加载经典比赛数据" />;
  }

  return (
    <>
      <Helmet>
        <title>经典比赛回顾 - FC Barcelona</title>
      </Helmet>
      <div>
        {/* Page header */}
        <div className="mb-6">
          <h1 className="font-heading font-extrabold text-2xl text-barca-blue mb-2">
            经典比赛回顾
          </h1>
          <p className="text-gray-500 text-sm">
            回顾巴塞罗那足球俱乐部历史上那些令人难忘的伟大比赛
          </p>
        </div>

        {/* Matches grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {matches.map((item) => (
            <ClassicMatchCard key={item.id} match={item} />
          ))}
        </div>

        {matches.length === 0 && (
          <div className="bg-white rounded-lg p-12 text-center border border-gray-200">
            <p className="text-gray-400">暂无经典比赛数据</p>
          </div>
        )}
      </div>
    </>
  );
}
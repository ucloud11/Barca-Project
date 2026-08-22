import { useMemo } from 'react';
import { Helmet } from 'react-helmet-async';
import { useFixtures } from '../api/hooks';
import MatchCard from '../components/fixtures/MatchCard';
import SeasonSelector from '../components/fixtures/SeasonSelector';
import Breadcrumb from '../components/common/Breadcrumb';
import Loading from '../components/common/Loading';
import EmptyState from '../components/common/EmptyState';
import type { Match } from '../types';

const MONTH_NAMES = [
  '一月', '二月', '三月', '四月', '五月', '六月',
  '七月', '八月', '九月', '十月', '十一月', '十二月',
];

function groupByMonth(matches: Match[]): Map<string, Match[]> {
  const groups = new Map<string, Match[]>();
  for (const match of matches) {
    const date = new Date(match.date);
    const key = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
    if (!groups.has(key)) {
      groups.set(key, []);
    }
    groups.get(key)!.push(match);
  }
  return groups;
}

export default function FixturesPage() {
  const { data: fixturesData, isLoading, error } = useFixtures();

  // 在组件内部计算
  const matches = fixturesData ?? [];

  // Sort by date descending (newest first)
  const sortedMatches = useMemo(() => {
    return [...matches].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
  }, [matches]);

  // Group by month
  const groupedMatches = useMemo(() => groupByMonth(sortedMatches), [sortedMatches]);

  // Sort month keys descending
  const monthKeys = useMemo(() => {
    return [...groupedMatches.keys()].sort((a, b) => b.localeCompare(a));
  }, [groupedMatches]);

  if (isLoading) return <Loading type="skeleton" />;
  if (error || !fixturesData) {
    return <EmptyState icon="📅" title="加载失败" description="无法加载赛程数据" />;
  }

  return (
    <>
      <Helmet>
        <title>赛程表 - FC Barcelona</title>
      </Helmet>

      <div className="max-w-3xl mx-auto">
        {/* Breadcrumb */}
        <Breadcrumb
          items={[
            { label: '首页', path: '/' },
            { label: '赛程表' },
          ]}
        />

        {/* Page header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mb-6">
          <h1 className="font-heading font-extrabold text-2xl md:text-3xl text-barca-blue">
            赛程表
          </h1>
          <SeasonSelector />
        </div>

        {/* Fixture list grouped by month */}
        {monthKeys.length > 0 ? (
          <div className="space-y-6">
            {monthKeys.map((monthKey) => {
              const [year, month] = monthKey.split('-');
              const monthLabel = `${year}年${MONTH_NAMES[parseInt(month, 10) - 1]}`;
              const monthMatches = groupedMatches.get(monthKey)!;

              return (
                <div key={monthKey}>
                  {/* Month separator */}
                  <div className="flex items-center gap-3 mb-3">
                    <h2 className="text-lg font-heading font-bold text-gray-700 whitespace-nowrap">
                      {monthLabel}
                    </h2>
                    <div className="flex-1 h-px bg-gray-200" />
                    <span className="text-xs text-gray-400 whitespace-nowrap">
                      {monthMatches.length} 场比赛
                    </span>
                  </div>

                  {/* Match cards */}
                  <div className="space-y-3">
                    {monthMatches.map((match) => (
                      <MatchCard key={match.id} match={match} />
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-16 bg-white rounded-lg border border-gray-200">
            <p className="text-gray-400 text-lg">暂无赛程数据</p>
            <p className="text-gray-300 text-sm mt-1">请选择其他赛季查看</p>
          </div>
        )}
      </div>
    </>
  );
}
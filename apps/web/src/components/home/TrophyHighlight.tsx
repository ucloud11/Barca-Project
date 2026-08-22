import { useMemo } from 'react';
import StatItem from '../common/StatItem';
import { useTrophies } from '../../api/hooks';
import Loading from '../common/Loading';
import EmptyState from '../common/EmptyState';

export default function TrophyHighlight() {
   const { data: trophiesData, isLoading, error } = useTrophies();

  // 在组件内部计算统计数据
  const stats = useMemo(() => {
    if (!trophiesData) {
      return {
        totalCount: 0,
        ucl: 0,
        laliga: 0,
        copa: 0,
      };
    }

    const totalCount = trophiesData.reduce((sum, t) => sum + t.count, 0);
    const ucl = trophiesData.find((t) => t.id === 'ucl')?.count ?? 0;
    const laliga = trophiesData.find((t) => t.id === 'laliga')?.count ?? 0;
    const copa = trophiesData.find((t) => t.id === 'copa-del-rey')?.count ?? 0;

    return { totalCount, ucl, laliga, copa };
  }, [trophiesData]);

  if (isLoading) return <Loading type="skeleton" />;
  if (error || !trophiesData) {
    return <EmptyState icon="🏆" title="加载失败" description="无法加载奖杯数据" />;
  }

  return (
    <div className="bg-gradient-to-br from-barca-blue-dark to-surface-dark rounded-xl p-4 md:p-6 grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 h-full content-center">
      <StatItem
        label="总奖杯数"
        value={stats.totalCount}
        color="gold"
        size="md"
      />
      <StatItem
        label="欧冠"
        value={stats.ucl}
        color="gold"
        size="md"
      />
      <StatItem
        label="西甲"
        value={stats.laliga}
        color="gold"
        size="md"
      />
      <StatItem
        label="国王杯"
        value={stats.copa}
        color="gold"
        size="md"
      />
    </div>
  );
}

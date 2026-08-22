import { useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import Breadcrumb from '../components/common/Breadcrumb';
import PositionFilter from '../components/squad/PositionFilter';
import PlayerGrid from '../components/squad/PlayerGrid';
import EmptyState from '../components/common/EmptyState';
import Loading from '../components/common/Loading';
import { usePlayers } from '../api/hooks';
import type { Position } from '../types';

export default function SquadPage() {
  const [searchParams] = useSearchParams();
  const activePos = (searchParams.get('pos') || '') as Position | '';
  const { data: allPlayers, isLoading, error } = usePlayers();
  const filteredPlayers = useMemo(() => {
    if (!allPlayers) return [];
    if (!activePos || !['GK', 'DF', 'MF', 'FW'].includes(activePos)) {
      return allPlayers;
    }
    return allPlayers.filter((p) => p.position === activePos);
  }, [activePos, allPlayers]);
  // 渲染前:
  if (isLoading) return <Loading type="skeleton" />;
  if (error || !allPlayers) return <EmptyState icon="⚠️" title="加载失败" />;


  return (
    <>
      <Helmet>
        <title>现役阵容 - FC Barcelona</title>
      </Helmet>

      <Breadcrumb
        items={[
          { label: '首页', path: '/' },
          { label: '现役阵容' },
        ]}
      />

      <h1 className="font-heading font-extrabold text-2xl text-gray-900 mb-4">现役阵容</h1>

      <PositionFilter players={allPlayers} />

      {filteredPlayers.length > 0 ? (
        <PlayerGrid players={filteredPlayers} filterKey={activePos || 'ALL'} />
      ) : (
        <EmptyState
          icon="👥"
          title="没有找到对应位置的球员"
          description={`当前筛选条件下没有球员，请尝试切换位置标签。`}
        />
      )}
    </>
  );
}

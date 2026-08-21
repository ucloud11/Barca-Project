import { useMemo } from 'react';
import { useParams } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import Breadcrumb from '../components/common/Breadcrumb';
import Card from '../components/common/Card';
import StatItem from '../components/common/StatItem';
import EmptyState from '../components/common/EmptyState';
import Loading from '../components/common/Loading';
import PlayerDetailSheet from '../components/squad/PlayerDetailSheet';
import PlayerRadarChart from '../components/squad/PlayerRadarChart';
import PlayerCareerTable from '../components/squad/PlayerCareerTable';
import players from '../data/players.json';
import playerStats from '../data/player-stats.json';
import careerData from '../data/career.json';
import type { Player, PlayerSeasonStats, CareerEntry } from '../types';

export default function PlayerDetailPage() {
  const { id } = useParams<{ id: string }>();

  const allPlayers = players as Player[];
  const allStats = playerStats as PlayerSeasonStats[];
  const allCareers = careerData as Record<string, CareerEntry[]>;

  const player = useMemo(() => {
    if (!id) return undefined;
    return allPlayers.find((p) => p.id === id);
  }, [id, allPlayers]);

  const stats = useMemo(() => {
    if (!id) return undefined;
    return allStats.filter((s) => s.playerId === id);
  }, [id, allStats]);

  const career = useMemo(() => {
    if (!id) return [];
    return allCareers[id] ?? [];
  }, [id, allCareers]);

  if (!id) {
    return (
      <EmptyState icon="🔍" title="无效的球员 ID" description="URL 中未提供球员 ID 参数。" />
    );
  }

  if (!player) {
    return (
      <>
        <Helmet>
          <title>球员未找到 - FC Barcelona</title>
        </Helmet>
        <Breadcrumb
          items={[
            { label: '首页', path: '/' },
            { label: '现役阵容', path: '/squad' },
            { label: '球员详情' },
          ]}
        />
        <EmptyState
          icon="👤"
          title="球员未找到"
          description={`未找到 ID 为 "${id}" 的球员信息，请检查链接是否正确。`}
        />
      </>
    );
  }

  const currentSeasonStats = stats?.find((s) => s.season === '2025-26');
  const totalStats = stats?.find((s) => s.season === '2025-26' && s.competition === 'All');
  const ability = currentSeasonStats?.ability;

  return (
    <>
      <Helmet>
        <title>
          {player.name} ({player.nameEn}) - FC Barcelona
        </title>
      </Helmet>

      <Breadcrumb
        items={[
          { label: '首页', path: '/' },
          { label: '现役阵容', path: '/squad' },
          { label: player.name },
        ]}
      />

      {/* Player detail sheet */}
      <PlayerDetailSheet player={player} />

      {/* Season statistics */}
      {totalStats && (
        <Card padding="md" className="mt-4">
          <h2 className="font-heading font-bold text-lg text-gray-900 mb-4">
            2025-26 赛季数据
          </h2>
          <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-6 gap-4">
            <StatItem label="出场" value={totalStats.appearances} color="blue" />
            <StatItem label="进球" value={totalStats.goals} color="red" />
            <StatItem label="助攻" value={totalStats.assists} color="gold" />
            <StatItem label="传球成功率" value={`${totalStats.passAccuracy}%`} color="blue" />
            <StatItem label="黄牌" value={totalStats.yellowCards} color="gold" />
            <StatItem label="出场时间" value={`${totalStats.minutes}'`} color="dark" />
          </div>
        </Card>
      )}

      {/* Ability radar + Career table side by side on large screens */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mt-4">
        {/* Radar chart */}
        {ability && (
          <Card padding="md">
            <h2 className="font-heading font-bold text-lg text-gray-900 mb-2">能力雷达</h2>
            <PlayerRadarChart ability={ability} />
          </Card>
        )}

        {/* Career table */}
        {career.length > 0 && (
          <Card padding="md">
            <h2 className="font-heading font-bold text-lg text-gray-900 mb-4">职业生涯</h2>
            <PlayerCareerTable career={career} />
          </Card>
        )}
      </div>

      {/* If no data available at all */}
      {!totalStats && !ability && career.length === 0 && (
        <Card padding="md" className="mt-4">
          <Loading type="skeleton" lines={3} />
        </Card>
      )}
    </>
  );
}

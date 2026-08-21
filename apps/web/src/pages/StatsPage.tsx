import { useState, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import playerStats from '../data/player-stats.json';
import players from '../data/players.json';
import Tabs from '../components/common/Tabs';
import StatTable, { type Column } from '../components/stats/StatTable';
import TopScorerChart from '../components/stats/TopScorerChart';
import type { PlayerSeasonStats, Player } from '../types';

const statsData = playerStats as PlayerSeasonStats[];
const playersData = players as Player[];

interface StatRow {
  playerId: string;
  name: string;
  goals: number;
  assists: number;
  appearances: number;
}

// Join stats with player names
function buildStatRows(): StatRow[] {
  return statsData.map((stat) => {
    const player = playersData.find((p) => p.id === stat.playerId);
    return {
      playerId: stat.playerId,
      name: player?.name || stat.playerId,
      goals: stat.goals,
      assists: stat.assists,
      appearances: stat.appearances,
    };
  });
}

const statRows = buildStatRows();

const tabs = [
  { key: 'goals', label: '射手榜' },
  { key: 'assists', label: '助攻榜' },
  { key: 'appearances', label: '出场榜' },
];

function PlayerNameLink({ playerId, name }: { playerId: string; name: string }) {
  return (
    <Link
      to={`/squad/${playerId}`}
      className="text-barca-blue hover:text-barca-blue-dark font-medium transition-colors"
    >
      {name}
    </Link>
  );
}

const baseColumns: Column<StatRow>[] = [
  {
    key: 'name',
    label: '球员',
    render: (item) => <PlayerNameLink playerId={item.playerId} name={item.name} />,
  },
];

const goalsColumns: Column<StatRow>[] = [
  ...baseColumns,
  { key: 'goals', label: '进球', sortable: true },
  { key: 'appearances', label: '出场', sortable: true },
  { key: 'assists', label: '助攻', sortable: true },
];

const assistsColumns: Column<StatRow>[] = [
  ...baseColumns,
  { key: 'assists', label: '助攻', sortable: true },
  { key: 'appearances', label: '出场', sortable: true },
  { key: 'goals', label: '进球', sortable: true },
];

const appearancesColumns: Column<StatRow>[] = [
  ...baseColumns,
  { key: 'appearances', label: '出场', sortable: true },
  { key: 'goals', label: '进球', sortable: true },
  { key: 'assists', label: '助攻', sortable: true },
];

export default function StatsPage() {
  const [activeTab, setActiveTab] = useState('goals');

  const sortedData = useMemo(() => {
    const sorted = [...statRows];
    switch (activeTab) {
      case 'goals':
        sorted.sort((a, b) => b.goals - a.goals);
        break;
      case 'assists':
        sorted.sort((a, b) => b.assists - a.assists);
        break;
      case 'appearances':
        sorted.sort((a, b) => b.appearances - a.appearances);
        break;
    }
    return sorted;
  }, [activeTab]);

  const columns = (() => {
    switch (activeTab) {
      case 'goals':
        return goalsColumns;
      case 'assists':
        return assistsColumns;
      case 'appearances':
        return appearancesColumns;
      default:
        return goalsColumns;
    }
  })();

  const chartData = useMemo(
    () =>
      [...sortedData]
        .sort((a, b) => b.goals - a.goals)
        .map((item) => ({ name: item.name, goals: item.goals })),
    [sortedData]
  );

  return (
    <>
      <Helmet>
        <title>球员数据统计 - FC Barcelona</title>
      </Helmet>
      <div>
        {/* Page header */}
        <div className="mb-6">
          <h1 className="font-heading font-extrabold text-2xl text-barca-blue mb-2">
            球员数据统计
          </h1>
          <p className="text-gray-500 text-sm">
            2025-26赛季球员各项数据统计
          </p>
        </div>

        {/* Tabs */}
        <div className="bg-white rounded-lg border border-gray-200 overflow-hidden">
          <div className="px-4 pt-4">
            <Tabs tabs={tabs} activeKey={activeTab} onChange={setActiveTab} />
          </div>
          <div className="p-4">
            <StatTable
              columns={columns}
              data={sortedData}
              rowKey={(item) => item.playerId}
            />
          </div>
        </div>

        {/* Top scorer chart - only on goals tab */}
        {activeTab === 'goals' && (
          <TopScorerChart data={chartData} title="射手榜 Top 10" />
        )}
      </div>
    </>
  );
}

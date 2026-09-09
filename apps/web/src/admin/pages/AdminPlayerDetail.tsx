import { useState } from 'react';
import { useParams,  Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { useQuery } from '@tanstack/react-query';
import { request } from '../../api/client';
import Loading from '../../components/common/Loading';
import EmptyState from '../../components/common/EmptyState';
import Tabs from '../../components/common/Tabs';
import AdminPlayerStats from './AdminPlayerStats';
import AdminPlayerCareer from './AdminPlayerCareer';

// 球员基本信息展示（只读，编辑回 AdminPlayers 的弹窗）
function PlayerInfo({ player }: { player: any }) {
  return (
    <div className="bg-white rounded-xl border border-gray-200 p-6 mb-6">
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-2xl font-heading font-bold text-gray-900">{player.name}</h2>
          <p className="text-gray-500 text-sm">{player.nameEn}</p>
          <div className="flex flex-wrap gap-4 mt-3 text-sm text-gray-600">
            <span>#{player.shirtNumber}</span>
            <span>{player.position}</span>
            <span>{player.nationalityFlag} {player.nationality}</span>
            <span>{player.age}岁</span>
          </div>
        </div>
        <Link
          to="/admin/players"
          className="text-sm text-barca-blue hover:underline"
        >
          ← 返回列表
        </Link>
      </div>
    </div>
  );
}

export default function AdminPlayerDetail() {
  const { id } = useParams();
  const [activeTab, setActiveTab] = useState('stats');

  const { data: player, isLoading, error } = useQuery({
    queryKey: ['admin', 'player', id],
    queryFn: () => request<any>(`/admin/players/${id}`),
    enabled: !!id,
  });

  if (isLoading) return <Loading type="skeleton" />;
  if (error || !player) {
    return <EmptyState icon="👤" title="球员不存在" />;
  }

  const tabs = [
    { key: 'stats', label: '赛季数据' },
    { key: 'career', label: '职业生涯' },
  ];

  return (
    <>
      <Helmet>
        <title>{player.name} - 球员管理 - FC Barcelona</title>
      </Helmet>

      <div>
        <PlayerInfo player={player} />

        <Tabs tabs={tabs} activeKey={activeTab} onChange={setActiveTab} />

        <div className="mt-4">
          {activeTab === 'stats' ? (
            <AdminPlayerStats playerId={id!} />
          ) : (
            <AdminPlayerCareer playerId={id!} />
          )}
        </div>
      </div>
    </>
  );
}
import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { request } from '../../api/client';
import Button from '../../components/common/Button';
import Loading from '../../components/common/Loading';
import EmptyState from '../../components/common/EmptyState';
import Badge from '../../components/common/Badge';

interface Match {
  id: string;
  kind: string;
  competition: { name: string };
  homeTeam: { name: string; shortName: string };
  awayTeam: { name: string; shortName: string };
  date: string;
  status: string;
  venue: string;
}

export default function AdminMatches() {
  const queryClient = useQueryClient();
  const [editing, setEditing] = useState<Match | null>(null);
  const [showForm, setShowForm] = useState(false);

  const { data: matches, isLoading } = useQuery({
    queryKey: ['admin', 'matches'],
    queryFn: () => request<Match[]>('/admin/matches'),
  });

  const handleDelete = async (id: string) => {
    if (!confirm('确定要删除该比赛吗？')) return;
    try {
      await request(`/admin/matches/${id}`, { method: 'DELETE' });
      queryClient.invalidateQueries({ queryKey: ['admin', 'matches'] });
    } catch (err) {
      alert('删除失败');
    }
  };

  if (isLoading) return <Loading type="skeleton" />;
  if (!matches) return <EmptyState icon="📅" title="加载失败" />;

  return (
    <>
      <Helmet>
        <title>比赛管理 - FC Barcelona</title>
      </Helmet>

      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-heading font-bold text-gray-900">比赛管理</h1>
        <Button variant="primary" onClick={() => { setEditing(null); setShowForm(true); }}>
          + 添加比赛
        </Button>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">类型</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">比赛</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">赛事</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">日期</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">状态</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">操作</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {matches.map((m: Match) => (
              <tr key={m.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 text-sm">
                  <Badge variant={m.kind === 'classic' ? 'gold' : 'blue'} size="sm">
                    {m.kind === 'classic' ? '经典赛' : '赛程'}
                  </Badge>
                </td>
                <td className="px-6 py-4 text-sm text-gray-900">
                  {m.homeTeam.shortName} vs {m.awayTeam.shortName}
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">{m.competition?.name || '-'}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{m.date}</td>
                <td className="px-6 py-4 text-sm">
                  <Badge variant={m.status === 'scheduled' ? 'blue' : m.status === 'live' ? 'red' : 'gray'} size="sm">
                    {m.status === 'scheduled' ? '未开始' : m.status === 'live' ? '进行中' : '已结束'}
                  </Badge>
                </td>
                <td className="px-6 py-4 text-sm space-x-3">
                  <button
                    className="text-barca-blue hover:text-barca-blue-dark transition"
                    onClick={() => { setEditing(m); setShowForm(true); }}
                  >
                    编辑
                  </button>
                  <button
                    className="text-red-500 hover:text-red-600 transition"
                    onClick={() => handleDelete(m.id)}
                  >
                    删除
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
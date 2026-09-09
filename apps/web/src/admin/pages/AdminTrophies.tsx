import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { request } from '../../api/client';
import Button from '../../components/common/Button';
import Loading from '../../components/common/Loading';
import EmptyState from '../../components/common/EmptyState';

interface Trophy {
  id: string;
  name: string;
  nameEn: string;
  competition: string;
  count: number;
  isMajor: boolean;
}

export default function AdminTrophies() {
  const queryClient = useQueryClient();
  const [editing, setEditing] = useState<Trophy | null>(null);
  const [showForm, setShowForm] = useState(false);

  const { data: trophies, isLoading } = useQuery({
    queryKey: ['admin', 'trophies'],
    queryFn: () => request<Trophy[]>('/admin/trophies'),
  });

  const handleDelete = async (id: string) => {
    if (!confirm('确定要删除该奖杯吗？')) return;
    try {
      await request(`/admin/trophies/${id}`, { method: 'DELETE' });
      queryClient.invalidateQueries({ queryKey: ['admin', 'trophies'] });
    } catch (err) {
      alert('删除失败');
    }
  };

  if (isLoading) return <Loading type="skeleton" />;
  if (!trophies) return <EmptyState icon="🏆" title="加载失败" />;

  return (
    <>
      <Helmet>
        <title>奖杯管理 - FC Barcelona</title>
      </Helmet>

      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-heading font-bold text-gray-900">奖杯管理</h1>
        <Button variant="primary" onClick={() => { setEditing(null); setShowForm(true); }}>
          + 添加奖杯
        </Button>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">名称</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">赛事</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">数量</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">类型</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">操作</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {trophies.map((t: Trophy) => (
              <tr key={t.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 text-sm text-gray-900">
                  <div className="font-medium">{t.name}</div>
                  <div className="text-gray-400 text-xs">{t.nameEn}</div>
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">{t.competition}</td>
                <td className="px-6 py-4 text-sm font-bold text-gray-900">{t.count}</td>
                <td className="px-6 py-4 text-sm">
                  {t.isMajor ? (
                    <span className="text-barca-gold font-medium">⭐ 主要</span>
                  ) : (
                    <span className="text-gray-400">次要</span>
                  )}
                </td>
                <td className="px-6 py-4 text-sm space-x-3">
                  <button
                    className="text-barca-blue hover:text-barca-blue-dark transition"
                    onClick={() => { setEditing(t); setShowForm(true); }}
                  >
                    编辑
                  </button>
                  <button
                    className="text-red-500 hover:text-red-600 transition"
                    onClick={() => handleDelete(t.id)}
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
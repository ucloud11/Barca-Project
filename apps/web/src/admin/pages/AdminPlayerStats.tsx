import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { z } from 'zod';
import { request } from '../../api/client';
import Button from '../../components/common/Button';
import Loading from '../../components/common/Loading';
import EmptyState from '../../components/common/EmptyState';
import { AdminFormModal } from '../components/AdminFormModal';

const statSchema = z.object({
  season: z.string().min(1, '赛季不能为空'),
  competition: z.string().optional(),
  appearances: z.coerce.number().optional(),
  starts: z.coerce.number().optional(),
  minutes: z.coerce.number().optional(),
  goals: z.coerce.number().optional(),
  assists: z.coerce.number().optional(),
  yellowCards: z.coerce.number().optional(),
  redCards: z.coerce.number().optional(),
  passAccuracy: z.coerce.number().optional(),
  shotAccuracy: z.coerce.number().optional(),
  tacklesPerGame: z.coerce.number().optional(),
  interceptionsPerGame: z.coerce.number().optional(),
  cleanSheets: z.coerce.number().optional(),
  savesPerGame: z.coerce.number().optional(),
  goalsConceded: z.coerce.number().optional(),
  // 新增 ability
  ability: z.object({
    speed: z.coerce.number().min(0).max(100).optional(),
    shooting: z.coerce.number().min(0).max(100).optional(),
    passing: z.coerce.number().min(0).max(100).optional(),
    dribbling: z.coerce.number().min(0).max(100).optional(),
    defending: z.coerce.number().min(0).max(100).optional(),
    physical: z.coerce.number().min(0).max(100).optional(),
  }).optional(),
});

type StatFormData = z.infer<typeof statSchema>;

const defaultValues: StatFormData = {
  season: '',
  competition: '',
  appearances: 0,
  starts: 0,
  minutes: 0,
  goals: 0,
  assists: 0,
  yellowCards: 0,
  redCards: 0,
  passAccuracy: 0,
  shotAccuracy: 0,
  tacklesPerGame: 0,
  interceptionsPerGame: 0,
  cleanSheets: 0,
  savesPerGame: 0,
  goalsConceded: 0,
  ability: {
    speed: 50,
    shooting: 50,
    passing: 50,
    dribbling: 50,
    defending: 50,
    physical: 50,
  },
};

const fields: any[] = [
  { name: 'season', label: '赛季', type: 'text', required: true, placeholder: '如: 2024-25' },
  { name: 'competition', label: '赛事', type: 'text', placeholder: '如: LaLiga' },
  { name: 'appearances', label: '出场', type: 'number' },
  { name: 'starts', label: '首发', type: 'number' },
  { name: 'minutes', label: '出场时间', type: 'number' },
  { name: 'goals', label: '进球', type: 'number' },
  { name: 'assists', label: '助攻', type: 'number' },
  { name: 'yellowCards', label: '黄牌', type: 'number' },
  { name: 'redCards', label: '红牌', type: 'number' },
  { name: 'passAccuracy', label: '传球成功率 %', type: 'number' },
  { name: 'shotAccuracy', label: '射门成功率 %', type: 'number' },
  { name: 'tacklesPerGame', label: '场均抢断', type: 'number' },
  { name: 'interceptionsPerGame', label: '场均拦截', type: 'number' },
  { name: 'cleanSheets', label: '零封', type: 'number' },
  { name: 'savesPerGame', label: '场均扑救', type: 'number' },
  { name: 'goalsConceded', label: '失球', type: 'number' },
  // 新增能力雷达区域（用自定义渲染）
  {
    name: 'ability',
    label: '能力雷达 (0-100)',
    type: 'ability',  // 自定义类型
  },
];

// 🔥 改成接收 props，不再用 useParams
export default function AdminPlayerStats({ playerId }: { playerId: string }) {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [editing, setEditing] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { data: stats, isLoading } = useQuery({
    queryKey: ['admin', 'player-stats', playerId],
    queryFn: () => request<any[]>(`/admin/players/${playerId}/stats`),
    enabled: !!playerId,
  });

  const handleDelete = async (id: number) => {
    if (!confirm('确定要删除该赛季数据吗？')) return;
    try {
      await request(`/admin/players/stats/${id}`, { method: 'DELETE' });
      queryClient.invalidateQueries({ queryKey: ['admin', 'player-stats', playerId] });
    } catch {
      alert('删除失败');
    }
  };

  const handleSubmit = async (data: StatFormData) => {
    if (editing) {
      await request(`/admin/players/stats/${editing.id}`, {
        method: 'PUT',
        body: JSON.stringify(data),
      });
    } else {
      await request(`/admin/players/${playerId}/stats`, {
        method: 'POST',
        body: JSON.stringify(data),
      });
    }
    queryClient.invalidateQueries({ queryKey: ['admin', 'player-stats', playerId] });
  };

  if (isLoading) return <Loading type="skeleton" />;
  if (!stats) return <EmptyState icon="📊" title="加载失败" />;

  return (
    <>
      <Helmet>
        <title>赛季数据管理 - FC Barcelona</title>
      </Helmet>

      <div className="flex justify-between items-center mb-6">
        <div>
          <button onClick={() => navigate('/admin/players')} className="text-barca-blue text-sm mb-2">
            ← 返回球员列表
          </button>
          <h1 className="text-2xl font-heading font-bold text-gray-900">赛季数据管理</h1>
        </div>
        <Button variant="primary" onClick={() => { setEditing(null); setIsModalOpen(true); }}>
          + 添加赛季数据
        </Button>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 overflow-x-auto">
        <table className="w-full min-w-[700px]">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">赛季</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">赛事</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">出场</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">进球</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">助攻</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">操作</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {stats.map((s: any) => (
              <tr key={s.id} className="hover:bg-gray-50">
                <td className="px-4 py-3 text-sm text-gray-900">{s.season}</td>
                <td className="px-4 py-3 text-sm text-gray-600">{s.competition || '-'}</td>
                <td className="px-4 py-3 text-sm text-gray-600">{s.appearances}</td>
                <td className="px-4 py-3 text-sm text-gray-600">{s.goals}</td>
                <td className="px-4 py-3 text-sm text-gray-600">{s.assists}</td>
                <td className="px-4 py-3 text-sm space-x-3">
                  <button
                    className="text-barca-blue hover:text-barca-blue-dark transition"
                    onClick={() => { setEditing(s); setIsModalOpen(true); }}
                  >
                    编辑
                  </button>
                  <button
                    className="text-red-500 hover:text-red-600 transition"
                    onClick={() => handleDelete(s.id)}
                  >
                    删除
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <AdminFormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmit}
        schema={statSchema}
        defaultValues={editing ? {
          season: editing.season,
          competition: editing.competition || '',
          appearances: editing.appearances || 0,
          starts: editing.starts || 0,
          minutes: editing.minutes || 0,
          goals: editing.goals || 0,
          assists: editing.assists || 0,
          yellowCards: editing.yellowCards || 0,
          redCards: editing.redCards || 0,
          passAccuracy: editing.passAccuracy || 0,
          shotAccuracy: editing.shotAccuracy || 0,
          tacklesPerGame: editing.tacklesPerGame || 0,
          interceptionsPerGame: editing.interceptionsPerGame || 0,
          cleanSheets: editing.cleanSheets || 0,
          savesPerGame: editing.savesPerGame || 0,
          goalsConceded: editing.goalsConceded || 0,
          // 👇 这里添加 ability
          ability: editing.ability || {
            speed: 50,
            shooting: 50,
            passing: 50,
            dribbling: 50,
            defending: 50,
            physical: 50,
          },
        } : defaultValues}
        fields={fields}
        title="赛季数据"
        isEdit={!!editing}
      />
    </>
  );
}
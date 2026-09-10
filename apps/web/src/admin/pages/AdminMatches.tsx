import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { z } from 'zod';
import { request } from '../../api/client';
import Button from '../../components/common/Button';
import Loading from '../../components/common/Loading';
import EmptyState from '../../components/common/EmptyState';
import Badge from '../../components/common/Badge';
import { AdminFormModal } from '../components/AdminFormModal';

interface Match {
  id: string;
  kind: string;
  competition: { name: string; round?: string };
  homeTeam: { name: string; shortName: string; logo?: string };
  awayTeam: { name: string; shortName: string; logo?: string };
  date: string;
  time?: string;
  venue?: string;
  status: string;
  score?: { home: number; away: number };
}

const matchSchema = z.object({
  id: z.string().min(1, 'ID不能为空'),
  kind: z.string().min(1, '类型不能为空'),
  competition: z.object({
    name: z.string().optional(),
    round: z.string().optional(),
  }).optional(),
  homeTeam: z.object({
    name: z.string().optional(),
    shortName: z.string().optional(),
  }).optional(),
  awayTeam: z.object({
    name: z.string().optional(),
    shortName: z.string().optional(),
  }).optional(),
  date: z.string().min(1, '日期不能为空'),
  time: z.string().optional(),
  venue: z.string().optional(),
  status: z.string().min(1, '状态不能为空'),
});

type MatchFormData = z.infer<typeof matchSchema>;

const MATCH_KINDS = [
  { value: 'fixture', label: '赛程' },
  { value: 'classic', label: '经典赛' },
];

const MATCH_STATUS = [
  { value: 'scheduled', label: '未开始' },
  { value: 'live', label: '进行中' },
  { value: 'finished', label: '已结束' },
];

const defaultValues: MatchFormData = {
  id: '',
  kind: 'fixture',
  competition: { name: '', round: '' },
  homeTeam: { name: '', shortName: '' },
  awayTeam: { name: '', shortName: '' },
  date: '',
  time: '',
  venue: '',
  status: 'scheduled',
};

const fields: any[] = [
  { name: 'id', label: '比赛ID', type: 'text', required: true, placeholder: '如: el-clasico-2024' },
  { name: 'kind', label: '类型', type: 'select', required: true, options: MATCH_KINDS },
  { name: 'status', label: '状态', type: 'select', required: true, options: MATCH_STATUS },
  { name: 'date', label: '日期', type: 'date', required: true },
  { name: 'time', label: '时间', type: 'text', placeholder: '如: 21:00' },
  { name: 'venue', label: '球场', type: 'text', placeholder: '如: 诺坎普' },
];

export default function AdminMatches() {
  const queryClient = useQueryClient();
  const [editing, setEditing] = useState<Match | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { data: matches, isLoading } = useQuery({
    queryKey: ['admin', 'matches'],
    queryFn: () => request<Match[]>('/admin/matches'),
  });

  const handleDelete = async (id: string) => {
    if (!confirm('确定要删除该比赛吗？')) return;
    try {
      await request(`/admin/matches/${id}`, { method: 'DELETE' });
      queryClient.invalidateQueries({ queryKey: ['admin', 'matches'] });
    } catch {
      alert('删除失败');
    }
  };

  const handleSubmit = async (data: MatchFormData) => {
    // 处理空对象
    const payload = {
      ...data,
      competition: data.competition?.name ? data.competition : null,
      homeTeam: data.homeTeam?.name ? data.homeTeam : null,
      awayTeam: data.awayTeam?.name ? data.awayTeam : null,
    };
    if (editing) {
      await request(`/admin/matches/${editing.id}`, {
        method: 'PUT',
        body: JSON.stringify(payload),
      });
    } else {
      await request('/admin/matches', {
        method: 'POST',
        body: JSON.stringify(payload),
      });
    }
    queryClient.invalidateQueries({ queryKey: ['admin', 'matches'] });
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
        <Button variant="primary" onClick={() => { setEditing(null); setIsModalOpen(true); }}>
          + 添加比赛
        </Button>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 overflow-x-auto">
        <table className="w-full min-w-[700px]">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">类型</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">比赛</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">赛事</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">日期</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">状态</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">操作</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {matches.map((m: Match) => (
              <tr key={m.id} className="hover:bg-gray-50">
                <td className="px-4 py-3 text-sm">
                  <Badge variant={m.kind === 'classic' ? 'gold' : 'blue'} size="sm">
                    {m.kind === 'classic' ? '经典赛' : '赛程'}
                  </Badge>
                </td>
                <td className="px-4 py-3 text-sm text-gray-900">
                  {m.homeTeam?.shortName || m.homeTeam?.name || '?'} vs {m.awayTeam?.shortName || m.awayTeam?.name || '?'}
                </td>
                <td className="px-4 py-3 text-sm text-gray-600">{m.competition?.name || '-'}</td>
                <td className="px-4 py-3 text-sm text-gray-600">{m.date}</td>
                <td className="px-4 py-3 text-sm">
                  <Badge variant={m.status === 'scheduled' ? 'blue' : m.status === 'live' ? 'red' : 'gray'} size="sm">
                    {m.status === 'scheduled' ? '未开始' : m.status === 'live' ? '进行中' : '已结束'}
                  </Badge>
                </td>
                <td className="px-4 py-3 text-sm space-x-3">
                  <button
                    className="text-barca-blue hover:text-barca-blue-dark transition"
                    onClick={() => { setEditing(m); setIsModalOpen(true); }}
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

      <AdminFormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmit}
        schema={matchSchema}
        defaultValues={editing ? {
          id: editing.id,
          kind: editing.kind,
          competition: editing.competition || { name: '', round: '' },
          homeTeam: editing.homeTeam || { name: '', shortName: '' },
          awayTeam: editing.awayTeam || { name: '', shortName: '' },
          date: editing.date,
          time: editing.time || '',
          venue: editing.venue || '',
          status: editing.status,
        } : defaultValues}
        fields={fields}
        title="比赛"
        isEdit={!!editing}
      />
    </>
  );
}
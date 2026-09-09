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

const careerSchema = z.object({
  season: z.string().min(1, '赛季不能为空'),
  club: z.string().min(1, '俱乐部不能为空'),
  clubLogo: z.string().optional(),
  appearances: z.coerce.number().optional(),
  goals: z.coerce.number().optional(),
  loan: z.boolean().optional(),
});

type CareerFormData = z.infer<typeof careerSchema>;

const defaultValues: CareerFormData = {
  season: '',
  club: '',
  clubLogo: '',
  appearances: 0,
  goals: 0,
  loan: false,
};

const fields: any[] = [
  { name: 'season', label: '赛季', type: 'text', required: true, placeholder: '如: 2023-24' },
  { name: 'club', label: '俱乐部', type: 'text', required: true, placeholder: '如: 巴塞罗那' },
  { name: 'clubLogo', label: '俱乐部Logo URL', type: 'text', placeholder: 'https://...' },
  { name: 'appearances', label: '出场', type: 'number' },
  { name: 'goals', label: '进球', type: 'number' },
  { name: 'loan', label: '租借', type: 'checkbox' },
];

// 🔥 改成接收 props，不再用 useParams
export default function AdminPlayerCareer({ playerId }: { playerId: string }) {
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [editing, setEditing] = useState<any>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { data: career, isLoading } = useQuery({
    queryKey: ['admin', 'player-career', playerId],
    queryFn: () => request<any[]>(`/admin/players/${playerId}/career`),
    enabled: !!playerId,
  });

  const handleDelete = async (id: number) => {
    if (!confirm('确定要删除该职业生涯记录吗？')) return;
    try {
      await request(`/admin/players/career/${id}`, { method: 'DELETE' });
      queryClient.invalidateQueries({ queryKey: ['admin', 'player-career', playerId] });
    } catch {
      alert('删除失败');
    }
  };

  const handleSubmit = async (data: CareerFormData) => {
    if (editing) {
      await request(`/admin/players/career/${editing.id}`, {
        method: 'PUT',
        body: JSON.stringify(data),
      });
    } else {
      await request(`/admin/players/${playerId}/career`, {
        method: 'POST',
        body: JSON.stringify(data),
      });
    }
    queryClient.invalidateQueries({ queryKey: ['admin', 'player-career', playerId] });
  };

  if (isLoading) return <Loading type="skeleton" />;
  if (!career) return <EmptyState icon="📋" title="加载失败" />;

  return (
    <>
      <Helmet>
        <title>职业生涯管理 - FC Barcelona</title>
      </Helmet>

      <div className="flex justify-between items-center mb-6">
        <div>
          <button onClick={() => navigate('/admin/players')} className="text-barca-blue text-sm mb-2">
            ← 返回球员列表
          </button>
          <h1 className="text-2xl font-heading font-bold text-gray-900">职业生涯管理</h1>
        </div>
        <Button variant="primary" onClick={() => { setEditing(null); setIsModalOpen(true); }}>
          + 添加职业生涯记录
        </Button>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 overflow-x-auto">
        <table className="w-full min-w-[600px]">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">赛季</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">俱乐部</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">出场</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">进球</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">租借</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">操作</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {career.map((c: any) => (
              <tr key={c.id} className="hover:bg-gray-50">
                <td className="px-4 py-3 text-sm text-gray-900">{c.season}</td>
                <td className="px-4 py-3 text-sm text-gray-600">{c.club}</td>
                <td className="px-4 py-3 text-sm text-gray-600">{c.appearances}</td>
                <td className="px-4 py-3 text-sm text-gray-600">{c.goals}</td>
                <td className="px-4 py-3 text-sm">{c.loan ? '✅' : ''}</td>
                <td className="px-4 py-3 text-sm space-x-3">
                  <button
                    className="text-barca-blue hover:text-barca-blue-dark transition"
                    onClick={() => { setEditing(c); setIsModalOpen(true); }}
                  >
                    编辑
                  </button>
                  <button
                    className="text-red-500 hover:text-red-600 transition"
                    onClick={() => handleDelete(c.id)}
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
        schema={careerSchema}
        defaultValues={editing || defaultValues}
        fields={fields}
        title="职业生涯记录"
        isEdit={!!editing}
      />
    </>
  );
}
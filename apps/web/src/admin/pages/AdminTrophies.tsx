import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { z } from 'zod';
import { request } from '../../api/client';
import Button from '../../components/common/Button';
import Loading from '../../components/common/Loading';
import EmptyState from '../../components/common/EmptyState';
import { AdminFormModal } from '../components/AdminFormModal';

interface Trophy {
  id: string;
  name: string;
  nameEn: string;
  competition: string;
  count: number;
  isMajor: boolean;
  image?: string;
}

const trophySchema = z.object({
  id: z.string().min(1, 'ID不能为空'),
  name: z.string().min(1, '名称不能为空'),
  nameEn: z.string().optional(),
  competition: z.string().min(1, '赛事不能为空'),
  count: z.coerce.number().min(0, '数量不能为负数'),
  isMajor: z.boolean().optional(),
  image: z.string().optional(),
});

type TrophyFormData = z.infer<typeof trophySchema>;

const COMPETITIONS = [
  { value: 'UCL', label: '欧冠' },
  { value: 'LaLiga', label: '西甲' },
  { value: 'CopaDelRey', label: '国王杯' },
  { value: 'SupercopaEspana', label: '西超杯' },
  { value: 'ClubWorldCup', label: '世俱杯' },
  { value: 'UefaSuperCup', label: '欧超杯' },
  { value: 'CupWinnersCup', label: '优胜者杯' },
  { value: 'FairsCup', label: '博览会杯' },
  { value: 'Other', label: '其他' },
];

const defaultValues: TrophyFormData = {
  id: '',
  name: '',
  nameEn: '',
  competition: '',
  count: 0,
  isMajor: false,
  image: '',
};

const fields: any[] = [
  { name: 'id', label: '奖杯ID', type: 'text', required: true, placeholder: '如: ucl' },
  { name: 'name', label: '名称', type: 'text', required: true, placeholder: '如: 欧洲冠军联赛' },
  { name: 'nameEn', label: '英文名', type: 'text', placeholder: '如: UEFA Champions League' },
  { name: 'competition', label: '赛事', type: 'select', required: true, options: COMPETITIONS },
  { name: 'count', label: '数量', type: 'number', required: true },
  { name: 'isMajor', label: '主要奖杯', type: 'checkbox' },
  { name: 'image', label: '奖杯图标 URL', type: 'text', placeholder: '/images/trophies/ucl.png' },
];

export default function AdminTrophies() {
  const queryClient = useQueryClient();
  const [editing, setEditing] = useState<Trophy | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { data: trophies, isLoading } = useQuery({
    queryKey: ['admin', 'trophies'],
    queryFn: () => request<Trophy[]>('/admin/trophies'),
  });

  const handleDelete = async (id: string) => {
    if (!confirm('确定要删除该奖杯吗？')) return;
    try {
      await request(`/admin/trophies/${id}`, { method: 'DELETE' });
      queryClient.invalidateQueries({ queryKey: ['admin', 'trophies'] });
    } catch {
      alert('删除失败');
    }
  };

  const handleSubmit = async (data: TrophyFormData) => {
    if (editing) {
      await request(`/admin/trophies/${editing.id}`, {
        method: 'PUT',
        body: JSON.stringify(data),
      });
    } else {
      await request('/admin/trophies', {
        method: 'POST',
        body: JSON.stringify(data),
      });
    }
    queryClient.invalidateQueries({ queryKey: ['admin', 'trophies'] });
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
        <Button variant="primary" onClick={() => { setEditing(null); setIsModalOpen(true); }}>
          + 添加奖杯
        </Button>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 overflow-x-auto">
        <table className="w-full min-w-[600px]">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">名称</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">赛事</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">数量</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">类型</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">操作</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {trophies.map((t: Trophy) => (
              <tr key={t.id} className="hover:bg-gray-50">
                <td className="px-4 py-3 text-sm text-gray-900">
                  <div className="font-medium">{t.name}</div>
                  <div className="text-gray-400 text-xs">{t.nameEn}</div>
                </td>
                <td className="px-4 py-3 text-sm text-gray-600">{t.competition}</td>
                <td className="px-4 py-3 text-sm font-bold text-gray-900">{t.count}</td>
                <td className="px-4 py-3 text-sm">
                  {t.isMajor ? (
                    <span className="text-barca-gold font-medium">⭐ 主要</span>
                  ) : (
                    <span className="text-gray-400">次要</span>
                  )}
                </td>
                <td className="px-4 py-3 text-sm space-x-3">
                  <button
                    className="text-barca-blue hover:text-barca-blue-dark transition"
                    onClick={() => { setEditing(t); setIsModalOpen(true); }}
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

      <AdminFormModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
        onSubmit={handleSubmit}
        schema={trophySchema}
        defaultValues={editing ? {
          id: editing.id,
          name: editing.name,
          nameEn: editing.nameEn || '',
          competition: editing.competition,
          count: editing.count,
          isMajor: editing.isMajor || false,
          image: editing.image || '',
        } : defaultValues}
        fields={fields}
        title="奖杯"
        isEdit={!!editing}
      />
    </>
  );
}
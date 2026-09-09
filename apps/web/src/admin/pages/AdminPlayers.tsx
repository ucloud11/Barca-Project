import { useState } from 'react';
import { Helmet } from 'react-helmet-async';
import { useQuery, useQueryClient } from '@tanstack/react-query';
import { z } from 'zod';
import { request } from '../../api/client';
import Button from '../../components/common/Button';
import Loading from '../../components/common/Loading';
import EmptyState from '../../components/common/EmptyState';
import { AdminFormModal } from '../components/AdminFormModal';
import { Link } from 'react-router-dom';

interface Player {
  id: string;
  name: string;
  nameEn: string;
  position: string;
  shirtNumber: number;
  age: number;
  nationality: string;
  nationalityFlag: string;
  birthDate: string;
  height: number;
  weight: number;
  joinedYear: number;
  contractUntil: string;
  bio: string;
  image?: string;
}

const playerSchema = z.object({
  id: z.string().min(1, 'ID不能为空'),
  name: z.string().min(1, '姓名不能为空'),
  nameEn: z.string().optional(),
  position: z.string().min(1, '位置不能为空'),
  shirtNumber: z.coerce.number().optional(),
  age: z.coerce.number().min(16, '年龄不能小于16').max(50, '年龄不能大于50'),
  nationality: z.string().optional(),
  nationalityFlag: z.string().optional(),
  birthDate: z.string().optional(),
  height: z.coerce.number().optional(),
  weight: z.coerce.number().optional(),
  joinedYear: z.coerce.number().optional(),
  contractUntil: z.string().optional(),
  bio: z.string().optional(),
  image: z.string().optional(),
});

type PlayerFormData = z.infer<typeof playerSchema>;

const POSITIONS = [
  { value: 'GK', label: '门将' },
  { value: 'DF', label: '后卫' },
  { value: 'MF', label: '中场' },
  { value: 'FW', label: '前锋' },
];

const defaultValues: PlayerFormData = {
  id: '',
  name: '',
  nameEn: '',
  position: '',
  shirtNumber: undefined,
  age: 18,
  nationality: '',
  nationalityFlag: '',
  birthDate: '',
  height: undefined,
  weight: undefined,
  joinedYear: undefined,
  contractUntil: '',
  bio: '',
  image: '',
};

const fields: any[] = [
  { name: 'id', label: '球员ID', type: 'text', required: true, placeholder: '如: anthony' },
  { name: 'name', label: '姓名', type: 'text', required: true, placeholder: '如: 安东尼' },
  { name: 'nameEn', label: '英文名', type: 'text', placeholder: '如: Anthony Gordon' },
  { name: 'position', label: '位置', type: 'select', required: true, options: POSITIONS },
  { name: 'shirtNumber', label: '球衣号码', type: 'number', placeholder: '如: 25' },
  { name: 'age', label: '年龄', type: 'number', required: true, placeholder: '如: 18' },
  { name: 'nationality', label: '国籍', type: 'text', placeholder: '如: 英格兰' },
  { name: 'nationalityFlag', label: '国旗图标', type: 'text', placeholder: '如: 🇪🇸 或 EN' },
  { name: 'birthDate', label: '出生日期', type: 'date' },
  { name: 'height', label: '身高 (cm)', type: 'number', placeholder: '如: 191' },
  { name: 'weight', label: '体重 (kg)', type: 'number', placeholder: '如: 82' },
  { name: 'joinedYear', label: '加盟年份', type: 'number', placeholder: '如: 2024' },
  { name: 'contractUntil', label: '合同至', type: 'text', placeholder: '如: 2029 或 2029-06-30' },
  { name: 'bio', label: '球员简介', type: 'textarea', placeholder: '输入球员介绍...' },
  { name: 'image', label: '球员图片 URL', type: 'text', placeholder: '/images/players/xxx.jpg' },];

export default function AdminPlayers() {
  const queryClient = useQueryClient();
  const [editing, setEditing] = useState<Player | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { data: players, isLoading } = useQuery({
    queryKey: ['admin', 'players'],
    queryFn: () => request<Player[]>('/admin/players'),
  });

  const handleDelete = async (id: string) => {
    if (!confirm('确定要删除该球员吗？此操作不可撤销。')) return;
    try {
      await request(`/admin/players/${id}`, { method: 'DELETE' });
      queryClient.invalidateQueries({ queryKey: ['admin', 'players'] });
    } catch {
      alert('删除失败');
    }
  };

  const handleSubmit = async (data: PlayerFormData) => {
    if (editing) {
      await request(`/admin/players/${editing.id}`, {
        method: 'PUT',
        body: JSON.stringify(data),
      });
    } else {
      await request('/admin/players', {
        method: 'POST',
        body: JSON.stringify(data),
      });
    }
    queryClient.invalidateQueries({ queryKey: ['admin', 'players'] });
  };

  const openCreateModal = () => {
    setEditing(null);
    setIsModalOpen(true);
  };

  const openEditModal = (player: Player) => {
    setEditing(player);
    setIsModalOpen(true);
  };

  if (isLoading) return <Loading type="skeleton" />;
  if (!players) return <EmptyState icon="⚽" title="加载失败" />;

  return (
    <>
      <Helmet>
        <title>球员管理 - FC Barcelona</title>
      </Helmet>

      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-heading font-bold text-gray-900">球员管理</h1>
        <Button variant="primary" onClick={openCreateModal}>
          + 添加球员
        </Button>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 overflow-x-auto">
        <table className="w-full min-w-[800px]">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">号码</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">姓名</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">位置</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">国籍</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">年龄</th>
              <th className="px-4 py-3 text-left text-xs font-medium text-gray-500 uppercase">操作</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {players.map((p: Player) => (
              <tr key={p.id} className="hover:bg-gray-50">
                <td className="px-4 py-3 text-sm font-bold text-gray-700">
                  {p.shirtNumber || '-'}
                </td>
                <td className="px-4 py-3 text-sm text-gray-900">
                  <Link
                    to={`/admin/players/${p.id}`}
                    className="font-medium text-barca-blue hover:underline"
                  >
                    {p.name}
                  </Link>
                  <div className="text-gray-400 text-xs">{p.nameEn}</div>
                </td>
                <td className="px-4 py-3 text-sm text-gray-600">{p.position}</td>
                <td className="px-4 py-3 text-sm text-gray-600">
                  {p.nationalityFlag} {p.nationality}
                </td>
                <td className="px-4 py-3 text-sm text-gray-600">{p.age}</td>
                <td className="px-4 py-3 text-sm space-x-3">
                  <button
                    className="text-barca-blue hover:text-barca-blue-dark transition"
                    onClick={() => openEditModal(p)}
                  >
                    编辑
                  </button>

                  <button
                    className="text-red-500 hover:text-red-600 transition"
                    onClick={() => handleDelete(p.id)}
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
        schema={playerSchema}
        defaultValues={editing ? {
          id: editing.id,
          name: editing.name,
          nameEn: editing.nameEn || '',
          position: editing.position,
          shirtNumber: editing.shirtNumber || undefined,
          age: editing.age || 18,
          nationality: editing.nationality || '',
          nationalityFlag: editing.nationalityFlag || '',
          birthDate: editing.birthDate || '',
          height: editing.height || undefined,
          weight: editing.weight || undefined,
          joinedYear: editing.joinedYear || undefined,
          contractUntil: editing.contractUntil || '',
          bio: editing.bio || '',
          image: editing.image || '',
        } : defaultValues}
        fields={fields}
        title="球员"
        isEdit={!!editing}
      />
    </>
  );
}
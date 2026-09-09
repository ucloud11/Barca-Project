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

interface NewsItem {
  id: string;
  title: string;
  summary?: string;
  content?: string;
  category: string;
  author: string;
  publishDate: string;
  image?: string;
  tags?: string[];
  isFeatured: boolean;
}

const newsSchema = z.object({
  id: z.string().min(1, 'ID不能为空'),
  title: z.string().min(1, '标题不能为空'),
  summary: z.string().optional(),
  content: z.string().optional(),
  category: z.string().min(1, '分类不能为空'),
  author: z.string().min(1, '作者不能为空'),
  publishDate: z.string().min(1, '日期不能为空'),
  image: z.string().optional(),
  tags: z.string().optional(),
  isFeatured: z.boolean().optional(),
});

type NewsFormData = z.infer<typeof newsSchema>;

const CATEGORIES = [
  { value: 'match-report', label: '战报' },
  { value: 'transfer', label: '转会' },
  { value: 'injury', label: '伤情' },
  { value: 'club-news', label: '球队' },
  { value: 'interview', label: '采访' },
  { value: 'analysis', label: '分析' },
];

const defaultValues: NewsFormData = {
  id: '',
  title: '',
  summary: '',
  content: '',
  category: '',
  author: '',
  publishDate: new Date().toISOString().split('T')[0],
  image: '',
  tags: '',
  isFeatured: false,
};

const fields: any[] = [
  { name: 'id', label: '新闻ID', type: 'text', required: true },
  { name: 'title', label: '标题', type: 'text', required: true },
  { name: 'summary', label: '摘要', type: 'textarea' },           // ← 新增
  { name: 'content', label: '正文内容', type: 'textarea' },       // ← 新增
  { name: 'category', label: '分类', type: 'select', options: CATEGORIES },
  { name: 'author', label: '作者', type: 'text' },
  { name: 'publishDate', label: '发布日期', type: 'date' },
  { name: 'image', label: '配图 URL', type: 'text' },            // ← 新增
  { name: 'tags', label: '标签（用逗号分隔）', type: 'text' },   // ← 新增
  { name: 'isFeatured', label: '精选', type: 'checkbox' },
];

const categoryLabels: Record<string, string> = {
  'match-report': '战报',
  'transfer': '转会',
  'injury': '伤情',
  'club-news': '球队',
  'interview': '采访',
  'analysis': '分析',
};

export default function AdminNews() {
  const queryClient = useQueryClient();
  const [editing, setEditing] = useState<NewsItem | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const { data: news, isLoading } = useQuery({
    queryKey: ['admin', 'news'],
    queryFn: () => request<NewsItem[]>('/admin/news'),
  });

  const handleDelete = async (id: string) => {
    if (!confirm('确定要删除该新闻吗？')) return;
    try {
      await request(`/admin/news/${id}`, { method: 'DELETE' });
      queryClient.invalidateQueries({ queryKey: ['admin', 'news'] });
    } catch {
      alert('删除失败');
    }
  };

  const handleSubmit = async (data: NewsFormData) => {
    const payload = {
      ...data,
      tags: data.tags ? (data.tags as unknown as string).split(',').map((t) => t.trim()).filter(Boolean) : [],
    };
    if (editing) {
      await request(`/admin/news/${editing.id}`, {
        method: 'PUT',
        body: JSON.stringify(payload),
      });
    } else {
      await request('/admin/news', {
        method: 'POST',
        body: JSON.stringify(payload),
      });
    }
    queryClient.invalidateQueries({ queryKey: ['admin', 'news'] });
  };

  if (isLoading) return <Loading type="skeleton" />;
  if (!news) return <EmptyState icon="📰" title="加载失败" />;

  return (
    <>
      <Helmet>
        <title>新闻管理 - FC Barcelona</title>
      </Helmet>

      <div className="flex justify-between items-center mb-6">
        <h1 className="text-2xl font-heading font-bold text-gray-900">新闻管理</h1>
        <Button variant="primary" onClick={() => { setEditing(null); setIsModalOpen(true); }}>
          + 添加新闻
        </Button>
      </div>

      <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
        <table className="w-full">
          <thead className="bg-gray-50">
            <tr>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">标题</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">分类</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">作者</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">日期</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">状态</th>
              <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase">操作</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200">
            {news.map((item: NewsItem) => (
              <tr key={item.id} className="hover:bg-gray-50">
                <td className="px-6 py-4 text-sm text-gray-900 max-w-xs truncate">
                  {item.title}
                </td>
                <td className="px-6 py-4 text-sm">
                  <Badge variant="gray" size="sm">
                    {categoryLabels[item.category] || item.category}
                  </Badge>
                </td>
                <td className="px-6 py-4 text-sm text-gray-600">{item.author}</td>
                <td className="px-6 py-4 text-sm text-gray-600">{item.publishDate}</td>
                <td className="px-6 py-4 text-sm">
                  {item.isFeatured ? (
                    <Badge variant="gold" size="sm">精选</Badge>
                  ) : (
                    <span className="text-gray-400">普通</span>
                  )}
                </td>
                <td className="px-6 py-4 text-sm space-x-3">
                  <button
                    className="text-barca-blue hover:text-barca-blue-dark transition"
                    onClick={() => { setEditing(item); setIsModalOpen(true); }}
                  >
                    编辑
                  </button>
                  <button
                    className="text-red-500 hover:text-red-600 transition"
                    onClick={() => handleDelete(item.id)}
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
        schema={newsSchema}
        defaultValues={editing ? {
          id: editing.id,
          title: editing.title,
          summary: editing.summary || '',
          content: editing.content || '',
          category: editing.category,
          author: editing.author,
          publishDate: editing.publishDate,
          image: editing.image || '',
          tags: editing.tags ? editing.tags.join(', ') : '',
          isFeatured: editing.isFeatured || false,
        } : defaultValues}
        fields={fields}
        title="新闻"
        isEdit={!!editing}
      />
    </>
  );
}
import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { format } from 'date-fns';
import { zhCN } from 'date-fns/locale';
import { useNewsItem } from '../api/hooks';
import Badge from '../components/common/Badge';
import RelatedNews from '../components/news/RelatedNews';
import EmptyState from '../components/common/EmptyState';
import Breadcrumb from '../components/common/Breadcrumb';
import Loading from '../components/common/Loading';
import { NEWS_CATEGORY_LABELS } from '../utils/constants';
import { useNews } from '../api/hooks';  // 用于 RelatedNews

const categoryVariantMap: Record<string, 'red' | 'blue' | 'gold' | 'gray'> = {
  'match-report': 'red',
  'transfer': 'blue',
  'injury': 'gold',
  'club-news': 'blue',
  'interview': 'gold',
  'analysis': 'gray',
};

export default function NewsDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { data: item, isLoading, error } = useNewsItem(id);
  const { data: allNews } = useNews();  // 用于相关新闻

  if (isLoading) return <Loading type="skeleton" />;

  if (error || !item) {
    return (
      <>
        <Helmet>
          <title>新闻未找到 - FC Barcelona</title>
        </Helmet>
        <EmptyState
          icon="📰"
          title="新闻未找到"
          description="抱歉，没有找到这条新闻。它可能已经被删除或移动。"
        />
      </>
    );
  }

  const publishDate = new Date(item.publishDate);
  const formattedDate = format(publishDate, 'yyyy年M月d日 HH:mm', { locale: zhCN });

  return (
    <>
      <Helmet>
        <title>{item.title} - FC Barcelona</title>
      </Helmet>

      <div className="space-y-6">
        {/* Breadcrumb */}
        <Breadcrumb
          items={[
            { label: '首页', path: '/' },
            { label: '新闻', path: '/news' },
            { label: item.title },
          ]}
        />

        {/* Hero image */}
        <div className="w-full h-64 md:h-80 rounded-xl overflow-hidden bg-gray-200">
          <img
            src={item.image}
            alt={item.title}
            className="w-full h-full object-cover"
            onError={(e) => {
              (e.target as HTMLImageElement).style.display = 'none';
              (e.target as HTMLImageElement).parentElement!.style.background =
                'linear-gradient(135deg, #004D98 0%, #A50044 100%)';
            }}
          />
        </div>

        {/* Article header */}
        <div className="bg-white rounded-lg border border-gray-200 p-6">
          <div className="flex items-center gap-3 mb-3">
            <Badge
              variant={categoryVariantMap[item.category] || 'gray'}
              size="md"
            >
              {NEWS_CATEGORY_LABELS[item.category] || item.category}
            </Badge>
            {item.isFeatured && (
              <Badge variant="gold" size="md">
                精选
              </Badge>
            )}
          </div>

          <h1 className="font-heading font-extrabold text-2xl md:text-3xl text-gray-900 mb-3 leading-tight">
            {item.title}
          </h1>

          <div className="flex items-center gap-4 text-sm text-gray-500 mb-4">
            <span className="flex items-center gap-1">
              <span>✍️</span> {item.author}
            </span>
            <span className="text-gray-300">|</span>
            <span>{formattedDate}</span>
          </div>

          {/* Tags */}
          {item.tags && item.tags.length > 0 && (
            <div className="flex items-center gap-1.5 flex-wrap">
              {item.tags.map((tag) => (
                <span
                  key={tag}
                  className="inline-block text-xs bg-gray-100 text-gray-500 px-2 py-1 rounded-full"
                >
                  #{tag}
                </span>
              ))}
            </div>
          )}
        </div>

        {/* Article content */}
        <div className="bg-white rounded-lg border border-gray-200 p-6 md:p-8">
          <div
            className="prose prose-sm md:prose-base max-w-none
              prose-headings:font-heading prose-headings:text-gray-900
              prose-p:text-gray-700 prose-p:leading-relaxed
              prose-strong:text-gray-900 prose-a:text-barca-blue
              prose-img:rounded-lg"
            dangerouslySetInnerHTML={{ __html: item.content }}
          />
        </div>

        {/* Back link */}
        <div className="text-center">
          <Link
            to="/news"
            className="inline-flex items-center gap-1 text-sm text-barca-blue hover:text-barca-blue-dark font-medium transition-colors"
          >
            &larr; 返回新闻列表
          </Link>
        </div>

        {/* Related news */}
        {allNews && <RelatedNews currentId={item.id} newsList={allNews} />}
      </div>
    </>
  );
}
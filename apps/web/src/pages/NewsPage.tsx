import { useState, useMemo } from 'react';
import { Helmet } from 'react-helmet-async';
import { useNews } from '../api/hooks';
import NewsFilter from '../components/news/NewsFilter';
import NewsCard from '../components/news/NewsCard';
import EmptyState from '../components/common/EmptyState';
import Loading from '../components/common/Loading';

export default function NewsPage() {
  const [activeCategory, setActiveCategory] = useState('all');
  const { data: newsData, isLoading, error } = useNews();

  // 在组件内部计算筛选后的新闻
  const filteredNews = useMemo(() => {
    if (!newsData) return [];
    let result = newsData;
    if (activeCategory !== 'all') {
      result = result.filter((item) => item.category === activeCategory);
    }
    // Sort by publishDate descending
    return [...result].sort(
      (a, b) => new Date(b.publishDate).getTime() - new Date(a.publishDate).getTime()
    );
  }, [activeCategory, newsData]);

  if (isLoading) return <Loading type="skeleton" />;
  if (error || !newsData) {
    return <EmptyState icon="📰" title="加载失败" description="无法加载新闻数据" />;
  }

  return (
    <>
      <Helmet>
        <title>新闻资讯 - FC Barcelona</title>
      </Helmet>
      <div>
        {/* Page header */}
        <div className="mb-6">
          <h1 className="font-heading font-extrabold text-2xl text-barca-blue mb-2">
            新闻资讯
          </h1>
          <p className="text-gray-500 text-sm">
            巴塞罗那足球俱乐部最新动态与深度报道
          </p>
        </div>

        {/* Filter */}
        <div className="mb-6">
          <NewsFilter activeCategory={activeCategory} onChange={setActiveCategory} />
        </div>

        {/* News list */}
        {filteredNews.length > 0 ? (
          <div className="space-y-4">
            {filteredNews.map((item) => (
              <NewsCard key={item.id} news={item} />
            ))}
          </div>
        ) : (
          <EmptyState
            icon="📰"
            title="暂无新闻"
            description="该分类下暂时没有新闻内容"
          />
        )}
      </div>
    </>
  );
}
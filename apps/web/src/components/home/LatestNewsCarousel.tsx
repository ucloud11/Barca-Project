import { useMemo } from 'react';
import { Swiper, SwiperSlide } from 'swiper/react';
import { FreeMode } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/free-mode';
import Badge from '../common/Badge';
import { formatPublishDate } from '../../utils/formatDate';
import { useNews } from '../../api/hooks';
import Loading from '../common/Loading';
import EmptyState from '../common/EmptyState';

const categoryLabels: Record<string, string> = {
  'match-report': '战报',
  'transfer': '转会',
  'injury': '伤情',
  'club-news': '球队',
  'interview': '采访',
  'analysis': '分析',
};

const categoryVariants: Record<string, 'blue' | 'red' | 'gold' | 'gray' | 'green'> = {
  'match-report': 'red',
  'transfer': 'blue',
  'injury': 'gold',
  'club-news': 'blue',
  'interview': 'green',
  'analysis': 'gold',
};

export default function LatestNewsCarousel() {
  const { data: newsData, isLoading, error } = useNews();

  // 在组件内部计算最新新闻
  const latestNews = useMemo(() => {
    if (!newsData) return [];
    return newsData.slice(0, 5);
  }, [newsData]);

  if (isLoading) return <Loading type="skeleton" />;
  if (error || !newsData) {
    return <EmptyState icon="📰" title="加载失败" description="无法加载新闻数据" />;
  }

  if (latestNews.length === 0) {
    return (
      <section className="mb-6">
        <h2 className="font-heading font-bold text-xl text-barca-blue mb-4">
          最新新闻
        </h2>
        <EmptyState icon="📭" title="暂无新闻" />
      </section>
    );
  }

  return (
    <section className="mb-6">
      <h2 className="font-heading font-bold text-xl text-barca-blue mb-4">
        最新新闻
      </h2>
      <Swiper
        modules={[FreeMode]}
        freeMode={{
          enabled: true,
          sticky: false,
          momentumRatio: 0.5,
        }}
        slidesPerView="auto"
        spaceBetween={16}
        className="!overflow-visible"
      >
        {latestNews.map((item) => (
          <SwiperSlide key={item.id} className="!w-[320px]">
            <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden hover:shadow-md transition-shadow h-full">
              {/* Image */}
              <div className="h-40 bg-gradient-to-br from-barca-blue-pale to-gray-100 flex items-center justify-center overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    const target = e.currentTarget;
                    target.style.display = 'none';
                  }}
                />
              </div>

              {/* Content */}
              <div className="p-4">
                <div className="flex items-center gap-2 mb-2">
                  <Badge
                    variant={categoryVariants[item.category] ?? 'gray'}
                    size="sm"
                  >
                    {categoryLabels[item.category] ?? item.category}
                  </Badge>
                  <span className="text-xs text-gray-400">
                    {formatPublishDate(item.publishDate)}
                  </span>
                </div>

                <h3 className="font-heading font-bold text-sm text-gray-900 line-clamp-2 mb-1">
                  {item.title}
                </h3>
                <p className="text-xs text-gray-500 line-clamp-2">
                  {item.summary}
                </p>

                {item.tags && item.tags.length > 0 && (
                  <div className="flex flex-wrap gap-1 mt-3">
                    {item.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] text-barca-blue bg-barca-blue-pale px-1.5 py-0.5 rounded"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>
    </section>
  );
}
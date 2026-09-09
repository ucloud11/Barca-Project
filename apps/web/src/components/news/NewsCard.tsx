import { Link } from 'react-router-dom';
import type { NewsItem } from '../../types';
import Badge from '../common/Badge';
import { formatPublishDate } from '../../utils/formatDate';
import { NEWS_CATEGORY_LABELS } from '../../utils/constants';

interface NewsCardProps {
  news: NewsItem;
}

const categoryVariantMap: Record<string, 'red' | 'blue' | 'gold' | 'gray'> = {
  'match-report': 'red',
  'transfer': 'blue',
  'injury': 'gold',
  'club-news': 'blue',
  'interview': 'gold',
  'analysis': 'gray',
};

export default function NewsCard({ news }: NewsCardProps) {
  return (
    <Link
      to={`/news/${news.id}`}
      className="flex gap-4 bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md hover:border-gray-300 transition-all no-underline group"
    >
      {/* Left image */}
      <div className="relative w-48 h-32 flex-shrink-0 rounded-lg overflow-hidden bg-gray-100">
        <img
          src={news.image}
          alt={news.title}
          className="w-full h-full object-cover"
          loading="lazy"
          onError={(e) => {
            (e.target as HTMLImageElement).style.display = 'none';
          }}
        />
        {/* Category badge overlay on image */}
        <div className="absolute top-2 left-2">
          <Badge variant={categoryVariantMap[news.category] || 'gray'} size="sm">
            {NEWS_CATEGORY_LABELS[news.category] || news.category}
          </Badge>
        </div>
      </div>

      {/* Right content */}
      <div className="flex flex-col justify-between flex-1 min-w-0">
        <div>
          <h3 className="font-heading font-bold text-base text-gray-900 group-hover:text-barca-blue transition-colors line-clamp-2 mb-1.5 leading-snug">
            {news.title}
          </h3>
          <p className="text-sm text-gray-500 line-clamp-2 leading-relaxed">
            {news.summary}
          </p>
        </div>
        <div className="flex items-center gap-2 text-xs text-gray-400 mt-2 flex-wrap">
          <span className="font-medium text-gray-500">{formatPublishDate(news.publishDate)}</span>
          <span className="text-gray-300">|</span>
          {news.tags && news.tags.slice(0, 3).map((tag) => (
            <span
              key={tag}
              className="inline-block bg-gray-100 text-gray-500 px-1.5 py-0.5 rounded text-[11px]"
            >
              #{tag}
            </span>
          ))}
        </div>
      </div>
    </Link>
  );
}

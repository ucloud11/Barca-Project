import { Link } from 'react-router-dom';
import type { NewsItem } from '../../types';
import { formatPublishDate } from '../../utils/formatDate';

interface RelatedNewsProps {
  currentId: string;
  newsList: NewsItem[];
}

export default function RelatedNews({ currentId, newsList }: RelatedNewsProps) {
  const related = newsList.filter((n) => n.id !== currentId).slice(0, 3);

  if (related.length === 0) {
    return null;
  }

  return (
    <div className="mt-10">
      <h3 className="font-heading font-bold text-lg text-gray-900 mb-4 pb-2 border-b border-gray-200">
        相关新闻
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
        {related.map((item) => (
          <Link
            key={item.id}
            to={`/news/${item.id}`}
            className="bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-md transition-all no-underline group"
          >
            <div className="w-full h-36 bg-gray-100 overflow-hidden">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                loading="lazy"
                onError={(e) => {
                  (e.target as HTMLImageElement).style.display = 'none';
                }}
              />
            </div>
            <div className="p-3">
              <h4 className="font-medium text-sm text-gray-900 group-hover:text-barca-blue transition-colors line-clamp-2 leading-snug">
                {item.title}
              </h4>
              <span className="text-xs text-gray-400 mt-1.5 block">
                {formatPublishDate(item.publishDate)}
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}

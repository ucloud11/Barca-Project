import { NEWS_CATEGORY_LABELS } from '../../utils/constants';

interface NewsFilterProps {
  activeCategory: string;
  onChange: (category: string) => void;
}

const allCategories = [
  { key: 'all', label: '全部' },
  ...Object.entries(NEWS_CATEGORY_LABELS).map(([key, label]) => ({ key, label })),
];

export default function NewsFilter({ activeCategory, onChange }: NewsFilterProps) {
  return (
    <div className="flex gap-2 overflow-x-auto pb-1 scrollbar-hide">
      {allCategories.map((cat) => (
        <button
          key={cat.key}
          type="button"
          onClick={() => onChange(cat.key)}
          className={`px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200 focus:outline-none ${
            activeCategory === cat.key
              ? 'bg-barca-blue text-white shadow-md shadow-barca-blue/25'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200 active:bg-gray-300'
          }`}
        >
          {cat.label}
        </button>
      ))}
    </div>
  );
}

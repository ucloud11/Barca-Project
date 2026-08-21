import { useState, useMemo, type ReactNode } from 'react';

export interface Column<T> {
  key: string;
  label: string;
  sortable?: boolean;
  render?: (item: T, index: number) => ReactNode;
}

interface StatTableProps<T> {
  columns: Column<T>[];
  data: T[];
  rowKey: (item: T) => string;
}

type SortDirection = 'asc' | 'desc';

export default function StatTable<T>({ columns, data, rowKey }: StatTableProps<T>) {
  const [sortKey, setSortKey] = useState<string | null>(null);
  const [sortDirection, setSortDirection] = useState<SortDirection>('desc');

  const handleSort = (key: string) => {
    if (sortKey === key) {
      setSortDirection((prev) => (prev === 'asc' ? 'desc' : 'asc'));
    } else {
      setSortKey(key);
      setSortDirection('desc');
    }
  };

  const sortedData = useMemo(() => {
    if (!sortKey) return data;
    return [...data].sort((a, b) => {
      const aVal = (a as Record<string, unknown>)[sortKey];
      const bVal = (b as Record<string, unknown>)[sortKey];

      if (typeof aVal === 'number' && typeof bVal === 'number') {
        return sortDirection === 'asc' ? aVal - bVal : bVal - aVal;
      }

      const aStr = String(aVal ?? '');
      const bStr = String(bVal ?? '');
      return sortDirection === 'asc' ? aStr.localeCompare(bStr) : bStr.localeCompare(aStr);
    });
  }, [data, sortKey, sortDirection]);

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead>
          <tr className="border-b-2 border-gray-200">
            <th className="text-left py-3 px-3 text-xs font-semibold text-gray-400 uppercase tracking-wider w-12">
              #
            </th>
            {columns.map((col) => (
              <th
                key={col.key}
                className={`py-3 px-3 text-xs font-semibold text-gray-400 uppercase tracking-wider select-none ${
                  col.sortable
                    ? 'cursor-pointer hover:text-barca-blue transition-colors'
                    : ''
                } ${col.key === sortKey ? 'text-barca-blue' : ''}`}
                onClick={() => col.sortable && handleSort(col.key)}
              >
                <div className="flex items-center gap-1">
                  {col.label}
                  {col.sortable && sortKey === col.key && (
                    <span className="text-[10px]">
                      {sortDirection === 'asc' ? '▲' : '▼'}
                    </span>
                  )}
                </div>
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {sortedData.map((item, index) => (
            <tr
              key={rowKey(item)}
              className="border-b border-gray-100 hover:bg-gray-50 transition-colors"
            >
              <td
                className={`py-3 px-3 font-heading font-bold tabular-nums ${
                  index < 3 ? 'text-barca-gold text-base' : 'text-gray-400 text-sm'
                }`}
              >
                {index + 1}
              </td>
              {columns.map((col) => (
                <td key={col.key} className="py-3 px-3 text-gray-700">
                  {col.render
                    ? col.render(item, index)
                    : String((item as Record<string, unknown>)[col.key] ?? '')}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      {sortedData.length === 0 && (
        <div className="text-center py-10 text-gray-400 text-sm">暂无数据</div>
      )}
    </div>
  );
}

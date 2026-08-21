import { useSearchParams } from 'react-router-dom';
import clsx from 'clsx';
import type { Player, Position } from '../../types';

interface PositionFilterProps {
  players: Player[];
}

const POSITION_TABS: { key: Position | 'ALL'; label: string }[] = [
  { key: 'ALL', label: '全部' },
  { key: 'GK', label: '门将' },
  { key: 'DF', label: '后卫' },
  { key: 'MF', label: '中场' },
  { key: 'FW', label: '前锋' },
];

export default function PositionFilter({ players }: PositionFilterProps) {
  const [searchParams, setSearchParams] = useSearchParams();
  const activePos = (searchParams.get('pos') || 'ALL') as Position | 'ALL';

  const counts: Record<string, number> = { ALL: players.length };
  for (const pos of ['GK', 'DF', 'MF', 'FW'] as Position[]) {
    counts[pos] = players.filter((p) => p.position === pos).length;
  }

  const handleClick = (key: Position | 'ALL') => {
    const next = new URLSearchParams(searchParams);
    if (key === 'ALL') {
      next.delete('pos');
    } else {
      next.set('pos', key);
    }
    setSearchParams(next, { replace: true });
  };

  return (
    <div className="flex flex-wrap gap-2 mb-6">
      {POSITION_TABS.map((tab) => (
        <button
          key={tab.key}
          onClick={() => handleClick(tab.key)}
          className={clsx(
            'px-4 py-2 rounded-full text-sm font-medium transition-colors cursor-pointer border-none',
            'focus:outline-none focus-visible:ring-2 focus-visible:ring-barca-blue',
            activePos === tab.key
              ? 'bg-barca-blue text-barca-gold'
              : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
          )}
        >
          {tab.label}
          <span
            className={clsx(
              'ml-1.5 inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full text-xs font-bold',
              activePos === tab.key
                ? 'bg-white/20 text-barca-gold'
                : 'bg-gray-200 text-gray-500'
            )}
          >
            {counts[tab.key] ?? 0}
          </span>
        </button>
      ))}
    </div>
  );
}

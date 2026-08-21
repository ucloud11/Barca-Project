import type { Trophy } from '../../types';
import TrophyCard from './TrophyCard';

interface TrophyCabinetProps {
  trophies: Trophy[];
}

export default function TrophyCabinet({ trophies }: TrophyCabinetProps) {
  // Sort by sortOrder
  const sorted = [...trophies].sort((a, b) => a.sortOrder - b.sortOrder);

  if (sorted.length === 0) {
    return (
      <div className="text-center py-12 text-gray-400">
        <p className="text-lg">暂无奖杯数据</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
      {sorted.map((trophy) => (
        <div
          key={trophy.id}
          className={trophy.isMajor ? 'col-span-2' : ''}
        >
          <TrophyCard trophy={trophy} />
        </div>
      ))}
    </div>
  );
}

import StatItem from '../common/StatItem';
import type { Trophy } from '../../types';
import trophies from '../../data/trophies.json';

const trophiesData = trophies as unknown as Trophy[];

const totalCount = trophiesData.reduce((sum, t) => sum + t.count, 0);

const ucl = trophiesData.find((t) => t.id === 'ucl');
const laliga = trophiesData.find((t) => t.id === 'laliga');
const copa = trophiesData.find((t) => t.id === 'copa-del-rey');

export default function TrophyHighlight() {
  return (
    <div className="bg-gradient-to-br from-barca-blue-dark to-surface-dark rounded-xl p-4 md:p-6 grid grid-cols-2 md:grid-cols-4 gap-3 md:gap-4 h-full content-center">
      <StatItem
        label="总奖杯数"
        value={totalCount}
        color="gold"
        size="md"
      />
      <StatItem
        label="欧冠"
        value={ucl?.count ?? 5}
        color="gold"
        size="md"
      />
      <StatItem
        label="西甲"
        value={laliga?.count ?? 27}
        color="gold"
        size="md"
      />
      <StatItem
        label="国王杯"
        value={copa?.count ?? 31}
        color="gold"
        size="md"
      />
    </div>
  );
}

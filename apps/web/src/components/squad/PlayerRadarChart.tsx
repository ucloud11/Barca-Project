import {
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  PolarRadiusAxis,
  Radar,
  ResponsiveContainer,
} from 'recharts';
import type { PlayerAbility } from '../../types';

const ABILITY_LABELS: Record<keyof PlayerAbility, string> = {
  speed: '速度',
  shooting: '射门',
  passing: '传球',
  dribbling: '盘带',
  defending: '防守',
  physical: '身体',
};

interface PlayerRadarChartProps {
  ability: PlayerAbility;
}

export default function PlayerRadarChart({ ability }: PlayerRadarChartProps) {
  const data = (Object.keys(ability) as (keyof PlayerAbility)[]).map((key) => ({
    attribute: ABILITY_LABELS[key],
    value: ability[key],
    fullMark: 100,
  }));

  return (
    <div className="w-full h-80">
      <ResponsiveContainer width="100%" height="100%">
        <RadarChart data={data} cx="50%" cy="50%" outerRadius="70%">
          <PolarGrid stroke="#e5e7eb" />
          <PolarAngleAxis
            dataKey="attribute"
            tick={{ fontSize: 13, fontWeight: 500, fill: '#4b5563' }}
          />
          <PolarRadiusAxis
            angle={30}
            domain={[0, 100]}
            tick={{ fontSize: 10, fill: '#9ca3af' }}
            axisLine={false}
          />
          <Radar
            name="能力值"
            dataKey="value"
            stroke="#A50044"
            fill="#004D98"
            fillOpacity={0.3}
            strokeWidth={2}
          />
        </RadarChart>
      </ResponsiveContainer>
    </div>
  );
}

import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Cell,
} from 'recharts';

interface ScorerData {
  name: string;
  goals: number;
}

interface TopScorerChartProps {
  data: ScorerData[];
  title?: string;
}

export default function TopScorerChart({ data, title = '进球分布' }: TopScorerChartProps) {
  const chartData = data.slice(0, 10);

  if (chartData.length === 0) {
    return null;
  }

  return (
    <div className="bg-white rounded-lg border border-gray-200 p-5 mt-6">
      <h3 className="font-heading font-bold text-lg text-barca-blue mb-4">{title}</h3>
      <ResponsiveContainer width="100%" height={Math.max(chartData.length * 42, 200)}>
        <BarChart
          data={chartData}
          layout="vertical"
          margin={{ top: 5, right: 30, left: 20, bottom: 5 }}
        >
          <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f0f0f0" />
          <XAxis
            type="number"
            allowDecimals={false}
            tick={{ fontSize: 12, fill: '#9ca3af' }}
            axisLine={{ stroke: '#e5e7eb' }}
            tickLine={false}
          />
          <YAxis
            type="category"
            dataKey="name"
            width={70}
            tick={{ fontSize: 12, fill: '#374151' }}
            axisLine={false}
            tickLine={false}
          />
          <Tooltip
            formatter={(value) => [`${value} 球`, '进球数']}
            labelFormatter={(label) => `${label}`}
            contentStyle={{
              borderRadius: '8px',
              border: '1px solid #e5e7eb',
              boxShadow: '0 2px 8px rgba(0,0,0,0.08)',
              fontSize: '12px',
            }}
          />
          <Bar
            dataKey="goals"
            radius={[0, 6, 6, 0] as [number, number, number, number]}
            maxBarSize={24}
            background={{ fill: '#f3f4f6' }}
          >
            {chartData.map((_, index) => {
              let color = '#1A6DB5';
              if (index === 0) color = '#A50044';
              else if (index < 3) color = '#004D98';
              return <Cell key={index} fill={color} />;
            })}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

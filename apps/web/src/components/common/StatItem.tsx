import clsx from 'clsx';

interface StatItemProps {
  label: string;
  value: string | number;
  color?: 'blue' | 'red' | 'gold' | 'dark';
  size?: 'sm' | 'md' | 'lg';
}

const colorClasses = {
  blue: 'text-barca-blue',
  red: 'text-barca-red',
  gold: 'text-barca-gold',
  dark: 'text-gray-900',
};

const sizeClasses = {
  sm: 'text-lg',
  md: 'text-2xl',
  lg: 'text-4xl',
};

export default function StatItem({ label, value, color = 'blue', size = 'md' }: StatItemProps) {
  return (
    <div className="text-center">
      <div className={clsx('font-heading font-extrabold tabular-nums', colorClasses[color], sizeClasses[size])}>
        {value}
      </div>
      <div className="text-xs text-gray-500 mt-1 font-medium">{label}</div>
    </div>
  );
}

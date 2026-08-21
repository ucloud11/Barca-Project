import clsx from 'clsx';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'blue' | 'red' | 'gold' | 'gray' | 'green';
  size?: 'sm' | 'md';
}

const variantClasses = {
  blue: 'bg-barca-blue-pale text-barca-blue',
  red: 'bg-barca-red-pale text-barca-red',
  gold: 'bg-yellow-50 text-barca-gold-dark',
  gray: 'bg-gray-100 text-gray-600',
  green: 'bg-green-50 text-green-600',
};

export default function Badge({ children, variant = 'blue', size = 'sm' }: BadgeProps) {
  return (
    <span
      className={clsx(
        'inline-flex items-center font-medium rounded-full',
        variantClasses[variant],
        size === 'sm' ? 'px-2 py-0.5 text-xs' : 'px-3 py-1 text-sm'
      )}
    >
      {children}
    </span>
  );
}

import clsx from 'clsx';

interface ButtonProps {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  onClick?: () => void;
  type?: 'button' | 'submit';
  disabled?: boolean;
  href?: string;
}

const variantClasses = {
  primary: 'bg-barca-blue text-white hover:bg-barca-blue-dark',
  secondary: 'bg-barca-red text-white hover:bg-barca-red-dark',
  outline: 'border-2 border-barca-blue text-barca-blue hover:bg-barca-blue hover:text-white',
  ghost: 'text-barca-blue hover:bg-barca-blue-pale',
};

const sizeClasses = {
  sm: 'px-3 py-1.5 text-xs',
  md: 'px-5 py-2 text-sm',
  lg: 'px-7 py-3 text-base',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  className,
  onClick,
  type = 'button',
  disabled = false,
  href,
}: ButtonProps) {
  const classes = clsx(
    'inline-flex items-center justify-center font-heading font-bold rounded-lg transition-all duration-200 no-underline',
    'focus:outline-none focus:ring-2 focus:ring-barca-blue/50 focus:ring-offset-2',
    'disabled:opacity-50 disabled:cursor-not-allowed',
    variantClasses[variant],
    sizeClasses[size],
    className
  );

  if (href) {
    return (
      <a href={href} className={classes}>
        {children}
      </a>
    );
  }

  return (
    <button type={type} onClick={onClick} disabled={disabled} className={classes}>
      {children}
    </button>
  );
}

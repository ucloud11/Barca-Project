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
  isLoading?: boolean; // ✅ 添加 isLoading 属性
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
  isLoading = false, // ✅ 添加默认值
}: ButtonProps) {
  const classes = clsx(
    'inline-flex items-center justify-center font-heading font-bold rounded-lg transition-all duration-200 no-underline',
    'focus:outline-none focus:ring-2 focus:ring-barca-blue/50 focus:ring-offset-2',
    'disabled:opacity-50 disabled:cursor-not-allowed',
    variantClasses[variant],
    sizeClasses[size],
    isLoading && 'cursor-wait', // ✅ 加载时显示等待光标
    className
  );

  // ✅ 加载状态显示的内容
  const content = isLoading ? (
    <>
      <svg
        className="mr-2 h-4 w-4 animate-spin"
        xmlns="http://www.w3.org/2000/svg"
        fill="none"
        viewBox="0 0 24 24"
      >
        <circle
          className="opacity-25"
          cx="12"
          cy="12"
          r="10"
          stroke="currentColor"
          strokeWidth="4"
        />
        <path
          className="opacity-75"
          fill="currentColor"
          d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
        />
      </svg>
      加载中...
    </>
  ) : (
    children
  );

  if (href) {
    return (
      <a href={href} className={classes}>
        {content}
      </a>
    );
  }

  return (
    <button 
      type={type} 
      onClick={onClick} 
      disabled={disabled || isLoading} // ✅ 加载时禁用按钮
      className={classes}
    >
      {content}
    </button>
  );
}
interface LoadingProps {
  type?: 'spinner' | 'skeleton';
  lines?: number;
  className?: string;
}

export default function Loading({ type = 'spinner', lines = 3, className = '' }: LoadingProps) {
  if (type === 'skeleton') {
    return (
      <div className={`animate-pulse space-y-3 ${className}`}>
        {Array.from({ length: lines }).map((_, i) => (
          <div
            key={i}
            className="h-4 bg-gray-200 rounded"
            style={{ width: `${100 - i * 15}%` }}
          ></div>
        ))}
      </div>
    );
  }

  return (
    <div className={`flex items-center justify-center py-12 ${className}`}>
      <div className="flex flex-col items-center gap-3">
        <div className="w-8 h-8 border-[3px] border-barca-blue border-t-transparent rounded-full animate-spin"></div>
        <span className="text-gray-400 text-sm">加载中...</span>
      </div>
    </div>
  );
}

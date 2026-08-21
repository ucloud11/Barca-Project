import { useRef, useEffect, useState } from 'react';
import clsx from 'clsx';
import { ERA_LABELS } from '../../utils/constants';
import type { Era } from '../../types';

interface EraLabelProps {
  selectedEra: Era | 'all';
  onEraChange: (era: Era | 'all') => void;
}

export default function EraLabel({ selectedEra, onEraChange }: EraLabelProps) {
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const checkScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 0);
    setCanScrollRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 1);
  };

  useEffect(() => {
    checkScroll();
    const el = scrollRef.current;
    if (!el) return;
    el.addEventListener('scroll', checkScroll, { passive: true });
    window.addEventListener('resize', checkScroll);
    return () => {
      el.removeEventListener('scroll', checkScroll);
      window.removeEventListener('resize', checkScroll);
    };
  }, []);

  const scrollBy = (direction: 'left' | 'right') => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({ left: direction === 'left' ? -200 : 200, behavior: 'smooth' });
  };

  return (
    <div className="relative">
      {/* Left fade mask */}
      {canScrollLeft && (
        <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-white to-transparent z-10 pointer-events-none" />
      )}

      {/* Right fade mask */}
      {canScrollRight && (
        <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-white to-transparent z-10 pointer-events-none" />
      )}

      {/* Scroll buttons */}
      {canScrollLeft && (
        <button
          onClick={() => scrollBy('left')}
          className="absolute left-0 top-1/2 -translate-y-1/2 z-20 w-7 h-7 flex items-center justify-center
                     rounded-full bg-white shadow-md border border-gray-200 hover:bg-gray-50 transition-colors"
          aria-label="向左滚动"
        >
          <svg className="w-3.5 h-3.5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
          </svg>
        </button>
      )}
      {canScrollRight && (
        <button
          onClick={() => scrollBy('right')}
          className="absolute right-0 top-1/2 -translate-y-1/2 z-20 w-7 h-7 flex items-center justify-center
                     rounded-full bg-white shadow-md border border-gray-200 hover:bg-gray-50 transition-colors"
          aria-label="向右滚动"
        >
          <svg className="w-3.5 h-3.5 text-gray-500" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
            <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
          </svg>
        </button>
      )}

      {/* Scrollable tab row */}
      <div
        ref={scrollRef}
        className="flex gap-2 overflow-x-auto scrollbar-hide py-2 px-1"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {/* "全部" tab */}
        <button
          onClick={() => onEraChange('all')}
          className={clsx(
            'flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200',
            'border',
            selectedEra === 'all'
              ? 'bg-barca-blue text-white border-barca-blue shadow-md'
              : 'bg-white text-gray-600 border-gray-200 hover:border-barca-blue hover:text-barca-blue'
          )}
        >
          全部时期
        </button>

        {/* Era tabs */}
        {Object.entries(ERA_LABELS).map(([key, label]) => (
          <button
            key={key}
            onClick={() => onEraChange(key as Era)}
            className={clsx(
              'flex-shrink-0 px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-all duration-200',
              'border',
              selectedEra === key
                ? 'bg-barca-blue text-white border-barca-blue shadow-md'
                : 'bg-white text-gray-600 border-gray-200 hover:border-barca-blue hover:text-barca-blue'
            )}
          >
            {label}
          </button>
        ))}
      </div>
    </div>
  );
}

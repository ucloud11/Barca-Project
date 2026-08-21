import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { IoChevronDown } from 'react-icons/io5';
import type { Trophy } from '../../types';
import { COMPETITION_LABELS } from '../../utils/constants';

interface TrophyCardProps {
  trophy: Trophy;
}

export default function TrophyCard({ trophy }: TrophyCardProps) {
  const [expanded, setExpanded] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className="bg-white rounded-xl border border-gray-200 shadow-sm
                 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg cursor-pointer
                 overflow-hidden"
      onClick={() => setExpanded(!expanded)}
    >
      <div className="p-5 flex flex-col items-center text-center">
        {/* Trophy icon */}
        <div className="w-20 h-20 mb-4 flex items-center justify-center">
          <img
            src={trophy.image}
            alt={trophy.name}
            className="max-w-full max-h-full object-contain"
            loading="lazy"
          />
        </div>

        {/* Competition name */}
        <h3 className="text-sm font-medium text-gray-600 mb-1">
          {COMPETITION_LABELS[trophy.competition] || trophy.name}
        </h3>

        {/* Trophy name */}
        <p className="text-base font-heading font-bold text-gray-900 mb-2">
          {trophy.name}
        </p>

        {/* Count */}
        <div className="flex items-baseline gap-1">
          <span className="text-3xl font-heading font-extrabold text-barca-blue tabular-nums">
            {trophy.count}
          </span>
          <span className="text-sm text-gray-400">次</span>
        </div>

        {/* Expand indicator */}
        <div className="mt-3 flex items-center gap-1 text-xs text-gray-400">
          <span>{expanded ? '收起' : '查看赛季'}</span>
          <motion.span
            animate={{ rotate: expanded ? 180 : 0 }}
            transition={{ duration: 0.2 }}
          >
            <IoChevronDown />
          </motion.span>
        </div>
      </div>

      {/* Expandable seasons list */}
      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="px-5 pb-5 pt-2 border-t border-gray-100">
              <p className="text-xs text-gray-500 mb-2">获得赛季</p>
              <div className="flex flex-wrap gap-1.5">
                {trophy.seasons.map((season) => (
                  <span
                    key={season}
                    className="inline-block px-2.5 py-1 text-xs font-medium rounded-full
                               bg-barca-blue-pale text-barca-blue"
                  >
                    {season}
                  </span>
                ))}
              </div>
              {trophy.description && (
                <p className="mt-3 text-xs text-gray-400 leading-relaxed">
                  {trophy.description}
                </p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

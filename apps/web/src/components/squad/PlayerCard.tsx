import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import type { Player } from '../../types';
import Badge from '../common/Badge';

const POSITION_LABELS: Record<string, string> = {
  GK: '门将',
  DF: '后卫',
  MF: '中场',
  FW: '前锋',
};

const POSITION_VARIANTS: Record<string, 'blue' | 'red' | 'gold' | 'gray' | 'green'> = {
  GK: 'gold',
  DF: 'blue',
  MF: 'green',
  FW: 'red',
};

interface PlayerCardProps {
  player: Player;
}

export default function PlayerCard({ player }: PlayerCardProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.25 }}
    >
      <Link
        to={`/squad/${player.id}`}
        className="block bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden no-underline transition-all duration-200 hover:shadow-lg hover:-translate-y-1 group"
      >
        {/* Photo area */}
        <div className="relative bg-gray-200 h-48 flex items-center justify-center overflow-hidden">
          {imgError ? (
            <span className="text-7xl font-extrabold text-gray-400 select-none">
              {player.shirtNumber}
            </span>
          ) : (
            <img
              src={player.image}
              alt={player.name}
              className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-105"
              onError={() => setImgError(true)}
              loading="lazy"
            />
          )}
          {/* Shirt number overlay on photo */}
          {!imgError && (
            <span className="absolute bottom-2 right-3 text-5xl font-extrabold text-white drop-shadow-lg select-none opacity-90">
              {player.shirtNumber}
            </span>
          )}
        </div>

        {/* Info area */}
        <div className="p-3">
          <h3 className="font-heading font-bold text-base text-gray-900 mb-1.5 truncate group-hover:text-barca-blue transition-colors">
            {player.name}
          </h3>
          <div className="flex items-center gap-2 flex-wrap">
            <Badge variant={POSITION_VARIANTS[player.position] ?? 'gray'} size="sm">
              {POSITION_LABELS[player.position] ?? player.position}
            </Badge>
            <span className="text-sm" title={player.nationality}>
              {player.nationalityFlag}
            </span>
            <span className="text-xs text-gray-400">#{player.shirtNumber}</span>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

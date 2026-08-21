import { motion, AnimatePresence } from 'framer-motion';
import type { Player } from '../../types';
import PlayerCard from './PlayerCard';

interface PlayerGridProps {
  players: Player[];
  filterKey: string;
}

export default function PlayerGrid({ players, filterKey }: PlayerGridProps) {
  return (
    <motion.div
      key={filterKey}
      layout
      className="grid grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4"
    >
      <AnimatePresence mode="popLayout">
        {players.map((player) => (
          <PlayerCard key={player.id} player={player} />
        ))}
      </AnimatePresence>
    </motion.div>
  );
}

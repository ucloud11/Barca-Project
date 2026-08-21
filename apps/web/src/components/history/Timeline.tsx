import { useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import type { HistoryEvent } from '../../types';
import TimelineEvent from './TimelineEvent';

interface TimelineProps {
  events: HistoryEvent[];
}

function TimelineItem({ event, index }: { event: HistoryEvent; index: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const isInView = useInView(ref, { once: true, margin: '-80px' });

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.5, delay: index * 0.05, ease: 'easeOut' }}
    >
      <TimelineEvent event={event} index={index} />
    </motion.div>
  );
}

export default function Timeline({ events }: TimelineProps) {
  return (
    <div className="relative">
      {/* Center line - visible on md screens and up */}
      <div className="absolute left-[calc(4rem+0.75rem)] md:left-[calc(6rem+0.75rem)] top-0 bottom-0
                      w-0.5 bg-barca-blue/20 -translate-x-1/2 hidden sm:block" />

      {/* Mobile: line on the left */}
      <div className="absolute left-[2rem] top-0 bottom-0 w-0.5 bg-barca-blue/20 -translate-x-1/2 sm:hidden" />

      <div className="space-y-0">
        {events.map((event, index) => (
          <TimelineItem key={event.id} event={event} index={index} />
        ))}
      </div>
    </div>
  );
}

import clsx from 'clsx';
import type { HistoryEvent } from '../../types';
import { ERA_LABELS } from '../../utils/constants';
import Badge from '../common/Badge';

interface TimelineEventProps {
  event: HistoryEvent;
  index: number;
}

export default function TimelineEvent({ event, index }: TimelineEventProps) {
  const isLeft = index % 2 === 0;
  const eraLabel = ERA_LABELS[event.era] || event.era;

  if (event.isMilestone) {
    return (
      <div className={`flex items-start gap-6 mb-12 ${isLeft ? 'flex-row' : 'flex-row-reverse'}`}>
        {/* Year marker - large */}
        <div
          className={clsx(
            'flex-shrink-0 w-24 md:w-32 text-center',
            isLeft ? 'text-right' : 'text-left'
          )}
        >
          <span className="text-4xl md:text-5xl font-heading font-extrabold text-barca-gold leading-none">
            {event.year}
          </span>
        </div>

        {/* Center dot */}
        <div className="relative flex-shrink-0 flex flex-col items-center">
          <div className="w-5 h-5 rounded-full bg-barca-gold border-4 border-barca-gold-dark shadow-lg z-10" />
        </div>

        {/* Milestone card */}
        <div className="flex-1 max-w-lg">
          <div className="bg-white rounded-xl p-5 md:p-6 shadow-md border-2 border-barca-gold hover:shadow-xl transition-shadow">
            <Badge variant="gold" size="sm">{eraLabel}</Badge>
            <h3 className="text-lg md:text-xl font-heading font-bold text-gray-900 mt-2 mb-2">
              {event.title}
            </h3>
            <p className="text-sm text-gray-600 leading-relaxed">{event.description}</p>
            {event.image && (
              <div className="mt-3 rounded-lg overflow-hidden">
                <img
                  src={event.image}
                  alt={event.title}
                  className="w-full h-40 object-cover rounded-lg"
                  loading="lazy"
                />
              </div>
            )}
          </div>
        </div>
      </div>
    );
  }

  // Regular event
  return (
    <div className={`flex items-start gap-6 mb-12 ${isLeft ? 'flex-row' : 'flex-row-reverse'}`}>
      {/* Year label */}
      <div
        className={clsx(
          'flex-shrink-0 w-16 md:w-24 pt-1',
          isLeft ? 'text-right' : 'text-left'
        )}
      >
        <span className="text-lg md:text-xl font-heading font-bold text-barca-blue">
          {event.year}
        </span>
      </div>

      {/* Center dot */}
      <div className="relative flex-shrink-0 flex flex-col items-center">
        <div className="w-3.5 h-3.5 rounded-full bg-barca-blue border-2 border-white shadow z-10" />
      </div>

      {/* Event card */}
      <div className="flex-1 max-w-lg">
        <div className="bg-white rounded-lg p-4 md:p-5 shadow-sm border border-gray-200 hover:shadow-md transition-shadow">
          <Badge variant="blue" size="sm">{eraLabel}</Badge>
          <h3 className="text-base md:text-lg font-heading font-bold text-gray-900 mt-1.5 mb-1.5">
            {event.title}
          </h3>
          <p className="text-sm text-gray-500 leading-relaxed">{event.description}</p>
        </div>
      </div>
    </div>
  );
}

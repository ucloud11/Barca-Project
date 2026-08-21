import type { MatchEvent } from '../../types';

interface MatchTimelineProps {
  events: MatchEvent[];
}

const goalTypeLabels: Record<string, string> = {
  goal: '进球',
  penaltyGoal: '点球',
  ownGoal: '乌龙球',
};

const goalTypeColors: Record<string, string> = {
  goal: 'bg-barca-blue',
  penaltyGoal: 'bg-barca-gold',
  ownGoal: 'bg-barca-red',
};

export default function MatchTimeline({ events }: MatchTimelineProps) {
  const goalEvents = events.filter(
    (e) => e.type === 'goal' || e.type === 'penaltyGoal' || e.type === 'ownGoal'
  );

  if (goalEvents.length === 0) {
    return null;
  }

  return (
    <div>
      <h3 className="font-heading font-bold text-lg text-gray-900 mb-4">进球事件</h3>
      <div className="relative pl-8">
        {/* Vertical line */}
        <div className="absolute left-[11px] top-1 bottom-1 w-0.5 bg-barca-blue-pale" />

        {goalEvents.map((event, index) => (
          <div key={index} className="relative mb-5 last:mb-0">
            {/* Football icon node */}
            <div
              className={`absolute -left-8 top-0.5 w-[22px] h-[22px] rounded-full flex items-center justify-center text-xs shadow-sm ${
                goalTypeColors[event.type] || 'bg-barca-blue'
              }`}
            >
              <span className="text-[10px] leading-none">⚽</span>
            </div>

            {/* Event card */}
            <div className="bg-white rounded-lg border border-gray-100 p-3 shadow-sm hover:shadow-md transition-shadow">
              <div className="flex items-center gap-2">
                <span className="text-lg font-heading font-extrabold text-barca-blue tabular-nums">
                  {event.minute}&#39;
                </span>
                <span className="font-medium text-gray-900">{event.player}</span>
                {event.team && (
                  <span className="text-xs text-gray-400 ml-auto">
                    {event.team === 'home' ? '主队' : '客队'}
                  </span>
                )}
              </div>
              <div className="flex items-center gap-1.5 mt-1">
                <span className="text-xs text-gray-500">
                  {goalTypeLabels[event.type] || '进球'}
                </span>
                {event.detail && (
                  <span className="text-xs text-gray-400">· {event.detail}</span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

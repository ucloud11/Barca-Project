import { format } from 'date-fns';
import { zhCN } from 'date-fns/locale';
import { IoLocationOutline, IoTimerOutline } from 'react-icons/io5';
import type { Match } from '../../types';
import Badge from '../common/Badge';

interface MatchCardProps {
  match: Match;
}

function isBarcaHome(match: Match): boolean {
  return match.homeTeam.shortName === 'FCB';
}

export default function MatchCard({ match }: MatchCardProps) {
  const barcaIsHome = isBarcaHome(match);
  const barcaScore = barcaIsHome ? match.score.home : match.score.away;
  const opponentScore = barcaIsHome ? match.score.away : match.score.home;

  const dateObj = new Date(match.date);
  const dateFormatted = format(dateObj, 'MM月dd日 EEE', { locale: zhCN });
  const timeFormatted = match.time;

  const statusConfig = {
    scheduled: {
      barColor: 'bg-barca-blue',
      barWidth: 'w-1',
      badge: null,
    },
    live: {
      barColor: 'bg-barca-red',
      barWidth: 'w-1.5',
      badge: (
        <span className="inline-flex items-center gap-1.5">
          <span className="relative flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-barca-red opacity-75" />
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-barca-red" />
          </span>
          <span className="text-barca-red font-bold text-sm">直播中</span>
        </span>
      ),
    },
    completed: {
      barColor: 'bg-gray-300',
      barWidth: 'w-1',
      badge: null,
    },
    postponed: {
      barColor: 'bg-yellow-400',
      barWidth: 'w-1',
      badge: null,
    },
  };

  const config = statusConfig[match.status];

  return (
    <div
      className={`flex bg-white rounded-lg shadow-sm border border-gray-200 overflow-hidden transition-all duration-200 hover:shadow-md ${
        match.status === 'postponed' ? 'bg-yellow-50 border-yellow-300' : ''
      }`}
    >
      {/* Left color bar */}
      <div className={`${config.barWidth} ${config.barColor} flex-shrink-0`} />

      {/* Content */}
      <div className="flex-1 p-4 md:p-5">
        {/* Header: competition + round + status badge */}
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <Badge variant="gray" size="sm">
              {match.competition.name}
            </Badge>
            <span className="text-xs text-gray-400">{match.competition.round}</span>
          </div>
          {config.badge}
        </div>

        {/* Teams and score */}
        <div className="flex items-center justify-between gap-4">
          {/* Home team */}
          <div className="flex-1 text-right">
            <p
              className={`text-sm md:text-base font-medium truncate ${
                barcaIsHome ? 'font-bold text-barca-blue' : 'text-gray-800'
              }`}
            >
              {match.homeTeam.name}
            </p>
          </div>

          {/* Score / VS */}
          <div className="flex-shrink-0 text-center min-w-[80px]">
            {match.status === 'scheduled' ? (
              <span className="text-2xl md:text-3xl font-heading font-extrabold text-barca-gold-dark">
                VS
              </span>
            ) : match.status === 'postponed' ? (
              <span className="inline-block px-3 py-1 bg-yellow-400 text-yellow-900 text-sm font-bold rounded">
                延期
              </span>
            ) : match.status === 'live' ? (
              <div className="flex items-center justify-center gap-2">
                <span className="text-2xl md:text-3xl font-heading font-extrabold text-barca-blue tabular-nums">
                  {barcaScore}
                </span>
                <span className="text-xl text-gray-400">-</span>
                <span className="text-2xl md:text-3xl font-heading font-extrabold text-gray-600 tabular-nums">
                  {opponentScore}
                </span>
              </div>
            ) : (
              /* completed */
              <div className="flex items-center justify-center gap-2">
                <span
                  className={`text-2xl md:text-3xl font-heading font-extrabold tabular-nums ${
                    barcaScore !== null &&
                    opponentScore !== null &&
                    barcaScore > opponentScore
                      ? 'text-barca-blue'
                      : barcaScore !== null &&
                        opponentScore !== null &&
                        barcaScore < opponentScore
                      ? 'text-gray-600'
                      : 'text-gray-700'
                  }`}
                >
                  {barcaScore ?? '-'}
                </span>
                <span
                  className={`text-xl ${
                    barcaScore !== null &&
                    opponentScore !== null &&
                    barcaScore > opponentScore
                      ? 'text-barca-gold'
                      : 'text-gray-400'
                  }`}
                >
                  -
                </span>
                <span
                  className={`text-2xl md:text-3xl font-heading font-extrabold tabular-nums ${
                    barcaScore !== null &&
                    opponentScore !== null &&
                    barcaScore < opponentScore
                      ? 'text-barca-red font-extrabold'
                      : 'text-gray-500'
                  }`}
                >
                  {opponentScore ?? '-'}
                </span>
              </div>
            )}
          </div>

          {/* Away team */}
          <div className="flex-1 text-left">
            <p
              className={`text-sm md:text-base font-medium truncate ${
                !barcaIsHome ? 'font-bold text-barca-blue' : 'text-gray-800'
              }`}
            >
              {match.awayTeam.name}
            </p>
          </div>
        </div>

        {/* Footer: date + time + venue */}
        <div className="flex flex-wrap items-center gap-3 mt-3 text-xs text-gray-400">
          <span className="inline-flex items-center gap-1">
            <IoTimerOutline className="text-gray-300" />
            {dateFormatted} {timeFormatted}
          </span>
          <span className="inline-flex items-center gap-1">
            <IoLocationOutline className="text-gray-300" />
            {match.venue}
          </span>
          {match.status === 'completed' && match.score.halftime && (
            <span className="text-gray-300">
              半场 {match.score.halftime.home}-{match.score.halftime.away}
            </span>
          )}
        </div>

        {/* Scorers for completed matches */}
        {match.status === 'completed' && match.scorers.length > 0 && (
          <div className="mt-2 pt-2 border-t border-gray-100">
            <div className="flex flex-wrap gap-x-4 gap-y-0.5 text-xs text-gray-500">
              {match.scorers.map((scorer, idx) => (
                <span key={idx}>
                  {scorer.minute}&apos; {scorer.player}
                  {scorer.type === 'penaltyGoal' ? ' (P)' : ''}
                </span>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

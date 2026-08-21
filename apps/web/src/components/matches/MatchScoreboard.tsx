import type { Match } from '../../types';
import { formatMatchDate } from '../../utils/formatDate';

interface MatchScoreboardProps {
  match: Match;
}

export default function MatchScoreboard({ match }: MatchScoreboardProps) {
  const isFinal = match.competition.name.includes('决赛');

  return (
    <div className="bg-surface-dark rounded-2xl p-6 md:p-8 border-2 border-barca-gold/30 relative overflow-hidden">
      {/* Champion badge */}
      {isFinal && (
        <div className="absolute top-3 right-3 bg-barca-gold text-gray-900 text-xs font-bold px-3 py-1 rounded-full flex items-center gap-1 shadow-lg">
          <span>🏆</span>
          <span>冠军</span>
        </div>
      )}

      {/* Subtle background decoration */}
      <div className="absolute inset-0 opacity-5 pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(circle at 50% 50%, rgba(255,215,0,0.5) 0%, transparent 70%)',
        }}
      />

      <div className="relative flex items-center justify-between">
        {/* Home Team */}
        <div className="flex flex-col items-center gap-3 flex-1 min-w-0">
          <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-white/10 flex items-center justify-center p-2">
            <img
              src={match.homeTeam.logo}
              alt={match.homeTeam.name}
              className="w-full h-full object-contain"
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = 'none';
              }}
            />
          </div>
          <span className="text-white text-sm md:text-base font-bold text-center leading-tight">
            {match.homeTeam.name}
          </span>
        </div>

        {/* Score */}
        <div className="flex flex-col items-center px-4 md:px-8 flex-shrink-0">
          <div className="flex items-center gap-3 md:gap-5">
            <span className="text-4xl md:text-6xl font-heading font-extrabold text-white tabular-nums">
              {match.score.home}
            </span>
            <span className="text-2xl md:text-3xl text-barca-gold font-bold">-</span>
            <span className="text-4xl md:text-6xl font-heading font-extrabold text-white tabular-nums">
              {match.score.away}
            </span>
          </div>
          {match.score.halftime && (
            <span className="text-xs text-gray-400 mt-2">
              半场 {match.score.halftime.home} - {match.score.halftime.away}
            </span>
          )}
          <span className="text-sm text-barca-gold font-medium mt-1.5 text-center">
            {match.competition.name} · {match.competition.round}
          </span>
          <span className="text-xs text-gray-500 mt-0.5">
            {formatMatchDate(match.date, match.time)}
          </span>
        </div>

        {/* Away Team */}
        <div className="flex flex-col items-center gap-3 flex-1 min-w-0">
          <div className="w-16 h-16 md:w-20 md:h-20 rounded-full bg-white/10 flex items-center justify-center p-2">
            <img
              src={match.awayTeam.logo}
              alt={match.awayTeam.name}
              className="w-full h-full object-contain"
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = 'none';
              }}
            />
          </div>
          <span className="text-white text-sm md:text-base font-bold text-center leading-tight">
            {match.awayTeam.name}
          </span>
        </div>
      </div>
    </div>
  );
}

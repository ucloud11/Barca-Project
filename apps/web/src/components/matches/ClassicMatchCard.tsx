import { Link } from 'react-router-dom';
import { formatMatchDate } from '../../utils/formatDate';
import type { ClassicMatchRow } from '../../api/hooks';

interface ClassicMatchCardProps {
  match: ClassicMatchRow;
}

export default function ClassicMatchCard({ match }: ClassicMatchCardProps) {

  return (
    <Link
      to={`/classic-matches/${match.id}`}
      className="block relative h-64 rounded-xl overflow-hidden group cursor-pointer no-underline"
    >
      {/* Background gradient simulating a big image with deep blue overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-barca-blue via-barca-blue-dark to-surface-dark" />

      {/* Subtle pattern overlay */}
      <div className="absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            'repeating-linear-gradient(45deg, transparent, transparent 10px, rgba(255,255,255,0.1) 10px, rgba(255,255,255,0.1) 20px)',
        }}
      />

      {/* Decorative team logo watermarks */}
      <div className="absolute inset-0 flex items-center justify-center opacity-10 pointer-events-none">
        <img
          src={match.homeTeam.logo}
          alt=""
          className="w-40 h-40 object-contain"
        />
      </div>

      {/* Dark gradient overlay for text readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent" />

      {/* Content */}
      <div className="absolute inset-0 p-5 flex flex-col justify-end text-white">
        {/* Competition and round */}
        <span className="text-xs text-barca-gold font-medium mb-1 tracking-wide uppercase">
          {match.competition.name} · {match.competition.round}
        </span>

        {/* Teams and score */}
        <div className="flex items-center gap-3 mb-2">
          <div className="flex items-center gap-2 min-w-0">
            <img
              src={match.homeTeam.logo}
              alt={match.homeTeam.name}
              className="w-7 h-7 object-contain flex-shrink-0"
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = 'none';
              }}
            />
            <span className="text-sm font-bold truncate">{match.homeTeam.shortName}</span>
          </div>
          <span className="text-3xl font-heading font-extrabold tabular-nums flex-shrink-0">
            {match.score.home} - {match.score.away}
          </span>
          <div className="flex items-center gap-2 min-w-0">
            <span className="text-sm font-bold truncate">{match.awayTeam.shortName}</span>
            <img
              src={match.awayTeam.logo}
              alt={match.awayTeam.name}
              className="w-7 h-7 object-contain flex-shrink-0"
              onError={(e) => {
                (e.target as HTMLImageElement).style.display = 'none';
              }}
            />
          </div>
        </div>

        {/* Date */}
        <p className="text-sm text-gray-300">{formatMatchDate(match.date)}</p>

        {/* Description */}
        <p className="text-xs text-gray-400 mt-1.5 line-clamp-2 leading-relaxed">
          {match.narrative}
        </p>
      </div>
    </Link>
  );
}

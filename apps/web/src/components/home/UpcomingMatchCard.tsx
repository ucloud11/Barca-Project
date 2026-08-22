import { useMemo } from 'react';
import { useCountdown } from '../../hooks/useCountdown';
import { formatMatchDate } from '../../utils/formatDate';
import { useFixtures } from '../../api/hooks';
import Loading from '../common/Loading';
import EmptyState from '../common/EmptyState';
import type { Match } from '../../types';

export default function UpcomingMatchCard() {
  const { data: fixturesData, isLoading, error } = useFixtures();

  // 在组件内部计算下一场比赛
  const nextMatch = useMemo(() => {
    if (!fixturesData) return null;
    return fixturesData.find((m: Match) => m.status === 'scheduled') || null;
  }, [fixturesData]);

  const countdown = useCountdown(
    nextMatch?.date ?? '',
    nextMatch?.time ?? ''
  );

  if (isLoading) return <Loading type="skeleton" />;
  if (error || !fixturesData) {
    return <EmptyState icon="📅" title="加载失败" description="无法加载赛程数据" />;
  }

  if (!nextMatch) {
    return (
      <div className="bg-gradient-to-br from-barca-blue to-barca-blue-dark rounded-xl p-6 text-white">
        <p className="text-white/60 text-sm">暂无赛程信息</p>
      </div>
    );
  }

  const isPast = countdown.total <= 0;

  return (
    <div className="bg-gradient-to-br from-barca-blue to-barca-blue-dark rounded-xl p-6 text-white relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
      <div className="absolute bottom-0 left-0 w-24 h-24 bg-barca-gold/10 rounded-full translate-y-1/2 -translate-x-1/2" />

      <div className="relative z-[1]">
        <div className="flex items-center gap-2 mb-4">
          <span className="bg-barca-gold/20 text-barca-gold text-xs px-2 py-0.5 rounded-full font-medium">
            {nextMatch.competition.name}
          </span>
          <span className="text-white/50 text-xs">{nextMatch.competition.round}</span>
        </div>

        <div className="flex items-center justify-between gap-4 mb-5">
          <div className="flex items-center gap-2">
            <img
              src={nextMatch.homeTeam.logo}
              alt={nextMatch.homeTeam.name}
              className="w-10 h-10 object-contain"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).style.display = 'none';
              }}
            />
            <span className="font-heading font-bold text-lg">
              {nextMatch.homeTeam.shortName}
            </span>
          </div>

          <div className="text-center">
            <span className="text-barca-gold font-heading font-extrabold text-xl">VS</span>
          </div>

          <div className="flex items-center gap-2">
            <span className="font-heading font-bold text-lg">
              {nextMatch.awayTeam.shortName}
            </span>
            <img
              src={nextMatch.awayTeam.logo}
              alt={nextMatch.awayTeam.name}
              className="w-10 h-10 object-contain"
              onError={(e) => {
                (e.currentTarget as HTMLImageElement).style.display = 'none';
              }}
            />
          </div>
        </div>

        {isPast ? (
          <div className="text-center py-2">
            <p className="text-barca-gold font-heading font-bold text-lg">
              比赛已开始或已结束
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-3 gap-3 mb-4">
            <div className="bg-white/10 rounded-lg p-3 text-center">
              <div className="font-heading font-extrabold text-2xl tabular-nums text-barca-gold">
                {countdown.days}
              </div>
              <div className="text-xs text-white/60 mt-0.5">天</div>
            </div>
            <div className="bg-white/10 rounded-lg p-3 text-center">
              <div className="font-heading font-extrabold text-2xl tabular-nums text-barca-gold">
                {countdown.hours}
              </div>
              <div className="text-xs text-white/60 mt-0.5">时</div>
            </div>
            <div className="bg-white/10 rounded-lg p-3 text-center">
              <div className="font-heading font-extrabold text-2xl tabular-nums text-barca-gold">
                {countdown.minutes}
              </div>
              <div className="text-xs text-white/60 mt-0.5">分</div>
            </div>
          </div>
        )}

        <div className="flex items-center justify-between text-white/60 text-xs">
          <span>{formatMatchDate(nextMatch.date, nextMatch.time)}</span>
          <span>{nextMatch.venue}</span>
        </div>
      </div>
    </div>
  );
}
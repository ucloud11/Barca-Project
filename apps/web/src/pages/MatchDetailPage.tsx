import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { format } from 'date-fns';
import { zhCN } from 'date-fns/locale';
import { useClassicMatch } from '../api/hooks';
import MatchScoreboard from '../components/matches/MatchScoreboard';
import MatchTimeline from '../components/matches/MatchTimeline';
import MatchLineup from '../components/matches/MatchLineup';
import MatchStatBar from '../components/matches/MatchStatBar';
import EmptyState from '../components/common/EmptyState';
import StatItem from '../components/common/StatItem';
import Breadcrumb from '../components/common/Breadcrumb';
import Loading from '../components/common/Loading';

export default function MatchDetailPage() {
  const { id } = useParams<{ id: string }>();
  const { data: matchData, isLoading, error } = useClassicMatch(id);

  if (isLoading) return <Loading type="skeleton" />;
  if (error || !matchData) {
    return (
      <>
        <Helmet>
          <title>比赛未找到 - FC Barcelona</title>
        </Helmet>
        <EmptyState
          icon="⚽"
          title="比赛未找到"
          description="抱歉，没有找到这场比赛的信息。也许它还在历史的某个角落等待被记录。"
        />
      </>
    );
  }

  // ✅ 数据已扁平化，直接使用 matchData
  const m = matchData;
  const stats = m.stats;

  const matchDate = new Date(m.date);
  const formattedDate = format(matchDate, 'yyyy年M月d日 (EEEE)', { locale: zhCN });

  return (
    <>
      <Helmet>
        <title>
          {m.homeTeam.name} {m.score.home} - {m.score.away} {m.awayTeam.name} - FC Barcelona
        </title>
      </Helmet>

      <div className="space-y-6">
        {/* Breadcrumb */}
        <Breadcrumb
          items={[
            { label: '首页', path: '/' },
            { label: '经典比赛', path: '/classic-matches' },
            { label: `${m.homeTeam.name} vs ${m.awayTeam.name}` },
          ]}
        />

        {/* Scoreboard */}
        <MatchScoreboard match={m} />

        {/* Basic info */}
        <div className="bg-white rounded-lg border border-gray-200 p-5">
          <h3 className="font-heading font-bold text-lg text-gray-900 mb-4">比赛信息</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <StatItem label="日期" value={formattedDate} color="dark" size="sm" />
            <StatItem label="球场" value={m.venue} color="dark" size="sm" />
            <StatItem label="观众" value={m.attendance?.toLocaleString() ?? '-'} color="dark" size="sm" />
            <StatItem label="最佳球员" value={m.manOfTheMatch ?? '-'} color="gold" size="sm" />
          </div>
        </div>

        {/* Key moment & narrative */}
        <div className="bg-white rounded-lg border border-gray-200 p-5">
          <h3 className="font-heading font-bold text-lg text-gray-900 mb-3">关键时刻</h3>
          <p className="text-barca-red font-medium text-sm mb-4 leading-relaxed">
            {m.keyMoment}
          </p>
          <h3 className="font-heading font-bold text-lg text-gray-900 mb-3">比赛回顾</h3>
          <p className="text-gray-600 text-sm leading-relaxed">{m.narrative}</p>
        </div>

        {/* Timeline and lineup side by side */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Timeline */}
          {m.scorers && m.scorers.length > 0 && (
            <div className="bg-white rounded-lg border border-gray-200 p-5">
              <MatchTimeline events={m.scorers} />
            </div>
          )}

          {/* Lineups */}
          {m.lineup && (
            <div className="bg-white rounded-lg border border-gray-200 p-5 space-y-6">
              {m.lineup.home && (
                <MatchLineup lineup={m.lineup.home} teamName={m.homeTeam.name} />
              )}
              {m.lineup.away && (
                <MatchLineup lineup={m.lineup.away} teamName={m.awayTeam.name} />
              )}
            </div>
          )}
        </div>

        {/* Stats comparison */}
        {stats && (
          <div className="bg-white rounded-lg border border-gray-200 p-5">
            <h3 className="font-heading font-bold text-lg text-gray-900 mb-4">数据统计</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <MatchStatBar
                label="控球率"
                homeValue={stats.possession.home}
                awayValue={stats.possession.away}
                homeLabel={m.homeTeam.shortName}
                awayLabel={m.awayTeam.shortName}
              />
              <MatchStatBar
                label="射门"
                homeValue={stats.shots.home}
                awayValue={stats.shots.away}
                homeLabel={m.homeTeam.shortName}
                awayLabel={m.awayTeam.shortName}
              />
              <MatchStatBar
                label="射正"
                homeValue={stats.shotsOnTarget.home}
                awayValue={stats.shotsOnTarget.away}
                homeLabel={m.homeTeam.shortName}
                awayLabel={m.awayTeam.shortName}
              />
              <MatchStatBar
                label="角球"
                homeValue={stats.corners.home}
                awayValue={stats.corners.away}
                homeLabel={m.homeTeam.shortName}
                awayLabel={m.awayTeam.shortName}
              />
              <MatchStatBar
                label="犯规"
                homeValue={stats.fouls.home}
                awayValue={stats.fouls.away}
                homeLabel={m.homeTeam.shortName}
                awayLabel={m.awayTeam.shortName}
              />
              <MatchStatBar
                label="传球成功率"
                homeValue={stats.passAccuracy.home}
                awayValue={stats.passAccuracy.away}
                homeLabel={m.homeTeam.shortName}
                awayLabel={m.awayTeam.shortName}
              />
              <MatchStatBar
                label="黄牌"
                homeValue={stats.yellowCards.home}
                awayValue={stats.yellowCards.away}
                homeLabel={m.homeTeam.shortName}
                awayLabel={m.awayTeam.shortName}
              />
              <MatchStatBar
                label="越位"
                homeValue={stats.offsides.home}
                awayValue={stats.offsides.away}
                homeLabel={m.homeTeam.shortName}
                awayLabel={m.awayTeam.shortName}
              />
            </div>
          </div>
        )}

        {/* Back link */}
        <div className="text-center">
          <Link
            to="/classic-matches"
            className="inline-flex items-center gap-1 text-sm text-barca-blue hover:text-barca-blue-dark font-medium transition-colors"
          >
            &larr; 返回经典比赛列表
          </Link>
        </div>
      </div>
    </>
  );
}
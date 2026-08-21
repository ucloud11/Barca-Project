import { useCountdown } from '../../hooks/useCountdown';
import { formatShortDate } from '../../utils/formatDate';
import { Link } from 'react-router-dom';

interface SidebarMatch {
  homeTeam: { name: string; shortName: string };
  awayTeam: { name: string; shortName: string };
  date: string;
  time: string;
  score?: { home: number | null; away: number | null };
}

export default function Sidebar() {
  // Sample upcoming match data - in production, this would come from fixtures.json
  const upcomingMatch: SidebarMatch = {
    homeTeam: { name: '巴塞罗那', shortName: 'FCB' },
    awayTeam: { name: '皇家马德里', shortName: 'RMA' },
    date: '2026-03-15',
    time: '21:00',
  };

  const recentResults: (SidebarMatch & { competition: string })[] = [
    {
      homeTeam: { name: '巴塞罗那', shortName: 'FCB' },
      awayTeam: { name: '赫罗纳', shortName: 'GIR' },
      date: '2026-03-08',
      time: '21:00',
      score: { home: 3, away: 1 },
      competition: '西甲 第27轮',
    },
    {
      homeTeam: { name: '毕尔巴鄂竞技', shortName: 'ATH' },
      awayTeam: { name: '巴塞罗那', shortName: 'FCB' },
      date: '2026-03-01',
      time: '21:00',
      score: { home: 0, away: 2 },
      competition: '西甲 第26轮',
    },
    {
      homeTeam: { name: '巴塞罗那', shortName: 'FCB' },
      awayTeam: { name: '马德里竞技', shortName: 'ATM' },
      date: '2026-02-22',
      time: '18:30',
      score: { home: 1, away: 1 },
      competition: '西甲 第25轮',
    },
  ];

  const countdown = useCountdown(upcomingMatch.date, upcomingMatch.time);

  return (
    <aside className="hidden lg:block w-80 flex-shrink-0">
      <div className="sticky top-20 space-y-4">
        {/* Next Match Countdown */}
        <div className="bg-gradient-to-br from-barca-blue to-barca-blue-dark rounded-lg p-4 text-white shadow-lg">
          <h3 className="text-barca-gold font-heading font-bold text-sm mb-3 text-center">
            下一场比赛
          </h3>
          <div className="flex items-center justify-between mb-3">
            <div className="text-center flex-1">
              <span className="font-heading font-extrabold text-sm">{upcomingMatch.homeTeam.shortName}</span>
            </div>
            <div className="text-center">
              <span className="text-barca-gold font-heading font-extrabold text-lg">VS</span>
            </div>
            <div className="text-center flex-1">
              <span className="font-heading font-extrabold text-sm">{upcomingMatch.awayTeam.shortName}</span>
            </div>
          </div>
          <p className="text-white/70 text-xs text-center mb-3">
            {formatShortDate(upcomingMatch.date)} {upcomingMatch.time}
          </p>
          {/* Countdown */}
          <div className="grid grid-cols-3 gap-2">
            <div className="bg-white/10 rounded-md p-2 text-center">
              <span className="block text-barca-gold font-heading font-extrabold text-xl tabular-nums">
                {countdown.days}
              </span>
              <span className="text-white/50 text-xs">天</span>
            </div>
            <div className="bg-white/10 rounded-md p-2 text-center">
              <span className="block text-barca-gold font-heading font-extrabold text-xl tabular-nums">
                {countdown.hours}
              </span>
              <span className="text-white/50 text-xs">时</span>
            </div>
            <div className="bg-white/10 rounded-md p-2 text-center">
              <span className="block text-barca-gold font-heading font-extrabold text-xl tabular-nums">
                {countdown.minutes}
              </span>
              <span className="text-white/50 text-xs">分</span>
            </div>
          </div>
        </div>

        {/* Recent Results */}
        <div className="bg-white rounded-lg p-4 shadow-md border border-gray-200">
          <h3 className="font-heading font-bold text-sm text-barca-blue mb-3 flex items-center gap-2">
            <span className="w-1 h-4 bg-barca-red rounded-full inline-block"></span>
            最近战绩
          </h3>
          <div className="space-y-3">
            {recentResults.map((match, idx) => (
              <div key={idx} className="border-b border-gray-100 pb-2 last:border-0 last:pb-0">
                <div className="flex items-center justify-between text-xs text-gray-500 mb-1">
                  <span>{match.competition}</span>
                  <span>{formatShortDate(match.date)}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className={`text-sm font-medium ${match.homeTeam.shortName === 'FCB' ? 'font-bold text-barca-blue' : 'text-gray-700'}`}>
                    {match.homeTeam.shortName}
                  </span>
                  <span className="text-sm font-extrabold tabular-nums mx-2 bg-gray-100 px-2 py-0.5 rounded">
                    {match.score?.home} - {match.score?.away}
                  </span>
                  <span className={`text-sm font-medium ${match.awayTeam.shortName === 'FCB' ? 'font-bold text-barca-blue' : 'text-gray-700'}`}>
                    {match.awayTeam.shortName}
                  </span>
                </div>
              </div>
            ))}
          </div>
          <Link
            to="/fixtures"
            className="block text-center mt-3 text-barca-blue hover:text-barca-red text-xs font-medium no-underline transition-colors"
          >
            查看全部赛程 →
          </Link>
        </div>

        {/* Quick News */}
        <div className="bg-white rounded-lg p-4 shadow-md border border-gray-200">
          <h3 className="font-heading font-bold text-sm text-barca-blue mb-3 flex items-center gap-2">
            <span className="w-1 h-4 bg-barca-gold rounded-full inline-block"></span>
            最新资讯
          </h3>
          <div className="space-y-3">
            <Link to="/news/1" className="block no-underline group">
              <p className="text-sm text-gray-800 group-hover:text-barca-red transition-colors line-clamp-2 font-medium">
                巴萨季前赛表现出色，新援融入迅速
              </p>
              <span className="text-xs text-gray-400">3天前</span>
            </Link>
            <Link to="/news/2" className="block no-underline group">
              <p className="text-sm text-gray-800 group-hover:text-barca-red transition-colors line-clamp-2 font-medium">
                拉玛西亚青训再出天才，16岁小将首秀惊艳
              </p>
              <span className="text-xs text-gray-400">5天前</span>
            </Link>
          </div>
          <Link
            to="/news"
            className="block text-center mt-3 text-barca-blue hover:text-barca-red text-xs font-medium no-underline transition-colors"
          >
            查看全部新闻 →
          </Link>
        </div>
      </div>
    </aside>
  );
}

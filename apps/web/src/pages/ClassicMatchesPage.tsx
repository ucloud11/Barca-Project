import { Helmet } from 'react-helmet-async';
import classicMatches from '../data/classic-matches.json';
import ClassicMatchCard from '../components/matches/ClassicMatchCard';
import type { ClassicMatch } from '../types';

const matches = classicMatches as ClassicMatch[];

export default function ClassicMatchesPage() {
  return (
    <>
      <Helmet>
        <title>经典比赛回顾 - FC Barcelona</title>
      </Helmet>
      <div>
        {/* Page header */}
        <div className="mb-6">
          <h1 className="font-heading font-extrabold text-2xl text-barca-blue mb-2">
            经典比赛回顾
          </h1>
          <p className="text-gray-500 text-sm">
            回顾巴塞罗那足球俱乐部历史上那些令人难忘的伟大比赛
          </p>
        </div>

        {/* Matches grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {matches.map((item) => (
            <ClassicMatchCard key={item.match.id} match={item} />
          ))}
        </div>

        {matches.length === 0 && (
          <div className="bg-white rounded-lg p-12 text-center border border-gray-200">
            <p className="text-gray-400">暂无经典比赛数据</p>
          </div>
        )}
      </div>
    </>
  );
}

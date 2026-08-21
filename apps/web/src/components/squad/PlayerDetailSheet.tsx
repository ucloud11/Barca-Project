import { useState } from 'react';
import type { Player } from '../../types';
import Card from '../common/Card';
import Badge from '../common/Badge';

const POSITION_LABELS: Record<string, string> = {
  GK: '门将',
  DF: '后卫',
  MF: '中场',
  FW: '前锋',
};

interface PlayerDetailSheetProps {
  player: Player;
}

export default function PlayerDetailSheet({ player }: PlayerDetailSheetProps) {
  const [imgError, setImgError] = useState(false);

  return (
    <Card padding="lg">
      <div className="flex flex-col md:flex-row gap-6">
        {/* Avatar */}
        <div className="flex-shrink-0">
          <div className="w-40 h-52 md:w-48 md:h-64 rounded-lg overflow-hidden bg-gray-200 flex items-center justify-center">
            {imgError ? (
              <span className="text-8xl font-extrabold text-gray-400 select-none">
                {player.shirtNumber}
              </span>
            ) : (
              <img
                src={player.image}
                alt={player.name}
                className="w-full h-full object-cover object-top"
                onError={() => setImgError(true)}
              />
            )}
          </div>
        </div>

        {/* Info */}
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between flex-wrap gap-2 mb-2">
            <div>
              <h1 className="font-heading font-extrabold text-2xl text-gray-900">
                {player.name}
              </h1>
              <p className="text-sm text-gray-500 mt-0.5">{player.nameEn}</p>
            </div>
            <span className="text-6xl font-extrabold text-barca-blue opacity-15 select-none leading-none">
              {player.shirtNumber}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2 mb-4">
            <Badge variant="blue">{POSITION_LABELS[player.position] ?? player.position}</Badge>
            <span className="text-lg" title={player.nationality}>
              {player.nationalityFlag}
            </span>
            <span className="text-sm text-gray-600">{player.nationality}</span>
          </div>

          {/* Details grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 text-sm">
            <div>
              <span className="text-gray-400 text-xs">出生日期</span>
              <p className="font-medium text-gray-800">{player.birthDate}</p>
            </div>
            <div>
              <span className="text-gray-400 text-xs">年龄</span>
              <p className="font-medium text-gray-800">{player.age} 岁</p>
            </div>
            <div>
              <span className="text-gray-400 text-xs">身高 / 体重</span>
              <p className="font-medium text-gray-800">{player.height}cm / {player.weight}kg</p>
            </div>
            <div>
              <span className="text-gray-400 text-xs">加盟年份</span>
              <p className="font-medium text-gray-800">{player.joinedYear}</p>
            </div>
            <div>
              <span className="text-gray-400 text-xs">合同至</span>
              <p className="font-medium text-gray-800">{player.contractUntil}</p>
            </div>
            <div>
              <span className="text-gray-400 text-xs">球衣号码</span>
              <p className="font-medium text-gray-800">#{player.shirtNumber}</p>
            </div>
          </div>

          {/* Bio */}
          <div className="mt-4 pt-4 border-t border-gray-100">
            <p className="text-sm text-gray-600 leading-relaxed">{player.bio}</p>
          </div>
        </div>
      </div>
    </Card>
  );
}

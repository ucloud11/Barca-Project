import type { Player } from '../../types';
import players from '../../data/players.json';

const playersData = players as unknown as Player[];

const topPlayerIds = ['yamal', 'lewandowski', 'pedri', 'gavi', 'raphinha'];
const topPlayers = topPlayerIds
  .map((id) => playersData.find((p) => p.id === id))
  .filter((p): p is Player => p !== undefined);

const positionLabels: Record<string, string> = {
  GK: '门将',
  DF: '后卫',
  MF: '中场',
  FW: '前锋',
};

export default function TopPlayersRow() {
  return (
    <section className="mb-6">
      <h2 className="font-heading font-bold text-xl text-barca-blue mb-4">
        核心球员
      </h2>
      <div className="flex gap-4 overflow-x-auto pb-2 -mx-1 px-1 snap-x snap-mandatory scrollbar-hide">
        {topPlayers.map((player) => (
          <div
            key={player.id}
            className="flex-shrink-0 w-[180px] snap-start bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden hover:shadow-md transition-shadow"
          >
            {/* Player image area */}
            <div className="relative h-[180px] bg-gradient-to-b from-barca-blue-pale to-white flex items-center justify-center overflow-hidden">
              <img
                src={player.image}
                alt={player.name}
                className="w-full h-full object-cover object-top"
                onError={(e) => {
                  const target = e.currentTarget;
                  target.style.display = 'none';
                }}
              />
              {/* Shirt number overlay */}
              <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                <span className="text-[120px] font-heading font-extrabold text-barca-blue/8 select-none">
                  {player.shirtNumber}
                </span>
              </div>
              {/* Gradient overlay at bottom */}
              <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-barca-blue/70 to-transparent" />
            </div>

            {/* Player info */}
            <div className="p-3">
              <h3 className="font-heading font-bold text-sm text-gray-900">
                {player.name}
              </h3>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-xs text-barca-blue font-medium">
                  {player.shirtNumber}号
                </span>
                <span className="text-xs text-gray-400">·</span>
                <span className="text-xs text-gray-500">
                  {positionLabels[player.position] ?? player.position}
                </span>
              </div>
              <div className="flex items-center gap-1 mt-1">
                <span className="text-xs">{player.nationalityFlag}</span>
                <span className="text-xs text-gray-400">{player.nationality}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

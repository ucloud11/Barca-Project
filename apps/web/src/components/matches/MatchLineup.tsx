import type { LineupInfo } from '../../types';

interface MatchLineupProps {
  lineup: LineupInfo;
  teamName: string;
}

export default function MatchLineup({ lineup, teamName }: MatchLineupProps) {
  const gk = lineup.startingXI.filter((p) => p.position === 'GK');
  const df = lineup.startingXI.filter((p) => p.position === 'DF');
  const mf = lineup.startingXI.filter((p) => p.position === 'MF');
  const fw = lineup.startingXI.filter((p) => p.position === 'FW');

  // Fallback: if position-based filtering yields nothing, use index-based slicing for 4-3-3
  const useIndexBased = gk.length === 0;
  const gkPlayers = useIndexBased ? lineup.startingXI.slice(0, 1) : gk;
  const dfPlayers = useIndexBased ? lineup.startingXI.slice(1, 5) : df;
  const mfPlayers = useIndexBased ? lineup.startingXI.slice(5, 8) : mf;
  const fwPlayers = useIndexBased ? lineup.startingXI.slice(8, 11) : fw;

  if (lineup.startingXI.length === 0) {
    return null;
  }

  return (
    <div>
      <div className="flex items-center gap-2 mb-4">
        <h3 className="font-heading font-bold text-lg text-gray-900">{teamName}</h3>
        <span className="text-xs font-medium bg-barca-blue text-white px-2 py-0.5 rounded">
          {lineup.formation}
        </span>
      </div>

      {/* Football pitch simulation using CSS Grid */}
      <div
        className="rounded-xl p-6 border-2 border-green-300/30 relative overflow-hidden"
        style={{
          background: 'linear-gradient(180deg, #1a5c1a 0%, #1e6b1e 25%, #228b22 50%, #1e6b1e 75%, #1a5c1a 100%)',
        }}
      >
        {/* Pitch lines */}
        <div className="absolute left-4 right-4 top-1/2 border-t border-white/20" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 border border-white/20 rounded-full" />
        <div className="absolute left-1/4 right-1/4 top-4 bottom-4 border border-white/15 rounded-full" />

        {/* Formation grid */}
        <div
          className="relative grid gap-y-6"
          style={{
            display: 'grid',
            gridTemplateRows: 'repeat(4, auto)',
            justifyItems: 'center',
            alignItems: 'center',
          }}
        >
          {/* Forwards row */}
          <div className="flex justify-center gap-4 w-full">
            {fwPlayers.map((player, i) => (
              <PlayerBlock key={`fw-${i}`} player={player} />
            ))}
          </div>

          {/* Midfielders row */}
          <div className="flex justify-center gap-4 w-full">
            {mfPlayers.map((player, i) => (
              <PlayerBlock key={`mf-${i}`} player={player} />
            ))}
          </div>

          {/* Defenders row */}
          <div className="flex justify-center gap-4 w-full">
            {dfPlayers.map((player, i) => (
              <PlayerBlock key={`df-${i}`} player={player} />
            ))}
          </div>

          {/* Goalkeeper row */}
          <div className="flex justify-center w-full">
            {gkPlayers.map((player, i) => (
              <PlayerBlock key={`gk-${i}`} player={player} />
            ))}
          </div>
        </div>
      </div>

      {/* Substitutes */}
      {lineup.substitutes.length > 0 && (
        <div className="mt-3">
          <span className="text-xs font-medium text-gray-500">替补: </span>
          <span className="text-xs text-gray-400">
            {lineup.substitutes.map((p) => `${p.name}(${p.number})`).join(' · ')}
          </span>
        </div>
      )}
    </div>
  );
}

function PlayerBlock({ player }: { player: { name: string; number: number; position: string } }) {
  return (
    <div className="flex flex-col items-center min-w-[70px]">
      <div className="bg-gray-800/80 backdrop-blur-sm text-white text-xs font-medium px-2.5 py-1.5 rounded-lg text-center shadow-lg border border-white/10">
        <span className="text-[10px] text-barca-gold block leading-tight">{player.number}</span>
        <span className="leading-tight">{player.name}</span>
      </div>
    </div>
  );
}

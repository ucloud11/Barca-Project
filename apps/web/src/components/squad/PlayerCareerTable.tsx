import clsx from 'clsx';
import type { CareerEntry } from '../../types';

interface PlayerCareerTableProps {
  career: CareerEntry[];
}

export default function PlayerCareerTable({ career }: PlayerCareerTableProps) {
  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm border-collapse">
        <thead>
          <tr className="border-b border-gray-200 text-left">
            <th className="py-2.5 px-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">
              赛季
            </th>
            <th className="py-2.5 px-3 text-xs font-semibold text-gray-500 uppercase tracking-wide">
              俱乐部
            </th>
            <th className="py-2.5 px-3 text-xs font-semibold text-gray-500 uppercase tracking-wide text-right">
              出场
            </th>
            <th className="py-2.5 px-3 text-xs font-semibold text-gray-500 uppercase tracking-wide text-right">
              进球
            </th>
          </tr>
        </thead>
        <tbody>
          {career.map((entry, index) => {
            const isBarca = entry.club.includes('巴塞罗那') || entry.club === 'Barcelona';
            return (
              <tr
                key={index}
                className={clsx(
                  'border-b border-gray-100 transition-colors hover:bg-gray-50',
                  isBarca && 'bg-barca-blue-pale'
                )}
              >
                <td className="py-2.5 px-3 font-medium text-gray-700">{entry.season}</td>
                <td className="py-2.5 px-3 text-gray-800">
                  <span className="flex items-center gap-2">
                    {entry.clubLogo && (
                      <img
                        src={entry.clubLogo}
                        alt={entry.club}
                        className="w-4 h-4 object-contain"
                      />
                    )}
                    {entry.club}
                    {entry.loan && (
                      <span className="text-xs text-gray-400 italic">(租借)</span>
                    )}
                  </span>
                </td>
                <td className="py-2.5 px-3 text-right tabular-nums font-medium text-gray-700">
                  {entry.appearances}
                </td>
                <td className="py-2.5 px-3 text-right tabular-nums font-bold text-barca-blue">
                  {entry.goals}
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

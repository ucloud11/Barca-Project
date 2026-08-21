import { useSearchParams } from 'react-router-dom';

const SEASONS = [
  { value: '2025-26', label: '2025-26 赛季' },
  { value: '2024-25', label: '2024-25 赛季' },
  { value: '2023-24', label: '2023-24 赛季' },
];

export default function SeasonSelector() {
  const [searchParams, setSearchParams] = useSearchParams();
  const currentSeason = searchParams.get('season') || '2025-26';

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const newParams = new URLSearchParams(searchParams);
    newParams.set('season', e.target.value);
    setSearchParams(newParams);
  };

  return (
    <div className="flex items-center gap-2">
      <label htmlFor="season-select" className="text-sm font-medium text-gray-600 whitespace-nowrap">
        赛季
      </label>
      <select
        id="season-select"
        value={currentSeason}
        onChange={handleChange}
        className="px-4 py-2 rounded-lg border border-gray-300 bg-white text-sm font-medium text-gray-700
                   focus:outline-none focus:ring-2 focus:ring-barca-blue/50 focus:border-barca-blue
                   cursor-pointer appearance-none bg-[url('data:image/svg+xml;charset=UTF-8,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2212%22%20height%3D%2212%22%20viewBox%3D%220%200%2012%2012%22%3E%3Cpath%20fill%3D%22%23666%22%20d%3D%22M6%208L1%203h10z%22%2F%3E%3C%2Fsvg%3E')]
                   bg-[length:10px] bg-[right_12px_center] bg-no-repeat pr-8
                   hover:border-barca-blue transition-colors"
      >
        {SEASONS.map((s) => (
          <option key={s.value} value={s.value}>
            {s.label}
          </option>
        ))}
      </select>
    </div>
  );
}

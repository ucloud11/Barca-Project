interface ProgressBarProps {
  leftValue: number;
  rightValue: number;
  leftLabel: string;
  rightLabel: string;
  centerLabel: string;
  leftColor?: string;
  rightColor?: string;
}

export default function ProgressBar({
  leftValue,
  rightValue,
  leftLabel,
  rightLabel,
  centerLabel,
  leftColor = 'bg-barca-blue',
  rightColor = 'bg-barca-red',
}: ProgressBarProps) {
  const total = leftValue + rightValue || 1;
  const leftPercent = (leftValue / total) * 100;

  return (
    <div className="flex flex-col gap-1">
      <div className="flex justify-between text-xs font-medium">
        <span>{leftLabel}</span>
        <span>{rightLabel}</span>
      </div>
      <div className="h-2 bg-gray-200 rounded-full overflow-hidden flex">
        <div
          className={`h-full ${leftColor} transition-all duration-500`}
          style={{ width: `${leftPercent}%` }}
        ></div>
        <div
          className={`h-full ${rightColor} transition-all duration-500`}
          style={{ width: `${100 - leftPercent}%` }}
        ></div>
      </div>
      <div className="flex justify-between text-xs text-gray-500 tabular-nums font-medium">
        <span>{leftValue}%</span>
        <span>{centerLabel}</span>
        <span>{rightValue}%</span>
      </div>
    </div>
  );
}

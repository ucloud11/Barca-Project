import ProgressBar from '../common/ProgressBar';

interface MatchStatBarProps {
  label: string;
  homeValue: number;
  awayValue: number;
  homeLabel: string;
  awayLabel: string;
}

export default function MatchStatBar({
  label,
  homeValue,
  awayValue,
  homeLabel,
  awayLabel,
}: MatchStatBarProps) {
  return (
    <div>
      <ProgressBar
        leftValue={homeValue}
        rightValue={awayValue}
        leftLabel={homeLabel}
        rightLabel={awayLabel}
        centerLabel={label}
      />
    </div>
  );
}

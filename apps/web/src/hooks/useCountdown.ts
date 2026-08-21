import { useState, useEffect } from 'react';
import { getCountdown } from '../utils/formatDate';
import type { CountdownResult } from '../utils/formatDate';

export function useCountdown(targetDate: string, targetTime?: string): CountdownResult {
  const [countdown, setCountdown] = useState<CountdownResult>(() =>
    getCountdown(targetDate, targetTime)
  );

  useEffect(() => {
    const timer = setInterval(() => {
      setCountdown(getCountdown(targetDate, targetTime));
    }, 60000); // update every minute

    return () => clearInterval(timer);
  }, [targetDate, targetTime]);

  return countdown;
}

export { getCountdown };

import { format, formatDistanceToNow, differenceInDays, differenceInHours, differenceInMinutes } from 'date-fns';
import { zhCN } from 'date-fns/locale';

export function formatMatchDate(dateStr: string, timeStr?: string): string {
  const date = new Date(dateStr);
  const formatted = format(date, 'yyyy年M月d日', { locale: zhCN });
  if (timeStr) {
    return `${formatted} ${timeStr}`;
  }
  return formatted;
}

export function formatShortDate(dateStr: string): string {
  const date = new Date(dateStr);
  return format(date, 'M月d日', { locale: zhCN });
}

export function formatPublishDate(dateStr: string): string {
  const date = new Date(dateStr);
  return formatDistanceToNow(date, { addSuffix: true, locale: zhCN });
}

export interface CountdownResult {
  days: number;
  hours: number;
  minutes: number;
  total: number;
}

export function getCountdown(targetDate: string, targetTime?: string): CountdownResult {
  const now = new Date();
  const target = new Date(targetDate);
  if (targetTime) {
    const [h, m] = targetTime.split(':').map(Number);
    target.setHours(h, m, 0, 0);
  }

  const total = target.getTime() - now.getTime();
  if (total <= 0) {
    return { days: 0, hours: 0, minutes: 0, total: 0 };
  }

  const days = differenceInDays(target, now);
  const hours = differenceInHours(target, now) % 24;
  const minutes = differenceInMinutes(target, now) % 60;

  return { days, hours, minutes, total };
}

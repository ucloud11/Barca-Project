import { useQuery } from '@tanstack/react-query';
import { request } from './client';
import type { Player, NewsItem, Match, Trophy, HistoryEvent, PlayerSeasonStats, CareerEntry } from '../types';

export type ClassicMatchRow = Match & {
  kind?: string;
  narrative?: string;
  keyMoment?: string;
  manOfTheMatch?: string;
  attendance?: number;
};

export function usePlayers() {
  return useQuery({ queryKey: ['players'], queryFn: () => request<Player[]>('/players') });
}
export function usePlayer(id: string | undefined) {
  return useQuery({
    queryKey: ['player', id],
    queryFn: () => request<Player & { stats: PlayerSeasonStats[]; career: CareerEntry[] }>(`/players/${id}`),
    enabled: !!id,
  });
}
export function useNews() {
  return useQuery({ queryKey: ['news'], queryFn: () => request<NewsItem[]>('/news') });
}
export function useNewsItem(id: string | undefined) {
  return useQuery({ queryKey: ['news', id], queryFn: () => request<NewsItem>(`/news/${id}`), enabled: !!id });
}
export function useFixtures() {
  return useQuery({ queryKey: ['fixtures'], queryFn: () => request<Match[]>('/fixtures') });
}
export function useClassicMatches() {
  return useQuery({ queryKey: ['classic-matches'], queryFn: () => request<ClassicMatchRow[]>('/classic-matches') });
}
export function useClassicMatch(id: string | undefined) {
  return useQuery({ queryKey: ['classic-match', id], queryFn: () => request<ClassicMatchRow>(`/classic-matches/${id}`), enabled: !!id });
}
export function useStats() {
  return useQuery({ queryKey: ['stats'], queryFn: () => request<(PlayerSeasonStats & { playerName: string })[]>('/stats') });
}
export function useHistory() {
  return useQuery({ queryKey: ['history'], queryFn: () => request<HistoryEvent[]>('/history') });
}
export function useTrophies() {
  return useQuery({ queryKey: ['trophies'], queryFn: () => request<Trophy[]>('/trophies') });
}

export type Era =
  | 'foundation'
  | 'early-years'
  | 'camp-nou-era'
  | 'cruyff-era'
  | 'dream-team'
  | 'transition'
  | 'rijkaard-era'
  | 'guardiola-era'
  | 'msn-era'
  | 'modern-era';

export interface HistoryEvent {
  id: string;
  year: number;
  title: string;
  description: string;
  era: Era;
  image?: string;
  isMilestone: boolean;
  relatedPlayerIds?: string[];
  relatedTrophyIds?: string[];
}

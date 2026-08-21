export type Competition =
  | 'LaLiga'
  | 'UCL'
  | 'CopaDelRey'
  | 'SupercopaEspana'
  | 'ClubWorldCup'
  | 'UefaSuperCup'
  | 'CupWinnersCup'
  | 'FairsCup'
  | 'Other';

export interface Trophy {
  id: string;
  name: string;
  nameEn: string;
  competition: Competition;
  sortOrder: number;
  count: number;
  seasons: string[];
  description: string;
  image: string;
  isMajor: boolean;
}

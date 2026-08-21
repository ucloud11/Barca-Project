export type MatchStatus = 'scheduled' | 'live' | 'completed' | 'postponed';

export interface TeamInfo {
  name: string;
  shortName: string;
  logo: string;
}

export interface MatchEvent {
  minute: number;
  player: string;
  team: 'home' | 'away';
  type: 'goal' | 'penaltyGoal' | 'ownGoal' | 'yellowCard' | 'redCard' | 'substitution';
  detail?: string;
}

export interface LineupPlayer {
  name: string;
  number: number;
  position: string;
}

export interface LineupInfo {
  formation: string;
  startingXI: LineupPlayer[];
  substitutes: LineupPlayer[];
}

export interface MatchStats {
  possession: { home: number; away: number };
  shots: { home: number; away: number };
  shotsOnTarget: { home: number; away: number };
  corners: { home: number; away: number };
  fouls: { home: number; away: number };
  offsides: { home: number; away: number };
  yellowCards: { home: number; away: number };
  redCards: { home: number; away: number };
  passes: { home: number; away: number };
  passAccuracy: { home: number; away: number };
}

export interface Match {
  id: string;
  competition: {
    name: string;
    nameEn: string;
    logo: string;
    round: string;
  };
  homeTeam: TeamInfo;
  awayTeam: TeamInfo;
  date: string;
  time: string;
  timezone: string;
  venue: string;
  status: MatchStatus;
  score: {
    home: number | null;
    away: number | null;
    halftime?: { home: number; away: number };
  };
  scorers: MatchEvent[];
  lineup?: {
    home: LineupInfo;
    away: LineupInfo;
  };
  highlights?: string;
  stats?: MatchStats;
}

export interface ClassicMatch {
  match: Match;
  narrative: string;
  keyMoment: string;
  manOfTheMatch: string;
  attendance: number;
}

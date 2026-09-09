export type Position = 'GK' | 'DF' | 'MF' | 'FW';

export interface Player {
  id: string;
  name: string;
  nameEn: string;
  shirtNumber: number;
  position: Position;
  nationality: string;
  nationalityFlag: string;
  birthDate: string;
  age: number;
  height: number;
  weight: number;
  image: string;
  joinedYear: number;
  contractUntil: string;
  bio: string;
  socials: {
    instagram?: string;
    twitter?: string;
  };
}

export interface PlayerAbility {
  speed: number;
  shooting: number;
  passing: number;
  dribbling: number;
  defending: number;
  physical: number;
}

export interface PlayerSeasonStats {
  playerId: string;
  season: string;
  competition: 'LaLiga' | 'UCL' | 'CopaDelRey' | 'All';
  appearances: number;
  starts: number;
  minutes: number;
  goals: number;
  assists: number;
  yellowCards: number;
  redCards: number;
  passAccuracy: number;
  shotAccuracy: number;
  tacklesPerGame: number;
  interceptionsPerGame: number;
  cleanSheets: number;
  savesPerGame: number;
  goalsConceded: number;
  ability: PlayerAbility;
}

export interface CareerEntry {
  season: string;
  club: string;
  clubLogo?: string;
  appearances: number;
  goals: number;
  loan: boolean;
}

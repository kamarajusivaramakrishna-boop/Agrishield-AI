export type MatchStatus = 'LIVE' | 'UPCOMING' | 'COMPLETED';
export type MatchFormat = 'T20' | 'ODI' | 'TEST' | 'T10';

export interface TeamSummary {
  id: string;
  name: string;
  shortName: string;
  logo: string;
  runs?: number;
  wickets?: number;
  overs?: number;
  isBatting?: boolean;
  scoreString?: string;
  flagUrl?: string;
}

export interface BatsmanInnings {
  id: string;
  name: string;
  runs: number;
  balls: number;
  fours: number;
  sixes: number;
  strikeRate: number;
  dismissal?: string;
  isOut: boolean;
  isOnStrike?: boolean;
}

export interface BowlerInnings {
  id: string;
  name: string;
  overs: number;
  maidens: number;
  runs: number;
  wickets: number;
  economy: number;
  isCurrent?: boolean;
}

export interface BallByBall {
  id: string;
  overNumber: number;
  ballNumber: number;
  bowlerName: string;
  batsmanName: string;
  runs: number;
  isWicket: boolean;
  wicketType?: string;
  dismissedPlayer?: string;
  isFour: boolean;
  isSix: boolean;
  isExtra: boolean;
  extraType?: 'wide' | 'no-ball' | 'bye' | 'leg-bye';
  commentary: string;
  timestamp: string;
}

export interface Partnership {
  batsman1: string;
  batsman2: string;
  runs: number;
  balls: number;
}

export interface FallOfWicket {
  wicketNumber: number;
  score: number;
  over: number;
  batsmanName: string;
}

export interface InningsDetail {
  teamId: string;
  teamName: string;
  totalRuns: number;
  wickets: number;
  overs: number;
  declared?: boolean;
  battingScorecard: BatsmanInnings[];
  bowlingScorecard: BowlerInnings[];
  extras: {
    wides: number;
    noBalls: number;
    byes: number;
    legByes: number;
    total: number;
  };
  partnerships: Partnership[];
  fallOfWickets: FallOfWicket[];
}

export interface WinProbability {
  team1Name: string;
  team1Percent: number;
  team2Name: string;
  team2Percent: number;
  overHistory: { over: number; team1Prob: number; team2Prob: number }[];
}

export interface VenueInfo {
  name: string;
  city: string;
  country: string;
  weather: {
    tempC: number;
    condition: string;
    humidityPercent: number;
    windKmH: number;
    rainProbabilityPercent: number;
    icon: string;
  };
}

export interface Match {
  id: string;
  title: string;
  tournament: string;
  format: MatchFormat;
  status: MatchStatus;
  venue: VenueInfo;
  startTime: string; // ISO date string
  resultText?: string;
  matchSummary?: string;
  team1: TeamSummary;
  team2: TeamSummary;
  currentInnings?: number;
  target?: number;
  crr?: number;
  rrr?: number;
  winProbability?: WinProbability;
  innings: InningsDetail[];
  recentBalls?: BallByBall[];
}

export interface PointsTableEntry {
  rank: number;
  teamId: string;
  teamName: string;
  shortName: string;
  logo: string;
  played: number;
  won: number;
  lost: number;
  tied: number;
  noResult: number;
  netRunRate: number;
  points: number;
  recentForm: ('W' | 'L' | 'D' | 'N')[];
}

export interface PlayerStats {
  matches: number;
  runs: number;
  highestScore: string;
  battingAvg: number;
  strikeRate: number;
  hundreds: number;
  fifties: number;
  wickets: number;
  bowlingAvg: number;
  economy: number;
  bestBowling: string;
}

export interface Player {
  id: string;
  name: string;
  role: 'Batsman' | 'Bowler' | 'All-Rounder' | 'Wicket-Keeper';
  battingStyle: 'Right-hand bat' | 'Left-hand bat';
  bowlingStyle?: string;
  country: string;
  teamId: string;
  age: number;
  avatar: string;
  bio: string;
  stats: {
    t20: PlayerStats;
    odi: PlayerStats;
    test: PlayerStats;
  };
  recentInnings: { runs: number; balls: number; opponent: string; date: string }[];
}

export interface TeamSquadMember {
  playerId: string;
  name: string;
  role: string;
  isCaptain?: boolean;
  isViceCaptain?: boolean;
  avatar: string;
}

export interface Team {
  id: string;
  name: string;
  shortName: string;
  logo: string;
  flagUrl: string;
  country: string;
  coach: string;
  captain: string;
  rankings: {
    t20: number;
    odi: number;
    test: number;
  };
  squad: TeamSquadMember[];
  description: string;
}

export interface NewsArticle {
  id: string;
  title: string;
  summary: string;
  content: string;
  category: 'Match Report' | 'Analysis' | 'News' | 'Interview' | 'Editorial';
  author: string;
  publishedAt: string;
  imageUrl: string;
  relatedMatchId?: string;
  tags: string[];
}

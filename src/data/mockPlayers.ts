import { Player } from '../types/cricket';

export const mockPlayers: Player[] = [
  {
    id: 'p-kohli',
    name: 'Virat Kohli',
    role: 'Batsman',
    battingStyle: 'Right-hand bat',
    bowlingStyle: 'Right-arm medium',
    country: 'India',
    teamId: 'ind',
    age: 37,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&auto=format&fit=crop&q=80',
    bio: 'Virat Kohli is widely regarded as one of the greatest batsmen in the history of international cricket. Known for his chasing prowess, exceptional fitness, and fierce competitive spirit.',
    stats: {
      t20: { matches: 125, runs: 4188, highestScore: '122*', battingAvg: 48.69, strikeRate: 137.04, hundreds: 1, fifties: 38, wickets: 4, bowlingAvg: 51.0, economy: 8.1, bestBowling: '1/13' },
      odi: { matches: 295, runs: 13848, highestScore: '183', battingAvg: 58.18, strikeRate: 93.54, hundreds: 50, fifties: 72, wickets: 5, bowlingAvg: 166.2, economy: 6.2, bestBowling: '1/15' },
      test: { matches: 118, runs: 8947, highestScore: '254*', battingAvg: 48.89, strikeRate: 55.56, hundreds: 29, fifties: 30, wickets: 0, bowlingAvg: 0, economy: 0, bestBowling: '-' }
    },
    recentInnings: [
      { runs: 34, balls: 22, opponent: 'Australia', date: 'Today' },
      { runs: 76, balls: 59, opponent: 'South Africa', date: '29 Jun 2024' },
      { runs: 37, balls: 28, opponent: 'England', date: '27 Jun 2024' },
      { runs: 24, balls: 20, opponent: 'Bangladesh', date: '22 Jun 2024' }
    ]
  },
  {
    id: 'p-bumrah',
    name: 'Jasprit Bumrah',
    role: 'Bowler',
    battingStyle: 'Right-hand bat',
    bowlingStyle: 'Right-arm fast',
    country: 'India',
    teamId: 'ind',
    age: 32,
    avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=300&auto=format&fit=crop&q=80',
    bio: 'Jasprit Bumrah is a world-class fast bowler famous for his unique slinging action, razor-sharp yorkers, lethal bouncers, and match-winning spells in all conditions.',
    stats: {
      t20: { matches: 70, runs: 28, highestScore: '14', battingAvg: 7.00, strikeRate: 66.6, hundreds: 0, fifties: 0, wickets: 89, bowlingAvg: 17.74, economy: 6.27, bestBowling: '3/11' },
      odi: { matches: 89, runs: 95, highestScore: '14*', battingAvg: 9.50, strikeRate: 59.3, hundreds: 0, fifties: 0, wickets: 149, bowlingAvg: 23.55, economy: 4.59, bestBowling: '6/19' },
      test: { matches: 38, runs: 254, highestScore: '34*', battingAvg: 11.04, strikeRate: 50.8, hundreds: 0, fifties: 0, wickets: 165, bowlingAvg: 20.69, economy: 2.74, bestBowling: '6/27' }
    },
    recentInnings: [
      { runs: 0, balls: 2, opponent: 'Australia', date: 'Today' },
      { runs: 2, balls: 6, opponent: 'South Africa', date: '29 Jun 2024' },
      { runs: 0, balls: 1, opponent: 'England', date: '27 Jun 2024' }
    ]
  },
  {
    id: 'p-head',
    name: 'Travis Head',
    role: 'Batsman',
    battingStyle: 'Left-hand bat',
    bowlingStyle: 'Right-arm offbreak',
    country: 'Australia',
    teamId: 'aus',
    age: 32,
    avatar: 'https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?w=300&auto=format&fit=crop&q=80',
    bio: 'Travis Head is an explosive Australian opening batsman who excels under pressure in knockout games, renowned for his counter-attacking style in Test and white-ball formats.',
    stats: {
      t20: { matches: 38, runs: 1042, highestScore: '91', battingAvg: 31.57, strikeRate: 158.84, hundreds: 0, fifties: 6, wickets: 1, bowlingAvg: 45.0, economy: 9.2, bestBowling: '1/12' },
      odi: { matches: 69, runs: 2394, highestScore: '152', battingAvg: 41.27, strikeRate: 105.88, hundreds: 5, fifties: 16, wickets: 18, bowlingAvg: 42.1, economy: 5.5, bestBowling: '2/18' },
      test: { matches: 49, runs: 3173, highestScore: '175', battingAvg: 41.75, strikeRate: 63.40, hundreds: 7, fifties: 16, wickets: 12, bowlingAvg: 48.0, economy: 3.8, bestBowling: '4/10' }
    },
    recentInnings: [
      { runs: 68, balls: 38, opponent: 'India', date: 'Today' },
      { runs: 39, balls: 22, opponent: 'India', date: '2 days ago' },
      { runs: 76, balls: 43, opponent: 'England', date: '11 Jun 2024' }
    ]
  }
];

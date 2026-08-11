import { Match } from '../types/cricket';

export const mockCompletedResults: Match[] = [
  {
    id: 'result-1',
    title: '2nd T20I (N), Sydney Cricket Ground',
    tournament: 'Australia tour of India, 2026',
    format: 'T20',
    status: 'COMPLETED',
    startTime: new Date(Date.now() - 2 * 24 * 60 * 60 * 1000).toISOString(),
    resultText: 'India won by 6 wickets (with 4 balls remaining)',
    matchSummary: 'Yashasvi Jaiswal starring with 74 off 41 balls as India comfortably chased down Australia\'s target of 188.',
    venue: {
      name: 'Sydney Cricket Ground',
      city: 'Sydney',
      country: 'Australia',
      weather: {
        tempC: 24,
        condition: 'Clear',
        humidityPercent: 50,
        windKmH: 12,
        rainProbabilityPercent: 0,
        icon: 'sun'
      }
    },
    team1: {
      id: 'aus',
      name: 'Australia',
      shortName: 'AUS',
      logo: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=150&auto=format&fit=crop&q=80',
      runs: 187,
      wickets: 7,
      overs: 20.0,
      scoreString: '187/7 (20.0)'
    },
    team2: {
      id: 'ind',
      name: 'India',
      shortName: 'IND',
      logo: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=150&auto=format&fit=crop&q=80',
      runs: 189,
      wickets: 4,
      overs: 19.2,
      scoreString: '189/4 (19.2)'
    },
    innings: [
      {
        teamId: 'aus',
        teamName: 'Australia',
        totalRuns: 187,
        wickets: 7,
        overs: 20.0,
        battingScorecard: [
          { id: 'p-marsh', name: 'Mitchell Marsh', runs: 54, balls: 32, fours: 5, sixes: 3, strikeRate: 168.75, isOut: true },
          { id: 'p-head', name: 'Travis Head', runs: 39, balls: 22, fours: 4, sixes: 2, strikeRate: 177.27, isOut: true }
        ],
        bowlingScorecard: [
          { id: 'p-bumrah', name: 'Jasprit Bumrah', overs: 4, maidens: 1, runs: 24, wickets: 3, economy: 6.00 }
        ],
        extras: { wides: 4, noBalls: 0, byes: 1, legByes: 2, total: 7 },
        partnerships: [],
        fallOfWickets: []
      },
      {
        teamId: 'ind',
        teamName: 'India',
        totalRuns: 189,
        wickets: 4,
        overs: 19.2,
        battingScorecard: [
          { id: 'p-jaiswal', name: 'Yashasvi Jaiswal', runs: 74, balls: 41, fours: 8, sixes: 4, strikeRate: 180.48, isOut: true },
          { id: 'p-surya', name: 'Suryakumar Yadav', runs: 52, balls: 28, fours: 4, sixes: 3, strikeRate: 185.71, isOut: false }
        ],
        bowlingScorecard: [
          { id: 'p-zampa', name: 'Adam Zampa', overs: 4, maidens: 0, runs: 36, wickets: 2, economy: 9.00 }
        ],
        extras: { wides: 5, noBalls: 1, byes: 0, legByes: 1, total: 7 },
        partnerships: [],
        fallOfWickets: []
      }
    ]
  },
  {
    id: 'result-2',
    title: 'Match 12, Narendra Modi Stadium',
    tournament: 'Indian Premier League 2026',
    format: 'T20',
    status: 'COMPLETED',
    startTime: new Date(Date.now() - 4 * 24 * 60 * 60 * 1000).toISOString(),
    resultText: 'Gujarat Titans won by 15 runs',
    matchSummary: 'Shubman Gill scored an unbeaten 92 to set up a defendable total at Ahmedabad.',
    venue: {
      name: 'Narendra Modi Stadium',
      city: 'Ahmedabad',
      country: 'India',
      weather: {
        tempC: 33,
        condition: 'Clear Sky',
        humidityPercent: 42,
        windKmH: 10,
        rainProbabilityPercent: 0,
        icon: 'sun'
      }
    },
    team1: {
      id: 'gt',
      name: 'Gujarat Titans',
      shortName: 'GT',
      logo: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=150&auto=format&fit=crop&q=80',
      runs: 204,
      wickets: 4,
      overs: 20.0,
      scoreString: '204/4 (20.0)'
    },
    team2: {
      id: 'dc',
      name: 'Delhi Capitals',
      shortName: 'DC',
      logo: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=150&auto=format&fit=crop&q=80',
      runs: 189,
      wickets: 8,
      overs: 20.0,
      scoreString: '189/8 (20.0)'
    },
    innings: []
  }
];

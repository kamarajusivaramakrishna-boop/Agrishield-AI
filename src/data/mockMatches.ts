import { Match } from '../types/cricket';

export const mockLiveMatches: Match[] = [
  {
    id: 'match-live-1',
    title: '3rd T20I (N), Melbourne Cricket Ground',
    tournament: 'Australia tour of India, 2026',
    format: 'T20',
    status: 'LIVE',
    startTime: new Date().toISOString(),
    target: 196,
    crr: 9.85,
    rrr: 9.42,
    currentInnings: 2,
    venue: {
      name: 'Melbourne Cricket Ground',
      city: 'Melbourne',
      country: 'Australia',
      weather: {
        tempC: 22,
        condition: 'Partly Cloudy',
        humidityPercent: 54,
        windKmH: 14,
        rainProbabilityPercent: 10,
        icon: 'cloud-sun'
      }
    },
    team1: {
      id: 'aus',
      name: 'Australia',
      shortName: 'AUS',
      logo: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=150&auto=format&fit=crop&q=80',
      runs: 195,
      wickets: 5,
      overs: 20.0,
      scoreString: '195/5 (20.0)',
      isBatting: false
    },
    team2: {
      id: 'ind',
      name: 'India',
      shortName: 'IND',
      logo: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=150&auto=format&fit=crop&q=80',
      runs: 131,
      wickets: 3,
      overs: 13.2,
      scoreString: '131/3 (13.2)',
      isBatting: true
    },
    winProbability: {
      team1Name: 'Australia',
      team1Percent: 42,
      team2Name: 'India',
      team2Percent: 58,
      overHistory: [
        { over: 2, team1Prob: 65, team2Prob: 35 },
        { over: 5, team1Prob: 55, team2Prob: 45 },
        { over: 8, team1Prob: 60, team2Prob: 40 },
        { over: 11, team1Prob: 48, team2Prob: 52 },
        { over: 13, team1Prob: 42, team2Prob: 58 },
      ]
    },
    innings: [
      {
        teamId: 'aus',
        teamName: 'Australia',
        totalRuns: 195,
        wickets: 5,
        overs: 20.0,
        battingScorecard: [
          { id: 'p-head', name: 'Travis Head', runs: 68, balls: 38, fours: 8, sixes: 3, strikeRate: 178.95, isOut: true, dismissal: 'c Samson b Bumrah' },
          { id: 'p-marsh', name: 'Mitchell Marsh (c)', runs: 42, balls: 26, fours: 4, sixes: 2, strikeRate: 161.53, isOut: true, dismissal: 'b Axar Patel' },
          { id: 'p-maxwell', name: 'Glenn Maxwell', runs: 35, balls: 19, fours: 2, sixes: 3, strikeRate: 184.21, isOut: true, dismissal: 'c & b Siraj' },
          { id: 'p-stoinis', name: 'Marcus Stoinis', runs: 24, balls: 14, fours: 1, sixes: 2, strikeRate: 171.42, isOut: false },
          { id: 'p-david', name: 'Tim David', runs: 18, balls: 12, fours: 1, sixes: 1, strikeRate: 150.00, isOut: true, dismissal: 'run out (Hardik)' },
          { id: 'p-inglis', name: 'Josh Inglis (wk)', runs: 4, balls: 3, fours: 0, sixes: 0, strikeRate: 133.33, isOut: false }
        ],
        bowlingScorecard: [
          { id: 'p-bumrah', name: 'Jasprit Bumrah', overs: 4, maidens: 0, runs: 28, wickets: 2, economy: 7.00, isCurrent: false },
          { id: 'p-siraj', name: 'Mohammed Siraj', overs: 4, maidens: 0, runs: 44, wickets: 1, economy: 11.00, isCurrent: false },
          { id: 'p-hardik', name: 'Hardik Pandya', overs: 4, maidens: 0, runs: 42, wickets: 0, economy: 10.50, isCurrent: false },
          { id: 'p-axar', name: 'Axar Patel', overs: 4, maidens: 0, runs: 34, wickets: 1, economy: 8.50, isCurrent: false },
          { id: 'p-kuldeep', name: 'Kuldeep Yadav', overs: 4, maidens: 0, runs: 41, wickets: 0, economy: 10.25, isCurrent: false }
        ],
        extras: { wides: 3, noBalls: 1, byes: 0, legByes: 0, total: 4 },
        partnerships: [
          { batsman1: 'Travis Head', batsman2: 'Mitchell Marsh', runs: 94, balls: 54 },
          { batsman1: 'Travis Head', batsman2: 'Glenn Maxwell', runs: 38, balls: 21 },
          { batsman1: 'Glenn Maxwell', batsman2: 'Marcus Stoinis', runs: 41, balls: 26 }
        ],
        fallOfWickets: [
          { wicketNumber: 1, score: 94, over: 9.0, batsmanName: 'Mitchell Marsh' },
          { wicketNumber: 2, score: 132, over: 12.3, batsmanName: 'Travis Head' },
          { wicketNumber: 3, score: 173, over: 16.5, batsmanName: 'Glenn Maxwell' },
          { wicketNumber: 4, score: 189, over: 18.4, batsmanName: 'Tim David' }
        ]
      },
      {
        teamId: 'ind',
        teamName: 'India',
        totalRuns: 131,
        wickets: 3,
        overs: 13.2,
        battingScorecard: [
          { id: 'p-jaiswal', name: 'Yashasvi Jaiswal', runs: 45, balls: 24, fours: 6, sixes: 2, strikeRate: 187.50, isOut: true, dismissal: 'c Stoinis b Zampa' },
          { id: 'p-rohit', name: 'Rohit Sharma (c)', runs: 28, balls: 18, fours: 3, sixes: 2, strikeRate: 155.55, isOut: true, dismissal: 'b Starc' },
          { id: 'p-kohli', name: 'Virat Kohli', runs: 34, balls: 22, fours: 4, sixes: 0, strikeRate: 154.54, isOut: false, isOnStrike: true },
          { id: 'p-surya', name: 'Suryakumar Yadav', runs: 12, balls: 8, fours: 1, sixes: 1, strikeRate: 150.00, isOut: true, dismissal: 'c Maxwell b Hazlewood' },
          { id: 'p-pant', name: 'Rishabh Pant (wk)', runs: 9, balls: 8, fours: 1, sixes: 0, strikeRate: 112.50, isOut: false, isOnStrike: false }
        ],
        bowlingScorecard: [
          { id: 'p-starc', name: 'Mitchell Starc', overs: 3, maidens: 0, runs: 32, wickets: 1, economy: 10.66, isCurrent: true },
          { id: 'p-hazlewood', name: 'Josh Hazlewood', overs: 3, maidens: 0, runs: 26, wickets: 1, economy: 8.66, isCurrent: false },
          { id: 'p-zampa', name: 'Adam Zampa', overs: 3.2, maidens: 0, runs: 38, wickets: 1, economy: 11.40, isCurrent: true },
          { id: 'p-cummins', name: 'Pat Cummins', overs: 3, maidens: 0, runs: 28, wickets: 0, economy: 9.33, isCurrent: false }
        ],
        extras: { wides: 2, noBalls: 1, byes: 0, legByes: 0, total: 3 },
        partnerships: [
          { batsman1: 'Yashasvi Jaiswal', batsman2: 'Rohit Sharma', runs: 62, balls: 34 },
          { batsman1: 'Yashasvi Jaiswal', batsman2: 'Virat Kohli', runs: 38, balls: 22 },
          { batsman1: 'Virat Kohli', batsman2: 'Rishabh Pant', runs: 19, balls: 14 }
        ],
        fallOfWickets: [
          { wicketNumber: 1, score: 62, over: 5.4, batsmanName: 'Rohit Sharma' },
          { wicketNumber: 2, score: 100, over: 9.2, batsmanName: 'Yashasvi Jaiswal' },
          { wicketNumber: 3, score: 112, over: 11.1, batsmanName: 'Suryakumar Yadav' }
        ]
      }
    ],
    recentBalls: [
      { id: 'b-13-2', overNumber: 13, ballNumber: 2, bowlerName: 'Adam Zampa', batsmanName: 'Virat Kohli', runs: 4, isWicket: false, isFour: true, isSix: false, isExtra: false, commentary: 'FOUR! Zampa drops it short outside off, Kohli rocks back on the backfoot and cuts it aggressively past backward point.', timestamp: '10s ago' },
      { id: 'b-13-1', overNumber: 13, ballNumber: 1, bowlerName: 'Adam Zampa', batsmanName: 'Virat Kohli', runs: 1, isWicket: false, isFour: false, isSix: false, isExtra: false, commentary: 'Flatter delivery on middle, nudged down towards deep mid-wicket for a single.', timestamp: '45s ago' },
      { id: 'b-12-6', overNumber: 12, ballNumber: 6, bowlerName: 'Mitchell Starc', batsmanName: 'Rishabh Pant', runs: 2, isWicket: false, isFour: false, isSix: false, isExtra: false, commentary: 'Fuller outside off, Pant punches through extra cover for a quick couple.', timestamp: '1m ago' },
      { id: 'b-12-5', overNumber: 12, ballNumber: 5, bowlerName: 'Mitchell Starc', batsmanName: 'Rishabh Pant', runs: 0, isWicket: false, isFour: false, isSix: false, isExtra: false, commentary: 'Short of a length delivery angling into the ribs, Pant tucks it straight to mid-wicket.', timestamp: '2m ago' },
      { id: 'b-12-4', overNumber: 12, ballNumber: 4, bowlerName: 'Mitchell Starc', batsmanName: 'Virat Kohli', runs: 6, isWicket: false, isFour: false, isSix: true, isExtra: false, commentary: 'SIX! Magnificent! Starc bowls a full toss on middle stump, Kohli wristily flicks it high over wide long-on for a 88m maximum!', timestamp: '2m 30s ago' },
    ]
  },
  {
    id: 'match-live-2',
    title: 'Match 14, IPL 2026 T20 League',
    tournament: 'Indian Premier League 2026',
    format: 'T20',
    status: 'LIVE',
    startTime: new Date().toISOString(),
    target: 182,
    crr: 8.20,
    rrr: 10.40,
    currentInnings: 2,
    venue: {
      name: 'Wankhede Stadium',
      city: 'Mumbai',
      country: 'India',
      weather: {
        tempC: 29,
        condition: 'Clear Sky',
        humidityPercent: 68,
        windKmH: 18,
        rainProbabilityPercent: 0,
        icon: 'sun'
      }
    },
    team1: {
      id: 'csk',
      name: 'Chennai Super Kings',
      shortName: 'CSK',
      logo: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=150&auto=format&fit=crop&q=80',
      runs: 181,
      wickets: 6,
      overs: 20.0,
      scoreString: '181/6 (20.0)',
      isBatting: false
    },
    team2: {
      id: 'mi',
      name: 'Mumbai Indians',
      shortName: 'MI',
      logo: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=150&auto=format&fit=crop&q=80',
      runs: 82,
      wickets: 2,
      overs: 10.0,
      scoreString: '82/2 (10.0)',
      isBatting: true
    },
    winProbability: {
      team1Name: 'CSK',
      team1Percent: 52,
      team2Name: 'MI',
      team2Percent: 48,
      overHistory: [
        { over: 2, team1Prob: 60, team2Prob: 40 },
        { over: 5, team1Prob: 50, team2Prob: 50 },
        { over: 8, team1Prob: 54, team2Prob: 46 },
        { over: 10, team1Prob: 52, team2Prob: 48 },
      ]
    },
    innings: [],
    recentBalls: []
  }
];

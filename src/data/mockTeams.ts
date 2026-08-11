import { Team } from '../types/cricket';

export const mockTeams: Team[] = [
  {
    id: 'ind',
    name: 'India National Cricket Team',
    shortName: 'IND',
    logo: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=200&auto=format&fit=crop&q=80',
    flagUrl: 'https://images.unsplash.com/photo-1532375810709-75b1da00537c?w=100&auto=format&fit=crop&q=80',
    country: 'India',
    coach: 'Gautam Gambhir',
    captain: 'Rohit Sharma / Suryakumar Yadav',
    rankings: {
      t20: 1,
      odi: 1,
      test: 2
    },
    description: 'The Indian national cricket team represents India in international cricket and is governed by the Board of Control for Cricket in India (BCCI).',
    squad: [
      { playerId: 'p-rohit', name: 'Rohit Sharma', role: 'Batsman', isCaptain: true, avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80' },
      { playerId: 'p-kohli', name: 'Virat Kohli', role: 'Batsman', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80' },
      { playerId: 'p-surya', name: 'Suryakumar Yadav', role: 'Batsman', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80' },
      { playerId: 'p-jaiswal', name: 'Yashasvi Jaiswal', role: 'Batsman', avatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=150&auto=format&fit=crop&q=80' },
      { playerId: 'p-pant', name: 'Rishabh Pant', role: 'Wicket-Keeper', avatar: 'https://images.unsplash.com/photo-1522075469751-3a6694fb2f61?w=150&auto=format&fit=crop&q=80' },
      { playerId: 'p-bumrah', name: 'Jasprit Bumrah', role: 'Bowler', isViceCaptain: true, avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80' },
      { playerId: 'p-siraj', name: 'Mohammed Siraj', role: 'Bowler', avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80' },
      { playerId: 'p-hardik', name: 'Hardik Pandya', role: 'All-Rounder', avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80' },
      { playerId: 'p-axar', name: 'Axar Patel', role: 'All-Rounder', avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&auto=format&fit=crop&q=80' }
    ]
  },
  {
    id: 'aus',
    name: 'Australia Men\'s Cricket Team',
    shortName: 'AUS',
    logo: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=200&auto=format&fit=crop&q=80',
    flagUrl: 'https://images.unsplash.com/photo-1523482580672-f109ba8cb9be?w=100&auto=format&fit=crop&q=80',
    country: 'Australia',
    coach: 'Andrew McDonald',
    captain: 'Pat Cummins',
    rankings: {
      t20: 2,
      odi: 2,
      test: 1
    },
    description: 'The Australian national cricket team is the joint oldest team in Test cricket history and the most successful team in ODI World Cup history.',
    squad: [
      { playerId: 'p-cummins', name: 'Pat Cummins', role: 'Bowler', isCaptain: true, avatar: 'https://images.unsplash.com/photo-1539571696357-5a69c17a67c6?w=150&auto=format&fit=crop&q=80' },
      { playerId: 'p-head', name: 'Travis Head', role: 'Batsman', avatar: 'https://images.unsplash.com/photo-1501196354995-cbb51c65aaea?w=150&auto=format&fit=crop&q=80' },
      { playerId: 'p-marsh', name: 'Mitchell Marsh', role: 'All-Rounder', avatar: 'https://images.unsplash.com/photo-1463453091185-61582044d556?w=150&auto=format&fit=crop&q=80' },
      { playerId: 'p-starc', name: 'Mitchell Starc', role: 'Bowler', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=150&auto=format&fit=crop&q=80' },
      { playerId: 'p-maxwell', name: 'Glenn Maxwell', role: 'All-Rounder', avatar: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=150&auto=format&fit=crop&q=80' },
      { playerId: 'p-zampa', name: 'Adam Zampa', role: 'Bowler', avatar: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=150&auto=format&fit=crop&q=80' }
    ]
  },
  {
    id: 'eng',
    name: 'England Cricket Team',
    shortName: 'ENG',
    logo: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=200&auto=format&fit=crop&q=80',
    flagUrl: 'https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?w=100&auto=format&fit=crop&q=80',
    country: 'England',
    coach: 'Brendon McCullum',
    captain: 'Jos Buttler / Ben Stokes',
    rankings: {
      t20: 3,
      odi: 3,
      test: 3
    },
    description: 'England represent England and Wales in international cricket. Known for their high-octane "Bazball" attacking brand of cricket.',
    squad: [
      { playerId: 'p-stokes', name: 'Ben Stokes', role: 'All-Rounder', isCaptain: true, avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=150&auto=format&fit=crop&q=80' },
      { playerId: 'p-buttler', name: 'Jos Buttler', role: 'Wicket-Keeper', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&auto=format&fit=crop&q=80' },
      { playerId: 'p-root', name: 'Joe Root', role: 'Batsman', avatar: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=150&auto=format&fit=crop&q=80' },
      { playerId: 'p-brook', name: 'Harry Brook', role: 'Batsman', avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=150&auto=format&fit=crop&q=80' }
    ]
  }
];

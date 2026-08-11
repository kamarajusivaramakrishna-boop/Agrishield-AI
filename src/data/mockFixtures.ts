import { Match } from '../types/cricket';

const now = new Date();
const tomorrow = new Date(now.getTime() + 24 * 60 * 60 * 1000);
const inThreeDays = new Date(now.getTime() + 3 * 24 * 60 * 60 * 1000);
const inFiveDays = new Date(now.getTime() + 5 * 24 * 60 * 60 * 1000);

export const mockUpcomingFixtures: Match[] = [
  {
    id: 'fixture-1',
    title: '1st ODI, Lord\'s Cricket Ground',
    tournament: 'England vs South Africa ODI Series 2026',
    format: 'ODI',
    status: 'UPCOMING',
    startTime: tomorrow.toISOString(),
    venue: {
      name: 'Lord\'s Cricket Ground',
      city: 'London',
      country: 'England',
      weather: {
        tempC: 18,
        condition: 'Overcast',
        humidityPercent: 62,
        windKmH: 15,
        rainProbabilityPercent: 20,
        icon: 'cloud'
      }
    },
    team1: {
      id: 'eng',
      name: 'England',
      shortName: 'ENG',
      logo: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=150&auto=format&fit=crop&q=80',
    },
    team2: {
      id: 'sa',
      name: 'South Africa',
      shortName: 'SA',
      logo: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=150&auto=format&fit=crop&q=80',
    },
    innings: []
  },
  {
    id: 'fixture-2',
    title: 'Match 15, Eden Gardens',
    tournament: 'Indian Premier League 2026',
    format: 'T20',
    status: 'UPCOMING',
    startTime: inThreeDays.toISOString(),
    venue: {
      name: 'Eden Gardens',
      city: 'Kolkata',
      country: 'India',
      weather: {
        tempC: 31,
        condition: 'Humid & Sunny',
        humidityPercent: 75,
        windKmH: 12,
        rainProbabilityPercent: 5,
        icon: 'sun'
      }
    },
    team1: {
      id: 'kkr',
      name: 'Kolkata Knight Riders',
      shortName: 'KKR',
      logo: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=150&auto=format&fit=crop&q=80',
    },
    team2: {
      id: 'rcb',
      name: 'Royal Challengers Bengaluru',
      shortName: 'RCB',
      logo: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=150&auto=format&fit=crop&q=80',
    },
    innings: []
  },
  {
    id: 'fixture-3',
    title: 'Final, Kensington Oval',
    tournament: 'ICC Men\'s T20 World Cup 2026',
    format: 'T20',
    status: 'UPCOMING',
    startTime: inFiveDays.toISOString(),
    venue: {
      name: 'Kensington Oval',
      city: 'Bridgetown',
      country: 'Barbados',
      weather: {
        tempC: 28,
        condition: 'Breezy & Sunny',
        humidityPercent: 65,
        windKmH: 22,
        rainProbabilityPercent: 10,
        icon: 'sun'
      }
    },
    team1: {
      id: 'ind',
      name: 'India',
      shortName: 'IND',
      logo: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=150&auto=format&fit=crop&q=80',
    },
    team2: {
      id: 'nz',
      name: 'New Zealand',
      shortName: 'NZ',
      logo: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=150&auto=format&fit=crop&q=80',
    },
    innings: []
  }
];

import { NewsArticle } from '../types/cricket';

export const mockNewsArticles: NewsArticle[] = [
  {
    id: 'news-1',
    title: 'Australia Tour of India 2026: T20 Series Decider Promises High Voltage Action at Melbourne',
    summary: 'With the series tied at 1-1, India and Australia clash in the final T20I at the MCG with both teams fielding full-strength line-ups.',
    content: `The 3rd and final T20I between India and Australia at the iconic Melbourne Cricket Ground is shaping up to be an absolute thriller. After India leveled the series in Sydney courtesy of a sensational half-century by Yashasvi Jaiswal, both teams have declared their intentions to go all out in the decider.

Australia captain Mitchell Marsh emphasized the importance of aggressive intent in the powerplay, while Indian skipper Rohit Sharma highlighted the disciplined death bowling of Jasprit Bumrah as the key factor.

Pitch conditions at the MCG suggest plenty of bounce and carry early on for the seamers, followed by excellent batting conditions under lights. Expect a record crowd exceeding 80,000 spectators tonight.`,
    category: 'Match Report',
    author: 'CricPulse Staff',
    publishedAt: '2 hours ago',
    imageUrl: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=800&auto=format&fit=crop&q=80',
    relatedMatchId: 'match-live-1',
    tags: ['IND vs AUS', 'T20 Series', 'Bumrah', 'MCG']
  },
  {
    id: 'news-2',
    title: 'Tactical Analysis: How Modern T20 Teams are Revolutionizing Powerplay Overs',
    summary: 'An in-depth look at run rate trends in 2026 T20 matches shows teams averaging over 9.5 runs per over in the first six overs.',
    content: `The evolution of T20 batting strategy has reached unprecedented heights in 2026. Teams no longer view the powerplay as a cautious consolidation period; instead, openers are instructed to play with zero fear of failure from ball one.

Data from the recent international series and franchise leagues shows that teams scoring 65+ in the powerplay win over 78% of their matches. The shift towards multi-dimensional all-rounders in lower order batting has given top-order batters the license to unleash high-risk strokes early.`,
    category: 'Analysis',
    author: 'Analyst Corner',
    publishedAt: '6 hours ago',
    imageUrl: 'https://images.unsplash.com/photo-1531415074968-036ba1b575da?w=800&auto=format&fit=crop&q=80',
    tags: ['T20 Strategy', 'Powerplay', 'Data Analytics']
  },
  {
    id: 'news-3',
    title: 'IPL 2026 Mid-Season Review: Uncapped Talent Making Massive Waves',
    summary: 'Young fast bowlers touching 150 km/h and power-hitters under 22 years of age are stealing the spotlight in IPL 2026.',
    content: `As IPL 2026 reaches its halfway point, the overarching story is the remarkable performance of young domestic players. Franchises that invested heavily in scouting emerging talent are seeing immediate dividends on the field.

Several young pacers have consistently breached the 148 km/h barrier, forcing foreign international stars onto the back foot. Meanwhile, spin-bowling all-rounders are providing crucial depth to batting lineups.`,
    category: 'News',
    author: 'Sunil Gavaskar',
    publishedAt: '1 day ago',
    imageUrl: 'https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=800&auto=format&fit=crop&q=80',
    tags: ['IPL 2026', 'Young Guns', 'BCCI']
  }
];

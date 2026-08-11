import { mockLiveMatches } from '../data/mockMatches';
import { mockUpcomingFixtures } from '../data/mockFixtures';
import { mockCompletedResults } from '../data/mockResults';
import { mockPointsTableIPL, mockPointsTableT20WC } from '../data/mockPointsTable';
import { mockTeams } from '../data/mockTeams';
import { mockPlayers } from '../data/mockPlayers';
import { mockNewsArticles } from '../data/mockNews';
import { Match, PointsTableEntry, Team, Player, NewsArticle, BallByBall } from '../types/cricket';

// Simulated delay helper
const delay = (ms: number = 200) => new Promise((resolve) => setTimeout(resolve, ms));

export class CricketApiService {
  // In memory live match state to allow ball-by-ball simulation updates
  private static liveMatchesState: Match[] = JSON.parse(JSON.stringify(mockLiveMatches));
  private static listeners: Array<(matchId: string, newBall: BallByBall) => void> = [];

  // Get all live matches
  static async getLiveMatches(): Promise<Match[]> {
    await delay(150);
    return [...this.liveMatchesState];
  }

  // Get single match by ID (Live, Upcoming, or Completed)
  static async getMatchById(id: string): Promise<Match | null> {
    await delay(150);
    const live = this.liveMatchesState.find((m) => m.id === id);
    if (live) return live;

    const fixture = mockUpcomingFixtures.find((m) => m.id === id);
    if (fixture) return fixture;

    const result = mockCompletedResults.find((m) => m.id === id);
    if (result) return result;

    return null;
  }

  // Get Fixtures
  static async getFixtures(): Promise<Match[]> {
    await delay(150);
    return mockUpcomingFixtures;
  }

  // Get Results
  static async getResults(): Promise<Match[]> {
    await delay(150);
    return mockCompletedResults;
  }

  // Get Points Table
  static async getPointsTable(tournament: string = 'IPL'): Promise<PointsTableEntry[]> {
    await delay(150);
    if (tournament === 'T20WC') return mockPointsTableT20WC;
    return mockPointsTableIPL;
  }

  // Get Teams
  static async getTeams(): Promise<Team[]> {
    await delay(150);
    return mockTeams;
  }

  static async getTeamById(id: string): Promise<Team | null> {
    await delay(150);
    return mockTeams.find((t) => t.id === id) || null;
  }

  // Get Players
  static async getPlayers(): Promise<Player[]> {
    await delay(150);
    return mockPlayers;
  }

  static async getPlayerById(id: string): Promise<Player | null> {
    await delay(150);
    return mockPlayers.find((p) => p.id === id) || null;
  }

  // Get News
  static async getNews(): Promise<NewsArticle[]> {
    await delay(150);
    return mockNewsArticles;
  }

  static async getNewsById(id: string): Promise<NewsArticle | null> {
    await delay(150);
    return mockNewsArticles.find((n) => n.id === id) || null;
  }

  // Search across matches, teams, players
  static async globalSearch(query: string) {
    await delay(100);
    const q = query.toLowerCase().trim();
    if (!q) return { matches: [], teams: [], players: [] };

    const matches = [...this.liveMatchesState, ...mockUpcomingFixtures, ...mockCompletedResults].filter(
      (m) =>
        m.team1.name.toLowerCase().includes(q) ||
        m.team2.name.toLowerCase().includes(q) ||
        m.tournament.toLowerCase().includes(q) ||
        m.title.toLowerCase().includes(q)
    );

    const teams = mockTeams.filter(
      (t) => t.name.toLowerCase().includes(q) || t.shortName.toLowerCase().includes(q) || t.country.toLowerCase().includes(q)
    );

    const players = mockPlayers.filter(
      (p) => p.name.toLowerCase().includes(q) || p.role.toLowerCase().includes(q) || p.country.toLowerCase().includes(q)
    );

    return { matches, teams, players };
  }

  // Simulate a live ball event for match-live-1
  static simulateBallUpdate(matchId: string = 'match-live-1'): { updatedMatch: Match; newBall: BallByBall } | null {
    const match = this.liveMatchesState.find((m) => m.id === matchId);
    if (!match || match.status !== 'LIVE' || !match.team2.runs || !match.team2.overs) return null;

    const outcomes: Array<{ runs: number; isWicket: boolean; isFour: boolean; isSix: boolean; desc: string }> = [
      { runs: 4, isWicket: false, isFour: true, isSix: false, desc: 'FOUR! Smashed down the ground past mid-on!' },
      { runs: 6, isWicket: false, isFour: false, isSix: true, desc: 'SIX! Way into the top tier of the MCG!' },
      { runs: 1, isWicket: false, isFour: false, isSix: false, desc: 'Driven down to long-on for a single.' },
      { runs: 0, isWicket: false, isFour: false, isSix: false, desc: 'Good length ball on off stump, defended back to bowler.' },
      { runs: 0, isWicket: true, isFour: false, isSix: false, desc: 'OUT! Edged and taken cleanly by the keeper!' },
      { runs: 2, isWicket: false, isFour: false, isSix: false, desc: 'Pushed into the gap at deep cover for two.' },
    ];

    const randomEvent = outcomes[Math.floor(Math.random() * outcomes.length)];

    // Calculate ball update
    let overs = match.team2.overs;
    let balls = Math.round((overs % 1) * 10);
    balls++;
    if (balls >= 6) {
      overs = Math.floor(overs) + 1.0;
    } else {
      overs = Math.floor(overs) + balls / 10;
    }

    match.team2.runs += randomEvent.runs;
    if (randomEvent.isWicket) {
      match.team2.wickets = (match.team2.wickets || 0) + 1;
    }
    match.team2.overs = Number(overs.toFixed(1));
    match.team2.scoreString = `${match.team2.runs}/${match.team2.wickets} (${match.team2.overs.toFixed(1)})`;

    // Recalculate CRR and RRR
    const totalOversBowled = Math.floor(match.team2.overs) + (Math.round((match.team2.overs % 1) * 10) / 6);
    if (totalOversBowled > 0) {
      match.crr = Number((match.team2.runs / totalOversBowled).toFixed(2));
    }

    if (match.target) {
      const runsRemaining = match.target - match.team2.runs;
      const oversRemaining = 20 - totalOversBowled;
      if (oversRemaining > 0) {
        match.rrr = Number((runsRemaining / oversRemaining).toFixed(2));
      }
    }

    const overNum = Math.floor(match.team2.overs) + 1;
    const ballNum = Math.round((match.team2.overs % 1) * 10) || 6;

    const newBall: BallByBall = {
      id: `b-sim-${Date.now()}`,
      overNumber: overNum,
      ballNumber: ballNum,
      bowlerName: 'Adam Zampa',
      batsmanName: 'Virat Kohli',
      runs: randomEvent.runs,
      isWicket: randomEvent.isWicket,
      isFour: randomEvent.isFour,
      isSix: randomEvent.isSix,
      isExtra: false,
      commentary: `${randomEvent.desc} (India ${match.team2.scoreString})`,
      timestamp: 'Just now'
    };

    if (!match.recentBalls) match.recentBalls = [];
    match.recentBalls.unshift(newBall);
    if (match.recentBalls.length > 20) match.recentBalls.pop();

    // Trigger registered listeners
    this.listeners.forEach((fn) => fn(matchId, newBall));

    return { updatedMatch: match, newBall };
  }

  static subscribeToLiveUpdates(cb: (matchId: string, newBall: BallByBall) => void) {
    this.listeners.push(cb);
    return () => {
      this.listeners = this.listeners.filter((l) => l !== cb);
    };
  }
}

import React, { useEffect, useState } from 'react';
import { CricketApiService } from '../services/cricketApi';
import { Match, PointsTableEntry, NewsArticle, Player } from '../types/cricket';
import { FeaturedMatchHero } from '../components/hero/FeaturedMatchHero';
import { RecentMatchesCarousel } from '../components/hero/RecentMatchesCarousel';
import { MatchCard } from '../components/match/MatchCard';
import { PointsTableWidget } from '../components/tables/PointsTable';
import { PlayerCard } from '../components/player/PlayerCard';
import { MatchCardSkeleton } from '../components/common/SkeletonLoader';
import { useNotifications } from '../context/NotificationContext';
import { Flame, Newspaper, Trophy, Users, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export const HomePage: React.FC = () => {
  const [liveMatches, setLiveMatches] = useState<Match[]>([]);
  const [upcoming, setUpcoming] = useState<Match[]>([]);
  const [completed, setCompleted] = useState<Match[]>([]);
  const [iplPoints, setIplPoints] = useState<PointsTableEntry[]>([]);
  const [t20wcPoints, setT20wcPoints] = useState<PointsTableEntry[]>([]);
  const [news, setNews] = useState<NewsArticle[]>([]);
  const [players, setPlayers] = useState<Player[]>([]);
  const [loading, setLoading] = useState(true);

  const { addNotification } = useNotifications();

  useEffect(() => {
    let isMounted = true;
    const fetchData = async () => {
      try {
        const [live, fix, res, ipl, wc, newsData, playerData] = await Promise.all([
          CricketApiService.getLiveMatches(),
          CricketApiService.getFixtures(),
          CricketApiService.getResults(),
          CricketApiService.getPointsTable('IPL'),
          CricketApiService.getPointsTable('T20WC'),
          CricketApiService.getNews(),
          CricketApiService.getPlayers(),
        ]);

        if (isMounted) {
          setLiveMatches(live);
          setUpcoming(fix);
          setCompleted(res);
          setIplPoints(ipl);
          setT20wcPoints(wc);
          setNews(newsData);
          setPlayers(playerData);
          setLoading(false);
        }
      } catch (e) {
        console.error('Error fetching dashboard data:', e);
        if (isMounted) setLoading(false);
      }
    };

    fetchData();

    // Subscribe to live ball simulation tick every 6 seconds to show dynamic toast alerts!
    const interval = setInterval(() => {
      const result = CricketApiService.simulateBallUpdate('match-live-1');
      if (result) {
        setLiveMatches([...CricketApiService['liveMatchesState']]);

        const { newBall } = result;
        if (newBall.isWicket) {
          addNotification({
            title: 'WICKET FALLEN!',
            message: `${newBall.commentary}`,
            type: 'WICKET',
          });
        } else if (newBall.isSix) {
          addNotification({
            title: 'MAXIMUM SIX!',
            message: `${newBall.commentary}`,
            type: 'SIX',
          });
        } else if (newBall.isFour) {
          addNotification({
            title: 'FOUR RUNS!',
            message: `${newBall.commentary}`,
            type: 'FOUR',
          });
        }
      }
    }, 7000);

    return () => {
      isMounted = false;
      clearInterval(interval);
    };
  }, []);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <div className="h-64 rounded-3xl animate-pulse bg-slate-800/80" />
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <MatchCardSkeleton />
          <MatchCardSkeleton />
          <MatchCardSkeleton />
        </div>
      </div>
    );
  }

  const featuredMatch = liveMatches[0] || upcoming[0];
  const allMatchesList = [...liveMatches, ...upcoming, ...completed];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-10">
      {/* Hero Featured Live Match */}
      {featuredMatch && <FeaturedMatchHero match={featuredMatch} />}

      {/* Live & Recent Matches Horizontal Carousel */}
      <RecentMatchesCarousel matches={allMatchesList} />

      {/* Main Grid: Left Column (Live & Upcoming) + Right Sidebar (Live Score Ticker & News) */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Column (2 Cols wide) */}
        <div className="lg:col-span-2 space-y-8">
          {/* Live Matches Grid */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-extrabold text-white tracking-tight flex items-center gap-2">
                <Flame className="w-5 h-5 text-rose-500 animate-pulse" /> Live Matches Right Now
              </h2>
              <Link to="/live" className="text-xs font-bold text-emerald-400 hover:underline">
                View All Live Matches →
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {liveMatches.map((m) => (
                <MatchCard key={m.id} match={m} />
              ))}
            </div>
          </div>

          {/* Points Table Preview */}
          <PointsTableWidget iplEntries={iplPoints} t20wcEntries={t20wcPoints} />

          {/* Featured Players Spotlight */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-extrabold text-white tracking-tight flex items-center gap-2">
                <Users className="w-5 h-5 text-emerald-400" /> Player Spotlight
              </h2>
              <Link to="/players" className="text-xs font-bold text-emerald-400 hover:underline">
                Explore All Players →
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {players.slice(0, 2).map((p) => (
                <PlayerCard key={p.id} player={p} />
              ))}
            </div>
          </div>
        </div>

        {/* Right Sidebar */}
        <div className="space-y-8">
          {/* Upcoming Matches Preview Sidebar */}
          <div className="glass-card rounded-2xl p-5 border border-slate-800 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Trophy className="w-4 h-4 text-emerald-400" /> Upcoming Fixtures
              </h3>
              <Link to="/fixtures" className="text-xs text-emerald-400 font-semibold hover:underline">
                See All
              </Link>
            </div>

            <div className="space-y-3">
              {upcoming.map((u) => (
                <div key={u.id} className="p-3.5 rounded-xl bg-slate-800/50 border border-slate-750 space-y-2">
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span className="font-semibold text-emerald-400">{u.format}</span>
                    <span>{u.tournament}</span>
                  </div>
                  <div className="font-bold text-white text-sm">
                    {u.team1.shortName} vs {u.team2.shortName}
                  </div>
                  <div className="text-[11px] text-slate-400 flex items-center justify-between pt-1 border-t border-slate-800">
                    <span>{u.venue.name}</span>
                    <Link to="/fixtures" className="text-emerald-400 font-bold hover:underline">
                      Countdown →
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Latest News Feed Sidebar */}
          <div className="glass-card rounded-2xl p-5 border border-slate-800 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <h3 className="text-base font-bold text-white flex items-center gap-2">
                <Newspaper className="w-4 h-4 text-emerald-400" /> Latest News & Articles
              </h3>
              <Link to="/news" className="text-xs text-emerald-400 font-semibold hover:underline">
                More News
              </Link>
            </div>

            <div className="space-y-4">
              {news.map((article) => (
                <Link key={article.id} to={`/news/${article.id}`} className="group block space-y-2">
                  <div className="relative rounded-xl overflow-hidden h-36">
                    <img
                      src={article.imageUrl}
                      alt={article.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <span className="absolute top-2 left-2 px-2 py-0.5 rounded bg-emerald-600 text-slate-950 font-bold text-[10px] uppercase">
                      {article.category}
                    </span>
                  </div>
                  <h4 className="font-bold text-white text-sm line-clamp-2 group-hover:text-emerald-400 transition-colors">
                    {article.title}
                  </h4>
                  <div className="flex items-center justify-between text-xs text-slate-400">
                    <span>{article.author}</span>
                    <span>{article.publishedAt}</span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

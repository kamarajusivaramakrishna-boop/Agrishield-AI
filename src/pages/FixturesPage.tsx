import React, { useEffect, useState } from 'react';
import { CricketApiService } from '../services/cricketApi';
import { Match, MatchFormat } from '../types/cricket';
import { formatDate, formatTimeCountdown } from '../utils/formatters';
import { Calendar, Clock, MapPin, Trophy, CloudSun } from 'lucide-react';
import { motion } from 'framer-motion';

export const FixturesPage: React.FC = () => {
  const [fixtures, setFixtures] = useState<Match[]>([]);
  const [formatFilter, setFormatFilter] = useState<string>('ALL');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    CricketApiService.getFixtures().then((res) => {
      setFixtures(res);
      setLoading(false);
    });
  }, []);

  const filtered = formatFilter === 'ALL' ? fixtures : fixtures.filter((f) => f.format === formatFilter);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-6">
        <div>
          <h1 className="text-3xl font-extrabold text-white tracking-tight flex items-center gap-3">
            <Calendar className="w-8 h-8 text-emerald-400" /> Upcoming Cricket Fixtures
          </h1>
          <p className="text-slate-400 text-sm mt-1">Schedule of upcoming International and Franchise League matches</p>
        </div>

        {/* Format Selector Pills */}
        <div className="flex rounded-xl bg-slate-900 p-1 border border-slate-800 text-xs font-semibold self-start md:self-auto">
          {['ALL', 'T20', 'ODI', 'TEST'].map((fmt) => (
            <button
              key={fmt}
              onClick={() => setFormatFilter(fmt)}
              className={`px-4 py-2 rounded-lg transition-all ${
                formatFilter === fmt ? 'bg-emerald-600 text-white font-bold' : 'text-slate-400 hover:text-white'
              }`}
            >
              {fmt}
            </button>
          ))}
        </div>
      </div>

      {/* Fixtures List */}
      {loading ? (
        <div className="py-12 text-center text-slate-400">Loading upcoming fixtures...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map((match) => {
            const countdown = formatTimeCountdown(match.startTime);

            return (
              <motion.div
                key={match.id}
                initial={{ opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                className="glass-card rounded-2xl p-6 border border-slate-800 hover:border-emerald-500/40 transition-all space-y-5"
              >
                {/* Header Info */}
                <div className="flex items-center justify-between gap-2 border-b border-slate-800 pb-3">
                  <span className="px-2.5 py-0.5 rounded text-xs font-extrabold uppercase bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                    {match.format}
                  </span>
                  <span className="text-xs text-slate-400 font-semibold">{match.tournament}</span>
                </div>

                {/* Teams Row */}
                <div className="flex items-center justify-between gap-4 py-2">
                  <div className="flex items-center gap-3">
                    <img src={match.team1.logo} alt={match.team1.name} className="w-12 h-12 rounded-full object-cover border border-slate-700" />
                    <span className="font-extrabold text-white text-base">{match.team1.name}</span>
                  </div>

                  <span className="font-black text-sm text-emerald-400">VS</span>

                  <div className="flex items-center gap-3">
                    <span className="font-extrabold text-white text-base">{match.team2.name}</span>
                    <img src={match.team2.logo} alt={match.team2.name} className="w-12 h-12 rounded-full object-cover border border-slate-700" />
                  </div>
                </div>

                {/* Countdown Timer Widget */}
                <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 text-center space-y-1">
                  <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider flex items-center justify-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-emerald-400" /> Match Starts In
                  </span>
                  <div className="flex justify-center gap-4 font-mono font-bold text-white text-base">
                    <div><span className="text-emerald-400">{countdown.days}</span>d</div>
                    <div><span className="text-emerald-400">{countdown.hours}</span>h</div>
                    <div><span className="text-emerald-400">{countdown.minutes}</span>m</div>
                    <div><span className="text-emerald-400">{countdown.seconds}</span>s</div>
                  </div>
                </div>

                {/* Footer Details */}
                <div className="flex flex-col sm:flex-row sm:items-center justify-between text-xs text-slate-400 gap-2 pt-2 border-t border-slate-800">
                  <span className="flex items-center gap-1.5"><Calendar className="w-3.5 h-3.5 text-emerald-400" /> {formatDate(match.startTime)}</span>
                  <span className="flex items-center gap-1.5"><MapPin className="w-3.5 h-3.5 text-slate-500" /> {match.venue.name}, {match.venue.city}</span>
                </div>
              </motion.div>
            );
          })}
        </div>
      )}
    </div>
  );
};

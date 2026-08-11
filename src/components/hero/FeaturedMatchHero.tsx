import React from 'react';
import { Match } from '../../types/cricket';
import { Link } from 'react-router-dom';
import { Flame, MapPin, Zap, ArrowRight, ShieldCheck } from 'lucide-react';
import { motion } from 'framer-motion';

interface FeaturedMatchHeroProps {
  match: Match;
}

export const FeaturedMatchHero: React.FC<FeaturedMatchHeroProps> = ({ match }) => {
  if (!match) return null;

  return (
    <div className="relative rounded-3xl overflow-hidden border border-emerald-500/30 bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-950/60 p-6 sm:p-8 shadow-2xl glow-emerald">
      {/* Background Graphic Accents */}
      <div className="absolute -right-20 -top-20 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -left-20 -bottom-20 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative z-10 space-y-6">
        {/* Header Ribbon */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <span className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-500/20 text-rose-400 border border-rose-500/30 text-xs font-bold uppercase tracking-wider animate-pulse">
              <Flame className="w-4 h-4" /> FEATURED LIVE MATCH
            </span>
            <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest px-2.5 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/20">
              {match.format}
            </span>
          </div>
          <span className="text-xs font-medium text-slate-400 flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5 text-emerald-400" /> {match.venue.name}, {match.venue.city}
          </span>
        </div>

        <div className="text-sm font-semibold text-slate-300">{match.tournament}</div>

        {/* Big Teams Score Grid */}
        <div className="grid grid-cols-1 md:grid-cols-7 gap-6 items-center py-2">
          {/* Team 1 */}
          <div className="md:col-span-3 flex items-center gap-4 bg-slate-800/40 p-4 rounded-2xl border border-slate-750">
            <img src={match.team1.logo} alt={match.team1.name} className="w-14 h-14 rounded-full object-cover border-2 border-emerald-500/40 shrink-0" />
            <div className="min-w-0">
              <h3 className="font-extrabold text-xl text-white truncate">{match.team1.name}</h3>
              <div className="text-2xl font-black text-white font-mono mt-0.5">
                {match.team1.scoreString || `${match.team1.runs}/${match.team1.wickets}`}
              </div>
              {match.team1.overs && <span className="text-xs text-slate-400 font-mono">({match.team1.overs} overs)</span>}
            </div>
          </div>

          {/* VS Divider */}
          <div className="md:col-span-1 text-center font-black text-2xl text-emerald-400 tracking-wider">
            VS
          </div>

          {/* Team 2 */}
          <div className="md:col-span-3 flex items-center justify-between gap-4 bg-slate-800/40 p-4 rounded-2xl border border-slate-750">
            <div className="min-w-0">
              <h3 className="font-extrabold text-xl text-white truncate">{match.team2.name}</h3>
              <div className="text-2xl font-black text-emerald-400 font-mono mt-0.5">
                {match.team2.scoreString || `${match.team2.runs}/${match.team2.wickets}`}
              </div>
              {match.team2.overs && <span className="text-xs text-slate-400 font-mono">({match.team2.overs} overs)</span>}
            </div>
            <img src={match.team2.logo} alt={match.team2.name} className="w-14 h-14 rounded-full object-cover border-2 border-emerald-500/40 shrink-0" />
          </div>
        </div>

        {/* Live Context & Latest Ball Ticker */}
        {match.recentBalls && match.recentBalls.length > 0 && (
          <div className="p-3.5 rounded-xl bg-slate-900/80 border border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2 text-slate-300">
              <Zap className="w-4 h-4 text-emerald-400 shrink-0" />
              <span className="font-bold text-white font-mono">
                {match.recentBalls[0].overNumber - 1}.{match.recentBalls[0].ballNumber}:
              </span>
              <span className="line-clamp-1">{match.recentBalls[0].commentary}</span>
            </div>
            <div className="flex items-center gap-4 font-mono font-bold text-slate-300 shrink-0">
              {match.crr && <span>CRR: <span className="text-emerald-400">{match.crr}</span></span>}
              {match.rrr && <span>RRR: <span className="text-amber-400">{match.rrr}</span></span>}
            </div>
          </div>
        )}

        {/* Bottom CTA Button */}
        <div className="flex items-center justify-between pt-2">
          <span className="text-xs text-slate-400 font-medium hidden sm:inline flex items-center gap-1">
            <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" /> Real-time commentary & win probability chart active
          </span>
          <Link
            to={`/live?matchId=${match.id}`}
            className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-emerald-500 hover:from-emerald-500 hover:to-emerald-400 text-slate-950 font-extrabold text-sm flex items-center justify-center gap-2 shadow-lg shadow-emerald-600/30 transition-all hover:scale-105"
          >
            Watch Ball-by-Ball & Scorecard
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
};

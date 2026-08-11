import React from 'react';
import { Match } from '../../types/cricket';
import { useFavorites } from '../../context/FavoritesContext';
import { Link } from 'react-router-dom';
import { Heart, Flame, Calendar, MapPin, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

interface MatchCardProps {
  match: Match;
  featured?: boolean;
}

export const MatchCard: React.FC<MatchCardProps> = ({ match, featured = false }) => {
  const { isFavoriteMatch, toggleFavoriteMatch } = useFavorites();
  const isFav = isFavoriteMatch(match.id);

  const getStatusBadge = () => {
    switch (match.status) {
      case 'LIVE':
        return (
          <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-rose-500/20 text-rose-400 border border-rose-500/30 text-xs font-bold uppercase tracking-wider animate-pulse">
            <Flame className="w-3.5 h-3.5" /> LIVE
          </span>
        );
      case 'UPCOMING':
        return (
          <span className="flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-blue-500/20 text-blue-400 border border-blue-500/30 text-xs font-bold uppercase tracking-wider">
            <Calendar className="w-3.5 h-3.5" /> UPCOMING
          </span>
        );
      case 'COMPLETED':
        return (
          <span className="px-2.5 py-1 rounded-full bg-slate-800 text-slate-400 border border-slate-700 text-xs font-bold uppercase tracking-wider">
            RESULT
          </span>
        );
    }
  };

  return (
    <motion.div
      whileHover={{ y: -3 }}
      transition={{ duration: 0.2 }}
      className={`glass-card rounded-2xl p-5 relative overflow-hidden transition-all duration-200 border ${
        featured
          ? 'border-emerald-500/40 bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-950/40 glow-emerald'
          : 'border-slate-800 hover:border-emerald-500/30 hover:shadow-xl hover:shadow-emerald-950/20'
      }`}
    >
      {/* Top Bar: Tournament & Status */}
      <div className="flex items-center justify-between gap-2 mb-4">
        <div className="flex items-center gap-2 min-w-0">
          <span className="px-2 py-0.5 rounded text-[10px] font-extrabold uppercase bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            {match.format}
          </span>
          <span className="text-xs font-medium text-slate-400 truncate">{match.tournament}</span>
        </div>
        <div className="flex items-center gap-2 shrink-0">
          {getStatusBadge()}
          <button
            onClick={(e) => {
              e.preventDefault();
              toggleFavoriteMatch(match.id);
            }}
            className={`p-1.5 rounded-lg transition-colors ${
              isFav ? 'text-rose-500 bg-rose-500/10' : 'text-slate-500 hover:text-slate-300'
            }`}
            title={isFav ? 'Remove from favorites' : 'Add to favorites'}
          >
            <Heart className={`w-4 h-4 ${isFav ? 'fill-rose-500' : ''}`} />
          </button>
        </div>
      </div>

      {/* Teams Score Area */}
      <div className="space-y-3.5 my-2">
        {/* Team 1 */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <img
              src={match.team1.logo}
              alt={match.team1.name}
              className="w-9 h-9 rounded-full object-cover border border-slate-700 bg-slate-800 shrink-0"
            />
            <span className="font-bold text-white text-base truncate">{match.team1.name}</span>
          </div>
          <div className="text-right shrink-0">
            <span className="font-extrabold text-lg text-white font-mono">
              {match.team1.scoreString || (match.team1.runs !== undefined ? `${match.team1.runs}/${match.team1.wickets}` : '-')}
            </span>
            {match.team1.overs !== undefined && !match.team1.scoreString?.includes('(') && (
              <span className="text-xs text-slate-400 block font-mono">({match.team1.overs} ov)</span>
            )}
          </div>
        </div>

        {/* Team 2 */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <img
              src={match.team2.logo}
              alt={match.team2.name}
              className="w-9 h-9 rounded-full object-cover border border-slate-700 bg-slate-800 shrink-0"
            />
            <span className="font-bold text-white text-base truncate">{match.team2.name}</span>
          </div>
          <div className="text-right shrink-0">
            <span className="font-extrabold text-lg text-white font-mono">
              {match.team2.scoreString || (match.team2.runs !== undefined ? `${match.team2.runs}/${match.team2.wickets}` : '-')}
            </span>
            {match.team2.overs !== undefined && !match.team2.scoreString?.includes('(') && (
              <span className="text-xs text-slate-400 block font-mono">({match.team2.overs} ov)</span>
            )}
          </div>
        </div>
      </div>

      {/* Run Rate & Match Context Metrics */}
      {match.status === 'LIVE' && (
        <div className="mt-3 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs text-slate-300 font-mono">
          <div className="flex items-center gap-3">
            {match.crr !== undefined && (
              <div>
                CRR: <span className="font-bold text-emerald-400">{match.crr}</span>
              </div>
            )}
            {match.rrr !== undefined && (
              <div>
                RRR: <span className="font-bold text-amber-400">{match.rrr}</span>
              </div>
            )}
          </div>
          {match.target && <div className="text-slate-400">Target: <span className="text-white font-bold">{match.target}</span></div>}
        </div>
      )}

      {/* Result or Venue Footer */}
      <div className="mt-3 pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs">
        {match.resultText ? (
          <span className="font-semibold text-emerald-400 truncate max-w-[80%]">{match.resultText}</span>
        ) : (
          <span className="text-slate-400 flex items-center gap-1 truncate max-w-[75%]">
            <MapPin className="w-3.5 h-3.5 text-slate-500 shrink-0" />
            {match.venue.name}, {match.venue.city}
          </span>
        )}

        <Link
          to={match.status === 'LIVE' ? `/live?matchId=${match.id}` : match.status === 'COMPLETED' ? `/results` : `/fixtures`}
          className="font-bold text-emerald-400 hover:text-emerald-300 flex items-center gap-1 group/btn shrink-0"
        >
          {match.status === 'LIVE' ? 'Live Score' : 'Details'}
          <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-1 transition-transform" />
        </Link>
      </div>
    </motion.div>
  );
};

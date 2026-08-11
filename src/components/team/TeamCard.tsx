import React from 'react';
import { Team } from '../../types/cricket';
import { useFavorites } from '../../context/FavoritesContext';
import { Link } from 'react-router-dom';
import { Heart, Trophy, Users, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

interface TeamCardProps {
  team: Team;
}

export const TeamCard: React.FC<TeamCardProps> = ({ team }) => {
  const { isFavoriteTeam, toggleFavoriteTeam } = useFavorites();
  const isFav = isFavoriteTeam(team.id);

  return (
    <motion.div
      whileHover={{ y: -3 }}
      className="glass-card rounded-2xl p-5 border border-slate-800 hover:border-emerald-500/40 transition-all flex flex-col justify-between"
    >
      <div>
        <div className="flex items-start justify-between gap-3">
          <div className="flex items-center gap-3">
            <img src={team.logo} alt={team.name} className="w-12 h-12 rounded-full object-cover border-2 border-emerald-500/40 shrink-0" />
            <div>
              <h3 className="font-extrabold text-white text-lg leading-tight">{team.name}</h3>
              <span className="text-xs text-slate-400">Coach: {team.coach}</span>
            </div>
          </div>
          <button
            onClick={() => toggleFavoriteTeam(team.id)}
            className={`p-1.5 rounded-lg transition-colors ${
              isFav ? 'text-rose-500 bg-rose-500/10' : 'text-slate-500 hover:text-slate-300'
            }`}
            title={isFav ? 'Remove from favorites' : 'Add to favorites'}
          >
            <Heart className={`w-4 h-4 ${isFav ? 'fill-rose-500' : ''}`} />
          </button>
        </div>

        {/* ICC Rankings Badge Row */}
        <div className="grid grid-cols-3 gap-2 mt-4 pt-3 border-t border-slate-800 text-center font-mono text-xs">
          <div className="p-2 rounded-xl bg-slate-900/60 border border-slate-800">
            <span className="text-[10px] text-slate-400 block uppercase font-sans">T20 Rank</span>
            <span className="text-sm font-black text-emerald-400">#{team.rankings.t20}</span>
          </div>
          <div className="p-2 rounded-xl bg-slate-900/60 border border-slate-800">
            <span className="text-[10px] text-slate-400 block uppercase font-sans">ODI Rank</span>
            <span className="text-sm font-black text-amber-400">#{team.rankings.odi}</span>
          </div>
          <div className="p-2 rounded-xl bg-slate-900/60 border border-slate-800">
            <span className="text-[10px] text-slate-400 block uppercase font-sans">Test Rank</span>
            <span className="text-sm font-black text-white">#{team.rankings.test}</span>
          </div>
        </div>
      </div>

      <Link
        to={`/teams/${team.id}`}
        className="mt-4 w-full py-2.5 rounded-xl bg-slate-800 hover:bg-emerald-600 hover:text-slate-950 text-slate-200 font-bold text-xs flex items-center justify-center gap-1.5 transition-all group"
      >
        View Squad & Fixtures
        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
      </Link>
    </motion.div>
  );
};

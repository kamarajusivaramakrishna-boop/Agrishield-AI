import React from 'react';
import { Player } from '../../types/cricket';
import { Link } from 'react-router-dom';
import { User, Award, ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';

interface PlayerCardProps {
  player: Player;
}

export const PlayerCard: React.FC<PlayerCardProps> = ({ player }) => {
  return (
    <motion.div
      whileHover={{ y: -3 }}
      className="glass-card rounded-2xl p-5 border border-slate-800 hover:border-emerald-500/40 transition-all flex flex-col justify-between"
    >
      <div className="flex items-start gap-4">
        <img
          src={player.avatar}
          alt={player.name}
          className="w-16 h-16 rounded-2xl object-cover border-2 border-emerald-500/40 bg-slate-800 shrink-0"
        />
        <div className="min-w-0 flex-1">
          <span className="text-[10px] font-extrabold uppercase px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            {player.role}
          </span>
          <h3 className="font-bold text-white text-base mt-1 truncate">{player.name}</h3>
          <p className="text-xs text-slate-400">{player.country} • Age {player.age}</p>
        </div>
      </div>

      {/* Quick Stats Grid */}
      <div className="grid grid-cols-3 gap-2 mt-4 pt-3 border-t border-slate-800 text-center font-mono">
        <div className="p-2 rounded-xl bg-slate-900/60 border border-slate-800">
          <span className="text-[10px] text-slate-400 block uppercase font-sans">T20 Runs</span>
          <span className="text-sm font-extrabold text-white">{player.stats.t20.runs}</span>
        </div>
        <div className="p-2 rounded-xl bg-slate-900/60 border border-slate-800">
          <span className="text-[10px] text-slate-400 block uppercase font-sans">Avg</span>
          <span className="text-sm font-extrabold text-emerald-400">{player.stats.t20.battingAvg}</span>
        </div>
        <div className="p-2 rounded-xl bg-slate-900/60 border border-slate-800">
          <span className="text-[10px] text-slate-400 block uppercase font-sans">SR</span>
          <span className="text-sm font-extrabold text-amber-400">{player.stats.t20.strikeRate}</span>
        </div>
      </div>

      <Link
        to={`/players/${player.id}`}
        className="mt-4 w-full py-2 rounded-xl bg-slate-800 hover:bg-emerald-600 hover:text-slate-950 text-slate-200 font-bold text-xs flex items-center justify-center gap-1.5 transition-all group"
      >
        Full Career Profile
        <ArrowRight className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform" />
      </Link>
    </motion.div>
  );
};

import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { CricketApiService } from '../services/cricketApi';
import { Player } from '../types/cricket';
import { User, Award, Activity, ArrowLeft, Shield } from 'lucide-react';

export const PlayerDetailPage: React.FC = () => {
  const { playerId } = useParams<{ playerId: string }>();
  const [player, setPlayer] = useState<Player | null>(null);
  const [formatTab, setFormatTab] = useState<'t20' | 'odi' | 'test'>('t20');
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (playerId) {
      CricketApiService.getPlayerById(playerId).then((res) => {
        setPlayer(res);
        setLoading(false);
      });
    }
  }, [playerId]);

  if (loading) {
    return <div className="max-w-7xl mx-auto px-4 py-12 text-center text-slate-400">Loading player bio & statistics...</div>;
  }

  if (!player) {
    return <div className="max-w-7xl mx-auto px-4 py-12 text-center text-white">Player profile not found.</div>;
  }

  const currentFormatStats = player.stats[formatTab];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <Link to="/players" className="inline-flex items-center gap-2 text-xs font-bold text-emerald-400 hover:underline">
        <ArrowLeft className="w-4 h-4" /> Back to Players Directory
      </Link>

      {/* Header Profile Hero */}
      <div className="glass-card rounded-3xl p-6 sm:p-8 border border-emerald-500/30 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-6">
          <img src={player.avatar} alt={player.name} className="w-24 h-24 rounded-2xl object-cover border-4 border-emerald-500/40 shadow-xl shrink-0" />
          <div>
            <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-400">{player.role} • {player.country}</span>
            <h1 className="text-3xl font-extrabold text-white mt-1">{player.name}</h1>
            <p className="text-xs text-slate-400 mt-1">Batting Style: <strong className="text-white">{player.battingStyle}</strong> {player.bowlingStyle && `• Bowling: ${player.bowlingStyle}`}</p>
          </div>
        </div>
      </div>

      <p className="text-sm text-slate-300 leading-relaxed max-w-4xl">{player.bio}</p>

      {/* Format Selector Tabs */}
      <div className="space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <h2 className="text-xl font-extrabold text-white flex items-center gap-2">
            <Award className="w-5 h-5 text-amber-400" /> International Career Statistics
          </h2>

          <div className="flex rounded-xl bg-slate-900 p-1 border border-slate-800 text-xs font-semibold">
            {(['t20', 'odi', 'test'] as const).map((fmt) => (
              <button
                key={fmt}
                onClick={() => setFormatTab(fmt)}
                className={`px-4 py-1.5 rounded-lg uppercase transition-all ${
                  formatTab === fmt ? 'bg-emerald-600 text-white font-bold' : 'text-slate-400 hover:text-white'
                }`}
              >
                {fmt}
              </button>
            ))}
          </div>
        </div>

        {/* Stats Table Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-4 font-mono">
          <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 text-center">
            <span className="text-[10px] text-slate-400 block font-sans uppercase font-bold">Matches</span>
            <span className="text-xl font-extrabold text-white">{currentFormatStats.matches}</span>
          </div>
          <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 text-center">
            <span className="text-[10px] text-slate-400 block font-sans uppercase font-bold">Total Runs</span>
            <span className="text-xl font-extrabold text-emerald-400">{currentFormatStats.runs}</span>
          </div>
          <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 text-center">
            <span className="text-[10px] text-slate-400 block font-sans uppercase font-bold">Highest Score</span>
            <span className="text-xl font-extrabold text-amber-400">{currentFormatStats.highestScore}</span>
          </div>
          <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 text-center">
            <span className="text-[10px] text-slate-400 block font-sans uppercase font-bold">Batting Avg</span>
            <span className="text-xl font-extrabold text-white">{currentFormatStats.battingAvg}</span>
          </div>
          <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 text-center">
            <span className="text-[10px] text-slate-400 block font-sans uppercase font-bold">Strike Rate</span>
            <span className="text-xl font-extrabold text-purple-400">{currentFormatStats.strikeRate}</span>
          </div>
          <div className="p-4 rounded-2xl bg-slate-900/60 border border-slate-800 text-center">
            <span className="text-[10px] text-slate-400 block font-sans uppercase font-bold">100s / 50s</span>
            <span className="text-xl font-extrabold text-rose-400">{currentFormatStats.hundreds} / {currentFormatStats.fifties}</span>
          </div>
        </div>
      </div>

      {/* Recent Innings Log */}
      <div className="glass-card rounded-2xl p-6 border border-slate-800 space-y-4">
        <h3 className="text-base font-bold text-white flex items-center gap-2">
          <Activity className="w-5 h-5 text-emerald-400" /> Recent Match Performance
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-3 font-mono">
          {player.recentInnings.map((inn, i) => (
            <div key={i} className="p-3.5 rounded-xl bg-slate-800/50 border border-slate-750 flex items-center justify-between">
              <div>
                <span className="text-xs font-bold text-white block font-sans">vs {inn.opponent}</span>
                <span className="text-[10px] text-slate-400 font-sans">{inn.date}</span>
              </div>
              <div className="text-right">
                <span className="text-base font-extrabold text-emerald-400">{inn.runs}</span>
                <span className="text-xs text-slate-400 block">({inn.balls}b)</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

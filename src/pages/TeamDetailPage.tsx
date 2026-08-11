import React, { useEffect, useState } from 'react';
import { useParams, Link } from 'react-router-dom';
import { CricketApiService } from '../services/cricketApi';
import { Team } from '../types/cricket';
import { Trophy, ShieldCheck, UserCheck, ArrowLeft } from 'lucide-react';

export const TeamDetailPage: React.FC = () => {
  const { teamId } = useParams<{ teamId: string }>();
  const [team, setTeam] = useState<Team | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (teamId) {
      CricketApiService.getTeamById(teamId).then((res) => {
        setTeam(res);
        setLoading(false);
      });
    }
  }, [teamId]);

  if (loading) {
    return <div className="max-w-7xl mx-auto px-4 py-12 text-center text-slate-400">Loading team profile...</div>;
  }

  if (!team) {
    return <div className="max-w-7xl mx-auto px-4 py-12 text-center text-white">Team not found.</div>;
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <Link to="/teams" className="inline-flex items-center gap-2 text-xs font-bold text-emerald-400 hover:underline">
        <ArrowLeft className="w-4 h-4" /> Back to Teams Directory
      </Link>

      {/* Header Banner */}
      <div className="glass-card rounded-3xl p-6 sm:p-8 border border-emerald-500/30 flex flex-col md:flex-row items-center justify-between gap-6">
        <div className="flex items-center gap-6">
          <img src={team.logo} alt={team.name} className="w-24 h-24 rounded-full object-cover border-4 border-emerald-500/40 shadow-xl" />
          <div>
            <span className="text-xs font-extrabold uppercase tracking-widest text-emerald-400">{team.country}</span>
            <h1 className="text-3xl font-extrabold text-white mt-1">{team.name}</h1>
            <p className="text-sm text-slate-400 mt-1">Head Coach: <strong className="text-white">{team.coach}</strong> • Captain: <strong className="text-white">{team.captain}</strong></p>
          </div>
        </div>

        {/* ICC Rankings Badge Box */}
        <div className="grid grid-cols-3 gap-3 text-center font-mono bg-slate-900/80 p-4 rounded-2xl border border-slate-800 shrink-0 w-full md:w-auto">
          <div>
            <span className="text-[10px] text-slate-400 block font-sans uppercase">T20 Rank</span>
            <span className="text-xl font-extrabold text-emerald-400">#{team.rankings.t20}</span>
          </div>
          <div>
            <span className="text-[10px] text-slate-400 block font-sans uppercase">ODI Rank</span>
            <span className="text-xl font-extrabold text-amber-400">#{team.rankings.odi}</span>
          </div>
          <div>
            <span className="text-[10px] text-slate-400 block font-sans uppercase">Test Rank</span>
            <span className="text-xl font-extrabold text-white">#{team.rankings.test}</span>
          </div>
        </div>
      </div>

      <p className="text-sm text-slate-300 leading-relaxed max-w-4xl">{team.description}</p>

      {/* Squad List Section */}
      <div className="space-y-4">
        <h2 className="text-xl font-extrabold text-white tracking-tight flex items-center gap-2">
          <UserCheck className="w-5 h-5 text-emerald-400" /> Squad List
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {team.squad.map((player) => (
            <Link
              key={player.playerId}
              to={`/players/${player.playerId}`}
              className="p-4 rounded-2xl bg-slate-900/60 hover:bg-slate-800 border border-slate-800 transition-colors flex items-center justify-between group"
            >
              <div className="flex items-center gap-3">
                <img src={player.avatar} alt={player.name} className="w-10 h-10 rounded-full object-cover border border-slate-700" />
                <div>
                  <div className="font-bold text-white text-sm group-hover:text-emerald-400 transition-colors flex items-center gap-1.5">
                    {player.name}
                    {player.isCaptain && <span className="text-[10px] font-extrabold px-1.5 py-0.2 rounded bg-amber-500/20 text-amber-400 border border-amber-500/30">C</span>}
                  </div>
                  <div className="text-xs text-slate-400">{player.role}</div>
                </div>
              </div>
              <span className="text-xs font-bold text-emerald-400 group-hover:translate-x-1 transition-transform">Stats →</span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
};

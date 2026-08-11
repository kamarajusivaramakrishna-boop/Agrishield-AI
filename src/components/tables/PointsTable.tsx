import React, { useState } from 'react';
import { PointsTableEntry } from '../../types/cricket';
import { formatNRR } from '../../utils/formatters';
import { Trophy, CheckCircle, Flame } from 'lucide-react';
import { Link } from 'react-router-dom';

interface PointsTableProps {
  iplEntries: PointsTableEntry[];
  t20wcEntries: PointsTableEntry[];
}

export const PointsTableWidget: React.FC<PointsTableProps> = ({ iplEntries, t20wcEntries }) => {
  const [activeTab, setActiveTab] = useState<'IPL' | 'T20WC'>('IPL');

  const entries = activeTab === 'IPL' ? iplEntries : t20wcEntries;

  return (
    <div className="glass-card rounded-2xl p-5 border border-slate-800 space-y-4">
      {/* Header & Tournament Selector */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 border-b border-slate-800 pb-3">
        <h2 className="text-lg font-bold text-white flex items-center gap-2">
          <Trophy className="w-5 h-5 text-amber-400" /> Tournament Points Table
        </h2>

        <div className="flex rounded-xl bg-slate-900 p-1 border border-slate-800 text-xs font-semibold">
          <button
            onClick={() => setActiveTab('IPL')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              activeTab === 'IPL' ? 'bg-emerald-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            IPL 2026
          </button>
          <button
            onClick={() => setActiveTab('T20WC')}
            className={`px-3 py-1.5 rounded-lg transition-all ${
              activeTab === 'T20WC' ? 'bg-emerald-600 text-white shadow-md' : 'text-slate-400 hover:text-white'
            }`}
          >
            T20 World Cup
          </button>
        </div>
      </div>

      {/* Table Area */}
      <div className="overflow-x-auto">
        <table className="w-full text-left text-xs sm:text-sm">
          <thead className="bg-slate-900/60 text-slate-400 text-xs uppercase border-b border-slate-800 font-semibold">
            <tr>
              <th className="py-2.5 px-3 text-center">#</th>
              <th className="py-2.5 px-3">Team</th>
              <th className="py-2.5 px-2 text-center font-mono">P</th>
              <th className="py-2.5 px-2 text-center font-mono">W</th>
              <th className="py-2.5 px-2 text-center font-mono">L</th>
              <th className="py-2.5 px-3 text-right font-mono">NRR</th>
              <th className="py-2.5 px-3 text-right font-bold font-mono">PTS</th>
              <th className="py-2.5 px-3 text-center hidden sm:table-cell">Form</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-800/60 font-sans">
            {entries.map((entry) => (
              <tr key={entry.teamId} className="hover:bg-slate-800/40">
                <td className="py-3 px-3 text-center font-bold text-slate-400 font-mono">
                  {entry.rank <= 4 ? (
                    <span className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 text-[11px] inline-flex items-center justify-center font-bold">
                      {entry.rank}
                    </span>
                  ) : (
                    entry.rank
                  )}
                </td>
                <td className="py-3 px-3 font-semibold text-white">
                  <Link to={`/teams/${entry.teamId}`} className="flex items-center gap-2 hover:text-emerald-400 transition-colors">
                    <img src={entry.logo} alt={entry.teamName} className="w-6 h-6 rounded-full object-cover border border-slate-700" />
                    <span className="hidden sm:inline">{entry.teamName}</span>
                    <span className="sm:hidden font-mono">{entry.shortName}</span>
                  </Link>
                </td>
                <td className="py-3 px-2 text-center text-slate-300 font-mono">{entry.played}</td>
                <td className="py-3 px-2 text-center text-emerald-400 font-bold font-mono">{entry.won}</td>
                <td className="py-3 px-2 text-center text-rose-400 font-mono">{entry.lost}</td>
                <td className="py-3 px-3 text-right text-slate-300 font-mono">{formatNRR(entry.netRunRate)}</td>
                <td className="py-3 px-3 text-right font-black text-white text-base font-mono">{entry.points}</td>
                <td className="py-3 px-3 text-center hidden sm:table-cell">
                  <div className="flex items-center justify-center gap-1">
                    {entry.recentForm.map((f, i) => (
                      <span
                        key={i}
                        className={`w-4 h-4 rounded text-[9px] font-bold flex items-center justify-center ${
                          f === 'W'
                            ? 'bg-emerald-500 text-slate-950'
                            : f === 'L'
                            ? 'bg-rose-600 text-white'
                            : 'bg-slate-700 text-slate-300'
                        }`}
                      >
                        {f}
                      </span>
                    ))}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="pt-2 border-t border-slate-800 flex justify-between items-center text-xs text-slate-400">
        <span className="flex items-center gap-1.5"><CheckCircle className="w-3.5 h-3.5 text-emerald-400" /> Top 4 qualify for Playoffs</span>
        <Link to="/points-table" className="text-emerald-400 font-bold hover:underline">Full Standings →</Link>
      </div>
    </div>
  );
};

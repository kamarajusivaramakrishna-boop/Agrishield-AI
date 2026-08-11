import React from 'react';
import { InningsDetail } from '../../types/cricket';
import { User, ShieldAlert } from 'lucide-react';

interface ScorecardTableProps {
  innings: InningsDetail;
}

export const ScorecardTable: React.FC<ScorecardTableProps> = ({ innings }) => {
  return (
    <div className="space-y-6">
      {/* Batting Table */}
      <div className="glass-card rounded-2xl overflow-hidden border border-slate-800">
        <div className="bg-slate-800/80 px-4 py-3 border-b border-slate-700/80 flex items-center justify-between">
          <div className="font-bold text-white text-base flex items-center gap-2">
            <User className="w-4 h-4 text-emerald-400" /> {innings.teamName} Batting
          </div>
          <div className="text-sm font-extrabold text-emerald-400 font-mono">
            {innings.totalRuns}/{innings.wickets} <span className="text-xs font-normal text-slate-400">({innings.overs} ov)</span>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-900/60 text-slate-400 text-xs font-semibold uppercase border-b border-slate-800">
              <tr>
                <th className="py-2.5 px-4">Batter</th>
                <th className="py-2.5 px-4 text-slate-400 font-normal">Dismissal</th>
                <th className="py-2.5 px-3 text-right">R</th>
                <th className="py-2.5 px-3 text-right">B</th>
                <th className="py-2.5 px-3 text-right">4s</th>
                <th className="py-2.5 px-3 text-right">6s</th>
                <th className="py-2.5 px-4 text-right">SR</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-sans">
              {innings.battingScorecard.map((b) => (
                <tr key={b.id} className={`hover:bg-slate-800/40 ${b.isOnStrike ? 'bg-emerald-950/20' : ''}`}>
                  <td className="py-3 px-4 font-semibold text-white flex items-center gap-2">
                    {b.name}
                    {b.isOnStrike && <span className="text-[10px] font-bold px-1.5 py-0.5 rounded bg-emerald-500 text-slate-950">*</span>}
                  </td>
                  <td className="py-3 px-4 text-xs text-slate-400">{b.dismissal || (b.isOut ? 'out' : 'not out')}</td>
                  <td className="py-3 px-3 font-bold text-right text-white font-mono">{b.runs}</td>
                  <td className="py-3 px-3 text-right text-slate-400 font-mono">{b.balls}</td>
                  <td className="py-3 px-3 text-right text-slate-300 font-mono">{b.fours}</td>
                  <td className="py-3 px-3 text-right text-slate-300 font-mono">{b.sixes}</td>
                  <td className="py-3 px-4 text-right text-slate-300 font-mono">{b.strikeRate.toFixed(1)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Extras & Total Summary */}
        <div className="bg-slate-900/80 px-4 py-2.5 border-t border-slate-800 flex justify-between text-xs text-slate-400">
          <div>
            Extras: <span className="text-white font-semibold">{innings.extras.total}</span> (w {innings.extras.wides}, nb {innings.extras.noBalls}, b {innings.extras.byes}, lb {innings.extras.legByes})
          </div>
          <div>
            Total Runs: <span className="text-emerald-400 font-bold">{innings.totalRuns}</span> ({innings.wickets} wkts, {innings.overs} Ov)
          </div>
        </div>
      </div>

      {/* Bowling Table */}
      <div className="glass-card rounded-2xl overflow-hidden border border-slate-800">
        <div className="bg-slate-800/80 px-4 py-3 border-b border-slate-700/80 flex items-center justify-between">
          <div className="font-bold text-white text-base flex items-center gap-2">
            <ShieldAlert className="w-4 h-4 text-emerald-400" /> Bowling Scorecard
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-slate-900/60 text-slate-400 text-xs font-semibold uppercase border-b border-slate-800">
              <tr>
                <th className="py-2.5 px-4">Bowler</th>
                <th className="py-2.5 px-3 text-right">O</th>
                <th className="py-2.5 px-3 text-right">M</th>
                <th className="py-2.5 px-3 text-right">R</th>
                <th className="py-2.5 px-3 text-right">W</th>
                <th className="py-2.5 px-4 text-right">Econ</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {innings.bowlingScorecard.map((bw) => (
                <tr key={bw.id} className={`hover:bg-slate-800/40 ${bw.isCurrent ? 'bg-emerald-950/20' : ''}`}>
                  <td className="py-3 px-4 font-semibold text-white flex items-center gap-2">
                    {bw.name}
                    {bw.isCurrent && <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping"></span>}
                  </td>
                  <td className="py-3 px-3 text-right text-slate-300 font-mono">{bw.overs}</td>
                  <td className="py-3 px-3 text-right text-slate-400 font-mono">{bw.maidens}</td>
                  <td className="py-3 px-3 text-right text-slate-300 font-mono">{bw.runs}</td>
                  <td className="py-3 px-3 font-bold text-right text-emerald-400 font-mono">{bw.wickets}</td>
                  <td className="py-3 px-4 text-right text-slate-300 font-mono">{bw.economy.toFixed(2)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

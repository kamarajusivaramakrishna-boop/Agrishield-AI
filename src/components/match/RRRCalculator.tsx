import React, { useState } from 'react';
import { Calculator, Sparkles } from 'lucide-react';

interface RRRCalculatorProps {
  initialTarget?: number;
  initialOversLeft?: number;
}

export const RRRCalculator: React.FC<RRRCalculatorProps> = ({ initialTarget = 196, initialOversLeft = 6.4 }) => {
  const [target, setTarget] = useState<number>(initialTarget);
  const [runsScored, setRunsScored] = useState<number>(131);
  const [oversLeft, setOversLeft] = useState<number>(initialOversLeft);

  const runsNeeded = Math.max(0, target - runsScored);
  const rrr = oversLeft > 0 ? (runsNeeded / oversLeft).toFixed(2) : '0.00';

  const projected6 = ((runsScored / (20 - oversLeft || 1)) * 20).toFixed(0);
  const projected8 = (runsScored + 8 * oversLeft).toFixed(0);
  const projected10 = (runsScored + 10 * oversLeft).toFixed(0);

  return (
    <div className="glass-card rounded-2xl p-6 border border-slate-800 space-y-5">
      <div className="flex items-center justify-between border-b border-slate-800 pb-3">
        <h3 className="text-base font-bold text-white flex items-center gap-2">
          <Calculator className="w-5 h-5 text-emerald-400" /> Required Run Rate (RRR) Calculator
        </h3>
        <span className="px-2.5 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-bold border border-emerald-500/20">
          Interactive Tool
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {/* Input Target */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">Target Score</label>
          <input
            type="number"
            value={target}
            onChange={(e) => setTarget(Number(e.target.value))}
            className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono font-bold focus:outline-none focus:border-emerald-500"
          />
        </div>

        {/* Input Runs Scored */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">Current Runs Scored</label>
          <input
            type="number"
            value={runsScored}
            onChange={(e) => setRunsScored(Number(e.target.value))}
            className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono font-bold focus:outline-none focus:border-emerald-500"
          />
        </div>

        {/* Input Overs Left */}
        <div>
          <label className="block text-xs font-bold uppercase tracking-wider text-slate-400 mb-1.5">Overs Remaining</label>
          <input
            type="number"
            step="0.1"
            value={oversLeft}
            onChange={(e) => setOversLeft(Number(e.target.value))}
            className="w-full bg-slate-900 border border-slate-700 rounded-xl px-3 py-2 text-white font-mono font-bold focus:outline-none focus:border-emerald-500"
          />
        </div>
      </div>

      {/* Derived Results Panel */}
      <div className="p-4 rounded-xl bg-gradient-to-r from-emerald-950/60 to-slate-900 border border-emerald-500/30 flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="text-xs text-slate-400 uppercase tracking-wider font-semibold block">Required Run Rate</span>
          <span className="text-3xl font-extrabold text-emerald-400 font-mono">{rrr} <span className="text-sm font-normal text-slate-300">runs/ov</span></span>
        </div>
        <div className="text-right">
          <span className="text-xs text-slate-400 uppercase tracking-wider font-semibold block">Need</span>
          <span className="text-2xl font-bold text-white font-mono">{runsNeeded} <span className="text-xs text-slate-400 font-normal">runs in {oversLeft} ov</span></span>
        </div>
      </div>

      {/* Projected Scores Matrix */}
      <div className="space-y-2 pt-1">
        <span className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1">
          <Sparkles className="w-3.5 h-3.5 text-amber-400" /> Projected Score Matrix
        </span>
        <div className="grid grid-cols-3 gap-3 text-center">
          <div className="p-3 rounded-xl bg-slate-800/60 border border-slate-750">
            <span className="text-[11px] text-slate-400 block font-semibold">Current CRR</span>
            <span className="text-lg font-bold text-white font-mono">{projected6}</span>
          </div>
          <div className="p-3 rounded-xl bg-slate-800/60 border border-slate-750">
            <span className="text-[11px] text-slate-400 block font-semibold">At 8.0 rpo</span>
            <span className="text-lg font-bold text-emerald-400 font-mono">{projected8}</span>
          </div>
          <div className="p-3 rounded-xl bg-slate-800/60 border border-slate-750">
            <span className="text-[11px] text-slate-400 block font-semibold">At 10.0 rpo</span>
            <span className="text-lg font-bold text-amber-400 font-mono">{projected10}</span>
          </div>
        </div>
      </div>
    </div>
  );
};

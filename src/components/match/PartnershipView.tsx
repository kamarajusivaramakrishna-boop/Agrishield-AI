import React from 'react';
import { Partnership, FallOfWicket } from '../../types/cricket';
import { Users, TrendingDown } from 'lucide-react';

interface PartnershipViewProps {
  partnerships: Partnership[];
  fallOfWickets: FallOfWicket[];
}

export const PartnershipView: React.FC<PartnershipViewProps> = ({ partnerships, fallOfWickets }) => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      {/* Partnerships */}
      <div className="glass-card rounded-2xl p-5 border border-slate-800 space-y-4">
        <h3 className="text-base font-bold text-white flex items-center gap-2 border-b border-slate-800 pb-3">
          <Users className="w-5 h-5 text-emerald-400" /> Key Partnerships
        </h3>
        <div className="space-y-3">
          {partnerships && partnerships.length > 0 ? (
            partnerships.map((p, idx) => (
              <div key={idx} className="p-3.5 rounded-xl bg-slate-800/50 border border-slate-750 flex justify-between items-center">
                <div>
                  <div className="font-semibold text-white text-sm">
                    {p.batsman1} & {p.batsman2}
                  </div>
                  <div className="text-xs text-slate-400 mt-0.5">{p.balls} balls faced</div>
                </div>
                <div className="text-right">
                  <span className="font-extrabold text-base text-emerald-400 font-mono">{p.runs}</span>
                  <span className="text-xs text-slate-400 block font-mono">runs</span>
                </div>
              </div>
            ))
          ) : (
            <div className="text-sm text-slate-400 py-4 text-center">No detailed partnership data available.</div>
          )}
        </div>
      </div>

      {/* Fall of Wickets */}
      <div className="glass-card rounded-2xl p-5 border border-slate-800 space-y-4">
        <h3 className="text-base font-bold text-white flex items-center gap-2 border-b border-slate-800 pb-3">
          <TrendingDown className="w-5 h-5 text-rose-400" /> Fall of Wickets
        </h3>
        <div className="space-y-2.5">
          {fallOfWickets && fallOfWickets.length > 0 ? (
            fallOfWickets.map((fow) => (
              <div key={fow.wicketNumber} className="p-3 rounded-xl bg-slate-800/50 border border-slate-750 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="w-6 h-6 rounded-full bg-rose-500/20 text-rose-400 text-xs font-bold flex items-center justify-center border border-rose-500/30">
                    {fow.wicketNumber}
                  </span>
                  <div>
                    <span className="font-semibold text-white text-sm">{fow.batsmanName}</span>
                    <span className="text-xs text-slate-400 block font-mono">at {fow.over} ov</span>
                  </div>
                </div>
                <div className="font-extrabold text-white text-sm font-mono">{fow.score}</div>
              </div>
            ))
          ) : (
            <div className="text-sm text-slate-400 py-4 text-center">No wickets fallen in this innings.</div>
          )}
        </div>
      </div>
    </div>
  );
};

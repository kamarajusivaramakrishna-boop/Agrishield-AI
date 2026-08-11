import React from 'react';
import { WinProbability } from '../../types/cricket';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';
import { Activity } from 'lucide-react';

interface WinProbabilityGraphProps {
  data: WinProbability;
}

export const WinProbabilityGraph: React.FC<WinProbabilityGraphProps> = ({ data }) => {
  if (!data || !data.overHistory) return null;

  return (
    <div className="glass-card rounded-2xl p-6 border border-slate-800 space-y-4">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <Activity className="w-5 h-5 text-emerald-400" /> Win Probability Graph
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">Real-time win chance based on current run rate & wickets</p>
        </div>

        <div className="flex items-center gap-6">
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-emerald-500"></span>
            <span className="text-xs font-semibold text-white">
              {data.team2Name}: <span className="text-emerald-400 font-mono font-bold">{data.team2Percent}%</span>
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="w-3 h-3 rounded-full bg-amber-500"></span>
            <span className="text-xs font-semibold text-white">
              {data.team1Name}: <span className="text-amber-400 font-mono font-bold">{data.team1Percent}%</span>
            </span>
          </div>
        </div>
      </div>

      <div className="h-64 w-full pt-2">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={data.overHistory} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
            <defs>
              <linearGradient id="colorTeam2" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#10b981" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#10b981" stopOpacity={0.0} />
              </linearGradient>
              <linearGradient id="colorTeam1" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.4} />
                <stop offset="95%" stopColor="#f59e0b" stopOpacity={0.0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#334155" opacity={0.5} />
            <XAxis dataKey="over" stroke="#94a3b8" tickLine={false} tickFormatter={(val) => `Ov ${val}`} />
            <YAxis stroke="#94a3b8" domain={[0, 100]} tickFormatter={(val) => `${val}%`} />
            <Tooltip
              contentStyle={{ backgroundColor: '#0f172a', borderColor: '#334155', borderRadius: '12px', color: '#fff' }}
              formatter={(value: any, name: any) => [`${value}%`, name === 'team2Prob' ? data.team2Name : data.team1Name]}
              labelFormatter={(label) => `After Over ${label}`}
            />
            <Area type="monotone" dataKey="team2Prob" stroke="#10b981" strokeWidth={3} fillOpacity={1} fill="url(#colorTeam2)" />
            <Area type="monotone" dataKey="team1Prob" stroke="#f59e0b" strokeWidth={3} fillOpacity={1} fill="url(#colorTeam1)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

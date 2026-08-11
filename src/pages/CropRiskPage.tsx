import React from 'react';
import { useAgri } from '../context/AgriContext';
import { INITIAL_DISEASE_RISKS } from '../data/mockData';
import { ShieldAlert, Info, AlertTriangle, CloudSun, CheckCircle2 } from 'lucide-react';

export const CropRiskPage: React.FC = () => {
  const { weather, t } = useAgri();

  return (
    <div className="space-y-8 pb-12">
      
      {/* Header */}
      <div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold mb-2">
          <ShieldAlert className="w-3.5 h-3.5 text-amber-400" />
          ENVIRONMENTAL EPIDEMIOLOGY MONITOR
        </div>
        <h1 className="text-2xl sm:text-4xl font-black text-white">Crop Risk Monitor</h1>
        <p className="text-xs sm:text-sm text-slate-300 mt-1">
          Predictive disease and pest outbreak risks calculated from microclimate humidity, temperature, and crop susceptibility signals.
        </p>
      </div>

      {/* Weather Signals Context Banner */}
      <div className="p-4 rounded-2xl bg-emerald-950/40 border border-emerald-800/40 flex flex-wrap items-center justify-between gap-4 text-xs">
        <div className="flex items-center gap-2 text-emerald-300 font-bold">
          <CloudSun className="w-4 h-4 text-amber-400" />
          <span>Active Microclimate Signals ({weather.locationName}):</span>
        </div>
        <div className="flex flex-wrap gap-4 text-slate-300 font-medium">
          <span>Temp: <strong className="text-white">{weather.temperature}°C</strong></span>
          <span>Humidity: <strong className="text-emerald-300">{weather.humidity}%</strong></span>
          <span>Rain Prob: <strong className="text-blue-300">{weather.rainProbability}%</strong></span>
          <span>Wind: <strong className="text-amber-300">{weather.windSpeed} km/h</strong></span>
        </div>
      </div>

      {/* Disease Risk Matrix Table */}
      <div className="glass-card p-6 rounded-3xl border border-emerald-800/40 space-y-6">
        <h3 className="text-base font-extrabold text-white">Active Crop Threat Matrix</h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs text-slate-300">
            <thead className="bg-[#092214] text-emerald-400 uppercase text-[10px] font-extrabold tracking-wider border-b border-emerald-800/50">
              <tr>
                <th className="px-4 py-3">Threat / Risk Category</th>
                <th className="px-4 py-3">Risk Level</th>
                <th className="px-4 py-3">Threat Score</th>
                <th className="px-4 py-3">Contributing Environmental Reason</th>
                <th className="px-4 py-3">Vulnerable Crops</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-emerald-900/40">
              {INITIAL_DISEASE_RISKS.map((item) => (
                <tr key={item.id} className="hover:bg-emerald-950/30 transition-colors">
                  <td className="px-4 py-4 font-extrabold text-white">{item.riskType}</td>
                  
                  <td className="px-4 py-4">
                    <span
                      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full font-bold uppercase text-[10px] ${
                        item.level === 'high'
                          ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                          : item.level === 'moderate'
                          ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                          : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                      }`}
                    >
                      {item.level}
                    </span>
                  </td>

                  <td className="px-4 py-4 w-40">
                    <div className="flex items-center gap-2">
                      <div className="flex-1 h-2 rounded-full bg-slate-800 overflow-hidden">
                        <div
                          className={`h-full rounded-full ${
                            item.score > 70 ? 'bg-rose-400' : item.score > 40 ? 'bg-amber-400' : 'bg-emerald-400'
                          }`}
                          style={{ width: `${item.score}%` }}
                        />
                      </div>
                      <span className="font-bold text-white text-[11px]">{item.score}%</span>
                    </div>
                  </td>

                  <td className="px-4 py-4 text-slate-300 max-w-xs leading-relaxed">
                    {item.reason}
                  </td>

                  <td className="px-4 py-4">
                    <div className="flex flex-wrap gap-1">
                      {item.affectedCrops.map((c, i) => (
                        <span key={i} className="px-2 py-0.5 rounded bg-emerald-950 text-emerald-300 border border-emerald-800/40 text-[10px]">
                          {c}
                        </span>
                      ))}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Disclaimer */}
        <div className="p-3 rounded-xl bg-slate-900/60 border border-emerald-900/50 flex items-center gap-2.5 text-xs text-slate-400">
          <Info className="w-4 h-4 text-emerald-400 shrink-0" />
          <span>
            <strong>Note:</strong> Risk assessments are statistical estimates based on regional weather models, not guaranteed predictions. Regular field inspections are recommended.
          </span>
        </div>
      </div>

    </div>
  );
};

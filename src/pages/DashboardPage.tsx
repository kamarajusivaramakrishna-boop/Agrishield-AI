import React from 'react';
import { useAgri } from '../context/AgriContext';
import {
  LayoutDashboard,
  Sprout,
  Stethoscope,
  CloudSun,
  ShieldAlert,
  ArrowRight,
  Sparkles,
  CheckCircle2,
  AlertTriangle
} from 'lucide-react';

export const DashboardPage: React.FC = () => {
  const { crops, weather, history, setActiveTab, t, startDemoTour } = useAgri();

  const averageHealthScore = Math.round(
    history.reduce((acc, h) => acc + h.healthScore, 0) / (history.length || 1)
  );

  return (
    <div className="space-y-8 pb-12">
      
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold mb-2">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            FARM MANAGEMENT SYSTEM
          </div>
          <h1 className="text-2xl sm:text-4xl font-black text-white">{t.navDashboard}</h1>
          <p className="text-xs sm:text-sm text-slate-300 mt-1">
            Real-time farm overview, crop health index, live weather, and upcoming action windows.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => setActiveTab('doctor')}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-400 hover:to-green-500 text-slate-950 font-extrabold text-xs shadow-lg shadow-emerald-950 transition-all hover:scale-105"
          >
            <Stethoscope className="w-4 h-4 text-slate-950" />
            <span>New Crop Scan</span>
          </button>
        </div>
      </div>

      {/* 4 Overview KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        
        {/* Card 1: Crop Health Index */}
        <div className="glass-card glass-card-hover p-5 rounded-2xl border-l-4 border-l-emerald-400 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Crop Health Score</span>
            <div className="w-8 h-8 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center">
              <Sprout className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-black text-white">{averageHealthScore || 78}</span>
            <span className="text-xs font-bold text-emerald-400">/ 100</span>
          </div>
          <div className="w-full h-2 rounded-full bg-slate-800 overflow-hidden">
            <div
              className="h-full bg-emerald-400 rounded-full"
              style={{ width: `${averageHealthScore || 78}%` }}
            />
          </div>
          <p className="text-[10px] text-slate-400">Calculated across {crops.length} monitored crops</p>
        </div>

        {/* Card 2: Live Weather */}
        <div className="glass-card glass-card-hover p-5 rounded-2xl border-l-4 border-l-amber-400 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Current Weather</span>
            <div className="w-8 h-8 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center">
              <CloudSun className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-black text-white">{weather.temperature}°C</span>
            <span className="text-xs font-bold text-amber-300">{weather.condition}</span>
          </div>
          <p className="text-xs text-slate-300">
            💧 {weather.humidity}% Humidity | 🌧️ {weather.rainProbability}% Rain
          </p>
          <p className="text-[10px] text-slate-400">📍 {weather.locationName}</p>
        </div>

        {/* Card 3: Disease Risk Level */}
        <div className="glass-card glass-card-hover p-5 rounded-2xl border-l-4 border-l-rose-400 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Disease Risk Status</span>
            <div className="w-8 h-8 rounded-xl bg-rose-500/20 text-rose-400 flex items-center justify-center">
              <ShieldAlert className="w-4 h-4" />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <span className="px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 border border-amber-500/40 text-xs font-black uppercase">
              Moderate Risk
            </span>
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            Fungal infection risk elevated due to 74% humidity in Vijayawada.
          </p>
          <button
            onClick={() => setActiveTab('risk')}
            className="text-[11px] text-emerald-400 font-bold hover:underline flex items-center gap-1"
          >
            <span>View Risk Monitor</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>

        {/* Card 4: Next Recommended Action Window */}
        <div className="glass-card glass-card-hover p-5 rounded-2xl border-l-4 border-l-green-400 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-400 uppercase tracking-wider">Next Action Window</span>
            <div className="w-8 h-8 rounded-xl bg-green-500/20 text-green-400 flex items-center justify-center">
              <Sparkles className="w-4 h-4 text-amber-400" />
            </div>
          </div>
          <div className="text-xs font-extrabold text-amber-300">
            Tomorrow, 7:00 AM – 10:00 AM
          </div>
          <p className="text-xs text-slate-300 leading-relaxed">
            Optimal dry window with low rain risk (15%) for field inspection.
          </p>
          <button
            onClick={() => setActiveTab('doctor')}
            className="text-[11px] text-emerald-400 font-bold hover:underline flex items-center gap-1"
          >
            <span>Open Advisory Card</span>
            <ArrowRight className="w-3 h-3" />
          </button>
        </div>

      </div>

      {/* My Crops Grid */}
      <div className="glass-card p-6 rounded-3xl border border-emerald-800/40 space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <h3 className="text-lg font-extrabold text-white flex items-center gap-2">
              <Sprout className="w-5 h-5 text-emerald-400" />
              My Monitored Crops ({crops.length})
            </h3>
            <p className="text-xs text-slate-400 mt-0.5">Active crop plots registered for AI surveillance.</p>
          </div>

          <button
            onClick={() => setActiveTab('crops')}
            className="px-3.5 py-1.5 rounded-xl bg-slate-900 hover:bg-emerald-950 border border-emerald-800/40 text-emerald-300 text-xs font-bold transition-all"
          >
            Manage Crops
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {crops.map((crop) => (
            <div
              key={crop.id}
              className="p-4 rounded-2xl bg-[#092214] border border-emerald-800/50 space-y-3 hover:border-emerald-500/40 transition-all"
            >
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-950 border border-emerald-800/60 flex items-center justify-center text-xl">
                    🌱
                  </div>
                  <div>
                    <h4 className="text-sm font-extrabold text-white">{crop.name}</h4>
                    <p className="text-[11px] text-slate-400">{crop.variety} • {crop.acreage} Acres</p>
                  </div>
                </div>

                <span
                  className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                    crop.diseaseRisk === 'High'
                      ? 'bg-rose-500/20 text-rose-300 border border-rose-500/30'
                      : crop.diseaseRisk === 'Moderate'
                      ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                      : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                  }`}
                >
                  {crop.diseaseRisk} Risk
                </span>
              </div>

              <div className="grid grid-cols-2 gap-2 text-[11px] pt-2 border-t border-emerald-900/40">
                <div>
                  <span className="text-slate-400">Growth Stage:</span>
                  <p className="font-bold text-emerald-200">{crop.growthStage}</p>
                </div>
                <div>
                  <span className="text-slate-400">Last Scan:</span>
                  <p className="font-bold text-amber-300">{crop.lastScanDate}</p>
                </div>
              </div>

              <button
                onClick={() => setActiveTab('doctor')}
                className="w-full py-1.5 rounded-xl bg-emerald-950/80 hover:bg-emerald-900 text-emerald-300 text-xs font-bold border border-emerald-800/40 transition-all flex items-center justify-center gap-1.5"
              >
                <Stethoscope className="w-3.5 h-3.5" />
                <span>Scan {crop.name} Now</span>
              </button>
            </div>
          ))}
        </div>
      </div>

    </div>
  );
};

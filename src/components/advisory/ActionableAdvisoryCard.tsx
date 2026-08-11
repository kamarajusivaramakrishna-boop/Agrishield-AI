import React from 'react';
import { CropDiagnosis, WeatherInfo } from '../../types/agri';
import { Sprout, CheckCircle2, CloudSun, CalendarClock, AlertTriangle, Printer, Share2, ShieldCheck, Info } from 'lucide-react';

interface ActionableAdvisoryCardProps {
  diagnosis: CropDiagnosis;
  weather: WeatherInfo;
  onPrint?: () => void;
  onShare?: () => void;
}

export const ActionableAdvisoryCard: React.FC<ActionableAdvisoryCardProps> = ({
  diagnosis,
  weather,
  onPrint,
  onShare
}) => {
  const handlePrint = () => {
    if (onPrint) onPrint();
    else window.print();
  };

  const handleShare = async () => {
    if (onShare) {
      onShare();
      return;
    }
    const text = `🌱 AgriShield AI Advisory:\nCrop: ${diagnosis.cropName}\nIssue: ${diagnosis.diseaseName} (${diagnosis.confidence}% Confidence)\nRecommended Action Window: ${diagnosis.actionWindow.recommendedTime}`;
    if (navigator.share) {
      try {
        await navigator.share({ title: 'AgriShield AI Advisory', text });
      } catch (e) {
        console.log('Share dismissed');
      }
    } else {
      navigator.clipboard.writeText(text);
      alert('Advisory summary copied to clipboard!');
    }
  };

  return (
    <div className="glass-card rounded-3xl p-6 border-2 border-emerald-500/40 shadow-2xl relative overflow-hidden space-y-6">
      {/* Decorative background glow */}
      <div className="absolute -top-24 -right-24 w-64 h-64 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header Banner */}
      <div className="flex flex-wrap items-center justify-between gap-4 pb-4 border-b border-emerald-800/40">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-500 to-green-700 flex items-center justify-center shadow-lg shadow-emerald-950">
            <Sprout className="w-6 h-6 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                OFFICIAL FARMER ADVISORY
              </span>
              <span className="text-[10px] text-slate-400">{diagnosis.scannedAt}</span>
            </div>
            <h3 className="text-xl font-extrabold text-white mt-0.5">
              {diagnosis.cropName} Advisory Report
            </h3>
          </div>
        </div>

        {/* Quick Print & Share controls */}
        <div className="flex items-center gap-2 no-print">
          <button
            onClick={handleShare}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900/80 hover:bg-emerald-950 border border-emerald-800/40 text-emerald-300 text-xs font-bold transition-all hover:scale-105"
          >
            <Share2 className="w-3.5 h-3.5" />
            <span>Share</span>
          </button>
          <button
            onClick={handlePrint}
            className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-extrabold shadow-md transition-all hover:scale-105"
          >
            <Printer className="w-3.5 h-3.5" />
            <span>Print Advisory</span>
          </button>
        </div>
      </div>

      {/* Primary Diagnosis & Severity Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 p-4 rounded-2xl bg-[#092214] border border-emerald-800/40">
        <div>
          <span className="text-[11px] text-slate-400 font-medium uppercase tracking-wider">Crop</span>
          <p className="text-base font-extrabold text-emerald-200 mt-0.5">{diagnosis.cropName}</p>
        </div>

        <div>
          <span className="text-[11px] text-slate-400 font-medium uppercase tracking-wider">Detected Issue</span>
          <p className="text-base font-extrabold text-amber-300 mt-0.5">{diagnosis.diseaseName}</p>
        </div>

        <div>
          <span className="text-[11px] text-slate-400 font-medium uppercase tracking-wider">AI Confidence</span>
          <div className="flex items-center gap-2 mt-1">
            <div className="flex-1 h-2 rounded-full bg-slate-800 overflow-hidden">
              <div
                className="h-full bg-emerald-400 rounded-full"
                style={{ width: `${diagnosis.confidence}%` }}
              />
            </div>
            <span className="text-sm font-black text-emerald-300">{diagnosis.confidence}%</span>
          </div>
        </div>

        <div>
          <span className="text-[11px] text-slate-400 font-medium uppercase tracking-wider">Severity Level</span>
          <div className="mt-0.5">
            <span
              className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-bold uppercase ${
                diagnosis.severity === 'high'
                  ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                  : diagnosis.severity === 'moderate'
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                  : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
              }`}
            >
              <span className={`w-2 h-2 rounded-full ${
                diagnosis.severity === 'high' ? 'bg-rose-400' : diagnosis.severity === 'moderate' ? 'bg-amber-400' : 'bg-emerald-400'
              }`} />
              {diagnosis.severity}
            </span>
          </div>
        </div>
      </div>

      {/* Immediate Actions Checklist */}
      <div className="space-y-3">
        <h4 className="text-sm font-extrabold text-white flex items-center gap-2">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          Immediate Action Plan for Farmers
        </h4>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
          {diagnosis.immediateActions.map((action, idx) => (
            <div
              key={idx}
              className="flex items-start gap-2.5 p-3 rounded-xl bg-emerald-950/40 border border-emerald-800/30 text-xs text-slate-200"
            >
              <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
              <span className="leading-relaxed">{action}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Best Time to Act (Weather Aware Action Window) - Hackathon Highlight */}
      <div className="p-5 rounded-2xl bg-gradient-to-r from-emerald-950 via-[#0c2e1b] to-green-950 border-2 border-emerald-400/50 shadow-lg space-y-3">
        <div className="flex items-center justify-between flex-wrap gap-2">
          <div className="flex items-center gap-2">
            <CalendarClock className="w-5 h-5 text-amber-400 animate-pulse" />
            <h4 className="text-base font-extrabold text-amber-300 tracking-wide">
              RECOMMENDED ACTION WINDOW
            </h4>
          </div>
          <span className="px-3 py-1 rounded-xl bg-amber-500 text-slate-950 font-black text-xs">
            🟢 Best Time: {diagnosis.actionWindow.recommendedTime}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 pt-2 text-xs">
          <div className="md:col-span-2 space-y-1">
            <span className="text-[11px] font-bold text-emerald-300">Why this window?</span>
            <p className="text-slate-200 leading-relaxed bg-emerald-950/60 p-3 rounded-xl border border-emerald-800/40">
              "{diagnosis.actionWindow.reasoning}"
            </p>
          </div>

          <div className="space-y-1">
            <span className="text-[11px] font-bold text-amber-300">Weather Microclimate Signals</span>
            <div className="p-3 rounded-xl bg-slate-950/60 border border-emerald-900/50 space-y-1 text-slate-300 text-[11px]">
              <div className="flex justify-between">
                <span>Location:</span>
                <span className="font-bold text-white">{weather.locationName}</span>
              </div>
              <div className="flex justify-between">
                <span>Temp & Condition:</span>
                <span className="font-bold text-white">{weather.temperature}°C ({weather.condition})</span>
              </div>
              <div className="flex justify-between">
                <span>Humidity:</span>
                <span className="font-bold text-emerald-300">{weather.humidity}%</span>
              </div>
              <div className="flex justify-between">
                <span>Rain Probability:</span>
                <span className="font-bold text-amber-300">{weather.rainProbability}%</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Organic vs Chemical Treatment Guidance */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="p-4 rounded-2xl bg-emerald-950/30 border border-emerald-800/40 space-y-2">
          <h5 className="text-xs font-bold text-emerald-300 uppercase tracking-wider flex items-center gap-1.5">
            <Sprout className="w-4 h-4 text-emerald-400" />
            Organic / Low-Risk Options
          </h5>
          <ul className="space-y-1.5 text-xs text-slate-300">
            {diagnosis.treatment.organic.map((opt, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="text-emerald-400 font-bold">•</span>
                <span>{opt}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="p-4 rounded-2xl bg-slate-900/60 border border-emerald-900/50 space-y-2">
          <h5 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
            <Info className="w-4 h-4 text-blue-400" />
            Chemical Guidance
          </h5>
          <ul className="space-y-1.5 text-xs text-slate-300">
            {diagnosis.treatment.chemical.map((opt, i) => (
              <li key={i} className="flex items-start gap-2">
                <span className="text-blue-400 font-bold">•</span>
                <span>{opt}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Safety & Compliance Disclaimer */}
      <div className="p-3.5 rounded-2xl bg-amber-950/30 border border-amber-500/30 flex items-start gap-3 text-xs text-amber-200/90">
        <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          <strong className="text-amber-300">Important Safety Disclaimer:</strong> AgriShield AI provides preliminary diagnostic suggestions. Please confirm serious crop disease diagnoses with a qualified local extension officer or licensed agronomist before purchasing or applying chemical sprays.
        </p>
      </div>
    </div>
  );
};

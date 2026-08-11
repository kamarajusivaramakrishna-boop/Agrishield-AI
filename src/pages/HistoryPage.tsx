import React, { useState } from 'react';
import { useAgri } from '../context/AgriContext';
import { ActionableAdvisoryCard } from '../components/advisory/ActionableAdvisoryCard';
import { CropDiagnosis } from '../types/agri';
import { History as HistoryIcon, Eye, Trash2, CalendarClock, ArrowRight } from 'lucide-react';

export const HistoryPage: React.FC = () => {
  const { history, weather, setCurrentDiagnosis, setActiveTab } = useAgri();
  const [selectedItem, setSelectedItem] = useState<CropDiagnosis | null>(null);

  const handleSelect = (item: CropDiagnosis) => {
    setSelectedItem(item);
    setCurrentDiagnosis(item);
  };

  return (
    <div className="space-y-8 pb-12">
      
      {/* Header */}
      <div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold mb-2">
          <HistoryIcon className="w-3.5 h-3.5 text-amber-400" />
          DIAGNOSTIC LOG ARCHIVE
        </div>
        <h1 className="text-2xl sm:text-4xl font-black text-white">My Crop Analysis History</h1>
        <p className="text-xs sm:text-sm text-slate-300 mt-1">
          Historical record of all AI crop diagnoses, confidence indicators, and weather-aware action advisories.
        </p>
      </div>

      {/* History Table & Cards */}
      {history.length === 0 ? (
        <div className="glass-card p-12 rounded-3xl text-center space-y-4 border border-emerald-800/40">
          <HistoryIcon className="w-12 h-12 text-slate-500 mx-auto" />
          <h3 className="text-base font-bold text-white">No Analysis History Yet</h3>
          <p className="text-xs text-slate-400">Run your first AI crop doctor scan to log diagnostic records.</p>
          <button
            onClick={() => setActiveTab('doctor')}
            className="px-5 py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs"
          >
            Start Scan
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          <div className="glass-card rounded-3xl p-6 border border-emerald-800/40 overflow-x-auto">
            <table className="w-full text-left text-xs text-slate-300">
              <thead className="bg-[#092214] text-emerald-400 uppercase text-[10px] font-extrabold tracking-wider border-b border-emerald-800/50">
                <tr>
                  <th className="px-4 py-3">Scan Time</th>
                  <th className="px-4 py-3">Crop</th>
                  <th className="px-4 py-3">Diagnosis</th>
                  <th className="px-4 py-3">Severity</th>
                  <th className="px-4 py-3">Confidence</th>
                  <th className="px-4 py-3">Recommended Window</th>
                  <th className="px-4 py-3 text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-emerald-900/40">
                {history.map((item) => (
                  <tr
                    key={item.id}
                    onClick={() => handleSelect(item)}
                    className="hover:bg-emerald-950/40 transition-colors cursor-pointer"
                  >
                    <td className="px-4 py-4 text-slate-400 font-medium">{item.scannedAt}</td>
                    <td className="px-4 py-4 font-extrabold text-white">{item.cropName}</td>
                    <td className="px-4 py-4 font-bold text-amber-300">{item.diseaseName}</td>
                    <td className="px-4 py-4">
                      <span
                        className={`px-2 py-0.5 rounded-full text-[10px] font-bold uppercase ${
                          item.severity === 'high'
                            ? 'bg-rose-500/20 text-rose-300 border border-rose-500/40'
                            : item.severity === 'moderate'
                            ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                            : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                        }`}
                      >
                        {item.severity}
                      </span>
                    </td>
                    <td className="px-4 py-4 font-extrabold text-emerald-300">{item.confidence}%</td>
                    <td className="px-4 py-4 text-slate-300">{item.actionWindow.recommendedTime}</td>
                    <td className="px-4 py-4 text-right">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleSelect(item);
                        }}
                        className="p-1.5 rounded-lg bg-emerald-500/20 hover:bg-emerald-500 hover:text-slate-950 text-emerald-300 font-bold text-xs transition-colors"
                      >
                        <Eye className="w-4 h-4" />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Selected History Detail View */}
          {selectedItem && (
            <div className="space-y-4 pt-4 border-t border-emerald-800/40">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-black text-white">Full Historical Advisory Card</h3>
                <button
                  onClick={() => setSelectedItem(null)}
                  className="text-xs text-slate-400 hover:text-white"
                >
                  Close Detail
                </button>
              </div>

              <ActionableAdvisoryCard diagnosis={selectedItem} weather={weather} />
            </div>
          )}
        </div>
      )}

    </div>
  );
};

import React, { useState } from 'react';
import { useAgri } from '../context/AgriContext';
import { Sprout, Plus, X, Stethoscope, CheckCircle2 } from 'lucide-react';

export const MyCropsPage: React.FC = () => {
  const { crops, addCrop, setActiveTab } = useAgri();
  const [showAddModal, setShowAddModal] = useState(false);

  const [newCropName, setNewCropName] = useState('Tomato');
  const [newVariety, setNewVariety] = useState('');
  const [newGrowthStage, setNewGrowthStage] = useState('Flowering');
  const [newAcreage, setNewAcreage] = useState('2.0');

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addCrop({
      name: newCropName,
      variety: newVariety || 'Standard Hybrid',
      growthStage: newGrowthStage,
      healthStatus: 'Healthy',
      diseaseRisk: 'Low',
      lastScanDate: 'Just added',
      plantedDate: 'Recently planted',
      acreage: parseFloat(newAcreage) || 1.0
    });
    setShowAddModal(false);
    setNewVariety('');
  };

  return (
    <div className="space-y-8 pb-12">
      
      {/* Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold mb-2">
            <Sprout className="w-3.5 h-3.5 text-emerald-400" />
            REGISTERED CROP INVENTORY
          </div>
          <h1 className="text-2xl sm:text-4xl font-black text-white">My Crops</h1>
          <p className="text-xs sm:text-sm text-slate-300 mt-1">
            Track growth stages, health indicators, and historical AI scan dates for all your field plots.
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-400 hover:to-green-500 text-slate-950 font-extrabold text-xs shadow-lg shadow-emerald-950 transition-all hover:scale-105"
        >
          <Plus className="w-4 h-4 text-slate-950" />
          <span>Add New Crop</span>
        </button>
      </div>

      {/* Crops Inventory Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {crops.map((crop) => (
          <div
            key={crop.id}
            className="glass-card glass-card-hover p-6 rounded-3xl border border-emerald-800/40 space-y-4 relative overflow-hidden"
          >
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-emerald-500 to-green-700 flex items-center justify-center text-2xl shadow-lg shadow-emerald-950">
                  🌱
                </div>
                <div>
                  <h3 className="text-lg font-extrabold text-white">{crop.name}</h3>
                  <p className="text-xs text-slate-400">{crop.variety}</p>
                </div>
              </div>

              <span
                className={`px-2.5 py-0.5 rounded-full text-xs font-bold ${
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

            <div className="space-y-2 pt-2 border-t border-emerald-900/40 text-xs">
              <div className="flex justify-between">
                <span className="text-slate-400">Growth Stage:</span>
                <span className="font-bold text-white">{crop.growthStage}</span>
              </div>

              <div className="flex justify-between">
                <span className="text-slate-400">Field Size:</span>
                <span className="font-bold text-emerald-300">{crop.acreage} Acres</span>
              </div>

              <div className="flex justify-between">
                <span className="text-slate-400">Last AI Scan:</span>
                <span className="font-bold text-amber-300">{crop.lastScanDate}</span>
              </div>
            </div>

            <button
              onClick={() => setActiveTab('doctor')}
              className="w-full py-2.5 rounded-xl bg-emerald-500/20 hover:bg-emerald-500 hover:text-slate-950 text-emerald-300 text-xs font-extrabold border border-emerald-500/40 transition-all flex items-center justify-center gap-2"
            >
              <Stethoscope className="w-4 h-4" />
              <span>Run Crop Scan</span>
            </button>
          </div>
        ))}
      </div>

      {/* Add New Crop Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="glass-card w-full max-w-md rounded-3xl p-6 border-2 border-emerald-500/40 shadow-2xl space-y-5">
            <div className="flex items-center justify-between pb-3 border-b border-emerald-900/60">
              <h3 className="text-lg font-black text-white">Add New Crop Plot</h3>
              <button
                onClick={() => setShowAddModal(false)}
                className="text-slate-400 hover:text-white"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleAddSubmit} className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-300 font-bold mb-1">Crop Type</label>
                <select
                  value={newCropName}
                  onChange={(e) => setNewCropName(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-emerald-800 text-white font-medium focus:outline-none focus:border-emerald-400"
                >
                  <option value="Tomato">Tomato</option>
                  <option value="Rice">Rice (Paddy)</option>
                  <option value="Cotton">Cotton</option>
                  <option value="Chilli">Chilli</option>
                  <option value="Maize">Maize</option>
                  <option value="Groundnut">Groundnut</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-300 font-bold mb-1">Seed Variety / Hybrid</label>
                <input
                  type="text"
                  placeholder="e.g. Arka Rakshak / Teja 4"
                  value={newVariety}
                  onChange={(e) => setNewVariety(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-emerald-800 text-white focus:outline-none focus:border-emerald-400"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-bold mb-1">Current Growth Stage</label>
                <select
                  value={newGrowthStage}
                  onChange={(e) => setNewGrowthStage(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-emerald-800 text-white font-medium focus:outline-none focus:border-emerald-400"
                >
                  <option value="Vegetative">Vegetative</option>
                  <option value="Flowering & Fruiting">Flowering & Fruiting</option>
                  <option value="Tillering">Tillering</option>
                  <option value="Boll Formation">Boll Formation</option>
                  <option value="Pegging">Pegging</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-300 font-bold mb-1">Field Size (Acres)</label>
                <input
                  type="number"
                  step="0.1"
                  value={newAcreage}
                  onChange={(e) => setNewAcreage(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-slate-900 border border-emerald-800 text-white focus:outline-none focus:border-emerald-400"
                />
              </div>

              <div className="pt-2 flex gap-3">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="w-1/2 py-2.5 rounded-xl bg-slate-900 text-slate-300 font-bold hover:bg-slate-800"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="w-1/2 py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-extrabold hover:bg-emerald-400 shadow-md"
                >
                  Save Crop
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};

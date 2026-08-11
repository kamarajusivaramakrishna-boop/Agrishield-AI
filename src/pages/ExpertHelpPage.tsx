import React, { useState } from 'react';
import { useAgri } from '../context/AgriContext';
import { UserCheck, ShieldAlert, Phone, Upload, CheckCircle2, Share2, MapPin } from 'lucide-react';

export const ExpertHelpPage: React.FC = () => {
  const { currentDiagnosis, weather, t } = useAgri();

  const [farmerName, setFarmerName] = useState('');
  const [phone, setPhone] = useState('');
  const [selectedCrop, setSelectedCrop] = useState(currentDiagnosis?.cropName || 'Tomato');
  const [problemDesc, setProblemDesc] = useState(currentDiagnosis ? `${currentDiagnosis.diseaseName} symptoms observed on foliage.` : '');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="space-y-8 pb-12 max-w-4xl mx-auto">
      
      {/* Header */}
      <div>
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold mb-2">
          <UserCheck className="w-3.5 h-3.5 text-amber-400" />
          AGRICULTURAL EXTENSION & EXPERT CONNECT
        </div>
        <h1 className="text-2xl sm:text-4xl font-black text-white">{t.expertTitle}</h1>
        <p className="text-xs sm:text-sm text-slate-300 mt-1">{t.expertSubtitle}</p>
      </div>

      {/* Primary Disclaimer Banner */}
      <div className="p-4 rounded-2xl bg-amber-950/40 border border-amber-500/40 flex items-start gap-3 text-xs text-amber-200">
        <ShieldAlert className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          <strong>Expert Consultation Notice:</strong> AI provides fast preliminary pattern detection. For severe crop damage, widespread blight, or regulated chemical prescriptions, submit your diagnostic report for review by a certified district agronomist.
        </p>
      </div>

      {/* Expert Review Form Card */}
      <div className="glass-card rounded-3xl p-6 sm:p-8 border border-emerald-500/40 shadow-2xl space-y-6">
        <h3 className="text-lg font-black text-white flex items-center gap-2">
          <UserCheck className="w-5 h-5 text-emerald-400" />
          Request Expert Review Form
        </h3>

        {submitted ? (
          <div className="p-8 rounded-2xl bg-emerald-950/60 border border-emerald-500/50 text-center space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-500 text-slate-950 mx-auto flex items-center justify-center font-bold text-2xl">
              ✓
            </div>
            <h4 className="text-xl font-extrabold text-white">Review Request Submitted!</h4>
            <p className="text-xs text-slate-300 max-w-md mx-auto leading-relaxed">
              Your crop report has been forwarded to the local Krishi Vigyan Kendra (KVK) agronomist for {weather.locationName}. An officer will contact you within 24 hours.
            </p>
            <button
              onClick={() => setSubmitted(false)}
              className="px-6 py-2.5 rounded-xl bg-emerald-500 text-slate-950 font-bold text-xs"
            >
              Submit Another Request
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-5 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-slate-300 font-bold mb-1">Farmer Full Name *</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Ramesh Kumar"
                  value={farmerName}
                  onChange={(e) => setFarmerName(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-emerald-800 text-white focus:outline-none focus:border-emerald-400"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-bold mb-1">Contact Phone Number *</label>
                <input
                  type="tel"
                  required
                  placeholder="+91 98765 43210"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-emerald-800 text-white focus:outline-none focus:border-emerald-400"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-slate-300 font-bold mb-1">Farm Location / District</label>
                <input
                  type="text"
                  value={`${weather.locationName}, ${weather.state}`}
                  readOnly
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900/60 border border-emerald-900 text-slate-300 font-semibold cursor-not-allowed"
                />
              </div>

              <div>
                <label className="block text-slate-300 font-bold mb-1">Crop Type</label>
                <input
                  type="text"
                  value={selectedCrop}
                  onChange={(e) => setSelectedCrop(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-emerald-800 text-white focus:outline-none focus:border-emerald-400"
                />
              </div>
            </div>

            <div>
              <label className="block text-slate-300 font-bold mb-1">Problem Description & Observed Symptoms</label>
              <textarea
                rows={3}
                value={problemDesc}
                onChange={(e) => setProblemDesc(e.target.value)}
                placeholder="Describe leaf spots, yellowing, pest damage, or sudden wilting..."
                className="w-full px-3.5 py-2.5 rounded-xl bg-slate-900 border border-emerald-800 text-white focus:outline-none focus:border-emerald-400"
              />
            </div>

            {/* Attached Photo Preview */}
            {currentDiagnosis && (
              <div className="p-3 rounded-2xl bg-[#092214] border border-emerald-800/40 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <img
                    src={currentDiagnosis.imageUrl}
                    alt="Attached scan"
                    className="w-12 h-12 rounded-xl object-cover"
                  />
                  <div>
                    <p className="text-xs font-bold text-white">Attached AI Scan Image</p>
                    <p className="text-[10px] text-amber-300">{currentDiagnosis.diseaseName} ({currentDiagnosis.confidence}% Conf.)</p>
                  </div>
                </div>
                <span className="text-[10px] px-2 py-1 rounded bg-emerald-500/20 text-emerald-300 font-bold">
                  Attached
                </span>
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3 rounded-xl bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-400 hover:to-green-500 text-slate-950 font-extrabold text-sm shadow-lg shadow-emerald-950 transition-all hover:scale-[1.01]"
            >
              Submit Request to Agricultural Officer
            </button>
          </form>
        )}
      </div>

    </div>
  );
};

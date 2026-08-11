import React, { useState, useRef } from 'react';
import { useAgri } from '../context/AgriContext';
import { analyzeCropImage } from '../services/aiDiagnosisService';
import { calculateBestActionWindow } from '../services/actionWindowService';
import { ActionableAdvisoryCard } from '../components/advisory/ActionableAdvisoryCard';
import { DEMO_SCENARIOS } from '../data/mockData';
import { CropDiagnosis } from '../types/agri';
import {
  Upload,
  Camera,
  Trash2,
  Sparkles,
  CheckCircle2,
  AlertTriangle,
  Layers,
  ArrowRight,
  RefreshCw,
  Zap,
  Info
} from 'lucide-react';

export const CropDoctorPage: React.FC = () => {
  const {
    t,
    weather,
    currentDiagnosis,
    setCurrentDiagnosis,
    saveDiagnosisToHistory,
    selectedDemoScenarioId,
    setSelectedDemoScenarioId
  } = useAgri();

  const fileInputRef = useRef<HTMLInputElement>(null);
  const cameraInputRef = useRef<HTMLInputElement>(null);

  const [uploadedImagePreview, setUploadedImagePreview] = useState<string | null>(
    selectedDemoScenarioId
      ? DEMO_SCENARIOS.find((s) => s.id === selectedDemoScenarioId)?.imageUrl || null
      : '/images/demo_tomato.png'
  );

  const [isScanning, setIsScanning] = useState<boolean>(false);
  const [scanStepIndex, setScanStepIndex] = useState<number>(0);
  const [dragActive, setDragActive] = useState<boolean>(false);

  const scanSteps = [t.scanStep1, t.scanStep2, t.scanStep3, t.scanStep4];

  const handleDemoSelect = (scenarioId: string) => {
    setSelectedDemoScenarioId(scenarioId);
    const scenario = DEMO_SCENARIOS.find((s) => s.id === scenarioId);
    if (scenario) {
      setUploadedImagePreview(scenario.imageUrl);
      // Pre-set preview diagnosis
      setCurrentDiagnosis(scenario.diagnosis);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      const reader = new FileReader();
      reader.onload = () => {
        setUploadedImagePreview(reader.result as string);
        setSelectedDemoScenarioId(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragActive(false);
    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      const file = e.dataTransfer.files[0];
      const reader = new FileReader();
      reader.onload = () => {
        setUploadedImagePreview(reader.result as string);
        setSelectedDemoScenarioId(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveImage = () => {
    setUploadedImagePreview(null);
    setSelectedDemoScenarioId(null);
  };

  const runAnalysis = async () => {
    if (!uploadedImagePreview) return;

    setIsScanning(true);
    setScanStepIndex(0);

    // Step animation sequence
    const interval = setInterval(() => {
      setScanStepIndex((prev) => {
        if (prev < scanSteps.length - 1) return prev + 1;
        return prev;
      });
    }, 550);

    try {
      const rawDiag = await analyzeCropImage({
        imageUrl: uploadedImagePreview,
        demoScenarioId: selectedDemoScenarioId
      });

      // Combine diagnosis with current weather to compute Best Action Window
      const actionWindow = calculateBestActionWindow(
        rawDiag.diseaseName,
        rawDiag.severity,
        weather
      );

      const finalDiag: CropDiagnosis = {
        ...rawDiag,
        actionWindow
      };

      clearInterval(interval);
      setIsScanning(false);
      setCurrentDiagnosis(finalDiag);
      saveDiagnosisToHistory(finalDiag);
    } catch (e) {
      clearInterval(interval);
      setIsScanning(false);
    }
  };

  return (
    <div className="space-y-8 pb-12">
      
      {/* Page Header */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 text-xs font-bold mb-2">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            AI VISION DIAGNOSTIC ENGINE
          </div>
          <h1 className="text-2xl sm:text-4xl font-black text-white">{t.doctorTitle}</h1>
          <p className="text-xs sm:text-sm text-slate-300 mt-1">{t.doctorSubtitle}</p>
        </div>

        {/* Quick Demo Scenario Preset Chips */}
        <div className="flex flex-wrap gap-2">
          {DEMO_SCENARIOS.map((scenario) => (
            <button
              key={scenario.id}
              onClick={() => handleDemoSelect(scenario.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                selectedDemoScenarioId === scenario.id
                  ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-950'
                  : 'bg-emerald-950/60 text-emerald-300 border border-emerald-800/40 hover:bg-emerald-900/50'
              }`}
            >
              {scenario.crop} Demo
            </button>
          ))}
        </div>
      </div>

      {/* Main Upload & Scanning Area */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        
        {/* Left Column: Drag and Drop Image Box & Controls */}
        <div className="lg:col-span-6 space-y-4">
          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            className={`relative rounded-3xl p-6 border-2 border-dashed transition-all flex flex-col items-center justify-center min-h-[340px] ${
              dragActive
                ? 'border-emerald-400 bg-emerald-950/60 scale-[1.01]'
                : uploadedImagePreview
                ? 'border-emerald-500/40 glass-card'
                : 'border-emerald-700/50 bg-[#091e12] hover:border-emerald-400'
            }`}
          >
            {uploadedImagePreview ? (
              <div className="relative w-full flex flex-col items-center space-y-4">
                <div className="relative rounded-2xl overflow-hidden border-2 border-emerald-400/60 shadow-xl max-h-72 w-full flex justify-center bg-black/40">
                  <img
                    src={uploadedImagePreview}
                    alt="Uploaded crop for analysis"
                    className="max-h-72 object-contain"
                  />

                  {/* Laser Scanning Animation Overlay */}
                  {isScanning && (
                    <div className="absolute inset-0 scan-laser animate-scan-line pointer-events-none" />
                  )}
                </div>

                <div className="flex items-center gap-3 w-full">
                  <button
                    onClick={handleRemoveImage}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-rose-950/60 hover:bg-rose-900 border border-rose-700/40 text-rose-300 text-xs font-bold transition-all"
                  >
                    <Trash2 className="w-4 h-4" />
                    <span>{t.btnRemove}</span>
                  </button>

                  <button
                    onClick={runAnalysis}
                    disabled={isScanning}
                    className="flex-1 flex items-center justify-center gap-2 py-2.5 rounded-xl bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-400 hover:to-green-500 text-slate-950 font-extrabold text-sm shadow-lg shadow-emerald-950 transition-all hover:scale-105 disabled:opacity-50"
                  >
                    {isScanning ? (
                      <>
                        <RefreshCw className="w-4 h-4 animate-spin text-slate-950" />
                        <span>Analyzing Leaf...</span>
                      </>
                    ) : (
                      <>
                        <Zap className="w-4 h-4 fill-slate-950" />
                        <span>{t.btnAnalyze}</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            ) : (
              <div className="text-center space-y-4 py-6">
                <div className="w-16 h-16 rounded-2xl bg-emerald-500/20 text-emerald-400 mx-auto flex items-center justify-center border border-emerald-500/30">
                  <Upload className="w-8 h-8" />
                </div>
                <div>
                  <h3 className="text-base font-extrabold text-white">{t.dropzoneTitle}</h3>
                  <p className="text-xs text-slate-400 mt-1">{t.dropzoneSubtitle}</p>
                </div>

                <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                  <button
                    onClick={() => fileInputRef.current?.click()}
                    className="px-4 py-2 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs shadow-md transition-all"
                  >
                    Browse Photo
                  </button>

                  <button
                    onClick={() => cameraInputRef.current?.click()}
                    className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-slate-900 hover:bg-emerald-950 border border-emerald-800/40 text-emerald-300 font-bold text-xs transition-all"
                  >
                    <Camera className="w-4 h-4" />
                    <span>{t.btnCamera}</span>
                  </button>
                </div>

                {/* Hidden Inputs */}
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileChange}
                  className="hidden"
                />
                <input
                  ref={cameraInputRef}
                  type="file"
                  accept="image/*"
                  capture="environment"
                  onChange={handleFileChange}
                  className="hidden"
                />
              </div>
            )}
          </div>

          {/* Demo presets picker notice */}
          <div className="p-4 rounded-2xl bg-[#092214] border border-emerald-800/40 space-y-2">
            <span className="text-xs font-bold text-emerald-300">{t.orSelectDemo}</span>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
              {DEMO_SCENARIOS.map((s) => (
                <button
                  key={s.id}
                  onClick={() => handleDemoSelect(s.id)}
                  className={`p-2.5 rounded-xl border text-left flex items-center gap-2.5 transition-all ${
                    selectedDemoScenarioId === s.id
                      ? 'bg-emerald-900/60 border-emerald-400 text-white'
                      : 'bg-slate-900/60 border-emerald-900/40 text-slate-300 hover:bg-emerald-950'
                  }`}
                >
                  <img src={s.imageUrl} alt={s.crop} className="w-9 h-9 rounded-lg object-cover" />
                  <div className="min-w-0">
                    <p className="text-xs font-bold truncate text-white">{s.crop}</p>
                    <p className="text-[10px] text-amber-300 truncate">{s.disease.split(' ')[0]}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column: AI Analysis Overlay or Diagnostic Preview */}
        <div className="lg:col-span-6 space-y-6">
          {isScanning ? (
            <div className="glass-card rounded-3xl p-8 border border-emerald-500/40 flex flex-col items-center justify-center min-h-[380px] text-center space-y-6">
              
              <div className="relative w-20 h-20 flex items-center justify-center">
                <div className="absolute inset-0 rounded-full border-4 border-emerald-500/20 border-t-emerald-400 animate-spin" />
                <Sparkles className="w-8 h-8 text-amber-400 animate-pulse" />
              </div>

              <div className="space-y-2 max-w-sm">
                <h3 className="text-lg font-black text-white">AgriShield AI Vision Engine</h3>
                <p className="text-xs font-semibold text-emerald-300 animate-pulse">
                  {scanSteps[scanStepIndex]}
                </p>
              </div>

              <div className="w-full max-w-xs space-y-1.5">
                {[0, 1, 2, 3].map((stepIdx) => (
                  <div
                    key={stepIdx}
                    className={`flex items-center gap-2 p-2 rounded-xl text-xs transition-all ${
                      stepIdx <= scanStepIndex
                        ? 'bg-emerald-500/20 text-emerald-200 border border-emerald-500/30 font-bold'
                        : 'bg-slate-900/40 text-slate-500'
                    }`}
                  >
                    <CheckCircle2
                      className={`w-3.5 h-3.5 ${
                        stepIdx <= scanStepIndex ? 'text-emerald-400' : 'text-slate-600'
                      }`}
                    />
                    <span>{scanSteps[stepIdx].split('.')[0]}</span>
                  </div>
                ))}
              </div>

            </div>
          ) : currentDiagnosis ? (
            <div className="space-y-6">
              
              {/* AI Confidence & Health Index Card */}
              <div className="glass-card p-5 rounded-3xl border border-emerald-500/40 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <Layers className="w-5 h-5 text-emerald-400" />
                    <h3 className="text-base font-extrabold text-white">AI Vision Analysis Breakdown</h3>
                  </div>
                  <div className="px-3 py-1 rounded-xl bg-emerald-500/20 border border-emerald-500/40 text-emerald-300 font-extrabold text-xs">
                    Health Index: {currentDiagnosis.healthScore}/100
                  </div>
                </div>

                {/* Feature weight progress bars */}
                <div className="space-y-2.5 pt-1">
                  {currentDiagnosis.confidenceFeatures.map((feat, i) => (
                    <div key={i} className="space-y-1">
                      <div className="flex justify-between text-xs font-medium">
                        <span className="text-slate-200">{feat.feature}</span>
                        <span className="font-bold text-emerald-300">+{feat.impact}% match</span>
                      </div>
                      <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
                        <div
                          className="h-full bg-gradient-to-r from-emerald-500 to-green-400 rounded-full"
                          style={{ width: `${feat.impact * 2}%` }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Symptoms List */}
              <div className="glass-card p-5 rounded-3xl border border-emerald-800/40 space-y-3">
                <h4 className="text-sm font-extrabold text-white flex items-center gap-2">
                  <Info className="w-4 h-4 text-emerald-400" />
                  {t.resultSymptoms}
                </h4>
                <div className="space-y-2">
                  {currentDiagnosis.symptoms.map((sym, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                      <span className="w-1.5 h-1.5 rounded-full bg-amber-400 shrink-0 mt-1.5" />
                      <span>{sym}</span>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          ) : (
            <div className="glass-card rounded-3xl p-8 border border-emerald-800/40 flex flex-col items-center justify-center min-h-[380px] text-center space-y-4">
              <div className="w-16 h-16 rounded-2xl bg-emerald-950/60 text-emerald-400 flex items-center justify-center border border-emerald-800/40">
                <Sparkles className="w-8 h-8" />
              </div>
              <h3 className="text-lg font-bold text-white">Ready for Crop Diagnosis</h3>
              <p className="text-xs text-slate-400 max-w-xs">
                Upload a crop photo or choose one of our hackathon demo scenarios to analyze symptoms and calculate your action window.
              </p>
            </div>
          )}
        </div>

      </div>

      {/* Actionable Advisory Card - Rendered when diagnosis is ready */}
      {currentDiagnosis && !isScanning && (
        <section className="pt-4">
          <ActionableAdvisoryCard diagnosis={currentDiagnosis} weather={weather} />
        </section>
      )}

    </div>
  );
};

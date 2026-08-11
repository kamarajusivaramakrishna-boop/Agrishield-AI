import React from 'react';
import { useAgri } from '../../context/AgriContext';
import { Sparkles, ArrowRight, X, CheckCircle2, Stethoscope, CloudSun, ShieldCheck, Zap } from 'lucide-react';

export const DemoTourOverlay: React.FC = () => {
  const {
    isDemoTourActive,
    demoTourStep,
    nextDemoStep,
    closeDemoTour,
    setActiveTab,
    setSelectedDemoScenarioId
  } = useAgri();

  if (!isDemoTourActive) return null;

  const steps = [
    {
      step: 1,
      title: 'Step 1: Select Crop Type',
      description: 'Demonstrating with high-priority cash crop: Tomato (Solanum lycopersicum).',
      actionText: 'Proceed to Leaf Upload',
      icon: Stethoscope
    },
    {
      step: 2,
      title: 'Step 2: Upload Diseased Leaf Image',
      description: 'Loaded sample diseased leaf showing lower foliage concentric leaf spots.',
      actionText: 'Run AI Scan',
      icon: Zap
    },
    {
      step: 3,
      title: 'Step 3: AI Vision Neural Analysis',
      description: 'Deep neural network detects pattern geometry, chlorotic margins & disease features.',
      actionText: 'View Diagnosis Results',
      icon: Sparkles
    },
    {
      step: 4,
      title: 'Step 4: Disease Diagnosis & Severity',
      description: 'Detected: Tomato Early Blight (91% Confidence, Moderate Severity Index).',
      actionText: 'Check Live Weather Signals',
      icon: CheckCircle2
    },
    {
      step: 5,
      title: 'Step 5: Microclimate Weather Sync',
      description: 'Synchronized live weather metrics for Vijayawada: Temp 29°C, Humidity 74%, Rain 35%.',
      actionText: 'Calculate Best Action Window',
      icon: CloudSun
    },
    {
      step: 6,
      title: 'Step 6: Weather-Aware Recommendation Engine',
      description: 'Cross-evaluates leaf wetness & rain forecast to calculate optimal application window.',
      actionText: 'Generate Complete Advisory',
      icon: ShieldCheck
    },
    {
      step: 7,
      title: 'Step 7: Complete Farmer Advisory Ready!',
      description: 'Farmer-friendly actionable summary complete with Best Action Window & Print/Export options.',
      actionText: 'Finish Hackathon Demo',
      icon: CheckCircle2
    }
  ];

  const currentStepInfo = steps[demoTourStep - 1] || steps[0];
  const StepIcon = currentStepInfo.icon;

  const handleStepClick = () => {
    if (demoTourStep === 1) {
      setActiveTab('doctor');
      setSelectedDemoScenarioId('demo-tomato-early-blight');
      nextDemoStep();
    } else if (demoTourStep === 2) {
      nextDemoStep();
    } else if (demoTourStep === 3) {
      nextDemoStep();
    } else if (demoTourStep === 4) {
      setActiveTab('weather');
      nextDemoStep();
    } else if (demoTourStep === 5) {
      setActiveTab('doctor');
      nextDemoStep();
    } else if (demoTourStep === 6) {
      nextDemoStep();
    } else {
      closeDemoTour();
    }
  };

  return (
    <div className="fixed inset-x-0 bottom-6 z-50 flex justify-center px-4 no-print pointer-events-auto">
      <div className="w-full max-w-2xl bg-[#081f12] border-2 border-emerald-500/80 rounded-2xl shadow-2xl p-4 sm:p-5 backdrop-blur-xl animate-bounce-subtle">
        
        {/* Top Header */}
        <div className="flex items-center justify-between pb-3 mb-3 border-b border-emerald-800/50">
          <div className="flex items-center gap-2">
            <span className="p-1.5 rounded-lg bg-amber-500 text-slate-950 font-black text-xs">
              HACKATHON DEMO MODE
            </span>
            <span className="text-xs text-emerald-300 font-bold">
              Step {demoTourStep} of 7
            </span>
          </div>

          <button
            onClick={closeDemoTour}
            className="p-1 rounded-lg text-slate-400 hover:text-white hover:bg-emerald-950 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Step Progress Stepper Bar */}
        <div className="flex gap-1.5 mb-4">
          {[1, 2, 3, 4, 5, 6, 7].map((s) => (
            <div
              key={s}
              className={`h-1.5 flex-1 rounded-full transition-all ${
                s <= demoTourStep ? 'bg-emerald-400' : 'bg-slate-800'
              }`}
            />
          ))}
        </div>

        {/* Content Body */}
        <div className="flex items-start gap-4">
          <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-500 to-green-700 flex items-center justify-center shrink-0 shadow-lg shadow-emerald-950">
            <StepIcon className="w-6 h-6 text-white" />
          </div>

          <div className="flex-1 min-w-0">
            <h4 className="text-sm font-bold text-white mb-1">
              {currentStepInfo.title}
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed">
              {currentStepInfo.description}
            </p>
          </div>
        </div>

        {/* Bottom Actions */}
        <div className="mt-4 pt-3 border-t border-emerald-900/50 flex items-center justify-between">
          <button
            onClick={closeDemoTour}
            className="text-xs text-slate-400 hover:text-slate-200 font-medium"
          >
            Exit Guided Demo
          </button>

          <button
            onClick={handleStepClick}
            className="flex items-center gap-2 px-5 py-2 rounded-xl bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-400 hover:to-green-500 text-slate-950 font-extrabold text-xs shadow-lg shadow-emerald-950 transition-all hover:scale-105"
          >
            <span>{currentStepInfo.actionText}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

      </div>
    </div>
  );
};

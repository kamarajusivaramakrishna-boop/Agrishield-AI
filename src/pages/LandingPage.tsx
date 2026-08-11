import React from 'react';
import { useAgri } from '../context/AgriContext';
import { Stethoscope, LayoutDashboard, Sparkles, ArrowRight, Play, CloudSun, MapPin, Users, CheckCircle2, ShieldCheck } from 'lucide-react';

export const LandingPage: React.FC = () => {
  const { t, setActiveTab, startDemoTour } = useAgri();

  return (
    <div className="space-y-16 pb-12">
      
      {/* Hero Section */}
      <section className="relative overflow-hidden pt-8 pb-12 rounded-3xl glass-card border border-emerald-500/30 p-6 sm:p-10">
        
        {/* Background glow graphics */}
        <div className="absolute top-0 right-0 -mt-12 -mr-12 w-96 h-96 bg-emerald-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-0 -mb-12 -ml-12 w-80 h-80 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
          
          <div className="lg:col-span-7 space-y-6">
            
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-xs font-bold">
              <Sparkles className="w-3.5 h-3.5 text-amber-400" />
              <span>COLLEGE HACKATHON EDITION • AGTECH AI 2.0</span>
            </div>

            <h1 className="text-3xl sm:text-5xl font-black text-white tracking-tight leading-tight">
              Protect Your Crops.{' '}
              <span className="bg-gradient-to-r from-emerald-400 via-green-300 to-amber-300 bg-clip-text text-transparent">
                Predict Problems.
              </span>{' '}
              Grow Smarter.
            </h1>

            <p className="text-sm sm:text-base text-slate-300 max-w-2xl leading-relaxed">
              {t.heroSubtitle} Transform real-world field photos, local microclimate weather, and location signals into simple, immediate agricultural advisories.
            </p>

            {/* CTA Action Buttons */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                onClick={() => setActiveTab('doctor')}
                className="flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-400 hover:to-green-500 text-slate-950 font-extrabold text-sm shadow-xl shadow-emerald-950/60 transition-all hover:scale-105"
              >
                <Stethoscope className="w-5 h-5 text-slate-950" />
                <span>{t.btnAnalyzeCrop}</span>
                <ArrowRight className="w-4 h-4 text-slate-950" />
              </button>

              <button
                onClick={() => setActiveTab('dashboard')}
                className="flex items-center gap-2 px-6 py-3.5 rounded-2xl bg-slate-900/90 hover:bg-emerald-950 text-emerald-300 font-bold text-sm border border-emerald-700/50 shadow-lg transition-all hover:scale-105"
              >
                <LayoutDashboard className="w-5 h-5 text-emerald-400" />
                <span>{t.btnViewDashboard}</span>
              </button>

              <button
                onClick={startDemoTour}
                className="flex items-center gap-2 px-5 py-3.5 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-sm shadow-lg shadow-amber-950/50 transition-all hover:scale-105 animate-pulse"
              >
                <Play className="w-4 h-4 fill-slate-950" />
                <span>{t.btnStartDemo}</span>
              </button>
            </div>

            {/* Trust highlights */}
            <div className="flex items-center gap-6 pt-4 text-xs text-slate-400 font-medium">
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>91%+ Vision Accuracy</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Weather Window Engine</span>
              </div>
              <div className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Telugu & Hindi Support</span>
              </div>
            </div>

          </div>

          {/* Hero AgTech Visual Container */}
          <div className="lg:col-span-5 relative">
            <div className="relative rounded-3xl overflow-hidden border-2 border-emerald-500/40 shadow-2xl group">
              <img
                src="/images/hero_field.png"
                alt="AgriShield AI scanning farmland"
                className="w-full h-80 sm:h-96 object-cover transform group-hover:scale-105 transition-transform duration-700"
              />

              {/* Animated HUD Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-[#081a10] via-transparent to-transparent flex flex-col justify-end p-5">
                <div className="glass-card p-3 rounded-2xl border border-emerald-400/50 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-3 h-3 rounded-full bg-emerald-400 animate-ping" />
                    <div>
                      <p className="text-xs font-bold text-white">Live AI Canopy Diagnostic</p>
                      <p className="text-[10px] text-emerald-300">Scanning 2.5 Acres Tomato Field</p>
                    </div>
                  </div>
                  <span className="px-2 py-1 rounded bg-emerald-500/20 text-emerald-300 font-black text-xs">
                    91% Health
                  </span>
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 4 Highlight Cards */}
      <section className="space-y-6">
        <div className="text-center space-y-2">
          <h2 className="text-2xl font-extrabold text-white">
            Built for Real-World Farming Challenges
          </h2>
          <p className="text-xs text-slate-300 max-w-xl mx-auto">
            AgriShield AI bridges computer vision, weather telemetry, and farmer advisory into one cohesive platform.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          <div className="glass-card glass-card-hover p-5 rounded-2xl space-y-3 border-t-2 border-t-emerald-400">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 flex items-center justify-center text-emerald-400 font-bold text-xl">
              🌱
            </div>
            <h3 className="text-base font-bold text-white">{t.cardDiagnosisTitle}</h3>
            <p className="text-xs text-slate-300 leading-relaxed">{t.cardDiagnosisDesc}</p>
          </div>

          <div className="glass-card glass-card-hover p-5 rounded-2xl space-y-3 border-t-2 border-t-amber-400">
            <div className="w-10 h-10 rounded-xl bg-amber-500/20 flex items-center justify-center text-amber-400 font-bold text-xl">
              🌦️
            </div>
            <h3 className="text-base font-bold text-white">{t.cardWeatherTitle}</h3>
            <p className="text-xs text-slate-300 leading-relaxed">{t.cardWeatherDesc}</p>
          </div>

          <div className="glass-card glass-card-hover p-5 rounded-2xl space-y-3 border-t-2 border-t-blue-400">
            <div className="w-10 h-10 rounded-xl bg-blue-500/20 flex items-center justify-center text-blue-400 font-bold text-xl">
              📍
            </div>
            <h3 className="text-base font-bold text-white">{t.cardLocationTitle}</h3>
            <p className="text-xs text-slate-300 leading-relaxed">{t.cardLocationDesc}</p>
          </div>

          <div className="glass-card glass-card-hover p-5 rounded-2xl space-y-3 border-t-2 border-t-green-400">
            <div className="w-10 h-10 rounded-xl bg-green-500/20 flex items-center justify-center text-green-400 font-bold text-xl">
              🧑‍🌾
            </div>
            <h3 className="text-base font-bold text-white">{t.cardFarmerTitle}</h3>
            <p className="text-xs text-slate-300 leading-relaxed">{t.cardFarmerDesc}</p>
          </div>
        </div>
      </section>

      {/* 4-Step How It Works Visual */}
      <section className="glass-card p-8 rounded-3xl border border-emerald-800/40 space-y-8">
        <div className="text-center space-y-2">
          <span className="text-xs font-bold text-emerald-400 uppercase tracking-widest">
            SIMPLE 4-STEP WORKFLOW
          </span>
          <h2 className="text-2xl font-extrabold text-white">
            {t.howItWorksTitle}
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 relative">
          
          <div className="p-5 rounded-2xl bg-[#092214] border border-emerald-800/50 space-y-3 relative">
            <div className="w-8 h-8 rounded-full bg-emerald-500 text-slate-950 font-black text-sm flex items-center justify-center">
              1
            </div>
            <h4 className="text-sm font-extrabold text-white">{t.step1Title}</h4>
            <p className="text-xs text-slate-300 leading-relaxed">{t.step1Desc}</p>
          </div>

          <div className="p-5 rounded-2xl bg-[#092214] border border-emerald-800/50 space-y-3 relative">
            <div className="w-8 h-8 rounded-full bg-emerald-500 text-slate-950 font-black text-sm flex items-center justify-center">
              2
            </div>
            <h4 className="text-sm font-extrabold text-white">{t.step2Title}</h4>
            <p className="text-xs text-slate-300 leading-relaxed">{t.step2Desc}</p>
          </div>

          <div className="p-5 rounded-2xl bg-[#092214] border border-emerald-800/50 space-y-3 relative">
            <div className="w-8 h-8 rounded-full bg-emerald-500 text-slate-950 font-black text-sm flex items-center justify-center">
              3
            </div>
            <h4 className="text-sm font-extrabold text-white">{t.step3Title}</h4>
            <p className="text-xs text-slate-300 leading-relaxed">{t.step3Desc}</p>
          </div>

          <div className="p-5 rounded-2xl bg-[#092214] border border-emerald-800/50 space-y-3 relative">
            <div className="w-8 h-8 rounded-full bg-emerald-500 text-slate-950 font-black text-sm flex items-center justify-center">
              4
            </div>
            <h4 className="text-sm font-extrabold text-white">{t.step4Title}</h4>
            <p className="text-xs text-slate-300 leading-relaxed">{t.step4Desc}</p>
          </div>

        </div>

        <div className="text-center pt-2">
          <button
            onClick={() => setActiveTab('doctor')}
            className="px-8 py-3.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-400 hover:to-green-500 text-slate-950 font-extrabold text-sm shadow-lg shadow-emerald-950 transition-all hover:scale-105"
          >
            Start Diagnosis Now
          </button>
        </div>
      </section>

    </div>
  );
};

import React, { useState } from 'react';
import { useAgri } from '../../context/AgriContext';
import { Sprout, Shield, Globe, Play, Menu, X, Check, Bell } from 'lucide-react';
import { Language } from '../../types/agri';

export const Navbar: React.FC = () => {
  const {
    language,
    setLanguage,
    t,
    demoMode,
    setDemoMode,
    startDemoTour,
    setActiveTab,
    smartAlerts
  } = useAgri();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langMenuOpen, setLangMenuOpen] = useState(false);
  const [showAlertsModal, setShowAlertsModal] = useState(false);

  const languages: { code: Language; label: string; flag: string }[] = [
    { code: 'en', label: 'English', flag: '🇬🇧' },
    { code: 'te', label: 'తెలుగు (Telugu)', flag: '🇮🇳' },
    { code: 'hi', label: 'हिन्दी (Hindi)', flag: '🇮🇳' }
  ];

  return (
    <header className="sticky top-0 z-40 glass-nav">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        
        {/* Brand Logo & Tagline */}
        <div
          onClick={() => setActiveTab('landing')}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-green-700 flex items-center justify-center shadow-lg shadow-emerald-950/40 group-hover:scale-105 transition-transform">
            <Shield className="w-6 h-6 text-white" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <span className="font-extrabold text-xl tracking-tight bg-gradient-to-r from-emerald-400 via-green-300 to-emerald-200 bg-clip-text text-transparent">
                AgriShield
              </span>
              <span className="text-xs font-semibold px-1.5 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                AI
              </span>
            </div>
            <p className="text-[10px] text-emerald-400/80 font-medium hidden sm:block">
              {t.tagline}
            </p>
          </div>
        </div>

        {/* Desktop Quick Actions & Controls */}
        <div className="hidden md:flex items-center gap-4">
          
          {/* Prominent Hackathon Start Demo Button */}
          <button
            onClick={startDemoTour}
            className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-slate-950 font-bold text-sm rounded-xl shadow-lg shadow-amber-950/40 transition-all hover:scale-105 active:scale-95 animate-pulse"
          >
            <Play className="w-4 h-4 fill-slate-950" />
            {t.btnStartDemo}
          </button>

          {/* Demo Mode Toggle Switch */}
          <div className="flex items-center gap-2 bg-emerald-950/60 px-3 py-1.5 rounded-xl border border-emerald-800/40">
            <span className="text-xs font-medium text-emerald-300">Demo Mode</span>
            <button
              onClick={() => setDemoMode(!demoMode)}
              className={`w-9 h-5 rounded-full transition-colors relative flex items-center p-0.5 ${
                demoMode ? 'bg-emerald-500' : 'bg-slate-700'
              }`}
              title="Toggle simulated demo data"
            >
              <div
                className={`w-4 h-4 rounded-full bg-white transition-transform ${
                  demoMode ? 'translate-x-4' : 'translate-x-0'
                }`}
              />
            </button>
          </div>

          {/* Smart Alerts Bell */}
          <button
            onClick={() => setShowAlertsModal(!showAlertsModal)}
            className="relative p-2 rounded-xl bg-slate-900/60 hover:bg-emerald-900/40 border border-emerald-900/50 text-emerald-400 transition-colors"
            title="Smart Notifications"
          >
            <Bell className="w-5 h-5" />
            {smartAlerts.length > 0 && (
              <span className="absolute -top-1 -right-1 w-4 h-4 bg-amber-500 text-slate-950 text-[10px] font-bold rounded-full flex items-center justify-center">
                {smartAlerts.length}
              </span>
            )}
          </button>

          {/* Language Selector Dropdown */}
          <div className="relative">
            <button
              onClick={() => setLangMenuOpen(!langMenuOpen)}
              className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900/70 hover:bg-emerald-950 border border-emerald-800/40 text-emerald-300 text-sm font-medium transition-colors"
            >
              <Globe className="w-4 h-4 text-emerald-400" />
              <span>{languages.find((l) => l.code === language)?.label.split(' ')[0]}</span>
            </button>

            {langMenuOpen && (
              <div className="absolute right-0 mt-2 w-48 rounded-xl bg-[#0c2417] border border-emerald-800/60 shadow-2xl z-50 p-1">
                {languages.map((l) => (
                  <button
                    key={l.code}
                    onClick={() => {
                      setLanguage(l.code);
                      setLangMenuOpen(false);
                    }}
                    className={`w-full text-left px-3 py-2 text-xs rounded-lg flex items-center justify-between font-medium transition-colors ${
                      language === l.code
                        ? 'bg-emerald-600 text-white'
                        : 'text-slate-300 hover:bg-emerald-900/40'
                    }`}
                  >
                    <span>{l.flag} {l.label}</span>
                    {language === l.code && <Check className="w-3.5 h-3.5" />}
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Mobile menu trigger */}
        <div className="flex md:hidden items-center gap-2">
          <button
            onClick={startDemoTour}
            className="px-2.5 py-1 bg-amber-500 text-slate-950 font-bold text-xs rounded-lg flex items-center gap-1"
          >
            <Play className="w-3 h-3 fill-slate-950" />
            Demo
          </button>
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 rounded-lg bg-emerald-950 border border-emerald-800 text-emerald-300"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden glass-card border-b border-emerald-800/50 p-4 space-y-4">
          <div className="flex items-center justify-between">
            <span className="text-xs text-emerald-400 font-semibold">Language</span>
            <div className="flex gap-1">
              {languages.map((l) => (
                <button
                  key={l.code}
                  onClick={() => setLanguage(l.code)}
                  className={`px-2.5 py-1 rounded text-xs font-bold ${
                    language === l.code
                      ? 'bg-emerald-500 text-slate-950'
                      : 'bg-slate-800 text-slate-300'
                  }`}
                >
                  {l.code.toUpperCase()}
                </button>
              ))}
            </div>
          </div>

          <div className="flex items-center justify-between pt-2 border-t border-emerald-900/40">
            <span className="text-xs text-emerald-400 font-semibold">Demo Mode</span>
            <button
              onClick={() => setDemoMode(!demoMode)}
              className={`w-9 h-5 rounded-full relative p-0.5 ${
                demoMode ? 'bg-emerald-500' : 'bg-slate-700'
              }`}
            >
              <div
                className={`w-4 h-4 rounded-full bg-white transition-transform ${
                  demoMode ? 'translate-x-4' : 'translate-x-0'
                }`}
              />
            </button>
          </div>
        </div>
      )}

      {/* Smart Alerts Popup Modal */}
      {showAlertsModal && (
        <div className="absolute right-4 top-16 w-80 sm:w-96 glass-card p-4 rounded-2xl border border-emerald-500/40 shadow-2xl z-50">
          <div className="flex items-center justify-between mb-3 pb-2 border-b border-emerald-900/60">
            <div className="flex items-center gap-2 text-emerald-300 font-bold text-sm">
              <Bell className="w-4 h-4 text-amber-400" />
              Smart Farming Alerts
            </div>
            <button
              onClick={() => setShowAlertsModal(false)}
              className="text-slate-400 hover:text-white"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="space-y-3 max-h-60 overflow-y-auto pr-1">
            {smartAlerts.map((alert) => (
              <div
                key={alert.id}
                className={`p-3 rounded-xl border text-xs ${
                  alert.type === 'warning'
                    ? 'bg-amber-950/40 border-amber-500/40 text-amber-200'
                    : alert.type === 'info'
                    ? 'bg-emerald-950/40 border-emerald-500/40 text-emerald-200'
                    : 'bg-blue-950/40 border-blue-500/40 text-blue-200'
                }`}
              >
                <div className="font-bold flex items-center justify-between mb-1">
                  <span>{alert.title}</span>
                  <span className="text-[10px] opacity-70">{alert.timestamp}</span>
                </div>
                <p className="opacity-90 leading-relaxed">{alert.message}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </header>
  );
};

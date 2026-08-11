import React from 'react';
import { useAgri } from '../../context/AgriContext';
import {
  Home,
  LayoutDashboard,
  Stethoscope,
  CloudSun,
  ShieldAlert,
  Sprout,
  History,
  MessageSquare,
  UserCheck,
  ChevronRight
} from 'lucide-react';

export const Sidebar: React.FC = () => {
  const { activeTab, setActiveTab, t } = useAgri();

  const navItems = [
    { id: 'landing', label: t.navLanding, icon: Home, badge: null },
    { id: 'dashboard', label: t.navDashboard, icon: LayoutDashboard, badge: null },
    { id: 'doctor', label: t.navDoctor, icon: Stethoscope, badge: 'AI Core' },
    { id: 'weather', label: t.navWeather, icon: CloudSun, badge: 'Live' },
    { id: 'risk', label: t.navRisk, icon: ShieldAlert, badge: null },
    { id: 'crops', label: t.navCrops, icon: Sprout, badge: null },
    { id: 'history', label: t.navHistory, icon: History, badge: null },
    { id: 'assistant', label: t.navAssistant, icon: MessageSquare, badge: 'Bot' },
    { id: 'expert', label: t.navExpert, icon: UserCheck, badge: null }
  ];

  return (
    <>
      {/* Desktop Sidebar Navigation */}
      <aside className="hidden lg:flex flex-col w-64 glass-card border-r border-emerald-800/30 p-4 sticky top-16 h-[calc(100vh-4rem)] overflow-y-auto">
        <div className="text-[11px] font-bold tracking-wider text-emerald-400/70 uppercase px-3 mb-3">
          Agriculture AI Hub
        </div>

        <nav className="space-y-1.5 flex-1">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center justify-between px-3.5 py-2.5 rounded-xl font-medium text-xs transition-all ${
                  isActive
                    ? 'bg-gradient-to-r from-emerald-600 to-green-700 text-white shadow-md shadow-emerald-950/50 font-bold'
                    : 'text-slate-300 hover:bg-emerald-950/50 hover:text-emerald-300'
                }`}
              >
                <div className="flex items-center gap-3">
                  <Icon className={`w-4 h-4 ${isActive ? 'text-white' : 'text-emerald-400'}`} />
                  <span>{item.label}</span>
                </div>

                <div className="flex items-center gap-1.5">
                  {item.badge && (
                    <span
                      className={`text-[9px] px-1.5 py-0.5 rounded font-bold ${
                        isActive
                          ? 'bg-white/20 text-white'
                          : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                      }`}
                    >
                      {item.badge}
                    </span>
                  )}
                  {isActive && <ChevronRight className="w-3.5 h-3.5 text-white/80" />}
                </div>
              </button>
            );
          })}
        </nav>

        {/* Quick Demo Trigger Box in Sidebar */}
        <div className="mt-auto pt-4 border-t border-emerald-900/40">
          <div className="p-3 rounded-xl bg-gradient-to-br from-emerald-950 to-green-950 border border-emerald-800/40 text-center">
            <p className="text-xs font-bold text-emerald-200 mb-1">Hackathon Presentation</p>
            <p className="text-[10px] text-slate-300 mb-2 leading-relaxed">
              Demonstrate complete crop scan to weather window advisory in 60s.
            </p>
            <button
              onClick={() => setActiveTab('doctor')}
              className="w-full py-1.5 bg-emerald-500 hover:bg-emerald-400 text-slate-950 text-xs font-bold rounded-lg transition-all"
            >
              Launch Crop Scan
            </button>
          </div>
        </div>
      </aside>

      {/* Mobile Bottom Navigation Bar */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-50 glass-nav border-t border-emerald-800/40 px-2 py-1.5 flex items-center justify-around">
        {[
          { id: 'landing', label: 'Home', icon: Home },
          { id: 'doctor', label: 'Doctor', icon: Stethoscope },
          { id: 'weather', label: 'Weather', icon: CloudSun },
          { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
          { id: 'assistant', label: 'Assistant', icon: MessageSquare }
        ].map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center gap-0.5 py-1 px-2 rounded-lg text-[10px] transition-colors ${
                isActive ? 'text-emerald-400 font-bold' : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'text-emerald-400' : 'text-slate-400'}`} />
              <span>{item.label}</span>
            </button>
          );
        })}
      </div>
    </>
  );
};

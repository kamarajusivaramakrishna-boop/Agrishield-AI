import React from 'react';
import { AgriProvider, useAgri } from './context/AgriContext';
import { Navbar } from './components/common/Navbar';
import { Sidebar } from './components/common/Sidebar';
import { DemoTourOverlay } from './components/demo/DemoTourOverlay';

import { LandingPage } from './pages/LandingPage';
import { DashboardPage } from './pages/DashboardPage';
import { CropDoctorPage } from './pages/CropDoctorPage';
import { WeatherPage } from './pages/WeatherPage';
import { CropRiskPage } from './pages/CropRiskPage';
import { MyCropsPage } from './pages/MyCropsPage';
import { HistoryPage } from './pages/HistoryPage';
import { AssistantPage } from './pages/AssistantPage';
import { ExpertHelpPage } from './pages/ExpertHelpPage';

const AppContent: React.FC = () => {
  const { activeTab } = useAgri();

  const renderActivePage = () => {
    switch (activeTab) {
      case 'landing':
        return <LandingPage />;
      case 'dashboard':
        return <DashboardPage />;
      case 'doctor':
        return <CropDoctorPage />;
      case 'weather':
        return <WeatherPage />;
      case 'risk':
        return <CropRiskPage />;
      case 'crops':
        return <MyCropsPage />;
      case 'history':
        return <HistoryPage />;
      case 'assistant':
        return <AssistantPage />;
      case 'expert':
        return <ExpertHelpPage />;
      default:
        return <LandingPage />;
    }
  };

  return (
    <div className="min-h-screen bg-[#05110a] text-slate-100 flex flex-col font-sans selection:bg-emerald-500 selection:text-white">
      
      {/* Top Navbar */}
      <Navbar />

      {/* Main Layout Area */}
      <div className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6 flex gap-8">
        
        {/* Desktop Sidebar */}
        <Sidebar />

        {/* Dynamic Page Content View */}
        <main className="flex-1 min-w-0">
          {renderActivePage()}
        </main>

      </div>

      {/* Footer */}
      <footer className="border-t border-emerald-900/40 bg-[#040e08] py-8 text-center text-xs text-slate-400 no-print space-y-2">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="font-bold text-white text-sm">AgriShield AI</span>
            <span className="text-[10px] text-emerald-400">© 2026 AgTech Hackathon Edition</span>
          </div>

          <p className="text-slate-400">
            Smart farming decisions, powered by AI • Built for hackathon demonstration
          </p>

          <div className="flex gap-4 text-emerald-400 font-medium text-[11px]">
            <span>Privacy Policy</span>
            <span>Terms of Service</span>
            <span>Agronomist Network</span>
          </div>
        </div>
      </footer>

      {/* Hackathon Interactive Demo Tour Overlay */}
      <DemoTourOverlay />

    </div>
  );
};

export const App: React.FC = () => {
  return (
    <AgriProvider>
      <AppContent />
    </AgriProvider>
  );
};

export default App;

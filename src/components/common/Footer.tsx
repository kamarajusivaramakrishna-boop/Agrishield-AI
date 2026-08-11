import React from 'react';
import { Link } from 'react-router-dom';
import { Activity, Github, Twitter, Facebook, Youtube, Shield, Globe, Award } from 'lucide-react';

export const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 border-t border-slate-800 text-slate-400 mt-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-12">
          {/* Brand & Overview */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-emerald-600 to-green-400 flex items-center justify-center">
                <Activity className="w-5 h-5 text-slate-950 font-bold" />
              </div>
              <span className="font-extrabold text-xl tracking-tight text-white">
                CRIC<span className="text-emerald-400">PULSE</span>
              </span>
            </Link>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Your ultimate destinations for live cricket scores, ball-by-ball commentary, match statistics, tournament points tables, player profiles, and breaking cricket news.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a href="#" className="p-2.5 rounded-xl bg-slate-900 hover:bg-emerald-600/20 hover:text-emerald-400 border border-slate-800 transition-colors">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="p-2.5 rounded-xl bg-slate-900 hover:bg-emerald-600/20 hover:text-emerald-400 border border-slate-800 transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="p-2.5 rounded-xl bg-slate-900 hover:bg-emerald-600/20 hover:text-emerald-400 border border-slate-800 transition-colors">
                <Youtube className="w-4 h-4" />
              </a>
              <a href="#" className="p-2.5 rounded-xl bg-slate-900 hover:bg-emerald-600/20 hover:text-emerald-400 border border-slate-800 transition-colors">
                <Github className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-3">
            <h4 className="font-bold text-white text-sm uppercase tracking-wider text-emerald-400">Navigation</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/live" className="hover:text-emerald-400 transition-colors">Live Cricket Scores</Link></li>
              <li><Link to="/fixtures" className="hover:text-emerald-400 transition-colors">Upcoming Fixtures</Link></li>
              <li><Link to="/results" className="hover:text-emerald-400 transition-colors">Match Results</Link></li>
              <li><Link to="/points-table" className="hover:text-emerald-400 transition-colors">Points Table</Link></li>
            </ul>
          </div>

          {/* Tournaments */}
          <div className="space-y-3">
            <h4 className="font-bold text-white text-sm uppercase tracking-wider text-emerald-400">Featured Leagues</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/points-table" className="hover:text-emerald-400 transition-colors">IPL 2026</Link></li>
              <li><Link to="/points-table" className="hover:text-emerald-400 transition-colors">ICC T20 World Cup</Link></li>
              <li><Link to="/fixtures" className="hover:text-emerald-400 transition-colors">The Ashes 2026</Link></li>
              <li><Link to="/teams" className="hover:text-emerald-400 transition-colors">World Test Championship</Link></li>
            </ul>
          </div>

          {/* Features */}
          <div className="space-y-3">
            <h4 className="font-bold text-white text-sm uppercase tracking-wider text-emerald-400">Stats & Analysis</h4>
            <ul className="space-y-2 text-sm">
              <li><Link to="/players" className="hover:text-emerald-400 transition-colors">Player Profiles</Link></li>
              <li><Link to="/teams" className="hover:text-emerald-400 transition-colors">Team Rankings & Squads</Link></li>
              <li><Link to="/live" className="hover:text-emerald-400 transition-colors">Win Probability Graph</Link></li>
              <li><Link to="/live" className="hover:text-emerald-400 transition-colors">Required Run Rate Calc</Link></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-6 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4">
          <div>
            © {new Date().getFullYear()} CricPulse Inc. All rights reserved. Professional sports platform.
          </div>
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5"><Shield className="w-3.5 h-3.5 text-emerald-400" /> Privacy Policy</span>
            <span className="flex items-center gap-1.5"><Globe className="w-3.5 h-3.5 text-emerald-400" /> Terms of Service</span>
            <span className="flex items-center gap-1.5"><Award className="w-3.5 h-3.5 text-emerald-400" /> API Integration Ready</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

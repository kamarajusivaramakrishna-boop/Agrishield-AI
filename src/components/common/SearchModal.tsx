import React, { useState, useEffect } from 'react';
import { CricketApiService } from '../../services/cricketApi';
import { Match, Team, Player } from '../../types/cricket';
import { Search, X, Trophy, Users, User, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({ isOpen, onClose }) => {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<{ matches: Match[]; teams: Team[]; players: Player[] }>({
    matches: [],
    teams: [],
    players: [],
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!query.trim()) {
      setResults({ matches: [], teams: [], players: [] });
      return;
    }

    const handler = setTimeout(async () => {
      setLoading(true);
      const res = await CricketApiService.globalSearch(query);
      setResults(res);
      setLoading(false);
    }, 250);

    return () => clearTimeout(handler);
  }, [query]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    if (isOpen) window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const totalResults = results.matches.length + results.teams.length + results.players.length;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-start justify-center pt-16 sm:pt-24 px-4 bg-slate-950/80 backdrop-blur-md">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: -20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -20 }}
          className="w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden flex flex-col max-h-[80vh]"
        >
          {/* Search Header Input */}
          <div className="flex items-center px-4 py-3.5 border-b border-slate-800 gap-3">
            <Search className="w-5 h-5 text-emerald-400 shrink-0" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search matches, teams (e.g. India, CSK), or players (e.g. Kohli)..."
              className="w-full bg-transparent text-white placeholder-slate-400 focus:outline-none text-base font-medium"
              autoFocus
            />
            {query && (
              <button onClick={() => setQuery('')} className="text-slate-400 hover:text-white p-1">
                <X className="w-4 h-4" />
              </button>
            )}
            <button onClick={onClose} className="px-2.5 py-1 text-xs font-semibold rounded-lg bg-slate-800 text-slate-300 hover:text-white">
              ESC
            </button>
          </div>

          {/* Search Results Area */}
          <div className="overflow-y-auto p-4 space-y-6 flex-1">
            {loading && (
              <div className="py-8 text-center text-slate-400 text-sm animate-pulse">Searching CricPulse database...</div>
            )}

            {!loading && query && totalResults === 0 && (
              <div className="py-8 text-center text-slate-400 text-sm">
                No results found for &ldquo;<span className="text-white font-semibold">{query}</span>&rdquo;
              </div>
            )}

            {!query && (
              <div className="py-6 text-center text-slate-400 text-sm">
                Type to search across live matches, upcoming fixtures, teams, and star players.
              </div>
            )}

            {/* Matches Result */}
            {results.matches.length > 0 && (
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold text-emerald-400 uppercase tracking-wider px-2">
                  <Trophy className="w-3.5 h-3.5" />
                  Matches ({results.matches.length})
                </div>
                <div className="grid gap-2">
                  {results.matches.map((m) => (
                    <Link
                      key={m.id}
                      to={m.status === 'LIVE' ? `/live?matchId=${m.id}` : m.status === 'COMPLETED' ? `/results` : `/fixtures`}
                      onClick={onClose}
                      className="flex items-center justify-between p-3 rounded-xl bg-slate-800/60 hover:bg-slate-800 transition-colors border border-slate-750 group"
                    >
                      <div>
                        <div className="flex items-center gap-2 text-xs text-slate-400">
                          <span className="font-semibold text-emerald-400">{m.format}</span>
                          <span>•</span>
                          <span>{m.tournament}</span>
                        </div>
                        <div className="font-semibold text-white text-sm mt-0.5">
                          {m.team1.shortName} vs {m.team2.shortName}
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <span
                          className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${
                            m.status === 'LIVE'
                              ? 'bg-rose-500/20 text-rose-400 border border-rose-500/30'
                              : m.status === 'UPCOMING'
                              ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30'
                              : 'bg-slate-700 text-slate-300'
                          }`}
                        >
                          {m.status}
                        </span>
                        <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-emerald-400 group-hover:translate-x-1 transition-all" />
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Teams Result */}
            {results.teams.length > 0 && (
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold text-emerald-400 uppercase tracking-wider px-2">
                  <Users className="w-3.5 h-3.5" />
                  Teams ({results.teams.length})
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {results.teams.map((t) => (
                    <Link
                      key={t.id}
                      to={`/teams/${t.id}`}
                      onClick={onClose}
                      className="flex items-center gap-3 p-3 rounded-xl bg-slate-800/60 hover:bg-slate-800 transition-colors border border-slate-750 group"
                    >
                      <img src={t.logo} alt={t.name} className="w-8 h-8 rounded-full object-cover border border-slate-700" />
                      <div className="min-w-0 flex-1">
                        <div className="font-semibold text-white text-sm truncate">{t.name}</div>
                        <div className="text-xs text-slate-400">{t.country}</div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-emerald-400 group-hover:translate-x-1 transition-all shrink-0" />
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {/* Players Result */}
            {results.players.length > 0 && (
              <div className="space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold text-emerald-400 uppercase tracking-wider px-2">
                  <User className="w-3.5 h-3.5" />
                  Players ({results.players.length})
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {results.players.map((p) => (
                    <Link
                      key={p.id}
                      to={`/players/${p.id}`}
                      onClick={onClose}
                      className="flex items-center gap-3 p-3 rounded-xl bg-slate-800/60 hover:bg-slate-800 transition-colors border border-slate-750 group"
                    >
                      <img src={p.avatar} alt={p.name} className="w-8 h-8 rounded-full object-cover border border-slate-700" />
                      <div className="min-w-0 flex-1">
                        <div className="font-semibold text-white text-sm truncate">{p.name}</div>
                        <div className="text-xs text-slate-400">{p.role} • {p.country}</div>
                      </div>
                      <ArrowRight className="w-4 h-4 text-slate-500 group-hover:text-emerald-400 group-hover:translate-x-1 transition-all shrink-0" />
                    </Link>
                  ))}
                </div>
              </div>
            )}
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};

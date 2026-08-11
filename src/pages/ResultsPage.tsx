import React, { useEffect, useState } from 'react';
import { CricketApiService } from '../services/cricketApi';
import { Match } from '../types/cricket';
import { MatchCard } from '../components/match/MatchCard';
import { Trophy, CheckCircle2 } from 'lucide-react';

export const ResultsPage: React.FC = () => {
  const [results, setResults] = useState<Match[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    CricketApiService.getResults().then((res) => {
      setResults(res);
      setLoading(false);
    });
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div className="border-b border-slate-800 pb-6">
        <h1 className="text-3xl font-extrabold text-white tracking-tight flex items-center gap-3">
          <Trophy className="w-8 h-8 text-amber-400" /> Recent Match Results & Scorecards
        </h1>
        <p className="text-slate-400 text-sm mt-1">Archived scorecards and detailed summaries for completed cricket matches</p>
      </div>

      {loading ? (
        <div className="py-12 text-center text-slate-400">Loading results...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {results.map((match) => (
            <div key={match.id} className="space-y-3">
              <MatchCard match={match} />
              {match.matchSummary && (
                <div className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 text-xs text-slate-300 flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{match.matchSummary}</span>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

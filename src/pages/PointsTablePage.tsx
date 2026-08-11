import React, { useEffect, useState } from 'react';
import { CricketApiService } from '../services/cricketApi';
import { PointsTableEntry } from '../types/cricket';
import { PointsTableWidget } from '../components/tables/PointsTable';
import { Trophy } from 'lucide-react';

export const PointsTablePage: React.FC = () => {
  const [iplEntries, setIplEntries] = useState<PointsTableEntry[]>([]);
  const [t20wcEntries, setT20wcEntries] = useState<PointsTableEntry[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([CricketApiService.getPointsTable('IPL'), CricketApiService.getPointsTable('T20WC')]).then(([ipl, wc]) => {
      setIplEntries(ipl);
      setT20wcEntries(wc);
      setLoading(false);
    });
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div className="border-b border-slate-800 pb-6">
        <h1 className="text-3xl font-extrabold text-white tracking-tight flex items-center gap-3">
          <Trophy className="w-8 h-8 text-amber-400" /> Tournament Points Tables & NRR Standings
        </h1>
        <p className="text-slate-400 text-sm mt-1">Official league standings, Net Run Rate (NRR), matches won, and team form</p>
      </div>

      {loading ? (
        <div className="py-12 text-center text-slate-400">Loading tournament tables...</div>
      ) : (
        <PointsTableWidget iplEntries={iplEntries} t20wcEntries={t20wcEntries} />
      )}
    </div>
  );
};

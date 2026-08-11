import React, { useEffect, useState } from 'react';
import { CricketApiService } from '../services/cricketApi';
import { Team } from '../types/cricket';
import { TeamCard } from '../components/team/TeamCard';
import { Users } from 'lucide-react';

export const TeamsPage: React.FC = () => {
  const [teams, setTeams] = useState<Team[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    CricketApiService.getTeams().then((res) => {
      setTeams(res);
      setLoading(false);
    });
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div className="border-b border-slate-800 pb-6">
        <h1 className="text-3xl font-extrabold text-white tracking-tight flex items-center gap-3">
          <Users className="w-8 h-8 text-emerald-400" /> International & League Teams
        </h1>
        <p className="text-slate-400 text-sm mt-1">Explore team profiles, squad rosters, ICC rankings, and captains</p>
      </div>

      {loading ? (
        <div className="py-12 text-center text-slate-400">Loading teams directory...</div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {teams.map((t) => (
            <TeamCard key={t.id} team={t} />
          ))}
        </div>
      )}
    </div>
  );
};

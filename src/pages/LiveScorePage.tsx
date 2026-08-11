import React, { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { CricketApiService } from '../services/cricketApi';
import { Match } from '../types/cricket';
import { BallByBallFeed } from '../components/match/BallByBall';
import { ScorecardTable } from '../components/match/ScorecardTable';
import { PartnershipView } from '../components/match/PartnershipView';
import { WinProbabilityGraph } from '../components/match/WinProbabilityGraph';
import { RRRCalculator } from '../components/match/RRRCalculator';
import { WeatherWidget } from '../components/match/WeatherWidget';
import { Activity, Flame, ShieldAlert, Users, Calculator, CloudSun, RefreshCw } from 'lucide-react';

export const LiveScorePage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const matchId = searchParams.get('matchId') || 'match-live-1';

  const [match, setMatch] = useState<Match | null>(null);
  const [liveMatches, setLiveMatches] = useState<Match[]>([]);
  const [activeTab, setActiveTab] = useState<'commentary' | 'scorecard' | 'partnerships' | 'graph' | 'calculator'>('commentary');
  const [selectedInningsIdx, setSelectedInningsIdx] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(true);

  useEffect(() => {
    let isMounted = true;
    const fetchMatch = async () => {
      setLoading(true);
      const data = await CricketApiService.getMatchById(matchId);
      const allLive = await CricketApiService.getLiveMatches();
      if (isMounted) {
        setMatch(data);
        setLiveMatches(allLive);
        setLoading(false);
      }
    };
    fetchMatch();

    const unsubscribe = CricketApiService.subscribeToLiveUpdates((updatedMatchId) => {
      if (updatedMatchId === matchId && isMounted) {
        CricketApiService.getMatchById(matchId).then((m) => {
          if (m) setMatch({ ...m });
        });
      }
    });

    return () => {
      isMounted = false;
      unsubscribe();
    };
  }, [matchId]);

  if (loading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-12 text-center text-slate-400 space-y-4">
        <RefreshCw className="w-8 h-8 animate-spin text-emerald-400 mx-auto" />
        <div>Loading live match commentary & scorecard...</div>
      </div>
    );
  }

  if (!match) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-16 text-center text-white space-y-4">
        <h2 className="text-2xl font-bold">Match Not Found</h2>
        <p className="text-slate-400">The requested live match could not be found.</p>
      </div>
    );
  }

  const currentInningsData = match.innings[selectedInningsIdx] || match.innings[0];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 space-y-8">
      {/* Selector bar for switching between live matches */}
      {liveMatches.length > 1 && (
        <div className="flex items-center gap-2 overflow-x-auto pb-2">
          <span className="text-xs font-bold text-slate-400 uppercase tracking-wider shrink-0">Live Matches:</span>
          {liveMatches.map((lm) => (
            <a
              key={lm.id}
              href={`/live?matchId=${lm.id}`}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold shrink-0 transition-colors border ${
                lm.id === match.id
                  ? 'bg-emerald-600 text-slate-950 border-emerald-500 font-bold'
                  : 'bg-slate-800 text-slate-300 border-slate-700 hover:text-white'
              }`}
            >
              {lm.team1.shortName} vs {lm.team2.shortName} ({lm.team2.scoreString || 'Live'})
            </a>
          ))}
        </div>
      )}

      {/* Main Scorecard Banner Header */}
      <div className="rounded-3xl p-6 sm:p-8 bg-gradient-to-br from-slate-900 via-slate-900 to-emerald-950/60 border border-emerald-500/30 shadow-2xl space-y-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <span className="px-2.5 py-1 rounded-full bg-rose-500/20 text-rose-400 border border-rose-500/30 text-xs font-bold uppercase tracking-wider inline-flex items-center gap-1.5 animate-pulse">
              <Flame className="w-3.5 h-3.5" /> LIVE MATCH
            </span>
            <h1 className="text-lg font-bold text-white mt-1.5">{match.title}</h1>
            <p className="text-xs text-slate-400">{match.tournament} • {match.format}</p>
          </div>
          <div className="text-right">
            <span className="text-xs text-slate-400 block font-mono">{match.venue.name}</span>
            <span className="text-xs text-emerald-400 font-semibold">{match.venue.city}, {match.venue.country}</span>
          </div>
        </div>

        {/* Live Teams Big Display */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-slate-800/40 p-6 rounded-2xl border border-slate-750">
          <div className="flex items-center gap-4">
            <img src={match.team1.logo} alt={match.team1.name} className="w-14 h-14 rounded-full object-cover border-2 border-slate-700" />
            <div>
              <h2 className="font-extrabold text-white text-xl">{match.team1.name}</h2>
              <div className="text-3xl font-black text-white font-mono mt-1">
                {match.team1.scoreString || `${match.team1.runs}/${match.team1.wickets}`}
              </div>
            </div>
          </div>

          <div className="flex items-center gap-4 md:border-l md:border-slate-750 md:pl-6">
            <img src={match.team2.logo} alt={match.team2.name} className="w-14 h-14 rounded-full object-cover border-2 border-emerald-500" />
            <div>
              <h2 className="font-extrabold text-white text-xl">{match.team2.name}</h2>
              <div className="text-3xl font-black text-emerald-400 font-mono mt-1">
                {match.team2.scoreString || `${match.team2.runs}/${match.team2.wickets}`}
              </div>
            </div>
          </div>
        </div>

        {/* Run rate & Target context bar */}
        <div className="flex flex-wrap items-center justify-between gap-4 pt-2 text-xs font-mono font-bold">
          <div className="flex items-center gap-6">
            {match.crr && <span className="text-slate-300">CRR: <strong className="text-emerald-400 text-sm">{match.crr}</strong></span>}
            {match.rrr && <span className="text-slate-300">RRR: <strong className="text-amber-400 text-sm">{match.rrr}</strong></span>}
            {match.target && <span className="text-slate-300">Target: <strong className="text-white text-sm">{match.target}</strong></span>}
          </div>

          {match.resultText && <div className="text-emerald-400 text-sm font-sans">{match.resultText}</div>}
        </div>
      </div>

      {/* Weather Widget */}
      <WeatherWidget venue={match.venue} />

      {/* Main Tabbed Navigation */}
      <div className="border-b border-slate-800 flex items-center gap-2 overflow-x-auto">
        <button
          onClick={() => setActiveTab('commentary')}
          className={`px-4 py-3 text-sm font-bold border-b-2 transition-all flex items-center gap-2 shrink-0 ${
            activeTab === 'commentary'
              ? 'border-emerald-500 text-emerald-400 bg-emerald-500/10'
              : 'border-transparent text-slate-400 hover:text-white'
          }`}
        >
          <Activity className="w-4 h-4" /> Commentary
        </button>
        <button
          onClick={() => setActiveTab('scorecard')}
          className={`px-4 py-3 text-sm font-bold border-b-2 transition-all flex items-center gap-2 shrink-0 ${
            activeTab === 'scorecard'
              ? 'border-emerald-500 text-emerald-400 bg-emerald-500/10'
              : 'border-transparent text-slate-400 hover:text-white'
          }`}
        >
          <ShieldAlert className="w-4 h-4" /> Full Scorecard
        </button>
        <button
          onClick={() => setActiveTab('partnerships')}
          className={`px-4 py-3 text-sm font-bold border-b-2 transition-all flex items-center gap-2 shrink-0 ${
            activeTab === 'partnerships'
              ? 'border-emerald-500 text-emerald-400 bg-emerald-500/10'
              : 'border-transparent text-slate-400 hover:text-white'
          }`}
        >
          <Users className="w-4 h-4" /> Partnerships & FOW
        </button>
        <button
          onClick={() => setActiveTab('graph')}
          className={`px-4 py-3 text-sm font-bold border-b-2 transition-all flex items-center gap-2 shrink-0 ${
            activeTab === 'graph'
              ? 'border-emerald-500 text-emerald-400 bg-emerald-500/10'
              : 'border-transparent text-slate-400 hover:text-white'
          }`}
        >
          <Activity className="w-4 h-4" /> Win Probability Graph
        </button>
        <button
          onClick={() => setActiveTab('calculator')}
          className={`px-4 py-3 text-sm font-bold border-b-2 transition-all flex items-center gap-2 shrink-0 ${
            activeTab === 'calculator'
              ? 'border-emerald-500 text-emerald-400 bg-emerald-500/10'
              : 'border-transparent text-slate-400 hover:text-white'
          }`}
        >
          <Calculator className="w-4 h-4" /> RRR Calculator
        </button>
      </div>

      {/* Tab Content Display */}
      {activeTab === 'commentary' && (
        <BallByBallFeed balls={match.recentBalls || []} />
      )}

      {activeTab === 'scorecard' && (
        <div className="space-y-6">
          {/* Innings Switcher Tabs */}
          {match.innings.length > 1 && (
            <div className="flex rounded-xl bg-slate-900 p-1 border border-slate-800 text-xs font-semibold w-fit">
              {match.innings.map((inn, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedInningsIdx(idx)}
                  className={`px-4 py-2 rounded-lg transition-all ${
                    selectedInningsIdx === idx ? 'bg-emerald-600 text-white font-bold' : 'text-slate-400 hover:text-white'
                  }`}
                >
                  {inn.teamName} Innings
                </button>
              ))}
            </div>
          )}

          {currentInningsData ? (
            <ScorecardTable innings={currentInningsData} />
          ) : (
            <div className="p-8 text-center text-slate-400 bg-slate-900/50 rounded-2xl">
              Scorecard being generated...
            </div>
          )}
        </div>
      )}

      {activeTab === 'partnerships' && (
        <PartnershipView
          partnerships={currentInningsData?.partnerships || []}
          fallOfWickets={currentInningsData?.fallOfWickets || []}
        />
      )}

      {activeTab === 'graph' && match.winProbability && (
        <WinProbabilityGraph data={match.winProbability} />
      )}

      {activeTab === 'calculator' && (
        <RRRCalculator initialTarget={match.target} initialOversLeft={20 - (match.team2.overs || 13.2)} />
      )}
    </div>
  );
};

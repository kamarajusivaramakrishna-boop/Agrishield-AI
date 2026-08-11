import React from 'react';
import { BallByBall } from '../../types/cricket';
import { Flame, Zap } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface BallByBallProps {
  balls: BallByBall[];
}

export const BallByBallFeed: React.FC<BallByBallProps> = ({ balls }) => {
  if (!balls || balls.length === 0) {
    return (
      <div className="p-8 text-center text-slate-400 bg-slate-900/50 rounded-2xl border border-slate-800">
        No ball-by-ball commentary available yet.
      </div>
    );
  }

  const getBallBadge = (ball: BallByBall) => {
    if (ball.isWicket) {
      return <span className="ball-wicket w-9 h-9 rounded-full flex items-center justify-center text-xs shrink-0">W</span>;
    }
    if (ball.isSix) {
      return <span className="ball-six w-9 h-9 rounded-full flex items-center justify-center text-xs shrink-0">6</span>;
    }
    if (ball.isFour) {
      return <span className="ball-four w-9 h-9 rounded-full flex items-center justify-center text-xs shrink-0">4</span>;
    }
    if (ball.runs === 0) {
      return <span className="ball-dot w-9 h-9 rounded-full flex items-center justify-center text-xs border shrink-0">0</span>;
    }
    return (
      <span className="ball-runs w-9 h-9 rounded-full flex items-center justify-center text-xs font-semibold border shrink-0">
        {ball.runs}
      </span>
    );
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between px-2 mb-2">
        <h3 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
          <Zap className="w-4 h-4 text-emerald-400" /> Ball-by-Ball Live Commentary
        </h3>
        <span className="text-xs text-slate-400 font-mono">Auto-updating feed</span>
      </div>

      <div className="space-y-2.5">
        <AnimatePresence initial={false}>
          {balls.map((b) => (
            <motion.div
              key={b.id}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0 }}
              className={`glass-card p-4 rounded-xl border flex items-start gap-4 transition-all ${
                b.isWicket
                  ? 'border-rose-500/30 bg-rose-950/20'
                  : b.isSix
                  ? 'border-purple-500/30 bg-purple-950/20'
                  : b.isFour
                  ? 'border-emerald-500/30 bg-emerald-950/20'
                  : 'border-slate-800'
              }`}
            >
              {getBallBadge(b)}
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="font-extrabold text-white text-sm font-mono">
                    {b.overNumber - 1}.{b.ballNumber}
                  </span>
                  <span className="text-[11px] text-slate-400">{b.timestamp}</span>
                </div>
                <div className="text-xs font-semibold text-emerald-400 mb-1">
                  {b.bowlerName} to {b.batsmanName}
                </div>
                <p className="text-sm text-slate-200 leading-relaxed font-sans">{b.commentary}</p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
};

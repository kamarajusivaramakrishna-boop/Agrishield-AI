import React from 'react';
import { Match } from '../../types/cricket';
import { MatchCard } from '../match/MatchCard';
import { ChevronLeft, ChevronRight, Activity } from 'lucide-react';

interface RecentMatchesCarouselProps {
  matches: Match[];
}

export const RecentMatchesCarousel: React.FC<RecentMatchesCarouselProps> = ({ matches }) => {
  const scrollRef = React.useRef<HTMLDivElement>(null);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollRef.current) {
      const { scrollLeft, clientWidth } = scrollRef.current;
      const scrollAmount = clientWidth * 0.75;
      scrollRef.current.scrollTo({
        left: direction === 'left' ? scrollLeft - scrollAmount : scrollLeft + scrollAmount,
        behavior: 'smooth',
      });
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between px-1">
        <h2 className="text-xl font-extrabold text-white tracking-tight flex items-center gap-2 font-sans">
          <Activity className="w-5 h-5 text-emerald-400" /> Live & Key Matches
        </h2>
        <div className="flex items-center gap-2">
          <button
            onClick={() => scroll('left')}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 transition-colors"
            aria-label="Previous matches"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={() => scroll('right')}
            className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white border border-slate-700 transition-colors"
            aria-label="Next matches"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Horizontal Scroll Track */}
      <div ref={scrollRef} className="flex gap-4 overflow-x-auto pb-4 pt-1 snap-x snap-mandatory scrollbar-none">
        {matches.map((m) => (
          <div key={m.id} className="min-w-[300px] sm:min-w-[340px] max-w-[360px] snap-start shrink-0">
            <MatchCard match={m} />
          </div>
        ))}
      </div>
    </div>
  );
};

import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { IdeaKit } from '../types';
import {
  Flame as FlameIcon,
  ChevronLeft as ChevronLeftIcon,
  ChevronRight as ChevronRightIcon,
  TrendingUp as TrendingUpIcon,
  ArrowRight as ArrowRightIcon
} from 'lucide-react';

interface TrendingNowScrollProps {
  ideas: IdeaKit[];
  isLoading?: boolean;
}

export const TrendingNowScroll: React.FC<TrendingNowScrollProps> = ({ ideas, isLoading }) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Top 10 most viewed/trending ideas sorted by trending score
  const top10Ideas = React.useMemo(() => {
    return [...ideas]
      .sort((a, b) => (b.trendingScore || 0) - (a.trendingScore || 0))
      .slice(0, 10);
  }, [ideas]);

  const scroll = (direction: 'left' | 'right') => {
    if (scrollContainerRef.current) {
      const scrollAmount = direction === 'left' ? -340 : 340;
      scrollContainerRef.current.scrollBy({ left: scrollAmount, behavior: 'smooth' });
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="h-6 w-48 bg-[#26231e] rounded-md animate-pulse" />
          <div className="h-6 w-20 bg-[#26231e] rounded-md animate-pulse" />
        </div>
        <div className="bg-[#2e2a25] border border-[#2e2a25] rounded-2xl overflow-x-auto flex gap-[1px] shadow-xl scrollbar-none py-0">
          {Array.from({ length: 4 }).map((_, i) => (
            <div
              key={i}
              className="w-[280px] sm:w-[320px] shrink-0 h-[220px] bg-[#1c1a17] p-5 space-y-4 animate-pulse"
            >
              <div className="h-4 w-20 bg-[#26231e] rounded-full" />
              <div className="h-5 w-4/5 bg-[#26231e] rounded-md" />
              <div className="h-3.5 w-full bg-[#26231e]/80 rounded" />
              <div className="h-12 bg-[#131211] rounded-xl border border-[#2e2a25] mt-auto" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (top10Ideas.length === 0) return null;

  return (
    <section className="space-y-3 pt-1 pb-0">
      {/* Header with Title and Scroll Controls */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-[#da684a]/10 border border-[#da684a]/30 text-[#da684a] flex items-center justify-center shrink-0">
            <FlameIcon className="w-5 h-5 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg sm:text-xl font-serif font-bold text-[#f4efe6] tracking-tight">
                Trending Now
              </h2>
            </div>
            <p className="text-xs text-[#9e988f] font-mono hidden sm:block">
              Most viewed & researched startup concepts this week
            </p>
          </div>
        </div>

        {/* Navigation buttons */}
        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => scroll('left')}
            className="p-2 bg-[#1c1a17] hover:bg-[#26231e] text-[#9e988f] hover:text-[#f4efe6] border border-[#2e2a25] rounded-xl transition cursor-pointer active:scale-95"
            aria-label="Scroll left"
          >
            <ChevronLeftIcon className="w-4 h-4" />
          </button>
          <button
            onClick={() => scroll('right')}
            className="p-2 bg-[#1c1a17] hover:bg-[#26231e] text-[#9e988f] hover:text-[#f4efe6] border border-[#2e2a25] rounded-xl transition cursor-pointer active:scale-95"
            aria-label="Scroll right"
          >
            <ChevronRightIcon className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Horizontal Scroll Track */}
      <div
        ref={scrollContainerRef}
        className="bg-[#131211] border border-[#2e2a25] rounded-2xl overflow-x-auto flex gap-[1px] shadow-xl scrollbar-none scroll-smooth snap-x snap-mandatory"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {top10Ideas.map((idea, index) => (
          <Link
            key={idea.id}
            to={`/idea/${idea.id}`}
            className="group relative w-[280px] sm:w-[320px] shrink-0 snap-start bg-[#1c1a17] hover:bg-[#23201c] p-4 sm:p-5 transition-all duration-200 flex flex-col justify-between hover:z-10 hover:shadow-md hover:shadow-black/20"
          >
            {/* Top Rank Badge & Category */}
            <div className="flex items-center justify-between gap-2 mb-3">
              <div className="flex items-center gap-1.5">
                <span className="bg-[#131211] text-[#f4efe6] font-mono text-[11px] font-bold px-2 py-0.5 rounded-md border border-[#2e2a25]">
                  #{index + 1}
                </span>
                <span className="text-[11px] font-mono text-[#9e988f] bg-[#131211] px-2 py-0.5 rounded-md border border-[#2e2a25]">
                  {idea.category}
                </span>
              </div>

              <div className="flex items-center gap-1 text-[11px] font-mono text-[#9e988f]">
                <FlameIcon className="w-3.5 h-3.5 text-[#da684a]" />
                <span>{idea.trendingScore}/100</span>
              </div>
            </div>

            {/* Title & Tagline */}
            <div className="space-y-1.5 mb-4">
              <h3 className="font-serif font-bold text-[#f4efe6] group-hover:text-[#da684a] transition text-sm sm:text-base line-clamp-1">
                {idea.title}
              </h3>
              <p className="text-xs text-[#9e988f] line-clamp-2 leading-relaxed font-normal">
                {idea.tagline}
              </p>
            </div>

            {/* Bottom Key Metric Box */}
            <div className="pt-3 border-t border-[#2e2a25] flex items-center justify-between gap-2 mt-auto font-mono">
              <div className="space-y-0.5">
                <p className="text-[10px] uppercase tracking-wider text-[#9e988f]">
                  Potential Revenue
                </p>
                <p className="text-xs font-bold text-[#f4efe6]">
                  {idea.estimatedMRR.replace(/EST|Potential/gi, '').trim()}
                </p>
              </div>

              <div className="flex items-center gap-1 text-xs font-medium text-[#da684a] group-hover:translate-x-0.5 transition">
                <span>View Blueprint</span>
                <ArrowRightIcon className="w-3.5 h-3.5" />
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
};

export default TrendingNowScroll;

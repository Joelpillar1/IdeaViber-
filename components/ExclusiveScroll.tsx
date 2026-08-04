import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { IdeaKit } from '../types';
import {
  Crown,
  ChevronLeft,
  ChevronRight,
  TrendingUp,
  ArrowRight,
  ShieldCheck,
  Zap,
  Sparkles
} from 'lucide-react';

interface ExclusiveScrollProps {
  ideas: IdeaKit[];
  isLoading?: boolean;
}

export const ExclusiveScroll: React.FC<ExclusiveScrollProps> = ({ ideas, isLoading }) => {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  // Exclusive and Limited license blueprints
  const exclusiveIdeas = React.useMemo(() => {
    return ideas
      .filter((idea) => idea.licenseInfo && (idea.licenseInfo.type === 'Exclusive' || idea.licenseInfo.type === 'Limited'))
      .sort((a, b) => {
        // Put Exclusive first, then higher trending score
        if (a.licenseInfo?.type === 'Exclusive' && b.licenseInfo?.type !== 'Exclusive') return -1;
        if (a.licenseInfo?.type !== 'Exclusive' && b.licenseInfo?.type === 'Exclusive') return 1;
        return (b.trendingScore || 0) - (a.trendingScore || 0);
      });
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

  if (exclusiveIdeas.length === 0) return null;

  return (
    <section className="space-y-3 pt-1 pb-0">
      {/* Header with Title and Scroll Controls */}
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-[#e58e38]/10 border border-[#e58e38]/30 text-[#e58e38] flex items-center justify-center shrink-0">
            <Crown className="w-5 h-5 text-[#e58e38]" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg sm:text-xl font-serif font-bold text-[#f4efe6] tracking-tight">
                Top Exclusive Blueprints
              </h2>
            </div>
            <p className="text-xs text-[#9e988f] font-mono hidden sm:block">
              High-potential execution opportunities with complete code blueprints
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
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            onClick={() => scroll('right')}
            className="p-2 bg-[#1c1a17] hover:bg-[#26231e] text-[#9e988f] hover:text-[#f4efe6] border border-[#2e2a25] rounded-xl transition cursor-pointer active:scale-95"
            aria-label="Scroll right"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Horizontal Scroll Track */}
      <div
        ref={scrollContainerRef}
        className="bg-[#131211] border border-[#2e2a25] rounded-2xl overflow-x-auto flex gap-[1px] shadow-xl scrollbar-none scroll-smooth snap-x snap-mandatory"
        style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
      >
        {exclusiveIdeas.map((idea) => {
          const isExclusive1Of1 = idea.licenseInfo?.type === 'Exclusive';

          return (
            <Link
              key={idea.id}
              to={`/idea/${idea.id}`}
              className="group relative w-[280px] sm:w-[320px] shrink-0 snap-start bg-[#1c1a17] hover:bg-[#23201c] p-4 sm:p-5 transition-all duration-200 flex flex-col justify-between hover:z-10 hover:shadow-md hover:shadow-black/20"
            >
              {/* Category Row */}
              <div className="flex items-center justify-between gap-2 mb-3">
                <span className="text-[11px] font-mono text-[#9e988f] bg-[#131211] px-2 py-0.5 rounded-md border border-[#2e2a25]">
                  {idea.category}
                </span>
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
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
};

export default ExclusiveScroll;

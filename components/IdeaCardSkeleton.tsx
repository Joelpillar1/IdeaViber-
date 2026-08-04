import React from 'react';

/**
 * Standard Blueprint Idea Card Skeleton
 * Matches the layout and dimensions of IdeaCard.tsx
 */
export const IdeaCardSkeleton: React.FC = () => {
  return (
    <div className="bg-[#1c1a17] flex flex-col justify-between overflow-hidden animate-pulse h-full">
      {/* Top Section */}
      <div className="p-4 sm:p-5 pb-3 sm:pb-4 space-y-4">
        
        {/* Category & Badges Row */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex flex-wrap items-center gap-1.5">
            <div className="h-5 w-16 bg-[#26231e] rounded-full border border-[#2e2a25]" />
            <div className="h-5 w-20 bg-[#26231e] rounded-full border border-[#2e2a25]" />
            <div className="h-5 w-14 bg-[#26231e] rounded-full border border-[#2e2a25]" />
          </div>
          <div className="h-7 w-7 bg-[#26231e] rounded-lg border border-[#2e2a25] shrink-0" />
        </div>

        {/* Title */}
        <div className="space-y-2 pt-1">
          <div className="h-5 bg-[#26231e] rounded-md w-5/6" />
          <div className="h-5 bg-[#26231e] rounded-md w-3/4" />
        </div>

        {/* Tagline / Description */}
        <div className="space-y-1.5 pt-1">
          <div className="h-3.5 bg-[#26231e]/80 rounded w-full" />
          <div className="h-3.5 bg-[#26231e]/80 rounded w-4/5" />
        </div>

        {/* Blueprint License Box */}
        <div className="p-2.5 rounded-xl border border-[#2e2a25] bg-[#131211] space-y-2">
          <div className="flex items-center justify-between">
            <div className="h-4 w-20 bg-[#26231e] rounded-md" />
            <div className="h-4 w-24 bg-[#26231e] rounded-full" />
          </div>
          <div className="h-1.5 w-full bg-[#26231e] rounded-full" />
        </div>

        {/* Tech Stack Pills */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          <div className="h-4 w-12 bg-[#131211] rounded border border-[#2e2a25]" />
          <div className="h-4 w-14 bg-[#131211] rounded border border-[#2e2a25]" />
          <div className="h-4 w-16 bg-[#131211] rounded border border-[#2e2a25]" />
        </div>

        {/* Key Metrics Grid */}
        <div className="grid grid-cols-3 gap-2 p-3 bg-[#131211] rounded-xl border border-[#2e2a25]">
          <div className="space-y-1.5 flex flex-col items-center">
            <div className="h-2.5 w-12 bg-[#26231e] rounded" />
            <div className="h-3.5 w-16 bg-[#26231e] rounded" />
          </div>
          <div className="space-y-1.5 flex flex-col items-center">
            <div className="h-2.5 w-12 bg-[#26231e] rounded" />
            <div className="h-3.5 w-10 bg-[#26231e] rounded" />
          </div>
          <div className="space-y-1.5 flex flex-col items-center">
            <div className="h-2.5 w-12 bg-[#26231e] rounded" />
            <div className="h-3.5 w-12 bg-[#26231e] rounded" />
          </div>
        </div>

      </div>

      {/* Card Action Footer */}
      <div className="px-5 py-3.5 bg-[#131211] border-t border-[#2e2a25] flex items-center justify-between gap-2">
        <div className="h-8 flex-1 bg-[#26231e] rounded-lg border border-[#2e2a25]" />
        <div className="h-8 w-24 bg-[#322d27] rounded-lg border border-[#3f3932]" />
      </div>
    </div>
  );
};

/**
 * Skeleton for Turnkey Validated Startup Kit Cards
 * Matches the showcase card layout in HomePage.tsx
 */
export const TurnkeyKitSkeleton: React.FC = () => {
  return (
    <div className="bg-[#131211] p-4 sm:p-5 rounded-2xl border border-[#2e2a25] flex flex-col justify-between space-y-4 animate-pulse">
      <div className="space-y-3">
        {/* Top Badges */}
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <div className="h-5 w-24 bg-[#26231e] rounded-full border border-[#2e2a25]" />
            <div className="h-5 w-28 bg-[#26231e] rounded-full border border-[#2e2a25]" />
          </div>
          <div className="h-5 w-28 bg-[#26231e] rounded-lg border border-[#2e2a25]" />
        </div>

        {/* Title */}
        <div className="h-6 bg-[#26231e] rounded-md w-3/4" />

        {/* Validation Box */}
        <div className="space-y-3 bg-[#1c1a17] p-3.5 rounded-xl border border-[#2e2a25]">
          <div className="space-y-1.5">
            <div className="h-3.5 w-32 bg-[#26231e] rounded" />
            <div className="h-3 w-5/6 bg-[#26231e]/80 rounded" />
          </div>
          <div className="space-y-1.5 pt-2 border-t border-[#2e2a25]/60">
            <div className="h-3.5 w-24 bg-[#26231e] rounded" />
            <div className="h-3 w-full bg-[#26231e]/80 rounded" />
          </div>
          <div className="pt-2 border-t border-[#2e2a25] grid grid-cols-2 gap-2">
            <div className="h-3 w-28 bg-[#26231e] rounded" />
            <div className="h-3 w-24 bg-[#26231e] rounded" />
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="flex items-center justify-between gap-2 pt-2 border-t border-[#2e2a25]/60">
        <div className="h-3.5 w-28 bg-[#26231e] rounded" />
        <div className="h-8 w-28 bg-[#322d27] rounded-xl border border-[#3f3932]" />
      </div>
    </div>
  );
};

/**
 * Skeleton for Table View Row
 */
export const IdeaTableRowSkeleton: React.FC = () => {
  return (
    <tr className="animate-pulse">
      <td className="py-4 px-4">
        <div className="flex items-center gap-2">
          <div className="h-4 w-4 bg-[#26231e] rounded shrink-0" />
          <div className="space-y-1 flex-1">
            <div className="h-4 w-40 bg-[#26231e] rounded" />
            <div className="h-3 w-20 bg-[#26231e]/60 rounded" />
          </div>
        </div>
      </td>
      <td className="py-4 px-4 text-right">
        <div className="h-4 w-20 bg-[#26231e] rounded ml-auto" />
      </td>
      <td className="py-4 px-4 text-center">
        <div className="h-5 w-16 bg-[#26231e] rounded-full mx-auto" />
      </td>
      <td className="py-4 px-4 text-center">
        <div className="h-4 w-12 bg-[#26231e] rounded mx-auto" />
      </td>
      <td className="py-4 px-4 text-center">
        <div className="h-4 w-12 bg-[#26231e] rounded mx-auto" />
      </td>
      <td className="py-4 px-4">
        <div className="flex gap-1">
          <div className="h-4 w-10 bg-[#26231e] rounded" />
          <div className="h-4 w-12 bg-[#26231e] rounded" />
        </div>
      </td>
      <td className="py-4 px-4">
        <div className="h-4 w-14 bg-[#26231e] rounded" />
      </td>
      <td className="py-4 px-4 text-right">
        <div className="flex justify-end gap-1.5">
          <div className="h-7 w-20 bg-[#26231e] rounded-lg" />
          <div className="h-7 w-20 bg-[#322d27] rounded-lg" />
        </div>
      </td>
    </tr>
  );
};

/**
 * Helper to render a grid of IdeaCardSkeletons
 */
export const SkeletonGrid: React.FC<{ count?: number }> = ({ count = 6 }) => {
  return (
    <div className="bg-[#2e2a25] border border-[#2e2a25] rounded-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[1px] shadow-lg">
      {Array.from({ length: count }).map((_, index) => (
        <IdeaCardSkeleton key={index} />
      ))}
    </div>
  );
};

/**
 * Helper to render a grid of TurnkeyKitSkeletons
 */
export const TurnkeySkeletonGrid: React.FC<{ count?: number }> = ({ count = 2 }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      {Array.from({ length: count }).map((_, index) => (
        <TurnkeyKitSkeleton key={index} />
      ))}
    </div>
  );
};

export default IdeaCardSkeleton;

import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { OpenSourceRepo } from '../data/openSourceRepos';
import {
  GitBranch,
  Star,
  Zap,
  ArrowUpRight,
  Share2,
  Check
} from 'lucide-react';

interface OpenSourceRepoCardProps {
  repo: OpenSourceRepo;
}

export const OpenSourceRepoCard: React.FC<OpenSourceRepoCardProps> = ({ repo }) => {
  const [shared, setShared] = useState(false);

  const handleShare = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    const shareUrl = `${window.location.origin}/repo/${repo.id}`;
    const shareData = {
      title: `${repo.name} - Open Source Startup Ideas`,
      text: repo.tagline,
      url: shareUrl,
    };

    if (navigator.share) {
      try {
        await navigator.share(shareData);
        setShared(true);
        setTimeout(() => setShared(false), 2000);
        return;
      } catch {
        // Fallback to clipboard if user cancels or share API fails
      }
    }

    try {
      await navigator.clipboard.writeText(shareUrl);
      setShared(true);
      setTimeout(() => setShared(false), 2000);
    } catch (err) {
      console.error('Failed to copy share link', err);
    }
  };

  return (
    <div className="bg-[#1c1a17] hover:bg-[#23201c] transition-all duration-200 flex flex-col justify-between overflow-hidden group relative h-full hover:z-10 hover:shadow-md hover:shadow-black/20">
      
      {/* Top Section */}
      <div className="p-5 space-y-3.5">
        
        {/* Category & Star Badge Row */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="bg-[#131211] text-[#9e988f] text-[11px] font-mono px-2.5 py-0.5 rounded-md border border-[#2e2a25] group-hover:border-[#da684a]/30 transition-colors">
              {repo.category}
            </span>
          </div>

          <div className="flex items-center gap-1 bg-[#131211] text-[#f4efe6] text-[11px] font-mono px-2.5 py-0.5 rounded-md border border-[#2e2a25] group-hover:border-[#da684a]/30 transition-colors">
            <Star className="w-3 h-3 text-amber-400 fill-amber-400 shrink-0" />
            <span>{repo.stars}</span>
          </div>
        </div>

        {/* Repository Title */}
        <Link to={`/repo/${repo.id}`} className="block group-hover:text-[#da684a] transition-colors">
          <h3 className="text-base sm:text-lg font-bold text-[#f4efe6] leading-snug tracking-tight flex items-start justify-between gap-2 font-sans">
            <span className="break-words line-clamp-2 flex items-center gap-2">
              <GitBranch className="w-4 h-4 text-[#da684a] shrink-0 mt-0.5" />
              <span>{repo.name}</span>
            </span>
            <ArrowUpRight className="w-4 h-4 text-[#9e988f] group-hover:text-[#da684a] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0 mt-0.5" />
          </h3>
        </Link>

        {/* Tagline */}
        <p className="text-[#9e988f] text-xs leading-relaxed line-clamp-2 font-normal">
          {repo.tagline}
        </p>

        {/* Minimal Tech Stack & Info */}
        <div className="flex items-center gap-1.5 pt-1 text-[10px] font-mono text-[#9e988f] whitespace-nowrap overflow-hidden text-ellipsis">
          <span className="truncate">• {repo.language}</span>
          <span className="shrink-0">• {repo.license}</span>
          <span className="shrink-0">• {repo.ideasToBuild.length} Startup Ideas</span>
        </div>

        {/* Minimal Metrics Line */}
        <div className="pt-3 border-t border-[#2e2a25] grid grid-cols-2 gap-2 text-xs font-mono">
          <div>
            <span className="text-[10px] text-[#9e988f] block uppercase tracking-wider">Startup Ideas</span>
            <span className="font-bold text-[#f4efe6] text-xs flex items-center gap-1">
              <Zap className="w-3 h-3 text-[#e58e38] shrink-0" />
              <span>{repo.ideasToBuild.length} Turnkey</span>
            </span>
          </div>
          <div className="text-right">
            <span className="text-[10px] text-[#9e988f] block uppercase tracking-wider">GitHub Stars</span>
            <span className="font-bold text-[#da684a] text-xs">{repo.stars}</span>
          </div>
        </div>

      </div>

      {/* Card Action Footer */}
      <div className="px-5 py-3 bg-[#131211] border-t border-[#2e2a25] flex items-center justify-between gap-2">
        <button
          onClick={handleShare}
          title="Share Repo Ideas"
          className={`py-1.5 px-3 rounded-lg text-xs font-mono transition flex items-center justify-center gap-1.5 cursor-pointer ${
            shared
              ? 'bg-[#26231e] text-[#f4efe6] border border-[#2e2a25]'
              : 'bg-transparent text-[#9e988f] hover:text-[#f4efe6]'
          }`}
        >
          {shared ? (
            <>
              <Check className="w-3.5 h-3.5 text-[#da684a]" />
              <span>Shared!</span>
            </>
          ) : (
            <>
              <Share2 className="w-3.5 h-3.5 text-[#9e988f]" />
              <span>Share</span>
            </>
          )}
        </button>

        <Link
          to={`/repo/${repo.id}`}
          className="btn-gradient-pill py-2 px-4 text-xs font-semibold flex items-center gap-1 hover:shadow-md hover:shadow-[#da684a]/25 hover:scale-[1.02] transition-all duration-200"
        >
          <span>Explore Ideas</span>
        </Link>
      </div>

    </div>
  );
};

export default OpenSourceRepoCard;

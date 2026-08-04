import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { IdeaKit } from '../types';
import { useAuth } from '../hooks/useAuth';
import AuthModal from './AuthModal';
import {
  Copy,
  Check,
  Bookmark,
  ArrowUpRight,
} from 'lucide-react';

interface IdeaCardProps {
  idea: IdeaKit;
}

const IdeaCard: React.FC<IdeaCardProps> = ({ idea }) => {
  const { isAuthenticated, isIdeaSaved, toggleSaveIdea } = useAuth();
  const [copiedPrompt, setCopiedPrompt] = useState(false);
  const [isAuthModalOpen, setAuthModalOpen] = useState(false);

  const isSaved = isIdeaSaved(idea.id);

  const license = idea.licenseInfo || {
    type: 'Core' as const,
    maxBuyers: 20,
    claimed: 14,
  };
  const remaining = Math.max(0, license.maxBuyers - license.claimed);

  const handleStarterKitClick = (e: React.MouseEvent) => {
    if (!isAuthenticated) {
      e.preventDefault();
      e.stopPropagation();
      setAuthModalOpen(true);
    }
  };

  const handleCopyPrompt = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard.writeText(idea.starterPrompt);
    setCopiedPrompt(true);
    setTimeout(() => setCopiedPrompt(false), 2000);
  };

  const handleBookmark = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleSaveIdea(idea.id);
  };

  return (
    <div className="bg-[#1c1a17] hover:bg-[#23201c] transition-all duration-200 flex flex-col justify-between overflow-hidden group relative h-full hover:z-10 hover:shadow-md hover:shadow-black/20">
      
      {/* Top Section */}
      <div className="p-5 space-y-3.5">
        
        {/* Category Row */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 flex-wrap">
            <span className="bg-[#131211] text-[#9e988f] text-[11px] font-mono px-2.5 py-0.5 rounded-md border border-[#2e2a25] group-hover:border-[#da684a]/30 transition-colors">
              {idea.category}
            </span>
          </div>

          <button
            onClick={handleBookmark}
            title={isSaved ? 'Remove from saved' : 'Save to my stack'}
            className={`p-1.5 rounded-lg border transition cursor-pointer ${
              isSaved
                ? 'bg-[#da684a] border-[#da684a] text-white'
                : 'bg-[#131211] border-[#2e2a25] text-[#9e988f] hover:text-[#f4efe6] hover:bg-[#26231e] hover:border-[#da684a]/40'
            }`}
          >
            <Bookmark className={`w-3.5 h-3.5 ${isSaved ? 'fill-current' : ''}`} />
          </button>
        </div>

        {/* Title */}
        <Link to={`/idea/${idea.id}`} className="block group-hover:text-[#da684a] transition-colors">
          <h3 className="text-base sm:text-lg font-bold text-[#f4efe6] leading-snug tracking-tight flex items-start justify-between gap-2 font-sans">
            <span className="break-words line-clamp-2">{idea.title}</span>
            <ArrowUpRight className="w-4 h-4 text-[#9e988f] group-hover:text-[#da684a] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform shrink-0 mt-0.5" />
          </h3>
        </Link>

        {/* Tagline */}
        <p className="text-[#9e988f] text-xs leading-relaxed line-clamp-2 font-normal">
          {idea.tagline}
        </p>

        {/* Minimal Tech Stack & Features */}
        <div className="flex flex-wrap gap-1.5 pt-1">
          {idea.recommendedStack.frontend && (
            <span className="text-[10px] font-mono text-[#9e988f]">
              • {idea.recommendedStack.frontend.split(' ')[0]}
            </span>
          )}
          {idea.recommendedStack.aiModels && (
            <span className="text-[10px] font-mono text-[#9e988f]">
              • {idea.recommendedStack.aiModels.split(' ')[0]}
            </span>
          )}
          <span className="text-[10px] font-mono text-[#9e988f]">
            • {idea.timeToMVP} ({idea.validationData?.deploymentTimeMinutes || 15}m setup)
          </span>
        </div>

        {/* Minimal Metrics Line */}
        <div className="pt-3 border-t border-[#2e2a25] grid grid-cols-2 gap-2 text-xs font-mono">
          <div>
            <span className="text-[10px] text-[#9e988f] block uppercase tracking-wider">Potential Revenue</span>
            <span className="font-bold text-[#f4efe6] text-xs">{idea.estimatedMRR.replace(/EST|Potential/gi, '').trim()}</span>
          </div>
          <div className="text-right">
            <span className="text-[10px] text-[#9e988f] block uppercase tracking-wider">Vibe Score</span>
            <span className="font-bold text-[#da684a] text-xs">{idea.vibeScore.score}%</span>
          </div>
        </div>

      </div>

      {/* Card Action Footer */}
      <div className="px-5 py-3 bg-[#131211] border-t border-[#2e2a25] flex items-center justify-between gap-2">
        <button
          onClick={handleCopyPrompt}
          className={`flex-1 py-1.5 px-3 rounded-lg text-xs font-mono transition flex items-center justify-center gap-1.5 cursor-pointer ${
            copiedPrompt
              ? 'bg-[#26231e] text-[#f4efe6] border border-[#2e2a25]'
              : 'bg-transparent text-[#9e988f] hover:text-[#f4efe6]'
          }`}
        >
          {copiedPrompt ? (
            <>
              <Check className="w-3 h-3 text-[#da684a]" />
              <span>Copied</span>
            </>
          ) : (
            <>
              <Copy className="w-3 h-3 text-[#9e988f]" />
              <span>Copy Spec</span>
            </>
          )}
        </button>

        <Link
          to={`/idea/${idea.id}`}
          onClick={handleStarterKitClick}
          className="btn-gradient-pill py-2 px-4 text-xs font-semibold flex items-center gap-1 hover:shadow-md hover:shadow-[#da684a]/25 hover:scale-[1.02] transition-all duration-200"
        >
          <span>View Blueprint</span>
        </Link>
      </div>

      <AuthModal isOpen={isAuthModalOpen} onClose={() => setAuthModalOpen(false)} />
    </div>
  );
};

export default IdeaCard;

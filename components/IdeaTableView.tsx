import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { IdeaKit } from '../types';
import { useAuth } from '../hooks/useAuth';
import AuthModal from './AuthModal';
import {
  Zap,
  Clock,
  Copy,
  Check,
  Bookmark,
  ArrowUpRight,
  CheckCircle2,
} from 'lucide-react';

import { IdeaTableRowSkeleton } from './IdeaCardSkeleton';

interface IdeaTableViewProps {
  ideas: IdeaKit[];
  isLoading?: boolean;
}

const IdeaTableView: React.FC<IdeaTableViewProps> = ({ ideas, isLoading }) => {
  const { isAuthenticated, isIdeaSaved, toggleSaveIdea } = useAuth();
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [isAuthModalOpen, setAuthModalOpen] = useState(false);

  const handleStarterKitClick = (e: React.MouseEvent) => {
    if (!isAuthenticated) {
      e.preventDefault();
      e.stopPropagation();
      setAuthModalOpen(true);
    }
  };

  const handleCopyPrompt = (e: React.MouseEvent, idea: IdeaKit) => {
    e.preventDefault();
    e.stopPropagation();
    navigator.clipboard.writeText(idea.starterPrompt);
    setCopiedId(idea.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  return (
    <div className="bg-[#1c1a17] rounded-2xl border border-[#2e2a25] overflow-hidden shadow-xl">
      <div className="block sm:hidden text-[10px] text-[#9e988f] font-mono px-4 py-2 bg-[#131211] border-b border-[#2e2a25]">
        👈 Scroll table horizontally to view full metrics →
      </div>
      <div className="overflow-x-auto w-full scrollbar-thin">
        <table className="w-full text-left text-xs font-sans min-w-[720px]">
          
          {/* Table Header */}
          <thead className="bg-[#131211] text-[#9e988f] font-mono text-[11px] uppercase border-b border-[#2e2a25]">
            <tr>
              <th className="py-3.5 px-4 font-semibold">Startup App & Kit</th>
              <th className="py-3.5 px-4 font-semibold text-right">Est. MRR</th>
              <th className="py-3.5 px-4 font-semibold text-center">Build Level</th>
              <th className="py-3.5 px-4 font-semibold text-center">MVP Cost</th>
              <th className="py-3.5 px-4 font-semibold text-center">Vibe Feasibility</th>
              <th className="py-3.5 px-4 font-semibold">Tech Stack</th>
              <th className="py-3.5 px-4 font-semibold">MVP Time</th>
              <th className="py-3.5 px-4 font-semibold text-right">Actions</th>
            </tr>
          </thead>

          {/* Table Body */}
          <tbody className="divide-y divide-[#2e2a25]">
            {isLoading ? (
              Array.from({ length: 5 }).map((_, idx) => (
                <IdeaTableRowSkeleton key={idx} />
              ))
            ) : (
              ideas.map((idea) => {
              const isSaved = isIdeaSaved(idea.id);
              return (
                <tr
                  key={idea.id}
                  className="hover:bg-[#26231e] transition group"
                >
                  
                  {/* Title & Category */}
                  <td className="py-4 px-4 max-w-xs">
                    <div className="flex items-start gap-2">
                      <button
                        onClick={(e) => {
                          e.preventDefault();
                          toggleSaveIdea(idea.id);
                        }}
                        className={`p-1 rounded transition shrink-0 mt-0.5 ${
                          isSaved ? 'text-[#da684a]' : 'text-[#6e6860] hover:text-[#f4efe6]'
                        }`}
                      >
                        <Bookmark className={`w-3.5 h-3.5 ${isSaved ? 'fill-current' : ''}`} />
                      </button>

                      <div>
                        <div className="flex items-center gap-1.5 flex-wrap">
                          <Link
                            to={`/idea/${idea.id}`}
                            className="font-bold text-[#f4efe6] hover:text-[#da684a] transition text-sm flex items-center gap-1"
                          >
                            {idea.title}
                            <ArrowUpRight className="w-3.5 h-3.5 text-[#9e988f] group-hover:text-[#da684a] transition" />
                          </Link>

                          {idea.isValidated && (
                            <span className="text-[10px] font-mono font-bold text-[#e58e38] bg-[#e58e38]/10 border border-[#e58e38]/30 px-2 py-0.2 rounded-full flex items-center gap-1">
                              <CheckCircle2 className="w-2.5 h-2.5" /> Validated
                            </span>
                          )}

                          {idea.isKillerIdea && (
                            <span className="text-[10px] font-bold text-[#da684a] bg-[#da684a]/10 border border-[#da684a]/30 px-2 py-0.2 rounded-full">
                              🔥 $20k+ MRR
                            </span>
                          )}
                        </div>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-[10px] bg-[#131211] text-[#f4efe6] px-2 py-0.5 rounded font-mono border border-[#2e2a25]">
                            {idea.category}
                          </span>
                          <span className="text-[10px] text-[#9e988f] truncate max-w-[180px]">
                            {idea.tagline}
                          </span>
                        </div>
                      </div>
                    </div>
                  </td>

                  {/* Estimated MRR */}
                  <td className="py-4 px-4 text-right font-mono font-bold text-[#e58e38] text-xs whitespace-nowrap">
                    {idea.estimatedMRR.replace(/EST|Potential/gi, '').trim()}
                  </td>

                  {/* Build Level */}
                  <td className="py-4 px-4 text-center whitespace-nowrap">
                    <span
                      className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${
                        idea.buildDifficulty === 'Easy'
                          ? 'bg-[#26231e] text-[#f4efe6] border-[#3f3932]'
                          : idea.buildDifficulty === 'Medium'
                          ? 'bg-[#26231e] text-[#e58e38] border-[#e58e38]/30'
                          : 'bg-[#26231e] text-[#da684a] border-[#da684a]/30'
                      }`}
                    >
                      {idea.buildDifficulty === 'Easy' && '⚡ Easy'}
                      {idea.buildDifficulty === 'Medium' && '⚙️ Medium'}
                      {idea.buildDifficulty === 'Hard' && '🏋️ Hard'}
                    </span>
                  </td>

                  {/* MVP Cost */}
                  <td className="py-4 px-4 text-center whitespace-nowrap">
                    <span className="text-[10px] font-mono font-bold text-[#e58e38] bg-[#26231e] px-2 py-0.5 rounded-full border border-[#e58e38]/30">
                      🌱 $0 Free Start
                    </span>
                  </td>

                  {/* Vibe Feasibility */}
                  <td className="py-4 px-4 text-center whitespace-nowrap">
                    <span className="inline-flex items-center gap-1 font-mono font-bold text-[#e58e38] bg-[#131211] text-[11px] px-2.5 py-1 rounded-full border border-[#e58e38]/30">
                      <Zap className="w-3 h-3 text-[#e58e38] fill-[#e58e38]" />
                      {idea.vibeScore.score}%
                    </span>
                  </td>

                  {/* Tech Stack */}
                  <td className="py-4 px-4">
                    <div className="flex flex-wrap gap-1 max-w-[200px]">
                      {idea.recommendedStack.frontend && (
                        <span className="text-[10px] font-mono bg-[#131211] text-[#f4efe6] px-1.5 py-0.5 rounded border border-[#2e2a25]">
                          {idea.recommendedStack.frontend.split(' ')[0]}
                        </span>
                      )}
                      {idea.recommendedStack.backend && (
                        <span className="text-[10px] font-mono bg-[#131211] text-[#f4efe6] px-1.5 py-0.5 rounded border border-[#2e2a25]">
                          {idea.recommendedStack.backend.split(' ')[0]}
                        </span>
                      )}
                      {idea.recommendedStack.aiModels && (
                        <span className="text-[10px] font-mono bg-[#da684a]/10 text-[#da684a] px-1.5 py-0.5 rounded border border-[#da684a]/30">
                          AI
                        </span>
                      )}
                    </div>
                  </td>

                  {/* Time to MVP */}
                  <td className="py-4 px-4 text-[#f4efe6] font-mono text-xs whitespace-nowrap">
                    <div className="flex items-center gap-1">
                      <Clock className="w-3 h-3 text-[#9e988f]" />
                      {idea.timeToMVP} ({idea.validationData?.deploymentTimeMinutes || 15}m setup)
                    </div>
                  </td>

                  {/* Actions */}
                  <td className="py-4 px-4 text-right whitespace-nowrap">
                    <div className="flex items-center justify-end gap-2">
                      <button
                        onClick={(e) => handleCopyPrompt(e, idea)}
                        className={`py-1 px-2.5 rounded-lg text-xs font-mono transition border ${
                          copiedId === idea.id
                            ? 'bg-[#26231e] text-[#e58e38] border-[#e58e38]/40'
                            : 'bg-[#131211] text-[#f4efe6] hover:text-white border-[#2e2a25] hover:bg-[#26231e]'
                        }`}
                        title="Copy System Prompt"
                      >
                        {copiedId === idea.id ? (
                          <span className="flex items-center gap-1">
                            <Check className="w-3 h-3 text-[#e58e38]" /> Copied
                          </span>
                        ) : (
                          <span className="flex items-center gap-1">
                            <Copy className="w-3 h-3 text-[#da684a]" /> Prompt
                          </span>
                        )}
                      </button>

                      <Link
                        to={`/idea/${idea.id}`}
                        onClick={handleStarterKitClick}
                        className="btn-gradient-pill py-1.5 px-3 text-xs font-semibold"
                      >
                        View Blueprint
                      </Link>
                    </div>
                  </td>

                </tr>
              );
            }))}
          </tbody>
        </table>
      </div>
      <AuthModal isOpen={isAuthModalOpen} onClose={() => setAuthModalOpen(false)} />
    </div>
  );
};

export default IdeaTableView;

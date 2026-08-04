import React, { useState, useEffect, useMemo } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { OPEN_SOURCE_REPOS, OpenSourceRepo, RepoStartupIdea } from '../data/openSourceRepos';
import OpenSourceRepoCard from '../components/OpenSourceRepoCard';
import {
  ArrowLeft,
  GitBranch,
  Star,
  Code,
  Sparkles,
  Zap,
  Copy,
  Check,
  Terminal,
  Clock,
  DollarSign,
  Target,
  Layers,
  BookOpen,
  ExternalLink,
  ChevronRight,
  Share2
} from 'lucide-react';

export const RepoDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const [copiedIdeaId, setCopiedIdeaId] = useState<string | null>(null);
  const [selectedIdeaId, setSelectedIdeaId] = useState<string | null>(null);
  const [shareCopied, setShareCopied] = useState(false);

  // Combine static repos with dynamically fetched repos saved in localStorage
  const allRepos = useMemo(() => {
    let customRepos: OpenSourceRepo[] = [];
    try {
      const stored = localStorage.getItem('ideaviber_custom_repos');
      if (stored) {
        customRepos = JSON.parse(stored);
      }
    } catch (e) {
      console.warn('Failed to parse custom repos from localStorage', e);
    }
    // Filter out duplicates if id matches
    const staticIds = new Set(OPEN_SOURCE_REPOS.map((r) => r.id));
    const filteredCustom = customRepos.filter((r) => !staticIds.has(r.id));
    return [...filteredCustom, ...OPEN_SOURCE_REPOS];
  }, [id]);

  const repo = allRepos.find((r) => r.id === id);

  // Scroll to top when repo id changes
  useEffect(() => {
    window.scrollTo(0, 0);
    setSelectedIdeaId(null);
  }, [id]);

  if (!repo) {
    return (
      <div className="max-w-4xl mx-auto py-16 text-center space-y-6">
        <div className="w-16 h-16 mx-auto bg-[#1c1a17] rounded-full border border-[#2e2a25] flex items-center justify-center">
          <GitBranch className="w-8 h-8 text-[#da684a]" />
        </div>
        <h1 className="text-3xl font-serif font-bold text-[#f4efe6]">Repository Not Found</h1>
        <p className="text-sm text-[#9e988f] font-mono">
          The open source repository you are looking for does not exist or has been moved.
        </p>
        <Link
          to="/#open-source"
          className="inline-flex items-center gap-2 btn-gradient-pill px-6 py-3 text-xs font-bold"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Open Source Repos</span>
        </Link>
      </div>
    );
  }

  const activeIdea = repo.ideasToBuild.find((i) => i.id === selectedIdeaId) || repo.ideasToBuild[0];

  const handleCopyPrompt = (idea: RepoStartupIdea, e: React.MouseEvent) => {
    e.stopPropagation();
    navigator.clipboard.writeText(idea.aiPromptSpec);
    setCopiedIdeaId(idea.id);
    setTimeout(() => setCopiedIdeaId(null), 2500);
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setShareCopied(true);
    setTimeout(() => setShareCopied(false), 2000);
  };

  const otherRepos = OPEN_SOURCE_REPOS.filter((r) => r.id !== repo.id);

  return (
    <div className="space-y-8 animate-in fade-in duration-300">
      
      {/* Top Breadcrumbs & Action Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 text-xs font-mono border-b border-[#2e2a25] pb-4">
        <div className="flex items-center gap-2 text-[#9e988f]">
          <Link to="/" className="hover:text-[#f4efe6] transition flex items-center gap-1">
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back Home</span>
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-[#3d3730]" />
          <Link to="/#open-source" className="hover:text-[#f4efe6] transition">
            Open Source Repos
          </Link>
          <ChevronRight className="w-3.5 h-3.5 text-[#3d3730]" />
          <span className="text-[#f4efe6] font-bold">{repo.name}</span>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleShare}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-[#1c1a17] hover:bg-[#26231e] text-[#9e988f] hover:text-[#f4efe6] border border-[#2e2a25] transition cursor-pointer"
          >
            {shareCopied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span className="text-emerald-400 font-bold">Link Copied!</span>
              </>
            ) : (
              <>
                <Share2 className="w-3.5 h-3.5" />
                <span>Share Repo</span>
              </>
            )}
          </button>

          <a
            href={repo.repoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-xl bg-[#26231e] hover:bg-[#2d2a24] text-[#f4efe6] text-xs font-mono border border-[#3f3932] transition shadow-sm"
          >
            <GitBranch className="w-3.5 h-3.5 text-[#da684a]" />
            <span>GitHub Repository</span>
            <ExternalLink className="w-3 h-3 text-[#9e988f]" />
          </a>
        </div>
      </div>

      {/* Repository Main Hero Banner */}
      <div className="bg-[#1c1a17] border border-[#2e2a25] rounded-3xl p-6 sm:p-8 shadow-2xl space-y-6 relative overflow-hidden">
        
        <div className="space-y-4">
          {/* Badges Row */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-mono font-bold bg-[#da684a]/20 text-[#da684a] border border-[#da684a]/30">
              <Code className="w-3.5 h-3.5" />
              {repo.category}
            </span>

            <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-mono font-bold bg-[#26231e] text-[#f4efe6] border border-[#2e2a25]">
              <Star className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
              {repo.stars}
            </span>

            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-mono text-[#9e988f] bg-[#131211] border border-[#2e2a25]">
              Language: {repo.language}
            </span>

            <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md text-xs font-mono text-emerald-400 bg-emerald-950/40 border border-emerald-800/40">
              {repo.license} License
            </span>
          </div>

          {/* Repository Title & Tagline */}
          <div className="pt-2">
            <h1 className="text-3xl sm:text-5xl font-serif font-extrabold text-[#f4efe6] tracking-tight flex items-center gap-3">
              <GitBranch className="w-8 h-8 sm:w-10 sm:h-10 text-[#da684a] shrink-0" />
              <span>{repo.name}</span>
            </h1>
            <p className="text-sm sm:text-base text-[#d1ccc2] font-mono mt-3 leading-relaxed max-w-3xl">
              {repo.tagline}
            </p>
          </div>
        </div>

        {/* Overview & Key Capabilities */}
        <div className="bg-[#131211] border border-[#2e2a25] rounded-2xl p-5 sm:p-6 space-y-4">
          <h2 className="text-xs font-mono uppercase tracking-wider text-[#e58e38] font-bold flex items-center gap-2">
            <BookOpen className="w-4 h-4 text-[#e58e38]" />
            Repository Overview & Core Capabilities
          </h2>
          <p className="text-xs sm:text-sm text-[#9e988f] leading-relaxed font-sans">
            {repo.description}
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
            {repo.keyCapabilities.map((cap, i) => (
              <div key={i} className="flex items-start gap-2.5 bg-[#1c1a17] p-3 rounded-xl border border-[#2e2a25] text-xs text-[#f4efe6]">
                <Check className="w-4 h-4 text-[#da684a] shrink-0 mt-0.5" />
                <span>{cap}</span>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Section: Startup Ideas Breakdown */}
      <div className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#2e2a25] pb-4">
          <div>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#f4efe6] flex items-center gap-2.5">
              <Sparkles className="w-6 h-6 text-[#da684a]" />
              Monetizable Startup Ideas to Build with {repo.name}
            </h2>
            <p className="text-xs sm:text-sm text-[#9e988f] font-mono mt-1">
              Select an idea below to inspect its execution specs, monetization strategy, and Cursor/Claude AI prompts.
            </p>
          </div>
          <span className="text-xs font-mono text-[#da684a] bg-[#da684a]/10 border border-[#da684a]/30 px-3.5 py-1.5 rounded-full self-start sm:self-auto font-bold shrink-0">
            {repo.ideasToBuild.length} Vibe-Codeable Ideas
          </span>
        </div>

        {/* Idea Selector Tabs */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {repo.ideasToBuild.map((idea, index) => {
            const isSelected = activeIdea.id === idea.id;
            return (
              <button
                key={idea.id}
                onClick={() => setSelectedIdeaId(idea.id)}
                className={`p-4 rounded-2xl text-left transition border flex flex-col justify-between space-y-3 cursor-pointer ${
                  isSelected
                    ? 'bg-[#1c1a17] border-[#da684a] shadow-xl shadow-[#da684a]/10 ring-1 ring-[#da684a]'
                    : 'bg-[#131211] border-[#2e2a25] hover:border-[#3d3730] hover:bg-[#181614]'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] font-mono font-bold uppercase text-[#e58e38] bg-[#e58e38]/10 px-2.5 py-0.5 rounded border border-[#e58e38]/30">
                    Idea 0{index + 1}
                  </span>
                  <span className="text-[11px] font-mono font-bold text-emerald-400">
                    {idea.estimatedMRR}
                  </span>
                </div>
                <h3 className="text-sm font-bold text-[#f4efe6] line-clamp-2 leading-snug">
                  {idea.title}
                </h3>
                <div className="flex items-center justify-between text-[11px] font-mono text-[#9e988f] pt-1 border-t border-[#2e2a25]/60">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3 h-3 text-[#da684a]" />
                    MVP: {idea.mvpTime}
                  </span>
                  <span className="text-[10px] text-[#e58e38]">{idea.difficulty}</span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Active Idea Detailed Breakdown Box */}
        <div className="bg-[#1c1a17] border border-[#2e2a25] rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl relative">
          
          {/* Top Row: Title, Tagline & Action Button */}
          <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-5 border-b border-[#2e2a25] pb-6">
            <div className="space-y-2 max-w-3xl">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-mono font-bold text-emerald-400 bg-emerald-950/50 px-3 py-1 rounded-lg border border-emerald-800/40">
                  💰 {activeIdea.estimatedMRR}
                </span>
                <span className="text-xs font-mono text-[#e58e38] bg-[#e58e38]/10 px-3 py-1 rounded-lg border border-[#e58e38]/30">
                  ⏱️ MVP Build Time: {activeIdea.mvpTime}
                </span>
                <span className="text-xs font-mono text-[#9e988f] bg-[#26231e] px-2.5 py-1 rounded-lg border border-[#2e2a25]">
                  Difficulty: {activeIdea.difficulty}
                </span>
              </div>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#f4efe6] tracking-tight">
                {activeIdea.title}
              </h2>
              <p className="text-sm text-[#9e988f] leading-relaxed">
                {activeIdea.tagline}
              </p>
            </div>

            <button
              onClick={(e) => handleCopyPrompt(activeIdea, e)}
              className="btn-gradient-pill text-xs py-3.5 px-6 flex items-center justify-center gap-2 shrink-0 shadow-xl cursor-pointer self-start"
            >
              {copiedIdeaId === activeIdea.id ? (
                <>
                  <Check className="w-4 h-4 text-emerald-300" />
                  <span className="text-emerald-300 font-bold">Prompt Spec Copied!</span>
                </>
              ) : (
                <>
                  <Copy className="w-4 h-4 text-white" />
                  <span>Copy AI Prompt Spec</span>
                </>
              )}
            </button>
          </div>

          {/* Grid Breakdown: Target Market & Monetization */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-[#131211] border border-[#2e2a25] rounded-2xl p-5 space-y-2">
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#e58e38]">
                <Target className="w-4 h-4 text-[#e58e38]" />
                <span>Target Audience & Customers</span>
              </div>
              <p className="text-xs sm:text-sm text-[#d1ccc2] leading-relaxed font-mono">
                {activeIdea.targetAudience}
              </p>
            </div>

            <div className="bg-[#131211] border border-[#2e2a25] rounded-2xl p-5 space-y-2">
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-emerald-400">
                <DollarSign className="w-4 h-4 text-emerald-400" />
                <span>Monetization & Pricing Strategy</span>
              </div>
              <p className="text-xs sm:text-sm text-[#d1ccc2] leading-relaxed font-mono">
                {activeIdea.monetization}
              </p>
            </div>
          </div>

          {/* How to Plug In Repo Strategy */}
          <div className="bg-[#131211] border border-[#2e2a25] rounded-2xl p-5 space-y-2">
            <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#da684a]">
              <Layers className="w-4 h-4 text-[#da684a]" />
              <span>How to Plug In {repo.name}</span>
            </div>
            <p className="text-xs sm:text-sm text-[#f4efe6] leading-relaxed font-mono">
              {activeIdea.howToBuild}
            </p>
          </div>

          {/* AI Prompt Spec Box */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center justify-between text-xs font-mono text-[#9e988f]">
              <span className="flex items-center gap-2 text-[#e58e38] font-bold">
                <Terminal className="w-4 h-4" />
                Execution Spec Prompt for Cursor, Claude & AI Studio
              </span>
              <span className="text-[11px] text-emerald-400">Ready for Vibe Coding</span>
            </div>

            <div className="bg-[#0b0a09] border border-[#2e2a25] rounded-2xl p-5 font-mono text-xs text-[#d1ccc2] leading-relaxed overflow-x-auto relative shadow-inner">
              <pre className="whitespace-pre-wrap">{activeIdea.aiPromptSpec}</pre>
            </div>
          </div>

        </div>
      </div>

      {/* Explore Other Open Source Repositories */}
      {otherRepos.length > 0 && (
        <div className="pt-8 space-y-6">
          <div className="flex items-center justify-between border-b border-[#2e2a25] pb-3">
            <h3 className="text-xl font-serif font-bold text-[#f4efe6] flex items-center gap-2">
              <GitBranch className="w-5 h-5 text-[#da684a]" />
              Explore More Open Source Foundations
            </h3>
            <Link
              to="/#open-source"
              className="text-xs font-mono text-[#da684a] hover:underline flex items-center gap-1"
            >
              <span>View All Repos</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          <div className="bg-[#2e2a25] border border-[#2e2a25] rounded-2xl overflow-hidden grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-[1px] shadow-xl">
            {otherRepos.map((otherRepo) => (
              <OpenSourceRepoCard key={otherRepo.id} repo={otherRepo} />
            ))}
          </div>
        </div>
      )}

    </div>
  );
};

export default RepoDetailPage;

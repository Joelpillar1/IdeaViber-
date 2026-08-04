import React, { useState, useMemo } from 'react';
import { OPEN_SOURCE_REPOS, OpenSourceRepo } from '../data/openSourceRepos';
import OpenSourceRepoCard from './OpenSourceRepoCard';
import {
  GitBranch,
  Sparkles
} from 'lucide-react';

export const OpenSourceReposSection: React.FC = () => {
  const [selectedRepoCategory, setSelectedRepoCategory] = useState<string>('All');

  // Custom dynamically fetched repos stored in localStorage (if any exist)
  const [customRepos] = useState<OpenSourceRepo[]>(() => {
    try {
      const stored = localStorage.getItem('ideaviber_custom_repos');
      return stored ? JSON.parse(stored) : [];
    } catch (e) {
      return [];
    }
  });

  // Merge static repos with custom repos
  const allRepos = useMemo(() => {
    const staticIds = new Set(OPEN_SOURCE_REPOS.map((r) => r.id));
    const uniqueCustom = customRepos.filter((r) => !staticIds.has(r.id));
    return [...uniqueCustom, ...OPEN_SOURCE_REPOS];
  }, [customRepos]);

  const categories = useMemo(() => {
    const cats = new Set(allRepos.map((r) => r.category));
    return ['All', ...Array.from(cats)];
  }, [allRepos]);

  const filteredRepos = useMemo(() => {
    if (selectedRepoCategory === 'All') return allRepos;
    return allRepos.filter((r) => r.category === selectedRepoCategory);
  }, [selectedRepoCategory, allRepos]);

  return (
    <section id="open-source" className="space-y-6 pt-4">
      
      {/* Header Banner */}
      <div className="bg-[#1c1a17] border border-[#2e2a25] rounded-3xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 relative z-10">
          <div className="space-y-2 max-w-2xl">
            <div className="inline-flex items-center gap-1.5 bg-[#da684a]/20 text-[#da684a] border border-[#da684a]/30 px-3 py-1 rounded-full text-xs font-mono font-bold">
              <GitBranch className="w-3.5 h-3.5 text-[#da684a]" />
              OPEN SOURCE STARTUP FOUNDATIONS
            </div>
            <h2 className="text-2xl sm:text-4xl font-serif font-extrabold text-[#f4efe6] tracking-tight">
              Build $10k+ SaaS Products on Open Source Repos
            </h2>
            <p className="text-xs sm:text-sm text-[#9e988f] leading-relaxed font-mono">
              Don't reinvent the wheel. Pick a battle-tested open-source GitHub repository, explore turnkey monetizable startup ideas, and copy ready-to-use Cursor & Claude execution prompts.
            </p>
          </div>

          <div className="flex flex-col items-start sm:items-end gap-2 shrink-0">
            <div className="flex items-center gap-2 text-xs font-mono text-[#e58e38] bg-[#26231e] px-3.5 py-2 rounded-xl border border-[#e58e38]/30">
              <Sparkles className="w-4 h-4 text-[#e58e38]" />
              <span>{allRepos.length} Repositories · {allRepos.reduce((acc, r) => acc + r.ideasToBuild.length, 0)} Turnkey Ideas</span>
            </div>
          </div>
        </div>
      </div>

      {/* Categories Filter Tabs */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-2 scrollbar-none border-b border-[#2e2a25]">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedRepoCategory(cat)}
            className={`px-3.5 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition border cursor-pointer ${
              selectedRepoCategory === cat
                ? 'bg-[#f4efe6] text-[#131211] border-[#f4efe6] font-bold'
                : 'bg-[#1c1a17] text-[#9e988f] border-[#2e2a25] hover:text-[#f4efe6] hover:border-[#3f3932]'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Connected Grid Layout of Open Source Repositories */}
      <div className="bg-[#2e2a25] border border-[#2e2a25] rounded-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[1px] shadow-xl">
        {filteredRepos.map((repo) => (
          <OpenSourceRepoCard key={repo.id} repo={repo} />
        ))}
      </div>

    </section>
  );
};

export default OpenSourceReposSection;

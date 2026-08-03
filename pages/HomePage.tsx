import React, { useState, useMemo, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { INITIAL_IDEAS, CATEGORIES } from '../constants';
import { useAuth } from '../hooks/useAuth';
import IdeaCard from '../components/IdeaCard';
import IdeaTableView from '../components/IdeaTableView';
import { SkeletonGrid } from '../components/IdeaCardSkeleton';
import TrendingNowScroll from '../components/TrendingNowScroll';
import ExclusiveScroll from '../components/ExclusiveScroll';
import VibeGeneratorModal from '../components/VibeGeneratorModal';
import AuthModal from '../components/AuthModal';
import {
  Search,
  Sparkles,
  Zap,
  TrendingUp,
  SlidersHorizontal,
  LayoutGrid,
  List,
  CheckCircle2,
  ArrowRight,
  Terminal,
  Code2,
  Download,
  Rocket,
  ShieldCheck,
  Star,
  Plus,
  ArrowUpRight
} from 'lucide-react';

const HomePage: React.FC = () => {
  const { isAuthenticated, customBlueprints } = useAuth();
  
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('All');
  const [validatedOnlyFilter, setValidatedOnlyFilter] = useState(false);
  const [killerOnlyFilter, setKillerOnlyFilter] = useState(false);
  const [aiOnlyFilter, setAiOnlyFilter] = useState(false);
  const [viewMode, setViewMode] = useState<'grid' | 'table'>('grid');
  const [sortBy, setSortBy] = useState<'trending' | 'mrr' | 'vibe'>('trending');
  const [isGeneratorOpen, setGeneratorOpen] = useState(false);
  const [isAuthModalOpen, setAuthModalOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [isFilterLoading, setIsFilterLoading] = useState(false);

  // Initial loading simulation for smooth perceived performance
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 300);
    return () => clearTimeout(timer);
  }, []);

  // Filter transition effect for feedback when switching categories or search filters
  useEffect(() => {
    setIsFilterLoading(true);
    const timer = setTimeout(() => {
      setIsFilterLoading(false);
    }, 200);
    return () => clearTimeout(timer);
  }, [selectedCategory, selectedDifficulty, validatedOnlyFilter, killerOnlyFilter, aiOnlyFilter, sortBy, searchQuery]);

  const scrollToIdeas = (e: React.MouseEvent) => {
    e.preventDefault();
    const el = document.getElementById('ideas');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleGetStarterKitClick = (e: React.MouseEvent) => {
    if (!isAuthenticated) {
      e.preventDefault();
      setAuthModalOpen(true);
    }
  };

  // Combine static initial ideas with any user-generated custom blueprints
  const allIdeas = useMemo(() => {
    return [...customBlueprints, ...INITIAL_IDEAS];
  }, [customBlueprints]);

  // Validated ideas subset (Ideas with turnkey templates, boilerplates, and starter kits)
  const validatedIdeas = useMemo(() => {
    return allIdeas.filter((idea) => idea.isValidated);
  }, [allIdeas]);

  // Killer list ideas subset
  const killerIdeas = useMemo(() => {
    return allIdeas.filter((idea) => idea.isKillerIdea);
  }, [allIdeas]);

  // Filter and sort ideas
  const filteredIdeas = useMemo(() => {
    return allIdeas
      .filter((idea) => {
        const matchesCategory =
          selectedCategory === 'All' || idea.category === selectedCategory;

        const matchesDifficulty =
          selectedDifficulty === 'All' || idea.buildDifficulty === selectedDifficulty;

        const matchesValidated = !validatedOnlyFilter || Boolean(idea.isValidated);
        const matchesKiller = !killerOnlyFilter || Boolean(idea.isKillerIdea);
        const matchesAi = !aiOnlyFilter || Boolean(idea.canBuildWithAI);

        const q = searchQuery.toLowerCase().trim();
        const matchesSearch =
          !q ||
          idea.title.toLowerCase().includes(q) ||
          idea.tagline.toLowerCase().includes(q) ||
          idea.category.toLowerCase().includes(q) ||
          idea.starterPrompt.toLowerCase().includes(q) ||
          Object.values(idea.recommendedStack)
            .join(' ')
            .toLowerCase()
            .includes(q);

        return (
          matchesCategory &&
          matchesDifficulty &&
          matchesValidated &&
          matchesKiller &&
          matchesAi &&
          matchesSearch
        );
      })
      .sort((a, b) => {
        if (sortBy === 'trending') return b.trendingScore - a.trendingScore;
        if (sortBy === 'vibe') return b.vibeScore.score - a.vibeScore.score;
        if (sortBy === 'mrr') {
          const valA = parseInt(a.estimatedMRR.replace(/[^0-9]/g, '')) || 0;
          const valB = parseInt(b.estimatedMRR.replace(/[^0-9]/g, '')) || 0;
          return valB - valA;
        }
        return 0;
      });
  }, [allIdeas, selectedCategory, selectedDifficulty, validatedOnlyFilter, killerOnlyFilter, aiOnlyFilter, searchQuery, sortBy]);

  return (
    <div className="space-y-12">
      
      {/* Hero Section - Frameless Minimalist Centered Layout */}
      <section className="relative text-center py-10 sm:py-16 px-4 flex flex-col items-center justify-center space-y-6 max-w-4xl mx-auto">
        
        {/* Top Logo / Brand Badge */}
        <div className="inline-flex items-center gap-2 text-[#da684a] font-mono text-xs sm:text-sm font-semibold tracking-wide bg-[#131211] border border-[#2e2a25] px-3.5 py-1.5 rounded-full shadow-inner">
          <Star className="w-4 h-4 fill-[#da684a] text-[#da684a]" />
          <span className="text-[#f4efe6]">IdeaVibe</span>
        </div>

        {/* Headline */}
        <h1 className="text-3xl sm:text-5xl lg:text-6xl font-serif font-extrabold text-[#f4efe6] tracking-tight leading-tight max-w-3xl">
          Skip 40+ hours of <br className="hidden sm:inline" />
          <span className="text-[#da684a]">startup research</span>
        </h1>

        {/* Subtitle */}
        <p className="text-[#9e988f] text-xs sm:text-base max-w-2xl mx-auto leading-relaxed font-mono">
          Discover curated startup opportunities backed by market validation, competitor research, pricing insights, and real demand signals—so you can build with confidence, not guesswork.
        </p>

        {/* Search & Actions Block */}
        <div className="w-full max-w-lg space-y-3 pt-2">
          {/* Search Input Box */}
          <div className="relative w-full">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4.5 h-4.5 text-[#9e988f]" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  const el = document.getElementById('ideas');
                  if (el) el.scrollIntoView({ behavior: 'smooth' });
                }
              }}
              placeholder='SaaS ideas with $10k potential'
              className="w-full bg-[#131211] border border-[#2e2a25] focus:border-[#da684a] rounded-xl py-3.5 pl-11 pr-4 text-[#f4efe6] placeholder-[#7d776d] font-mono text-xs sm:text-sm focus:outline-none transition shadow-inner text-center sm:text-left"
            />
          </div>

          {/* Primary CTA Button */}
          <button
            onClick={(e) => {
              e.preventDefault();
              const el = document.getElementById('ideas');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }}
            className="w-full bg-[#f4efe6] hover:bg-white text-[#131211] font-mono font-bold text-xs sm:text-sm py-3.5 px-6 rounded-xl transition flex items-center justify-center gap-2 shadow-lg active:scale-[0.99] cursor-pointer"
          >
            <Search className="w-4 h-4 text-[#131211]" />
            <span>Search Blueprints</span>
          </button>
        </div>

        {/* Bottom Quick Links / Navigation */}
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-4 text-[11px] sm:text-xs font-mono text-[#9e988f] pt-1">
          <a
            href="#exclusive-scroll"
            className="hover:text-[#f4efe6] transition border-b border-transparent hover:border-[#e58e38]"
          >
            Featured Blueprints
          </a>
          <span>·</span>
          <a
            href="#ideas"
            onClick={scrollToIdeas}
            className="hover:text-[#f4efe6] transition border-b border-transparent hover:border-[#da684a]"
          >
            Explore All Blueprints
          </a>
          <span>·</span>
          <a
            href="#ideas"
            onClick={scrollToIdeas}
            className="hover:text-[#f4efe6] transition border-b border-transparent hover:border-[#da684a]"
          >
            High MRR
          </a>
          <span>·</span>
          <button
            onClick={scrollToIdeas}
            className="hover:text-[#f4efe6] transition border-b border-transparent hover:border-[#da684a] cursor-pointer"
          >
            Execution Vault
          </button>
        </div>

      </section>

      {/* TRENDING NOW HORIZONTAL SCROLL SECTION */}
      <TrendingNowScroll ideas={allIdeas} isLoading={isLoading} />

      {/* TOP EXCLUSIVE BLUEPRINTS SCROLL SECTION */}
      <div id="exclusive-scroll">
        <ExclusiveScroll ideas={allIdeas} isLoading={isLoading} />
      </div>



      {/* Killer List Showcase Banner */}
      <section className="bg-[#1c1a17] border border-[#2e2a25] rounded-3xl p-6 sm:p-8 shadow-2xl">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
          <div className="space-y-2 max-w-xl">
            <div className="inline-flex items-center gap-1.5 bg-[#da684a]/20 text-[#da684a] border border-[#da684a]/30 px-3 py-1 rounded-full text-xs font-mono font-bold">
              🔥 $20k+ KILLER LIST VAULT
            </div>
            <h2 className="text-2xl sm:text-3xl font-serif text-[#f4efe6] tracking-tight">
              High-Yield Blueprints ($20k+ MRR Benchmark)
            </h2>
            <p className="text-xs sm:text-sm text-[#9e988f] leading-relaxed">
              Curated blueprints engineered for rapid execution, high retention, and proven $20k+ MRR benchmarks. Designed for vibe-coding with Cursor and Claude.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <button
              onClick={() => {
                setKillerOnlyFilter(!killerOnlyFilter);
                if (!killerOnlyFilter) setSelectedCategory('All');
              }}
              className={`px-5 py-3 rounded-xl font-bold text-xs sm:text-sm transition flex items-center gap-2 border shadow-lg ${
                killerOnlyFilter
                  ? 'bg-[#da684a] text-white border-[#da684a] font-extrabold'
                  : 'bg-[#131211] text-[#da684a] border-[#da684a]/40 hover:bg-[#26231e]'
              }`}
            >
              <span>{killerOnlyFilter ? 'Showing Killer List Only' : 'Filter $20k+ Killer Ideas'}</span>
              <span className="bg-[#1c1a17] text-[#da684a] text-[10px] font-mono px-2 py-0.5 rounded-full border border-[#da684a]/30">
                {killerIdeas.length}
              </span>
            </button>
          </div>
        </div>
      </section>

      {/* Vault Filters & View Switcher */}
      <section id="ideas" className="space-y-6">
        
        <div className="flex flex-col space-y-4 border-b border-[#2e2a25] pb-4">
          
          {/* Top Row: Categories */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 overflow-x-auto pb-2 scrollbar-none">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap transition border ${
                    selectedCategory === cat
                      ? 'bg-[#f4efe6] text-[#131211] border-[#f4efe6] font-bold'
                      : 'bg-[#1c1a17] text-[#9e988f] border-[#2e2a25] hover:text-[#f4efe6] hover:border-[#3f3932]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Bottom Row: Build Level, Validated Filter, AI Filter, Sort, Layout */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-[#2e2a25]">
            
            {/* Build Level Pills */}
            <div className="flex flex-wrap items-center gap-1.5 text-xs font-mono">
              <span className="text-[#9e988f] mr-1 flex items-center gap-1">
                <SlidersHorizontal className="w-3.5 h-3.5 text-[#da684a]" />
                Level:
              </span>
              {['All', 'Easy', 'Medium', 'Hard'].map((lvl) => (
                <button
                  key={lvl}
                  onClick={() => setSelectedDifficulty(lvl)}
                  className={`px-2.5 py-1 rounded-lg text-xs transition border ${
                    selectedDifficulty === lvl
                      ? 'bg-[#da684a] text-white border-[#da684a] font-bold'
                      : 'bg-[#1c1a17] text-[#9e988f] border-[#2e2a25] hover:text-[#f4efe6]'
                  }`}
                >
                  {lvl === 'All' && 'All Levels'}
                  {lvl === 'Easy' && '⚡ Easy'}
                  {lvl === 'Medium' && '⚙️ Medium'}
                  {lvl === 'Hard' && '🏋️ Hard'}
                </button>
              ))}

              {/* Validated Ideas Toggle */}
              <button
                onClick={() => setValidatedOnlyFilter(!validatedOnlyFilter)}
                className={`ml-1 px-2.5 py-1 rounded-lg text-xs font-mono transition border flex items-center gap-1 ${
                  validatedOnlyFilter
                    ? 'bg-[#e58e38]/20 text-[#e58e38] border-[#e58e38]/50 font-bold'
                    : 'bg-[#1c1a17] text-[#9e988f] border-[#2e2a25] hover:text-[#f4efe6]'
                }`}
              >
                <CheckCircle2 className="w-3 h-3 text-[#e58e38]" />
                Validated Ideas
              </button>

              {/* AI Codeable Filter Toggle */}
              <button
                onClick={() => setAiOnlyFilter(!aiOnlyFilter)}
                className={`ml-1 px-2.5 py-1 rounded-lg text-xs font-mono transition border flex items-center gap-1 ${
                  aiOnlyFilter
                    ? 'bg-[#26231e] text-[#da684a] border-[#da684a]/50 font-bold'
                    : 'bg-[#1c1a17] text-[#9e988f] border-[#2e2a25] hover:text-[#f4efe6]'
                }`}
              >
                <Sparkles className="w-3 h-3 text-[#da684a]" />
                Built with AI Only
              </button>
            </div>

            {/* Sort & Layout Controls */}
            <div className="flex items-center justify-end gap-3 shrink-0">
              
              {/* Sort Select */}
              <div className="flex items-center gap-2 text-xs font-mono text-[#9e988f]">
                <span>Sort:</span>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as any)}
                  className="bg-[#1c1a17] border border-[#2e2a25] text-[#f4efe6] text-xs rounded-lg px-2.5 py-1 focus:outline-none focus:border-[#da684a] font-sans"
                >
                  <option value="trending">🔥 Trending Score</option>
                  <option value="mrr">💰 Highest Est. MRR ($20k+)</option>
                  <option value="vibe">⚡ Vibe Codeability</option>
                </select>
              </div>

              {/* View Mode Toggle */}
              <div className="flex items-center bg-[#1c1a17] p-1 rounded-xl border border-[#2e2a25] text-[#9e988f]">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-1.5 rounded-lg transition ${
                    viewMode === 'grid' ? 'bg-[#da684a] text-white' : 'hover:text-[#f4efe6]'
                  }`}
                  title="Grid View"
                >
                  <LayoutGrid className="w-3.5 h-3.5" />
                </button>
                <button
                  onClick={() => setViewMode('table')}
                  className={`p-1.5 rounded-lg transition ${
                    viewMode === 'table' ? 'bg-[#da684a] text-white' : 'hover:text-[#f4efe6]'
                  }`}
                  title="Table View"
                >
                  <List className="w-3.5 h-3.5" />
                </button>
              </div>

            </div>

          </div>

        </div>

        {/* Results Count & Filter Indicator */}
        <div className="flex items-center justify-between text-xs font-mono text-[#9e988f] px-1">
          <span>
            Showing <strong className="text-[#f4efe6] font-bold">{filteredIdeas.length}</strong> {selectedCategory === 'All' ? 'startup ideas' : selectedCategory}
          </span>
          {searchQuery && (
            <span>
              Matching query: <span className="text-[#da684a]">"{searchQuery}"</span>
            </span>
          )}
        </div>

        {/* Display Ideas */}
        {(isLoading || isFilterLoading) ? (
          viewMode === 'grid' ? (
            <SkeletonGrid count={6} />
          ) : (
            <IdeaTableView ideas={[]} isLoading={true} />
          )
        ) : filteredIdeas.length === 0 ? (
          <div className="bg-[#1c1a17] border border-[#2e2a25] rounded-2xl p-12 text-center space-y-4">
            <div className="w-12 h-12 bg-[#26231e] rounded-2xl flex items-center justify-center text-[#9e988f] mx-auto">
              <Search className="w-6 h-6" />
            </div>
            <h3 className="text-lg font-bold text-[#f4efe6]">No blueprints matched your search</h3>
            <p className="text-xs text-[#9e988f] max-w-sm mx-auto">
              Try searching for broader keywords or use our AI Generator to craft a custom blueprint for your concept.
            </p>
            <button
              onClick={() => setGeneratorOpen(true)}
              className="px-4 py-2 bg-[#da684a] hover:bg-[#f0785a] text-white text-xs font-semibold rounded-xl transition inline-flex items-center gap-1.5"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-200" />
              <span>Generate Blueprint with AI</span>
            </button>
          </div>
        ) : viewMode === 'grid' ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredIdeas.map((idea) => (
              <IdeaCard key={idea.id} idea={idea} />
            ))}
          </div>
        ) : (
          <IdeaTableView ideas={filteredIdeas} />
        )}

      </section>

      {/* Vibe Code Matrix Explanation */}
      <section className="bg-[#1c1a17] border border-[#2e2a25] rounded-3xl p-8 sm:p-10 relative overflow-hidden">
        <div className="max-w-3xl space-y-4">
          <div className="inline-flex items-center gap-1.5 bg-[#e58e38]/10 text-[#e58e38] border border-[#e58e38]/20 px-3 py-1 rounded-full text-xs font-mono font-bold">
            <Zap className="w-3.5 h-3.5 fill-current" />
            The Vibe Code Matrix
          </div>
          <h2 className="text-2xl sm:text-3xl font-serif text-[#f4efe6] tracking-tight">
            How do we score Vibe Feasibility?
          </h2>
          <p className="text-xs sm:text-sm text-[#9e988f] leading-relaxed">
            An app gets a <strong>90%+ Vibe Score</strong> if 80%+ of its functional code, backend routing, and UI design can be generated directly by Cursor or Claude using modern TypeScript stack primitives (Expo, Express, Gemini API, Supabase, Tailwind).
          </p>
          <div className="pt-2 flex items-center gap-4">
            <button
              onClick={() => setGeneratorOpen(true)}
              className="bg-[#f4efe6] hover:bg-white text-[#131211] text-xs font-bold px-4 py-2.5 rounded-xl transition flex items-center gap-1.5 shadow-md"
            >
              <span>Test Your Idea's Vibe Score</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </section>

      {/* Modals */}
      <VibeGeneratorModal isOpen={isGeneratorOpen} onClose={() => setGeneratorOpen(false)} />
      <AuthModal isOpen={isAuthModalOpen} onClose={() => setAuthModalOpen(false)} />

    </div>
  );
};

export default HomePage;

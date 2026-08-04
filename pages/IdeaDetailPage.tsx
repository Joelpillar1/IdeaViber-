import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { INITIAL_IDEAS } from '../constants';
import { useAuth } from '../hooks/useAuth';
import { getDefaultCostModel, getEnhancedCostModel, isMobileApp } from '../utils/costModel';
import { getDetailedStarterPrompt } from '../utils/promptGenerator';
import { getDetailedMarketingBattleplan } from '../utils/marketingGenerator';
import { generateInvestorMemoMarkdown } from '../utils/investorMemoGenerator';
import { getIdeaConceptDetail } from '../utils/conceptGenerator';
import AuthModal from '../components/AuthModal';
import { ValidationProofScreenshots } from '../components/ValidationProofScreenshots';
import { RevenueSimulator } from '../components/RevenueSimulator';
import {
  ArrowLeft,
  Copy,
  Check,
  Zap,
  Clock,
  Bookmark,
  Terminal,
  Sparkles,
  Share2,
  Code2,
  Rocket,
  DollarSign,
  Layers,
  Download,
  ChevronRight,
  CheckCircle2,
  ShieldCheck,
  CreditCard,
  Server,
  TrendingUp,
  Smartphone,
  Eye,
  Apple,
  Lightbulb,
  Calculator,
} from 'lucide-react';

const IdeaDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { customBlueprints, isIdeaSaved, toggleSaveIdea, user, isAuthenticated } = useAuth();

  const [activeTab, setActiveTab] = useState<'validation' | 'stack' | 'cost' | 'prompt' | 'marketing' | 'monetization' | 'simulator'>('validation');
  const [copiedPrompt, setCopiedPrompt] = useState(false);
  const [copiedAssetKey, setCopiedAssetKey] = useState<string | null>(null);
  const [isAuthModalOpen, setAuthModalOpen] = useState(false);

  const handleCopyAsset = (key: string, text: string) => {
    if (!isAuthenticated) {
      setAuthModalOpen(true);
      return;
    }
    navigator.clipboard.writeText(text);
    setCopiedAssetKey(key);
    setTimeout(() => setCopiedAssetKey(null), 2000);
  };

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  // Find in custom blueprints or initial static ideas
  const idea = customBlueprints.find((i) => i.id === id) || INITIAL_IDEAS.find((i) => i.id === id);

  if (!idea) {
    return (
      <div className="max-w-3xl mx-auto py-20 text-center space-y-4 font-sans">
        <h2 className="text-2xl font-serif text-[#f4efe6]">Blueprint Not Found</h2>
        <p className="text-xs text-[#9e988f]">The startup blueprint you are looking for does not exist or has been removed.</p>
        <Link to="/" className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#da684a] text-white text-xs font-semibold rounded-xl">
          <ArrowLeft className="w-4 h-4" /> Back to Vault
        </Link>
      </div>
    );
  }

  const costModel = getEnhancedCostModel(idea);

  const isSaved = isIdeaSaved(idea.id);

  const handleCopyPrompt = () => {
    if (!isAuthenticated) {
      setAuthModalOpen(true);
      return;
    }
    const fullPrompt = getDetailedStarterPrompt(idea);
    navigator.clipboard.writeText(fullPrompt);
    setCopiedPrompt(true);
    setTimeout(() => setCopiedPrompt(false), 2000);
  };

  const handleExportMarkdown = () => {
    if (!isAuthenticated) {
      setAuthModalOpen(true);
      return;
    }
    const markdownContent = generateInvestorMemoMarkdown(idea);

    const blob = new Blob([markdownContent], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${idea.id}-investor-memo.md`;
    a.click();
  };

  return (
    <div className="max-w-5xl mx-auto space-y-8 text-[#f4efe6] font-sans">
      
      {/* Top Back Nav */}
      <div className="flex items-center justify-between gap-2">
        <Link
          to="/"
          className="inline-flex items-center gap-1.5 text-xs font-mono text-[#9e988f] hover:text-[#f4efe6] transition shrink-0 whitespace-nowrap"
        >
          <ArrowLeft className="w-3.5 h-3.5 shrink-0" />
          <span>
            Back<span className="hidden sm:inline"> to Blueprint Vault</span>
          </span>
        </Link>

        <div className="flex items-center gap-2 shrink-0">
          <button
            onClick={() => toggleSaveIdea(idea.id)}
            className={`px-3 py-1.5 rounded-xl border text-xs font-medium transition flex items-center gap-1.5 whitespace-nowrap ${
              isSaved
                ? 'bg-[#da684a] border-[#da684a] text-white'
                : 'bg-[#1c1a17] border-[#2e2a25] text-[#9e988f] hover:bg-[#26231e]'
            }`}
          >
            <Bookmark className={`w-3.5 h-3.5 ${isSaved ? 'fill-current' : ''}`} />
            <span>{isSaved ? 'Saved in Stack' : 'Save Idea'}</span>
          </button>

          <button
            onClick={handleExportMarkdown}
            className="px-3 py-1.5 rounded-xl bg-[#1c1a17] border border-[#2e2a25] text-[#9e988f] hover:text-white hover:bg-[#26231e] text-xs font-medium transition flex items-center gap-1.5 whitespace-nowrap"
            title="Export full blueprint as Markdown"
          >
            <Download className="w-3.5 h-3.5 text-[#da684a]" />
            <span>Export .md</span>
          </button>
        </div>
      </div>

      {/* Main Header Banner */}
      <div className="bg-[#1c1a17] border border-[#2e2a25] rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl">

        {/* Badges */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="bg-[#26231e] text-[#f4efe6] text-xs font-semibold px-3 py-1 rounded-full border border-[#3f3932]">
            {idea.category}
          </span>

          {idea.isValidated && (
            <span className="bg-[#26231e] text-[#e58e38] text-xs font-mono font-bold px-3 py-1 rounded-full border border-[#e58e38]/30 flex items-center gap-1">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#e58e38]" />
              ✅ Market Validated
            </span>
          )}

          {idea.isKillerIdea && (
            <span className="bg-[#26231e] text-[#da684a] text-xs font-mono font-extrabold px-3 py-1 rounded-full border border-[#da684a]/30 flex items-center gap-1">
              🔥 $20k+ Killer Idea
            </span>
          )}

          <span className="bg-[#26231e] text-[#e58e38] text-xs font-mono font-bold px-3 py-1 rounded-full border border-[#2e2a25]">
            {idea.estimatedMRR.replace(/EST|Potential/gi, '').trim()}
          </span>

          {/* Build Difficulty Badge */}
          <span
            className={`text-xs font-mono font-bold px-3 py-1 rounded-full border flex items-center gap-1 ${
              idea.buildDifficulty === 'Easy'
                ? 'bg-[#26231e] text-[#f4efe6] border-[#3f3932]'
                : idea.buildDifficulty === 'Medium'
                ? 'bg-[#26231e] text-[#e58e38] border-[#e58e38]/30'
                : 'bg-[#26231e] text-[#da684a] border-[#da684a]/30'
            }`}
          >
            {idea.buildDifficulty === 'Easy' && '⚡ Easy Build Level'}
            {idea.buildDifficulty === 'Medium' && '⚙️ Medium Build Level'}
            {idea.buildDifficulty === 'Hard' && '🏋️ Hard Build Level'}
          </span>

          {idea.canBuildWithAI && (
            <span className="bg-[#26231e] text-[#da684a] text-xs font-mono px-3 py-1 rounded-full border border-[#da684a]/30 flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5 text-[#da684a]" />
              100% Codeable with AI
            </span>
          )}

          <span className="bg-[#131211] text-[#e58e38] text-xs font-mono font-bold px-3 py-1 rounded-full border border-[#e58e38]/30 flex items-center gap-1">
            <Zap className="w-3.5 h-3.5 text-[#e58e38] fill-[#e58e38]" />
            Vibe Score: {idea.vibeScore.score}% ({idea.vibeScore.level})
          </span>
          <span className="bg-[#131211] text-[#f4efe6] text-xs font-mono px-3 py-1 rounded-full border border-[#2e2a25] flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 text-[#9e988f]" />
            MVP Time: {idea.timeToMVP} ({idea.validationData?.deploymentTimeMinutes || 15} mins setup)
          </span>
          <span className="bg-[#131211] text-[#e58e38] text-xs font-mono font-bold px-3 py-1 rounded-full border border-[#e58e38]/30 flex items-center gap-1">
            <CreditCard className="w-3.5 h-3.5 text-[#e58e38]" />
            MVP Cost: {costModel.estMvpMonthlyCost}
          </span>
        </div>

        {/* Title & Tagline */}
        <div className="space-y-2">
          <h1 className="text-2xl sm:text-3xl font-serif text-[#f4efe6] tracking-tight">
            {idea.title}
          </h1>
          <p className="text-[#9e988f] text-sm sm:text-base leading-relaxed max-w-3xl">
            {idea.tagline}
          </p>
        </div>

        {/* Quick Copy System Prompt Action */}
        <div className="pt-2 flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
          <button
            onClick={handleCopyPrompt}
            className={`py-3 px-6 text-xs sm:text-sm transition flex items-center justify-center gap-2 ${
              copiedPrompt
                ? 'bg-emerald-600 text-white rounded-xl font-bold shadow-lg'
                : 'btn-gradient-pill'
            }`}
          >
            {copiedPrompt ? (
              <>
                <Check className="w-4 h-4 text-emerald-200" />
                <span>System Spec Prompt Copied!</span>
              </>
            ) : (
              <>
                <Copy className="w-4 h-4 text-amber-100" />
                <span>Copy System Spec Prompt</span>
              </>
            )}
          </button>

          <button
            onClick={() => {
              setActiveTab('validation');
              setTimeout(() => {
                const el = document.getElementById('validation-section');
                if (el) {
                  el.scrollIntoView({ behavior: 'smooth' });
                }
              }, 50);
            }}
            className="py-3 px-5 rounded-xl bg-[#131211] hover:bg-[#26231e] border border-[#2e2a25] text-[#9e988f] text-xs font-mono transition text-center flex items-center justify-center gap-1 cursor-pointer"
          >
            <span>Read Market Validation</span>
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>

      {/* Validated Starter Kit Banner Card (If Validated) */}
      {idea.isValidated && idea.validationData && (
        <div className="bg-[#1c1a17] border border-[#e58e38]/40 rounded-3xl p-6 space-y-4 relative overflow-hidden shadow-xl">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#2e2a25] pb-4">
            <div className="space-y-1">
              <span className="text-xs font-mono font-bold text-[#e58e38] uppercase flex items-center gap-1">
                <ShieldCheck className="w-4 h-4 text-[#e58e38]" /> Verified Demand & Blueprint
              </span>
              <h3 className="text-xl font-serif text-[#f4efe6]">
                Execution Blueprint Ready
              </h3>
            </div>
            <div className="text-xs font-mono text-[#9e988f] bg-[#131211] px-3 py-1.5 rounded-xl border border-[#2e2a25] shrink-0">
              ⚡ Est. Setup Time: <strong className="text-[#f4efe6]">{idea.validationData?.deploymentTimeMinutes || 15} Minutes</strong>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs sm:text-sm">
            <div className="p-5 bg-[#131211] rounded-2xl border border-[#2e2a25] space-y-2.5">
              <span className="text-xs font-mono text-[#e58e38] font-bold uppercase tracking-wider">Search & Demand Proof</span>
              <p className="text-[#f4efe6] font-bold text-sm sm:text-base">{idea.validationData.searchVolume}</p>
              <p className="text-[#9e988f] text-xs sm:text-sm leading-relaxed">{idea.validationData.demandProof}</p>
            </div>

            <div className="p-5 bg-[#131211] rounded-2xl border border-[#2e2a25] space-y-2.5">
              <span className="text-xs font-mono text-[#da684a] font-bold uppercase tracking-wider">Blueprint Deliverables</span>
              <div className="grid grid-cols-2 gap-2.5 pt-1">
                {idea.validationData.starterKitFeatures.map((feature, i) => (
                  <div key={i} className="flex items-center gap-2 text-xs sm:text-sm text-[#f4efe6]">
                    <Code2 className="w-4 h-4 text-[#da684a] shrink-0" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Mobile App Launch Strategy Banner */}
      {isMobileApp(idea) && (
        <div className="relative p-[1.5px] rounded-[24px] bg-gradient-to-r from-[#e58e38] via-[#ffd166] to-[#da684a] shadow-none overflow-hidden">
          <div className="bg-[#1f1d1a] rounded-[22.5px] p-5 sm:p-6 space-y-4 shadow-none relative">
            {/* Subtle top shine highlight */}
            <div className="absolute top-0 left-0 right-0 h-12 bg-gradient-to-b from-[#e58e38]/10 via-[#e58e38]/5 to-transparent pointer-events-none rounded-t-[22.5px]" />

            {/* Header Title (Without phone icon) */}
            <h3 className="text-base sm:text-lg font-bold text-[#ffffff] tracking-tight leading-snug relative z-10">
              Starting with iOS Users is Advisable — You Can Add Android Later
            </h3>

            {/* Description Paragraph */}
            <p className="text-xs sm:text-sm text-[#b8b2a8] leading-relaxed font-normal relative z-10">
              iOS users historically demonstrate higher in-app purchase conversion rates and average revenue per user (ARPU). Launching iOS-first simplifies QA, reduces initial testing overhead across fragmented devices, and lets you validate retention before expanding cross-platform.
            </p>

            {/* Pill Badges Grid - 2 per row with high-contrast text and no wrapping */}
            <div className="grid grid-cols-2 gap-2 sm:gap-3 pt-0.5 relative z-10">
              <div className="flex items-center justify-center gap-1.5 sm:gap-2 bg-emerald-950/80 text-emerald-300 border border-emerald-500/40 text-[11px] sm:text-xs font-bold px-2.5 sm:px-3.5 py-2 rounded-full text-center whitespace-nowrap overflow-hidden text-ellipsis shadow-none">
                <Apple className="w-3.5 h-3.5 shrink-0 text-emerald-400" />
                <span className="whitespace-nowrap truncate">iOS-First Rollout</span>
              </div>
              <div className="flex items-center justify-center gap-1.5 sm:gap-2 bg-[#2a2016] text-[#ff9e42] border border-[#e58e38]/50 text-[11px] sm:text-xs font-bold px-2.5 sm:px-3.5 py-2 rounded-full text-center whitespace-nowrap overflow-hidden text-ellipsis shadow-none">
                <span className="whitespace-nowrap truncate">Mobile App Strategy</span>
              </div>
              <div className="flex items-center justify-center gap-1.5 sm:gap-2 bg-[#1b2533] text-[#38bdf8] border border-[#38bdf8]/50 text-[11px] sm:text-xs font-bold px-2.5 sm:px-3.5 py-2 rounded-full text-center whitespace-nowrap overflow-hidden text-ellipsis shadow-none">
                <span className="whitespace-nowrap truncate">Higher ARPU Conversion</span>
              </div>
              <div className="flex items-center justify-center gap-1.5 sm:gap-2 bg-[#2b1f28] text-[#f472b6] border border-[#f472b6]/50 text-[11px] sm:text-xs font-bold px-2.5 sm:px-3.5 py-2 rounded-full text-center whitespace-nowrap overflow-hidden text-ellipsis shadow-none">
                <span className="whitespace-nowrap truncate">Simplified QA Validation</span>
              </div>
            </div>

            {/* Footer Metadata */}
            <div className="flex items-center gap-2 pt-3 text-xs text-[#a8a299] border-t border-[#332e28] relative z-10">
              <Eye className="w-4 h-4 text-[#b8b2a8] shrink-0" />
              <span className="font-mono">{idea.validationScore} Validation Score • Recommended Path</span>
            </div>
          </div>
        </div>
      )}

      {/* Concept & Product Description Section */}
      <div id="overview" className="space-y-6">
        <div className="bg-[#1c1a17] border border-[#2e2a25] rounded-3xl p-6 sm:p-8 space-y-5 shadow-xl relative overflow-hidden">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#2e2a25] pb-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-[#26231e] rounded-xl border border-[#e58e38]/30 text-[#e58e38] shrink-0">
                <Lightbulb className="w-5 h-5 text-[#e58e38]" />
              </div>
              <div>
                <span className="text-xs font-mono font-bold uppercase text-[#e58e38] tracking-wider block">
                  Concept & Description
                </span>
                <h2 className="text-lg sm:text-xl font-serif text-[#f4efe6]">
                  Idea Overview & How It Works
                </h2>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-[#9e988f]">
              <span className="bg-[#131211] px-3 py-1.5 rounded-lg border border-[#2e2a25] text-[#f4efe6] font-semibold">
                Category: {idea.category}
              </span>
              <span className="bg-[#131211] px-3 py-1.5 rounded-lg border border-[#2e2a25] text-[#e58e38] font-semibold">
                Platforms: {idea.platforms.join(', ')}
              </span>
            </div>
          </div>

          {/* Detailed Concept & How It Works Breakdown */}
          {(() => {
            const conceptDetail = getIdeaConceptDetail(idea);
            return (
              <div className="space-y-5">
                <div className="space-y-3">
                  <p className="text-sm sm:text-base text-[#f4efe6] font-medium leading-relaxed">
                    {conceptDetail.summaryParagraph}
                  </p>
                  
                  <p className="text-xs sm:text-sm text-[#9e988f] leading-relaxed">
                    {conceptDetail.detailedMechanics}
                  </p>
                </div>

                {/* Core Workflow Steps */}
                <div className="pt-3 border-t border-[#2e2a25]/60 space-y-3">
                  <span className="text-xs font-mono font-bold uppercase text-[#e58e38] tracking-wider block">
                    Core Product Workflow & Engine
                  </span>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                    {conceptDetail.coreWorkflow.map((step, idx) => (
                      <div key={idx} className="p-4 bg-[#131211] rounded-2xl border border-[#2e2a25] space-y-1.5">
                        <div className="flex items-center gap-2">
                          <span className="text-xs font-mono font-bold text-[#da684a] bg-[#da684a]/10 px-2 py-0.5 rounded border border-[#da684a]/30">
                            {step.stepNumber}
                          </span>
                          <span className="text-xs font-bold text-[#f4efe6] font-serif">{step.title}</span>
                        </div>
                        <p className="text-xs text-[#9e988f] leading-relaxed">{step.description}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            );
          })()}
        </div>

        {/* Executive Overview Cards (Problem, Target Market, Why Now, Moat) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        
        <div className="bg-[#1c1a17] border border-[#2e2a25] rounded-2xl p-6 space-y-2.5">
          <h3 className="text-xs sm:text-sm font-mono uppercase text-[#da684a] font-bold tracking-wider">
            Problem Statement
          </h3>
          <p className="text-sm sm:text-base text-[#9e988f] leading-relaxed">
            {idea.overview.problem}
          </p>
        </div>

        <div className="bg-[#1c1a17] border border-[#2e2a25] rounded-2xl p-6 space-y-2.5">
          <h3 className="text-xs sm:text-sm font-mono uppercase text-[#da684a] font-bold tracking-wider">
            Target Market & Persona
          </h3>
          <p className="text-sm sm:text-base text-[#9e988f] leading-relaxed">
            {idea.overview.targetMarket}
          </p>
        </div>

        <div className="bg-[#1c1a17] border border-[#2e2a25] rounded-2xl p-6 space-y-2.5">
          <h3 className="text-xs sm:text-sm font-mono uppercase text-[#e58e38] font-bold tracking-wider">
            Why Now? (Timing Trigger)
          </h3>
          <p className="text-sm sm:text-base text-[#9e988f] leading-relaxed">
            {idea.overview.whyNow}
          </p>
        </div>

        <div className="bg-[#1c1a17] border border-[#2e2a25] rounded-2xl p-6 space-y-2.5">
          <h3 className="text-xs sm:text-sm font-mono uppercase text-[#e58e38] font-bold tracking-wider">
            Competitor Gap & Moat
          </h3>
          <p className="text-sm sm:text-base text-[#9e988f] leading-relaxed">
            {idea.overview.competitorGap}
          </p>
        </div>

      </div>
      </div>

      {/* Main Tabs Navigation */}
      <div id="validation-section" className="border-b border-[#2e2a25] flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
        
        <button
          onClick={() => setActiveTab('validation')}
          className={`px-3.5 py-2.5 rounded-xl text-xs font-semibold transition flex items-center gap-2 shrink-0 whitespace-nowrap ${
            activeTab === 'validation'
              ? 'bg-[#da684a] text-white font-bold shadow-md'
              : 'text-[#9e988f] hover:text-[#f4efe6] hover:bg-[#1c1a17]'
          }`}
        >
          <ShieldCheck className="w-4 h-4 shrink-0" />
          <span>Validation & Demand Proof</span>
        </button>

        <button
          onClick={() => setActiveTab('stack')}
          className={`px-3.5 py-2.5 rounded-xl text-xs font-semibold transition flex items-center gap-2 shrink-0 whitespace-nowrap ${
            activeTab === 'stack'
              ? 'bg-[#da684a] text-white font-bold shadow-md'
              : 'text-[#9e988f] hover:text-[#f4efe6] hover:bg-[#1c1a17]'
          }`}
        >
          <Code2 className="w-4 h-4 shrink-0" />
          <span>Tech Stack & Architecture</span>
        </button>

        <button
          onClick={() => setActiveTab('cost')}
          className={`px-3.5 py-2.5 rounded-xl text-xs font-semibold transition flex items-center gap-2 shrink-0 whitespace-nowrap ${
            activeTab === 'cost'
              ? 'bg-[#da684a] text-white font-bold shadow-md'
              : 'text-[#9e988f] hover:text-[#f4efe6] hover:bg-[#1c1a17]'
          }`}
        >
          <CreditCard className="w-4 h-4 shrink-0" />
          <span>Build & Scale Costs</span>
        </button>

        <button
          onClick={() => setActiveTab('prompt')}
          className={`px-3.5 py-2.5 rounded-xl text-xs font-semibold transition flex items-center gap-2 shrink-0 whitespace-nowrap ${
            activeTab === 'prompt'
              ? 'bg-[#da684a] text-white font-bold shadow-md'
              : 'text-[#9e988f] hover:text-[#f4efe6] hover:bg-[#1c1a17]'
          }`}
        >
          <Terminal className="w-4 h-4 shrink-0" />
          <span>System Spec Prompt</span>
        </button>

        <button
          onClick={() => setActiveTab('marketing')}
          className={`px-3.5 py-2.5 rounded-xl text-xs font-semibold transition flex items-center gap-2 shrink-0 whitespace-nowrap ${
            activeTab === 'marketing'
              ? 'bg-[#da684a] text-white font-bold shadow-md'
              : 'text-[#9e988f] hover:text-[#f4efe6] hover:bg-[#1c1a17]'
          }`}
        >
          <Rocket className="w-4 h-4 shrink-0" />
          <span>0-to-1 Marketing Playbook</span>
        </button>

        <button
          onClick={() => setActiveTab('monetization')}
          className={`px-3.5 py-2.5 rounded-xl text-xs font-semibold transition flex items-center gap-2 shrink-0 whitespace-nowrap ${
            activeTab === 'monetization'
              ? 'bg-[#da684a] text-white font-bold shadow-md'
              : 'text-[#9e988f] hover:text-[#f4efe6] hover:bg-[#1c1a17]'
          }`}
        >
          <DollarSign className="w-4 h-4 shrink-0" />
          <span>Monetization Models</span>
        </button>

        <button
          onClick={() => setActiveTab('simulator')}
          className={`px-3.5 py-2.5 rounded-xl text-xs font-semibold transition flex items-center gap-2 shrink-0 whitespace-nowrap ${
            activeTab === 'simulator'
              ? 'bg-[#e58e38] text-white font-bold shadow-md'
              : 'text-[#e58e38] hover:text-[#f4efe6] bg-[#e58e38]/10 hover:bg-[#e58e38]/20 border border-[#e58e38]/30'
          }`}
        >
          <Calculator className="w-4 h-4 shrink-0 text-[#e58e38]" />
          <span>ROI & Revenue Simulator</span>
        </button>

      </div>

      {/* Tab 0: Validation & Demand Proof */}
      {activeTab === 'validation' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <div className="bg-[#1c1a17] border border-[#2e2a25] rounded-3xl p-6 sm:p-8 space-y-6">
            <h3 className="text-xl font-serif text-[#f4efe6] flex items-center gap-2.5">
              <ShieldCheck className="w-6 h-6 text-[#e58e38]" />
              Market Validation & Demand Blueprint
            </h3>

            {idea.validationData ? (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-5 bg-[#131211] rounded-2xl border border-[#2e2a25]">
                    <span className="text-xs font-mono text-[#9e988f] uppercase block mb-1.5">Search Demand Volume</span>
                    <span className="text-base sm:text-lg font-bold text-[#e58e38] font-mono">{idea.validationData.searchVolume}</span>
                  </div>

                  <div className="p-5 bg-[#131211] rounded-2xl border border-[#2e2a25]">
                    <span className="text-xs font-mono text-[#9e988f] uppercase block mb-1.5">Est. Setup Time</span>
                    <span className="text-base sm:text-lg font-bold text-[#f4efe6] font-mono">{idea.validationData?.deploymentTimeMinutes || 15} Minutes</span>
                  </div>

                  <div className="p-5 bg-[#131211] rounded-2xl border border-[#2e2a25]">
                    <span className="text-xs font-mono text-[#9e988f] uppercase block mb-1.5">MRR Potential</span>
                    <span className="text-base sm:text-lg font-bold text-emerald-400 font-mono">{idea.estimatedMRR.replace(/EST|Potential/gi, '').trim()}</span>
                  </div>
                </div>

                <div className="p-6 bg-[#131211] rounded-2xl border border-[#2e2a25] space-y-2.5">
                  <h4 className="text-xs sm:text-sm font-mono uppercase text-[#da684a] font-bold">Verified Market Opportunity & Demand Proof</h4>
                  <p className="text-xs sm:text-sm text-[#9e988f] leading-relaxed">{idea.validationData.demandProof}</p>
                </div>

                {/* Live Screenshots & Evidence Visualizer */}
                <ValidationProofScreenshots idea={idea} />

                <div className="space-y-3">
                  <h4 className="text-xs sm:text-sm font-mono uppercase text-[#f4efe6] font-bold">Included Feature Capabilities & Specs</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                    {idea.validationData.starterKitFeatures.map((feat, idx) => (
                      <div key={idx} className="p-4 bg-[#131211] rounded-xl border border-[#2e2a25] text-xs sm:text-sm font-medium text-[#f4efe6] flex items-center gap-2.5">
                        <CheckCircle2 className="w-4 h-4 text-[#da684a] shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                <ValidationProofScreenshots idea={idea} />
              </div>
            )}
          </div>
        </div>
      )}

      {/* Tab 1: Tech Stack & Architecture */}
      {activeTab === 'stack' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          
          <div className="bg-[#1c1a17] border border-[#2e2a25] rounded-3xl p-6 sm:p-8 space-y-6">
            <h3 className="text-xl font-serif text-[#f4efe6] flex items-center gap-2.5">
              <Layers className="w-6 h-6 text-[#da684a]" />
              Recommended Vibe Stack Specification
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              
              <div className="p-5 bg-[#131211] rounded-2xl border border-[#2e2a25] space-y-1.5">
                <span className="text-xs font-mono uppercase text-[#9e988f] font-bold block">Frontend</span>
                <span className="text-sm sm:text-base font-bold text-[#f4efe6] block">{idea.recommendedStack.frontend}</span>
              </div>

              <div className="p-5 bg-[#131211] rounded-2xl border border-[#2e2a25] space-y-1.5">
                <span className="text-xs font-mono uppercase text-[#9e988f] font-bold block">Backend Service</span>
                <span className="text-sm sm:text-base font-bold text-[#f4efe6] block">{idea.recommendedStack.backend}</span>
              </div>

              <div className="p-5 bg-[#131211] rounded-2xl border border-[#2e2a25] space-y-1.5">
                <span className="text-xs font-mono uppercase text-[#9e988f] font-bold block">Database & Auth</span>
                <span className="text-sm sm:text-base font-bold text-[#f4efe6] block">{idea.recommendedStack.database}</span>
              </div>

              {idea.recommendedStack.aiModels && (
                <div className="p-5 bg-[#131211] rounded-2xl border border-[#da684a]/30 space-y-1.5">
                  <span className="text-xs font-mono uppercase text-[#da684a] font-bold block">AI Inference Engine</span>
                  <span className="text-sm sm:text-base font-bold text-[#da684a] block">{idea.recommendedStack.aiModels}</span>
                </div>
              )}

              <div className="p-5 bg-[#131211] rounded-2xl border border-[#2e2a25] space-y-1.5">
                <span className="text-xs font-mono uppercase text-[#9e988f] font-bold block">Payments & Billing</span>
                <span className="text-sm sm:text-base font-bold text-[#f4efe6] block">{idea.recommendedStack.payments}</span>
              </div>

              <div className="p-5 bg-[#131211] rounded-2xl border border-[#2e2a25] space-y-1.5">
                <span className="text-xs font-mono uppercase text-[#9e988f] font-bold block">Hosting & Cloud</span>
                <span className="text-sm sm:text-base font-bold text-[#f4efe6] block">{idea.recommendedStack.hosting}</span>
              </div>

            </div>

            {/* Vibe Feasibility Breakdown */}
            <div className="p-6 bg-[#131211] border border-[#e58e38]/30 rounded-2xl space-y-2.5">
              <h4 className="text-xs sm:text-sm font-mono uppercase text-[#e58e38] font-bold flex items-center gap-2">
                <Zap className="w-4 h-4 text-[#e58e38] fill-[#e58e38]" />
                Vibe Codeability Rating ({idea.vibeScore.score}/100)
              </h4>
              <p className="text-xs sm:text-sm text-[#9e988f] leading-relaxed">
                {idea.vibeScore.breakdown}
              </p>
            </div>

          </div>

        </div>
      )}

      {/* Tab 2: Build Cost & Stage-to-Scale Model */}
      {activeTab === 'cost' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          
          <div className="bg-[#1c1a17] border border-[#2e2a25] rounded-3xl p-6 sm:p-8 space-y-8">
            
            {/* Header & Badges */}
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#2e2a25] pb-6">
              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-xs sm:text-sm font-mono font-bold text-[#e58e38] uppercase flex items-center gap-1.5">
                    <CreditCard className="w-4 h-4 text-[#e58e38]" /> Infrastructure Cost & Maintenance Model
                  </span>
                </div>
                <h3 className="text-xl sm:text-2xl font-serif text-[#f4efe6]">
                  Build, Maintain & Stage-to-Scale Strategy
                </h3>
                <p className="text-xs sm:text-sm text-[#9e988f]">
                  Detailed breakdown of baseline MVP startup costs, free tier limits, subscription costs, and scaling triggers.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                {costModel.canStartFree && (
                  <span className="px-3.5 py-2 rounded-full bg-[#26231e] border border-[#e58e38]/40 text-[#e58e38] text-xs sm:text-sm font-mono font-bold flex items-center gap-1.5 shadow-sm">
                    <Check className="w-4 h-4 text-[#e58e38]" /> 🌱 100% Free Start Eligible
                  </span>
                )}
                <span className="px-3.5 py-2 rounded-full bg-[#131211] border border-[#2e2a25] text-[#f4efe6] text-xs sm:text-sm font-mono">
                  Model: <strong className="text-[#da684a]">{costModel.costTypeSummary}</strong>
                </span>
              </div>
            </div>

            {/* Top Key Cost Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div className="p-5 sm:p-6 bg-[#131211] rounded-2xl border border-[#2e2a25] space-y-2">
                <span className="text-xs font-mono uppercase text-[#9e988f] font-bold block">
                  Est. MVP Monthly Cost
                </span>
                <span className="text-lg sm:text-xl font-bold text-[#f4efe6] font-mono block">
                  {costModel.estMvpMonthlyCost}
                </span>
                <p className="text-xs text-[#9e988f] leading-relaxed">
                  Can be launched freely with zero monthly server commitment using hobby allowances.
                </p>
              </div>

              <div className="p-5 sm:p-6 bg-[#131211] rounded-2xl border border-[#2e2a25] space-y-2">
                <span className="text-xs font-mono uppercase text-[#9e988f] font-bold block">
                  Cost Structure Type
                </span>
                <span className="text-lg sm:text-xl font-bold text-[#e58e38] font-mono block">
                  {costModel.costTypeSummary}
                </span>
                <p className="text-xs text-[#9e988f] leading-relaxed">
                  Free tier start with pay-as-you-go micro-billing as API volume scales.
                </p>
              </div>

              <div className="p-5 sm:p-6 bg-[#131211] rounded-2xl border border-[#da684a]/30 space-y-2">
                <span className="text-xs font-mono uppercase text-[#da684a] font-bold block">
                  Cost-to-Revenue Efficiency
                </span>
                <span className="text-sm sm:text-base font-bold text-[#da684a] leading-relaxed block">
                  {costModel.costEfficiencyRatio}
                </span>
              </div>
            </div>

            {/* Infrastructure Cost Breakdown Table */}
            <div className="space-y-4 pt-2">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <h4 className="text-xs sm:text-sm font-mono uppercase text-[#f4efe6] font-bold flex items-center gap-2">
                  <Server className="w-4 h-4 text-[#da684a]" /> Infrastructure Component Cost Breakdown
                </h4>
                <span className="text-xs font-mono text-[#9e988f]">
                  Free Tier Allowances vs. Paid Subscriptions
                </span>
              </div>

              <div className="overflow-x-auto border border-[#2e2a25] rounded-2xl shadow-inner">
                <table className="w-full text-left text-xs sm:text-sm font-sans">
                  <thead className="bg-[#131211] border-b border-[#2e2a25] text-[#9e988f] font-mono text-xs uppercase tracking-wider">
                    <tr>
                      <th className="py-3.5 px-4">Service Component</th>
                      <th className="py-3.5 px-4">Category</th>
                      <th className="py-3.5 px-4">Free Tier Allowance ($0/mo)</th>
                      <th className="py-3.5 px-4">Paid / Growth Subscription</th>
                      <th className="py-3.5 px-4 text-center">Free Start?</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#2e2a25] bg-[#1c1a17]">
                    {costModel.costBreakdown.map((item, idx) => (
                      <tr key={idx} className="hover:bg-[#26231e]/60 transition">
                        <td className="py-4 px-4 font-semibold text-[#f4efe6]">
                          {item.service}
                        </td>
                        <td className="py-4 px-4">
                          <span className="text-xs font-mono px-2.5 py-1 rounded-md bg-[#131211] border border-[#2e2a25] text-[#9e988f]">
                            {item.category}
                          </span>
                        </td>
                        <td className="py-4 px-4 text-[#e58e38] font-mono text-xs sm:text-sm">
                          {item.freeTier}
                        </td>
                        <td className="py-4 px-4 text-[#9e988f] font-mono text-xs sm:text-sm">
                          {item.paidTier}
                        </td>
                        <td className="py-4 px-4 text-center">
                          {item.isFreeEligible ? (
                            <span className="inline-flex items-center gap-1 text-xs font-mono font-bold text-[#e58e38] bg-[#26231e] px-3 py-1 rounded-full border border-[#e58e38]/30">
                              <Check className="w-3.5 h-3.5 text-[#e58e38]" /> Free ($0)
                            </span>
                          ) : (
                            <span className="text-xs font-mono text-[#9e988f]">
                              Paid
                            </span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Stage-to-Scale Strategy Roadmap */}
            <div className="space-y-5 pt-6 border-t border-[#2e2a25]">
              <div className="space-y-1">
                <h4 className="text-xs sm:text-sm font-mono uppercase text-[#f4efe6] font-bold flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-[#e58e38]" /> Stage-to-Scale Roadmap ("Scale When Necessary")
                </h4>
                <p className="text-xs sm:text-sm text-[#9e988f]">
                  How to gradually stage infrastructure upgrades as active user volume grows.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {costModel.scalingStages.map((stage, i) => (
                  <div key={i} className="p-6 bg-[#131211] rounded-2xl border border-[#2e2a25] space-y-4 flex flex-col justify-between">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between border-b border-[#2e2a25] pb-3">
                        <span className="text-sm font-serif font-bold text-[#f4efe6]">{stage.stage}</span>
                        <span className="text-xs font-mono bg-[#26231e] text-[#da684a] px-3 py-1 rounded-lg border border-[#da684a]/30 font-bold">
                          {stage.userRange}
                        </span>
                      </div>

                      <div className="text-2xl font-mono font-bold text-[#e58e38]">
                        {stage.estMonthlyCost}
                      </div>

                      <ul className="space-y-2.5 pt-2">
                        {stage.infrastructure.map((infra, j) => (
                          <li key={j} className="text-xs sm:text-sm text-[#9e988f] flex items-start gap-2 leading-relaxed">
                            <span className="text-[#da684a] shrink-0 font-bold">•</span>
                            <span className="text-[#f4efe6]">{infra}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-4 border-t border-[#2e2a25]">
                      <span className="text-xs font-mono text-[#e58e38] font-bold uppercase block mb-1">
                        💡 Upgrade Trigger
                      </span>
                      <p className="text-xs sm:text-sm text-[#9e988f] leading-relaxed">
                        {stage.scalingTrigger}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

          </div>

        </div>
      )}

      {/* Tab 2: System Prompt */}
      {activeTab === 'prompt' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          
          <div className="bg-[#1c1a17] border border-[#2e2a25] rounded-3xl p-6 sm:p-8 space-y-6">
            
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <h3 className="text-xl sm:text-2xl font-serif text-[#f4efe6] flex items-center gap-2.5">
                  <Terminal className="w-6 h-6 text-[#da684a]" />
                  Master Cursor / Windsurf System Prompt
                </h3>
                <p className="text-xs sm:text-sm text-[#9e988f]">
                  Copy and paste this into your .cursorrules file or direct prompt window to build 80%+ of this app automatically.
                </p>
              </div>

              <button
                onClick={handleCopyPrompt}
                className={`py-3 px-6 text-xs sm:text-sm font-semibold transition flex items-center justify-center gap-2 shrink-0 ${
                  copiedPrompt
                    ? 'bg-emerald-600 text-white rounded-xl font-bold shadow-lg'
                    : 'btn-gradient-pill'
                }`}
              >
                {copiedPrompt ? (
                  <>
                    <Check className="w-4 h-4" />
                    <span>Prompt Copied!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>Copy Full Prompt</span>
                  </>
                )}
              </button>
            </div>

            {/* Prompt Code block */}
            <div className="bg-[#131211] border border-[#2e2a25] rounded-2xl p-6 font-mono text-xs sm:text-sm text-[#f4efe6] leading-relaxed whitespace-pre-wrap overflow-x-auto shadow-inner">
              {getDetailedStarterPrompt(idea)}
            </div>

            {/* How to use */}
            <div className="p-5 bg-[#131211] rounded-2xl border border-[#2e2a25] text-xs sm:text-sm text-[#9e988f] space-y-2.5">
              <h4 className="font-bold text-[#f4efe6] text-sm sm:text-base">💡 How to use in Cursor or Windsurf:</h4>
              <ol className="list-decimal pl-5 space-y-1.5 leading-relaxed">
                <li>Create an empty project folder and open it in Cursor/Windsurf.</li>
                <li>Create a file named <code className="text-[#da684a] font-mono font-bold">.cursorrules</code> at the project root.</li>
                <li>Paste the prompt above into <code className="text-[#da684a] font-mono font-bold">.cursorrules</code> and save.</li>
                <li>Press <kbd className="bg-[#26231e] px-2 py-0.5 rounded text-[#f4efe6] font-mono">Cmd + I</kbd> or <kbd className="bg-[#26231e] px-2 py-0.5 rounded text-[#f4efe6] font-mono">Ctrl + I</kbd> and type: <em>"Build step 1 of the app according to the rules."</em></li>
              </ol>
            </div>

          </div>

        </div>
      )}

      {/* Tab 3: Marketing Playbook */}
      {activeTab === 'marketing' && (() => {
        const battleplan = getDetailedMarketingBattleplan(idea);
        return (
          <div className="space-y-8 animate-in fade-in duration-200">
            
            <div className="bg-[#1c1a17] border border-[#2e2a25] rounded-3xl p-6 sm:p-8 space-y-8">
              
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[#2e2a25]">
                <div className="space-y-1">
                  <h3 className="text-xl sm:text-2xl font-serif text-[#f4efe6] flex items-center gap-2.5">
                    <Rocket className="w-6 h-6 text-[#da684a]" />
                    0-to-1 Growth & Marketing Battleplan
                  </h3>
                  <p className="text-sm text-[#9e988f]">
                    Proven step-by-step launch framework & ready-to-use copy outreach assets for {idea.title}.
                  </p>
                </div>
                <div className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#da684a]/10 border border-[#da684a]/30 text-[#da684a] text-xs sm:text-sm font-mono font-bold shrink-0 self-start sm:self-auto">
                  <span>🎯 Direct Customer Acquisition Engine</span>
                </div>
              </div>

              {/* First 100 Users Strategy Highlight */}
              <div className="p-6 bg-[#131211] rounded-2xl border border-[#2e2a25] space-y-2.5">
                <h4 className="text-xs sm:text-sm font-mono uppercase text-emerald-400 font-bold flex items-center gap-2">
                  <span>🎯 Core First 100 Users Acquisition Focus</span>
                </h4>
                <p className="text-sm sm:text-base text-[#f4efe6] leading-relaxed font-medium">
                  {idea.marketingStrategy.first100Users}
                </p>
              </div>

              {/* Target Distribution Channels */}
              <div className="space-y-3">
                <h4 className="text-xs sm:text-sm font-mono uppercase text-[#9e988f] font-bold tracking-wider">
                  📢 Target Communities & Distribution Channels
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                  {idea.marketingStrategy.distributionChannels.map((channel, i) => (
                    <div key={i} className="p-4 bg-[#131211] rounded-xl border border-[#2e2a25] text-xs sm:text-sm font-medium text-[#f4efe6] flex items-center gap-2.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-[#da684a] shrink-0" />
                      <span>{channel}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* 4-Phase Organic Growth Roadmap */}
              <div className="space-y-5 pt-2">
                <h4 className="text-sm sm:text-base font-mono uppercase text-[#e58e38] font-bold flex items-center gap-2.5">
                  <TrendingUp className="w-5 h-5 text-[#e58e38]" />
                  0-to-1 Organic Growth Hack & Execution Blueprint
                </h4>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  {/* Phase 1: Warmup */}
                  <div className="p-6 sm:p-7 bg-[#131211] rounded-2xl border border-[#2e2a25] space-y-4 flex flex-col justify-between">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-mono font-bold text-[#da684a] uppercase bg-[#da684a]/10 px-3 py-1.5 rounded-lg border border-[#da684a]/30 leading-relaxed">
                          {battleplan.mobileGrowthHack.phase1Warmup.timeline}
                        </span>
                      </div>
                      <h5 className="text-base sm:text-lg font-bold text-[#f4efe6]">
                        {battleplan.mobileGrowthHack.phase1Warmup.title}
                      </h5>
                      <p className="text-xs sm:text-sm text-[#9e988f] leading-relaxed">
                        {battleplan.mobileGrowthHack.phase1Warmup.objective}
                      </p>
                      <ul className="space-y-2.5 pt-2 border-t border-[#2e2a25]/60">
                        {battleplan.mobileGrowthHack.phase1Warmup.tactics.map((tactic, idx) => (
                          <li key={idx} className="text-xs sm:text-sm text-[#f4efe6] flex items-start gap-2 leading-relaxed">
                            <span className="text-[#da684a] font-bold shrink-0 mt-0.5">✓</span>
                            <span>{tactic}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Phase 2: CMF Hook Testing */}
                  <div className="p-6 sm:p-7 bg-[#131211] rounded-2xl border border-[#2e2a25] space-y-4 flex flex-col justify-between">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-mono font-bold text-[#e58e38] uppercase bg-[#e58e38]/10 px-3 py-1.5 rounded-lg border border-[#e58e38]/30 leading-relaxed">
                          {battleplan.mobileGrowthHack.phase2ContentMarketFit.timeline}
                        </span>
                      </div>
                      <h5 className="text-base sm:text-lg font-bold text-[#f4efe6]">
                        {battleplan.mobileGrowthHack.phase2ContentMarketFit.title}
                      </h5>
                      <p className="text-xs sm:text-sm text-[#9e988f] leading-relaxed">
                        {battleplan.mobileGrowthHack.phase2ContentMarketFit.objective}
                      </p>
                      <ul className="space-y-2.5 pt-2 border-t border-[#2e2a25]/60">
                        {battleplan.mobileGrowthHack.phase2ContentMarketFit.tactics.map((tactic, idx) => (
                          <li key={idx} className="text-xs sm:text-sm text-[#f4efe6] flex items-start gap-2 leading-relaxed">
                            <span className="text-[#e58e38] font-bold shrink-0 mt-0.5">✓</span>
                            <span>{tactic}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Phase 3: Trend Hijack */}
                  <div className="p-6 sm:p-7 bg-[#131211] rounded-2xl border border-[#2e2a25] space-y-4 flex flex-col justify-between">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-mono font-bold text-sky-400 uppercase bg-sky-400/10 px-3 py-1.5 rounded-lg border border-sky-400/30 leading-relaxed">
                          {battleplan.mobileGrowthHack.phase3TrendHijack.timeline}
                        </span>
                      </div>
                      <h5 className="text-base sm:text-lg font-bold text-[#f4efe6]">
                        {battleplan.mobileGrowthHack.phase3TrendHijack.title}
                      </h5>
                      <p className="text-xs sm:text-sm text-[#9e988f] leading-relaxed">
                        {battleplan.mobileGrowthHack.phase3TrendHijack.objective}
                      </p>
                      <ul className="space-y-2.5 pt-2 border-t border-[#2e2a25]/60">
                        {battleplan.mobileGrowthHack.phase3TrendHijack.tactics.map((tactic, idx) => (
                          <li key={idx} className="text-xs sm:text-sm text-[#f4efe6] flex items-start gap-2 leading-relaxed">
                            <span className="text-sky-400 font-bold shrink-0 mt-0.5">✓</span>
                            <span>{tactic}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  {/* Phase 4: Views to Installs */}
                  <div className="p-6 sm:p-7 bg-[#131211] rounded-2xl border border-[#2e2a25] space-y-4 flex flex-col justify-between">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-mono font-bold text-emerald-400 uppercase bg-emerald-400/10 px-3 py-1.5 rounded-lg border border-emerald-400/30 leading-relaxed">
                          {battleplan.mobileGrowthHack.phase4ViewToInstall.timeline}
                        </span>
                      </div>
                      <h5 className="text-base sm:text-lg font-bold text-[#f4efe6]">
                        {battleplan.mobileGrowthHack.phase4ViewToInstall.title}
                      </h5>
                      <p className="text-xs sm:text-sm text-[#9e988f] leading-relaxed">
                        {battleplan.mobileGrowthHack.phase4ViewToInstall.objective}
                      </p>
                      <ul className="space-y-2.5 pt-2 border-t border-[#2e2a25]/60">
                        {battleplan.mobileGrowthHack.phase4ViewToInstall.tactics.map((tactic, idx) => (
                          <li key={idx} className="text-xs sm:text-sm text-[#f4efe6] flex items-start gap-2 leading-relaxed">
                            <span className="text-emerald-400 font-bold shrink-0 mt-0.5">✓</span>
                            <span>{tactic}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              {/* Ready-to-Use Copy-Paste Outreach Assets */}
              <div className="space-y-5 pt-6 border-t border-[#2e2a25]">
                <h4 className="text-sm sm:text-base font-mono uppercase text-[#da684a] font-bold flex items-center gap-2.5">
                  <Terminal className="w-5 h-5 text-[#da684a]" />
                  Ready-to-Use Copy & Paste Marketing Assets
                </h4>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  {/* Cold DM Script */}
                  <div className="p-5 sm:p-6 bg-[#131211] rounded-2xl border border-[#2e2a25] space-y-3 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs sm:text-sm font-bold text-[#f4efe6] font-mono">
                          ✉️ Cold DM & Outreach Script
                        </span>
                        <button
                          onClick={() => handleCopyAsset('coldDm', battleplan.copyPasteAssets.coldDmScript)}
                          className="px-3 py-1.5 bg-[#26231e] hover:bg-[#332f28] border border-[#2e2a25] rounded-lg text-xs text-[#f4efe6] font-mono flex items-center gap-1.5 transition-colors"
                        >
                          {copiedAssetKey === 'coldDm' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                          {copiedAssetKey === 'coldDm' ? 'Copied' : 'Copy'}
                        </button>
                      </div>
                      <pre className="text-xs sm:text-sm text-[#9e988f] font-mono whitespace-pre-wrap bg-[#1c1a17] p-4 rounded-xl border border-[#2e2a25] leading-relaxed">
                        {battleplan.copyPasteAssets.coldDmScript}
                      </pre>
                    </div>
                  </div>

                  {/* Reddit Post Template */}
                  <div className="p-5 sm:p-6 bg-[#131211] rounded-2xl border border-[#2e2a25] space-y-3 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs sm:text-sm font-bold text-[#f4efe6] font-mono">
                          🔥 Reddit Value-First Post Template
                        </span>
                        <button
                          onClick={() => handleCopyAsset('reddit', battleplan.copyPasteAssets.redditPostTemplate)}
                          className="px-3 py-1.5 bg-[#26231e] hover:bg-[#332f28] border border-[#2e2a25] rounded-lg text-xs text-[#f4efe6] font-mono flex items-center gap-1.5 transition-colors"
                        >
                          {copiedAssetKey === 'reddit' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                          {copiedAssetKey === 'reddit' ? 'Copied' : 'Copy'}
                        </button>
                      </div>
                      <pre className="text-xs sm:text-sm text-[#9e988f] font-mono whitespace-pre-wrap bg-[#1c1a17] p-4 rounded-xl border border-[#2e2a25] leading-relaxed">
                        {battleplan.copyPasteAssets.redditPostTemplate}
                      </pre>
                    </div>
                  </div>

                  {/* TikTok Video Script */}
                  <div className="p-5 sm:p-6 bg-[#131211] rounded-2xl border border-[#2e2a25] space-y-3 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs sm:text-sm font-bold text-[#f4efe6] font-mono">
                          🎬 TikTok / Shorts 15s Video Script
                        </span>
                        <button
                          onClick={() => handleCopyAsset('tiktok', battleplan.copyPasteAssets.tiktokVideoScript)}
                          className="px-3 py-1.5 bg-[#26231e] hover:bg-[#332f28] border border-[#2e2a25] rounded-lg text-xs text-[#f4efe6] font-mono flex items-center gap-1.5 transition-colors"
                        >
                          {copiedAssetKey === 'tiktok' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                          {copiedAssetKey === 'tiktok' ? 'Copied' : 'Copy'}
                        </button>
                      </div>
                      <pre className="text-xs sm:text-sm text-[#9e988f] font-mono whitespace-pre-wrap bg-[#1c1a17] p-4 rounded-xl border border-[#2e2a25] leading-relaxed">
                        {battleplan.copyPasteAssets.tiktokVideoScript}
                      </pre>
                    </div>
                  </div>

                  {/* Product Hunt Maker Comment */}
                  <div className="p-5 sm:p-6 bg-[#131211] rounded-2xl border border-[#2e2a25] space-y-3 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs sm:text-sm font-bold text-[#f4efe6] font-mono">
                          🚀 Product Hunt Maker Comment
                        </span>
                        <button
                          onClick={() => handleCopyAsset('phComment', battleplan.copyPasteAssets.productHuntMakerComment)}
                          className="px-3 py-1.5 bg-[#26231e] hover:bg-[#332f28] border border-[#2e2a25] rounded-lg text-xs text-[#f4efe6] font-mono flex items-center gap-1.5 transition-colors"
                        >
                          {copiedAssetKey === 'phComment' ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                          {copiedAssetKey === 'phComment' ? 'Copied' : 'Copy'}
                        </button>
                      </div>
                      <pre className="text-xs sm:text-sm text-[#9e988f] font-mono whitespace-pre-wrap bg-[#1c1a17] p-4 rounded-xl border border-[#2e2a25] leading-relaxed">
                        {battleplan.copyPasteAssets.productHuntMakerComment}
                      </pre>
                    </div>
                  </div>

                </div>
              </div>

              {/* Strategic Hooks & Positioning Bar */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5 pt-4">
                <div className="p-5 bg-[#131211] rounded-2xl border border-[#2e2a25] space-y-2">
                  <h5 className="text-xs font-mono uppercase text-[#da684a] font-bold flex items-center gap-1.5">
                    <Share2 className="w-3.5 h-3.5" />
                    X / Twitter Thread Hook
                  </h5>
                  <p className="text-xs sm:text-sm text-[#f4efe6] font-mono italic leading-relaxed">
                    "{idea.marketingStrategy.twitterHook}"
                  </p>
                </div>

                <div className="p-5 bg-[#131211] rounded-2xl border border-[#2e2a25] space-y-2">
                  <h5 className="text-xs font-mono uppercase text-[#e58e38] font-bold flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    Product Hunt Launch Tagline
                  </h5>
                  <p className="text-xs sm:text-sm text-[#f4efe6] font-mono italic leading-relaxed">
                    "{idea.marketingStrategy.productHuntHook}"
                  </p>
                </div>

                <div className="p-5 bg-[#131211] rounded-2xl border border-[#2e2a25] space-y-2">
                  <h5 className="text-xs font-mono uppercase text-[#9e988f] font-bold">
                    Positioning Core
                  </h5>
                  <p className="text-xs sm:text-sm font-semibold text-[#f4efe6] leading-relaxed">
                    "{idea.marketingStrategy.positioning}"
                  </p>
                </div>
              </div>

            </div>

          </div>
        );
      })()}

      {/* Tab 4: Monetization & Benchmarks */}
      {activeTab === 'monetization' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          
          <div className="bg-[#1c1a17] border border-[#2e2a25] rounded-3xl p-6 sm:p-8 space-y-6">
            
            <h3 className="text-xl sm:text-2xl font-serif text-[#f4efe6] flex items-center gap-2.5">
              <DollarSign className="w-6 h-6 text-emerald-400" />
              Monetization Strategy & Revenue Benchmarks
            </h3>

            {/* Monetization Hooks */}
            <div className="space-y-3">
              <h4 className="text-xs sm:text-sm font-mono uppercase text-[#9e988f] font-bold">
                Monetization & Paywall Triggers
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {idea.marketingStrategy.monetizationHooks.map((hook, i) => (
                  <div key={i} className="p-4 bg-[#131211] rounded-xl border border-[#2e2a25] text-xs sm:text-sm text-[#f4efe6] font-mono leading-relaxed">
                    💰 {hook}
                  </div>
                ))}
              </div>
            </div>

            {/* Benchmark Apps */}
            {idea.similarSuccessfulApps && idea.similarSuccessfulApps.length > 0 && (
              <div className="space-y-3 pt-2">
                <h4 className="text-xs sm:text-sm font-mono uppercase text-[#9e988f] font-bold">
                  Verified / Estimated Market Revenue Benchmarks
                </h4>

                <div className="bg-[#2e2a25] border border-[#2e2a25] rounded-2xl overflow-hidden grid grid-cols-1 md:grid-cols-3 gap-[1px] shadow-xl">
                  {idea.similarSuccessfulApps.map((bench, i) => (
                    <div key={i} className="p-5 bg-[#131211] hover:bg-[#181614] transition-colors space-y-2.5 h-full">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-[#f4efe6] text-sm sm:text-base">{bench.name}</span>
                        <span className="text-xs font-mono font-bold text-[#4ade80] bg-[#16291e] px-2.5 py-1 rounded-lg border border-[#22c55e]/40 shadow-sm">
                          {bench.estMRR}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-[#9e988f] leading-relaxed">
                        {bench.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {/* Embedded Revenue Simulator */}
            <div className="pt-6 border-t border-[#2e2a25]">
              <RevenueSimulator idea={idea} />
            </div>

          </div>

        </div>
      )}

      {/* Tab 5: Dedicated ROI & Revenue Simulator */}
      {activeTab === 'simulator' && (
        <div className="animate-in fade-in duration-200">
          <RevenueSimulator idea={idea} />
        </div>
      )}

      {/* Auth Modal */}
      <AuthModal isOpen={isAuthModalOpen} onClose={() => setAuthModalOpen(false)} />

    </div>
  );
};

export default IdeaDetailPage;

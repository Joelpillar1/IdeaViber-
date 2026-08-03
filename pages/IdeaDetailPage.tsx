import React, { useState, useEffect } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { INITIAL_IDEAS } from '../constants';
import { useAuth } from '../hooks/useAuth';
import { getDefaultCostModel } from '../utils/costModel';
import AuthModal from '../components/AuthModal';
import { ValidationProofScreenshots } from '../components/ValidationProofScreenshots';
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
  FileCode,
  Download,
  ChevronRight,
  CheckCircle2,
  ShieldCheck,
  CreditCard,
  Server,
  TrendingUp,
} from 'lucide-react';

const IdeaDetailPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { customBlueprints, isIdeaSaved, toggleSaveIdea, user, isAuthenticated } = useAuth();

  const [activeTab, setActiveTab] = useState<'validation' | 'stack' | 'cost' | 'prompt' | 'marketing' | 'monetization'>('validation');
  const [copiedPrompt, setCopiedPrompt] = useState(false);
  const [copiedCode, setCopiedCode] = useState(false);
  const [isAuthModalOpen, setAuthModalOpen] = useState(false);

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

  const costModel = idea.costModel || getDefaultCostModel(idea);

  const isSaved = isIdeaSaved(idea.id);

  const handleCopyPrompt = () => {
    if (!isAuthenticated) {
      setAuthModalOpen(true);
      return;
    }
    navigator.clipboard.writeText(idea.starterPrompt);
    setCopiedPrompt(true);
    setTimeout(() => setCopiedPrompt(false), 2000);
  };

  const handleCopyBoilerplate = () => {
    if (!isAuthenticated) {
      setAuthModalOpen(true);
      return;
    }
    navigator.clipboard.writeText(idea.templateBoilerplate);
    setCopiedCode(true);
    setTimeout(() => setCopiedCode(false), 2000);
  };

  const handleExportMarkdown = () => {
    if (!isAuthenticated) {
      setAuthModalOpen(true);
      return;
    }
    const markdownContent = `# ${idea.title}
*${idea.tagline}*

Category: ${idea.category}
MRR Potential: ${idea.estimatedMRR.replace(/EST/gi, 'Potential')}
Vibe Feasibility Score: ${idea.vibeScore.score}% (${idea.vibeScore.level})
Time to MVP: ${idea.timeToMVP}

## Validation & Starter Kit
${idea.isValidated && idea.validationData ? `
- Market Demand Proof: ${idea.validationData.demandProof}
- Search Volume: ${idea.validationData.searchVolume}
- Deployment Time: ${idea.validationData.deploymentTimeMinutes} mins
- Features Included: ${idea.validationData.starterKitFeatures.join(', ')}
` : 'Standard Execution Blueprint'}

## Overview
- Problem: ${idea.overview.problem}
- Target Market: ${idea.overview.targetMarket}
- Why Now: ${idea.overview.whyNow}
- Competitor Gap: ${idea.overview.competitorGap}

## Tech Stack
- Frontend: ${idea.recommendedStack.frontend}
- Backend: ${idea.recommendedStack.backend}
- Database: ${idea.recommendedStack.database}
- AI Models: ${idea.recommendedStack.aiModels || 'N/A'}
- Payments: ${idea.recommendedStack.payments}

## Cursor / AI System Prompt
\`\`\`
${idea.starterPrompt}
\`\`\`

## Marketing Playbook
- First 100 Users: ${idea.marketingStrategy.first100Users}
- Twitter Hook: ${idea.marketingStrategy.twitterHook}
- Product Hunt Hook: ${idea.marketingStrategy.productHuntHook}
`;

    const blob = new Blob([markdownContent], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `${idea.id}-blueprint.md`;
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
            title="Export as Markdown file"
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
            {idea.estimatedMRR.replace(/EST/gi, 'Potential')}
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
            MVP Time: {idea.timeToMVP}
          </span>
          <span className="bg-[#131211] text-[#e58e38] text-xs font-mono font-bold px-3 py-1 rounded-full border border-[#e58e38]/30 flex items-center gap-1">
            <CreditCard className="w-3.5 h-3.5 text-[#e58e38]" />
            MVP Cost: {costModel.estMvpMonthlyCost}
          </span>
        </div>

        {/* Title & Tagline */}
        <div className="space-y-2">
          <h1 className="text-2xl sm:text-4xl font-serif text-[#f4efe6] tracking-tight">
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
            className={`py-3 px-6 rounded-xl font-semibold text-xs sm:text-sm transition flex items-center justify-center gap-2 shadow-lg ${
              copiedPrompt
                ? 'bg-emerald-600 text-white'
                : 'bg-[#da684a] hover:bg-[#f0785a] text-white shadow-[#da684a]/20'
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
              ⚡ Est. Setup Time: <strong className="text-[#f4efe6]">{idea.validationData.deploymentTimeMinutes} Minutes</strong>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs">
            <div className="p-4 bg-[#131211] rounded-2xl border border-[#2e2a25] space-y-2">
              <span className="text-[10px] font-mono text-[#e58e38] font-bold uppercase">Search & Demand Proof</span>
              <p className="text-[#f4efe6] font-bold">{idea.validationData.searchVolume}</p>
              <p className="text-[#9e988f] text-[11px] leading-relaxed">{idea.validationData.demandProof}</p>
            </div>

            <div className="p-4 bg-[#131211] rounded-2xl border border-[#2e2a25] space-y-2">
              <span className="text-[10px] font-mono text-[#da684a] font-bold uppercase">Blueprint Deliverables</span>
              <div className="grid grid-cols-2 gap-2 pt-1">
                {idea.validationData.starterKitFeatures.map((feature, i) => (
                  <div key={i} className="flex items-center gap-1.5 text-[11px] text-[#f4efe6]">
                    <Code2 className="w-3.5 h-3.5 text-[#da684a] shrink-0" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Executive Overview Cards */}
      <div id="overview" className="grid grid-cols-1 md:grid-cols-2 gap-4">
        
        <div className="bg-[#1c1a17] border border-[#2e2a25] rounded-2xl p-5 space-y-2">
          <h3 className="text-xs font-mono uppercase text-[#da684a] font-bold tracking-wider">
            Problem Statement
          </h3>
          <p className="text-xs text-[#9e988f] leading-relaxed">
            {idea.overview.problem}
          </p>
        </div>

        <div className="bg-[#1c1a17] border border-[#2e2a25] rounded-2xl p-5 space-y-2">
          <h3 className="text-xs font-mono uppercase text-[#da684a] font-bold tracking-wider">
            Target Market & Persona
          </h3>
          <p className="text-xs text-[#9e988f] leading-relaxed">
            {idea.overview.targetMarket}
          </p>
        </div>

        <div className="bg-[#1c1a17] border border-[#2e2a25] rounded-2xl p-5 space-y-2">
          <h3 className="text-xs font-mono uppercase text-[#e58e38] font-bold tracking-wider">
            Why Now? (Timing Trigger)
          </h3>
          <p className="text-xs text-[#9e988f] leading-relaxed">
            {idea.overview.whyNow}
          </p>
        </div>

        <div className="bg-[#1c1a17] border border-[#2e2a25] rounded-2xl p-5 space-y-2">
          <h3 className="text-xs font-mono uppercase text-[#e58e38] font-bold tracking-wider">
            Competitor Gap & Moat
          </h3>
          <p className="text-xs text-[#9e988f] leading-relaxed">
            {idea.overview.competitorGap}
          </p>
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

      </div>

      {/* Tab 0: Validation & Demand Proof */}
      {activeTab === 'validation' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          <div className="bg-[#1c1a17] border border-[#2e2a25] rounded-3xl p-6 sm:p-8 space-y-6">
            <h3 className="text-lg font-serif text-[#f4efe6] flex items-center gap-2">
              <ShieldCheck className="w-5 h-5 text-[#e58e38]" />
              Market Validation & Demand Blueprint
            </h3>

            {idea.validationData ? (
              <div className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  <div className="p-4 bg-[#131211] rounded-2xl border border-[#2e2a25]">
                    <span className="text-[10px] font-mono text-[#9e988f] uppercase block mb-1">Search Demand Volume</span>
                    <span className="text-sm font-bold text-[#e58e38] font-mono">{idea.validationData.searchVolume}</span>
                  </div>

                  <div className="p-4 bg-[#131211] rounded-2xl border border-[#2e2a25]">
                    <span className="text-[10px] font-mono text-[#9e988f] uppercase block mb-1">Est. Deployment Time</span>
                    <span className="text-sm font-bold text-[#f4efe6] font-mono">{idea.validationData.deploymentTimeMinutes} Minutes</span>
                  </div>

                  <div className="p-4 bg-[#131211] rounded-2xl border border-[#2e2a25]">
                    <span className="text-[10px] font-mono text-[#9e988f] uppercase block mb-1">MRR Potential</span>
                    <span className="text-sm font-bold text-emerald-400 font-mono">{idea.estimatedMRR.replace(/EST/gi, 'Potential')}</span>
                  </div>
                </div>

                <div className="p-5 bg-[#131211] rounded-2xl border border-[#2e2a25] space-y-2">
                  <h4 className="text-xs font-mono uppercase text-[#da684a] font-bold">Verified Market Opportunity & Demand Proof</h4>
                  <p className="text-xs text-[#9e988f] leading-relaxed">{idea.validationData.demandProof}</p>
                </div>

                {/* Live Screenshots & Evidence Visualizer */}
                <ValidationProofScreenshots idea={idea} />

                <div className="space-y-3">
                  <h4 className="text-xs font-mono uppercase text-[#f4efe6] font-bold">Included Code Assets & Boilerplates</h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {idea.validationData.starterKitFeatures.map((feat, idx) => (
                      <div key={idx} className="p-3 bg-[#131211] rounded-xl border border-[#2e2a25] text-xs font-medium text-[#f4efe6] flex items-center gap-2">
                        <CheckCircle2 className="w-4 h-4 text-[#da684a] shrink-0" />
                        <span>{feat}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            ) : (
              <div className="space-y-6">
                <div className="p-5 bg-[#131211] rounded-2xl border border-[#2e2a25] text-xs text-[#9e988f] space-y-2">
                  <p>Standard startup blueprint ready for immediate AI generation.</p>
                  <button
                    onClick={handleCopyPrompt}
                    className="px-4 py-2 bg-[#da684a] text-white font-semibold rounded-xl"
                  >
                    Copy AI Spec Prompt
                  </button>
                </div>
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
            <h3 className="text-lg font-serif text-[#f4efe6] flex items-center gap-2">
              <Layers className="w-5 h-5 text-[#da684a]" />
              Recommended Vibe Stack Specification
            </h3>

            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4">
              
              <div className="p-4 bg-[#131211] rounded-2xl border border-[#2e2a25] space-y-1">
                <span className="text-[10px] font-mono uppercase text-[#9e988f] font-bold block">Frontend</span>
                <span className="text-xs font-bold text-[#f4efe6] block">{idea.recommendedStack.frontend}</span>
              </div>

              <div className="p-4 bg-[#131211] rounded-2xl border border-[#2e2a25] space-y-1">
                <span className="text-[10px] font-mono uppercase text-[#9e988f] font-bold block">Backend Service</span>
                <span className="text-xs font-bold text-[#f4efe6] block">{idea.recommendedStack.backend}</span>
              </div>

              <div className="p-4 bg-[#131211] rounded-2xl border border-[#2e2a25] space-y-1">
                <span className="text-[10px] font-mono uppercase text-[#9e988f] font-bold block">Database & Auth</span>
                <span className="text-xs font-bold text-[#f4efe6] block">{idea.recommendedStack.database}</span>
              </div>

              {idea.recommendedStack.aiModels && (
                <div className="p-4 bg-[#131211] rounded-2xl border border-[#da684a]/30 space-y-1">
                  <span className="text-[10px] font-mono uppercase text-[#da684a] font-bold block">AI Inference Engine</span>
                  <span className="text-xs font-bold text-[#da684a] block">{idea.recommendedStack.aiModels}</span>
                </div>
              )}

              <div className="p-4 bg-[#131211] rounded-2xl border border-[#2e2a25] space-y-1">
                <span className="text-[10px] font-mono uppercase text-[#9e988f] font-bold block">Payments & Billing</span>
                <span className="text-xs font-bold text-[#f4efe6] block">{idea.recommendedStack.payments}</span>
              </div>

              <div className="p-4 bg-[#131211] rounded-2xl border border-[#2e2a25] space-y-1">
                <span className="text-[10px] font-mono uppercase text-[#9e988f] font-bold block">Hosting & Cloud</span>
                <span className="text-xs font-bold text-[#f4efe6] block">{idea.recommendedStack.hosting}</span>
              </div>

            </div>

            {/* Vibe Feasibility Breakdown */}
            <div className="p-5 bg-[#131211] border border-[#e58e38]/30 rounded-2xl space-y-2">
              <h4 className="text-xs font-mono uppercase text-[#e58e38] font-bold flex items-center gap-1.5">
                <Zap className="w-4 h-4 text-[#e58e38] fill-[#e58e38]" />
                Vibe Codeability Rating ({idea.vibeScore.score}/100)
              </h4>
              <p className="text-xs text-[#9e988f] leading-relaxed">
                {idea.vibeScore.breakdown}
              </p>
            </div>

            {/* Starter Code Snippet / Config */}
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-mono uppercase text-[#9e988f] font-bold flex items-center gap-1.5">
                  <FileCode className="w-4 h-4 text-[#da684a]" />
                  Starter Boilerplate Code / API Handler
                </h4>
                <button
                  onClick={handleCopyBoilerplate}
                  className="text-xs font-mono text-[#da684a] hover:text-[#f0785a] flex items-center gap-1"
                >
                  {copiedCode ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copiedCode ? 'Copied' : 'Copy Code'}</span>
                </button>
              </div>

              <div className="bg-[#131211] border border-[#2e2a25] rounded-2xl p-4 font-mono text-xs text-[#f4efe6] overflow-x-auto">
                <pre>{idea.templateBoilerplate}</pre>
              </div>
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
                  <span className="text-xs font-mono font-bold text-[#e58e38] uppercase flex items-center gap-1">
                    <CreditCard className="w-4 h-4 text-[#e58e38]" /> Infrastructure Cost & Maintenance Model
                  </span>
                </div>
                <h3 className="text-xl font-serif text-[#f4efe6]">
                  Build, Maintain & Stage-to-Scale Strategy
                </h3>
                <p className="text-xs text-[#9e988f]">
                  Detailed breakdown of baseline MVP startup costs, free tier limits, subscription costs, and scaling triggers.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-2 shrink-0">
                {costModel.canStartFree && (
                  <span className="px-3 py-1.5 rounded-full bg-[#26231e] border border-[#e58e38]/40 text-[#e58e38] text-xs font-mono font-bold flex items-center gap-1.5 shadow-sm">
                    <Check className="w-3.5 h-3.5 text-[#e58e38]" /> 🌱 100% Free Start Eligible
                  </span>
                )}
                <span className="px-3 py-1.5 rounded-full bg-[#131211] border border-[#2e2a25] text-[#f4efe6] text-xs font-mono">
                  Model: <strong className="text-[#da684a]">{costModel.costTypeSummary}</strong>
                </span>
              </div>
            </div>

            {/* Top Key Cost Metrics */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-5 bg-[#131211] rounded-2xl border border-[#2e2a25] space-y-1.5">
                <span className="text-[10px] font-mono uppercase text-[#9e988f] font-bold block">
                  Est. MVP Monthly Cost
                </span>
                <span className="text-base font-bold text-[#f4efe6] font-mono block">
                  {costModel.estMvpMonthlyCost}
                </span>
                <p className="text-[11px] text-[#9e988f] leading-relaxed">
                  Can be launched freely with zero monthly server commitment using hobby allowances.
                </p>
              </div>

              <div className="p-5 bg-[#131211] rounded-2xl border border-[#2e2a25] space-y-1.5">
                <span className="text-[10px] font-mono uppercase text-[#9e988f] font-bold block">
                  Cost Structure Type
                </span>
                <span className="text-base font-bold text-[#e58e38] font-mono block">
                  {costModel.costTypeSummary}
                </span>
                <p className="text-[11px] text-[#9e988f] leading-relaxed">
                  Free tier start with pay-as-you-go micro-billing as API volume scales.
                </p>
              </div>

              <div className="p-5 bg-[#131211] rounded-2xl border border-[#da684a]/30 space-y-1.5">
                <span className="text-[10px] font-mono uppercase text-[#da684a] font-bold block">
                  Cost-to-Revenue Efficiency
                </span>
                <span className="text-xs font-bold text-[#da684a] leading-normal block">
                  {costModel.costEfficiencyRatio}
                </span>
              </div>
            </div>

            {/* Infrastructure Cost Breakdown Table */}
            <div className="space-y-4 pt-2">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <h4 className="text-xs font-mono uppercase text-[#f4efe6] font-bold flex items-center gap-2">
                  <Server className="w-4 h-4 text-[#da684a]" /> Infrastructure Component Cost Breakdown
                </h4>
                <span className="text-[11px] font-mono text-[#9e988f]">
                  Free Tier Allowances vs. Paid Subscriptions
                </span>
              </div>

              <div className="overflow-x-auto border border-[#2e2a25] rounded-2xl shadow-inner">
                <table className="w-full text-left text-xs font-sans">
                  <thead className="bg-[#131211] border-b border-[#2e2a25] text-[#9e988f] font-mono text-[10px] uppercase tracking-wider">
                    <tr>
                      <th className="py-3 px-4">Service Component</th>
                      <th className="py-3 px-4">Category</th>
                      <th className="py-3 px-4">Free Tier Allowance ($0/mo)</th>
                      <th className="py-3 px-4">Paid / Growth Subscription</th>
                      <th className="py-3 px-4 text-center">Free Start?</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#2e2a25] bg-[#1c1a17]">
                    {costModel.costBreakdown.map((item, idx) => (
                      <tr key={idx} className="hover:bg-[#26231e]/60 transition">
                        <td className="py-3.5 px-4 font-semibold text-[#f4efe6]">
                          {item.service}
                        </td>
                        <td className="py-3.5 px-4">
                          <span className="text-[10px] font-mono px-2.5 py-1 rounded-md bg-[#131211] border border-[#2e2a25] text-[#9e988f]">
                            {item.category}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 text-[#e58e38] font-mono text-[11px]">
                          {item.freeTier}
                        </td>
                        <td className="py-3.5 px-4 text-[#9e988f] font-mono text-[11px]">
                          {item.paidTier}
                        </td>
                        <td className="py-3.5 px-4 text-center">
                          {item.isFreeEligible ? (
                            <span className="inline-flex items-center gap-1 text-[10px] font-mono font-bold text-[#e58e38] bg-[#26231e] px-2.5 py-0.5 rounded-full border border-[#e58e38]/30">
                              <Check className="w-3 h-3 text-[#e58e38]" /> Free ($0)
                            </span>
                          ) : (
                            <span className="text-[10px] font-mono text-[#9e988f]">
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
            <div className="space-y-4 pt-4 border-t border-[#2e2a25]">
              <div className="space-y-1">
                <h4 className="text-xs font-mono uppercase text-[#f4efe6] font-bold flex items-center gap-2">
                  <TrendingUp className="w-4 h-4 text-[#e58e38]" /> Stage-to-Scale Roadmap ("Scale When Necessary")
                </h4>
                <p className="text-xs text-[#9e988f]">
                  How to gradually stage infrastructure upgrades as active user volume grows.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {costModel.scalingStages.map((stage, i) => (
                  <div key={i} className="p-5 bg-[#131211] rounded-2xl border border-[#2e2a25] space-y-4 flex flex-col justify-between">
                    <div className="space-y-3">
                      <div className="flex items-center justify-between border-b border-[#2e2a25] pb-2.5">
                        <span className="text-xs font-serif font-bold text-[#f4efe6]">{stage.stage}</span>
                        <span className="text-[10px] font-mono bg-[#26231e] text-[#da684a] px-2.5 py-0.5 rounded-full border border-[#da684a]/30">
                          {stage.userRange}
                        </span>
                      </div>

                      <div className="text-xl font-mono font-bold text-[#e58e38]">
                        {stage.estMonthlyCost}
                      </div>

                      <ul className="space-y-2 pt-1">
                        {stage.infrastructure.map((infra, j) => (
                          <li key={j} className="text-[11px] text-[#9e988f] flex items-start gap-1.5">
                            <span className="text-[#da684a] shrink-0 font-bold">•</span>
                            <span className="text-[#f4efe6]">{infra}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-3 border-t border-[#2e2a25]">
                      <span className="text-[10px] font-mono text-[#e58e38] font-bold uppercase block mb-1">
                        💡 Upgrade Trigger
                      </span>
                      <p className="text-[11px] text-[#9e988f] leading-relaxed">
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
              <div>
                <h3 className="text-lg font-serif text-[#f4efe6] flex items-center gap-2">
                  <Terminal className="w-5 h-5 text-[#da684a]" />
                  Master Cursor / Windsurf System Prompt
                </h3>
                <p className="text-xs text-[#9e988f] mt-1">
                  Copy and paste this into your .cursorrules file or direct prompt window to build 80%+ of this app automatically.
                </p>
              </div>

              <button
                onClick={handleCopyPrompt}
                className={`py-2 px-4 rounded-xl text-xs font-semibold transition flex items-center justify-center gap-2 shrink-0 ${
                  copiedPrompt
                    ? 'bg-emerald-600 text-white'
                    : 'bg-[#da684a] hover:bg-[#f0785a] text-white shadow-lg shadow-[#da684a]/20'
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
            <div className="bg-[#131211] border border-[#2e2a25] rounded-2xl p-5 font-mono text-xs text-[#f4efe6] leading-relaxed whitespace-pre-wrap overflow-x-auto shadow-inner">
              {idea.starterPrompt}
            </div>

            {/* How to use */}
            <div className="p-4 bg-[#131211] rounded-2xl border border-[#2e2a25] text-xs text-[#9e988f] space-y-2">
              <h4 className="font-bold text-[#f4efe6]">💡 How to use in Cursor or Windsurf:</h4>
              <ol className="list-decimal pl-4 space-y-1">
                <li>Create an empty project folder and open it in Cursor/Windsurf.</li>
                <li>Create a file named <code className="text-[#da684a] font-mono">.cursorrules</code> at the project root.</li>
                <li>Paste the prompt above into <code className="text-[#da684a] font-mono">.cursorrules</code> and save.</li>
                <li>Press <kbd className="bg-[#26231e] px-1.5 py-0.5 rounded text-[#f4efe6]">Cmd + I</kbd> or <kbd className="bg-[#26231e] px-1.5 py-0.5 rounded text-[#f4efe6]">Ctrl + I</kbd> and type: <em>"Build step 1 of the app according to the rules."</em></li>
              </ol>
            </div>

          </div>

        </div>
      )}

      {/* Tab 3: Marketing Playbook */}
      {activeTab === 'marketing' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          
          <div className="bg-[#1c1a17] border border-[#2e2a25] rounded-3xl p-6 sm:p-8 space-y-6">
            
            <h3 className="text-lg font-serif text-[#f4efe6] flex items-center gap-2">
              <Rocket className="w-5 h-5 text-[#da684a]" />
              0-to-1 Growth & Marketing Battleplan
            </h3>

            {/* First 100 Users Strategy */}
            <div className="p-5 bg-[#131211] rounded-2xl border border-[#2e2a25] space-y-2">
              <h4 className="text-xs font-mono uppercase text-emerald-400 font-bold">
                🎯 First 100 Users Acquisition Tactics
              </h4>
              <p className="text-xs text-[#9e988f] leading-relaxed">
                {idea.marketingStrategy.first100Users}
              </p>
            </div>

            {/* Target Distribution Channels */}
            <div className="space-y-2">
              <h4 className="text-xs font-mono uppercase text-[#9e988f] font-bold">
                📢 Target Communities & Distribution Channels
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {idea.marketingStrategy.distributionChannels.map((channel, i) => (
                  <div key={i} className="p-3 bg-[#131211] rounded-xl border border-[#2e2a25] text-xs font-medium text-[#f4efe6] flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-[#da684a]" />
                    <span>{channel}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Viral Hooks */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              
              <div className="p-4 bg-[#131211] rounded-2xl border border-[#2e2a25] space-y-2">
                <h4 className="text-xs font-mono uppercase text-[#da684a] font-bold flex items-center gap-1.5">
                  <Share2 className="w-3.5 h-3.5" />
                  X / Twitter Thread Hook
                </h4>
                <p className="text-xs text-[#f4efe6] font-mono italic p-3 bg-[#1c1a17] rounded-xl border border-[#2e2a25]">
                  "{idea.marketingStrategy.twitterHook}"
                </p>
              </div>

              <div className="p-4 bg-[#131211] rounded-2xl border border-[#2e2a25] space-y-2">
                <h4 className="text-xs font-mono uppercase text-[#e58e38] font-bold flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  Product Hunt Launch Tagline
                </h4>
                <p className="text-xs text-[#f4efe6] font-mono italic p-3 bg-[#1c1a17] rounded-xl border border-[#2e2a25]">
                  "{idea.marketingStrategy.productHuntHook}"
                </p>
              </div>

            </div>

            {/* Strategic Positioning */}
            <div className="p-4 bg-[#131211] rounded-2xl border border-[#2e2a25] space-y-1">
              <h4 className="text-xs font-mono uppercase text-[#9e988f] font-bold">
                Positioning Tagline
              </h4>
              <p className="text-sm font-semibold text-[#f4efe6]">
                "{idea.marketingStrategy.positioning}"
              </p>
            </div>

          </div>

        </div>
      )}

      {/* Tab 4: Monetization & Benchmarks */}
      {activeTab === 'monetization' && (
        <div className="space-y-6 animate-in fade-in duration-200">
          
          <div className="bg-[#1c1a17] border border-[#2e2a25] rounded-3xl p-6 sm:p-8 space-y-6">
            
            <h3 className="text-lg font-serif text-[#f4efe6] flex items-center gap-2">
              <DollarSign className="w-5 h-5 text-emerald-400" />
              Monetization Strategy & Revenue Benchmarks
            </h3>

            {/* Monetization Hooks */}
            <div className="space-y-3">
              <h4 className="text-xs font-mono uppercase text-[#9e988f] font-bold">
                Monetization & Paywall Triggers
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {idea.marketingStrategy.monetizationHooks.map((hook, i) => (
                  <div key={i} className="p-3.5 bg-[#131211] rounded-xl border border-[#2e2a25] text-xs text-[#f4efe6] font-mono">
                    💰 {hook}
                  </div>
                ))}
              </div>
            </div>

            {/* Benchmark Apps */}
            {idea.similarSuccessfulApps && idea.similarSuccessfulApps.length > 0 && (
              <div className="space-y-3 pt-2">
                <h4 className="text-xs font-mono uppercase text-[#9e988f] font-bold">
                  Verified / Estimated Market Revenue Benchmarks
                </h4>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {idea.similarSuccessfulApps.map((bench, i) => (
                    <div key={i} className="p-4 bg-[#131211] rounded-2xl border border-[#2e2a25] space-y-2">
                      <div className="flex items-center justify-between">
                        <span className="font-bold text-[#f4efe6] text-sm">{bench.name}</span>
                        <span className="text-xs font-mono font-bold text-emerald-400 bg-emerald-950/60 px-2 py-0.5 rounded border border-emerald-500/30">
                          {bench.estMRR}
                        </span>
                      </div>
                      <p className="text-xs text-[#9e988f]">
                        {bench.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

          </div>

        </div>
      )}

      {/* Auth Modal */}
      <AuthModal isOpen={isAuthModalOpen} onClose={() => setAuthModalOpen(false)} />

    </div>
  );
};

export default IdeaDetailPage;

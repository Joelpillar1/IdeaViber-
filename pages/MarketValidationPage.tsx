import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { INITIAL_IDEAS } from '../constants';
import { useAuth } from '../hooks/useAuth';
import IdeaCard from '../components/IdeaCard';
import { SkeletonGrid } from '../components/IdeaCardSkeleton';
import { ValidationProofScreenshots } from '../components/ValidationProofScreenshots';
import {
  ShieldCheck,
  Search,
  Sparkles,
  CheckCircle2,
  TrendingUp,
  BarChart3,
  Users,
  Target,
  DollarSign,
  Rocket,
  ArrowRight,
  HelpCircle,
  Zap,
  CheckSquare,
  ChevronDown,
  ChevronUp,
} from 'lucide-react';

interface MarketValidationResult {
  niche: string;
  validationScore: number;
  searchVolume: string;
  demandProof: string;
  painSeverity: string;
  willingnessToPay: string;
  competitorGap: string;
  targetAudience: string[];
  organicChannels: string[];
  freeTierLaunchCost: string;
}

const PRESET_TOPICS = [
  'B2B Prospect Scraper',
  'AI Invoice Processing',
  'Shopify Returns Automation',
  'SaaS Billing Cost Analytics',
  'Notion Form Builder',
];

const MarketValidationPage: React.FC = () => {
  const { customBlueprints } = useAuth();
  const [searchQuery, setSearchQuery] = useState('');
  const [isAnalyzing, setAnalyzing] = useState(false);
  const [analysisError, setAnalysisError] = useState<string | null>(null);
  const [validationResult, setValidationResult] = useState<MarketValidationResult | null>(null);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 300);
    return () => clearTimeout(timer);
  }, []);

  // Combine static and custom validated ideas
  const allIdeas = [...customBlueprints, ...INITIAL_IDEAS];
  const validatedKits = allIdeas.filter((idea) => idea.isValidated || idea.validationData);

  const handleAnalyzeNiche = async (topicToAnalyze?: string) => {
    const query = topicToAnalyze || searchQuery;
    if (!query.trim()) return;

    setSearchQuery(query);
    setAnalyzing(true);
    setAnalysisError(null);

    try {
      const response = await fetch('/api/validate-market', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ query }),
      });

      const json = await response.json();
      if (json.success && json.data) {
        setValidationResult(json.data);
      } else {
        setAnalysisError(json.error || 'Failed to analyze market validation for this niche.');
      }
    } catch (err: any) {
      console.error('Market validation error:', err);
      setAnalysisError('Server error or network failure. Please try again.');
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <div className="space-y-12">
      {/* Hero Header */}
      <section className="relative text-left py-8 sm:py-12 px-4 sm:px-8 rounded-2xl sm:rounded-3xl bg-[#1c1a17] border border-[#2e2a25] shadow-2xl space-y-6">
        <div className="inline-flex items-center gap-2 bg-[#131211] border border-[#e58e38]/30 text-[#e58e38] px-3.5 py-1.5 rounded-full text-xs font-mono font-bold">
          <ShieldCheck className="w-4 h-4 text-[#e58e38]" />
          <span>Real Market Validation & Demand Intelligence Hub</span>
        </div>

        <div className="max-w-4xl space-y-4">
          <h1 className="text-2xl sm:text-5xl font-serif font-extrabold text-[#f4efe6] tracking-tight leading-tight">
            Stop Guessing. Build Ideas with <br className="hidden sm:inline" />
            <span className="font-serif text-[#e58e38]">
              Verified Search Intent & Buyer Demand.
            </span>
          </h1>
          <p className="text-[#9e988f] text-xs sm:text-base max-w-2xl leading-relaxed">
            Every blueprint in ideaviber is benchmarked against real organic search volume, competitor ARR data, willingness-to-pay ratings, and 0-to-1 distribution ease.
          </p>
        </div>

        {/* Quick Highlights Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-4 border-t border-[#2e2a25] text-xs font-mono">
          <div className="p-3 bg-[#131211] rounded-xl border border-[#2e2a25]">
            <span className="text-[10px] text-[#9e988f] block mb-1">Tracked Search Intent</span>
            <span className="text-sm font-bold text-[#e58e38]">850,000+/mo Queries</span>
          </div>
          <div className="p-3 bg-[#131211] rounded-xl border border-[#2e2a25]">
            <span className="text-[10px] text-[#9e988f] block mb-1">Market Benchmark</span>
            <span className="text-sm font-bold text-emerald-400">$30M+ Competitor ARR</span>
          </div>
          <div className="p-3 bg-[#131211] rounded-xl border border-[#2e2a25]">
            <span className="text-[10px] text-[#9e988f] block mb-1">Avg MVP Time</span>
            <span className="text-sm font-bold text-[#da684a]">48 Hours</span>
          </div>
          <div className="p-3 bg-[#131211] rounded-xl border border-[#2e2a25]">
            <span className="text-[10px] text-[#9e988f] block mb-1">MVP Infrastructure</span>
            <span className="text-sm font-bold text-[#f4efe6]">🌱 $0 Free Start</span>
          </div>
        </div>
      </section>

      {/* Live AI Market Validation Analyzer */}
      <section className="bg-[#1c1a17] border border-[#2e2a25] rounded-2xl sm:rounded-3xl p-5 sm:p-8 shadow-xl space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#2e2a25] pb-4">
          <div>
            <span className="text-xs font-mono text-[#da684a] font-bold uppercase tracking-wider block mb-1">
              ⚡ Real-Time Market Demand Scanner
            </span>
            <h2 className="text-xl sm:text-2xl font-serif text-[#f4efe6]">
              Analyze Any Startup Keyword or Niche
            </h2>
          </div>
          <span className="text-xs text-[#9e988f] font-mono bg-[#131211] px-3 py-1 rounded-full border border-[#2e2a25] self-start sm:self-auto">
            Powered by Gemini 3.6 Flash
          </span>
        </div>

        {/* Input & Preset Chips */}
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-2.5">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#9e988f] absolute left-3.5 top-3.5" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleAnalyzeNiche()}
                placeholder="Enter a keyword or niche (e.g., 'AI Prospect Scraper', 'Dental Invoice Processing')..."
                className="w-full bg-[#131211] border border-[#2e2a25] rounded-xl py-3 pl-10 pr-4 text-xs sm:text-sm text-[#f4efe6] placeholder-[#9e988f]/60 focus:outline-none focus:border-[#e58e38] transition"
              />
            </div>
            <button
              onClick={() => handleAnalyzeNiche()}
              disabled={isAnalyzing || !searchQuery.trim()}
              className="btn-gradient-pill text-xs sm:text-sm py-3 px-6 flex items-center justify-center gap-2 shrink-0 cursor-pointer disabled:opacity-50"
            >
              {isAnalyzing ? (
                <>
                  <Sparkles className="w-4 h-4 animate-spin text-white" />
                  <span>Scanning Market Signals...</span>
                </>
              ) : (
                <>
                  <BarChart3 className="w-4 h-4 text-white" />
                  <span>Analyze Demand</span>
                </>
              )}
            </button>
          </div>

          {/* Quick Presets */}
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="text-[#9e988f] font-mono text-[11px]">Popular Niches:</span>
            {PRESET_TOPICS.map((preset, idx) => (
              <button
                key={idx}
                onClick={() => handleAnalyzeNiche(preset)}
                className="bg-[#131211] hover:bg-[#26231e] text-[#f4efe6] text-[11px] font-mono px-2.5 py-1 rounded-lg border border-[#2e2a25] transition"
              >
                + {preset}
              </button>
            ))}
          </div>
        </div>

        {/* Error message */}
        {analysisError && (
          <div className="p-4 bg-red-950/30 border border-red-800/40 text-red-300 text-xs rounded-xl">
            {analysisError}
          </div>
        )}

        {/* Validation Result Display */}
        {validationResult && (
          <div className="p-5 sm:p-6 bg-[#131211] border border-[#e58e38]/40 rounded-2xl space-y-6 animate-in fade-in duration-300">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#2e2a25] pb-4">
              <div>
                <span className="text-[10px] font-mono uppercase text-[#e58e38] font-bold block mb-1">
                  Validation Analysis Report
                </span>
                <h3 className="text-lg font-serif text-[#f4efe6] font-bold">
                  {validationResult.niche}
                </h3>
              </div>
              <div className="flex items-center gap-3">
                <div className="text-right">
                  <span className="text-[10px] font-mono text-[#9e988f] block">Validation Score</span>
                  <span className="text-2xl font-black font-serif text-[#e58e38]">
                    {validationResult.validationScore}/100
                  </span>
                </div>
              </div>
            </div>

            {/* Metrics Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-3.5 bg-[#1c1a17] rounded-xl border border-[#2e2a25] space-y-1">
                <span className="text-[10px] font-mono text-[#9e988f] block">Search Volume</span>
                <span className="text-xs font-bold text-[#e58e38] font-mono">
                  {validationResult.searchVolume}
                </span>
              </div>

              <div className="p-3.5 bg-[#1c1a17] rounded-xl border border-[#2e2a25] space-y-1">
                <span className="text-[10px] font-mono text-[#9e988f] block">Willingness To Pay</span>
                <span className="text-xs font-bold text-emerald-400 font-mono">
                  {validationResult.willingnessToPay}
                </span>
              </div>

              <div className="p-3.5 bg-[#1c1a17] rounded-xl border border-[#2e2a25] space-y-1">
                <span className="text-[10px] font-mono text-[#9e988f] block">MVP Launch Cost</span>
                <span className="text-xs font-bold text-[#da684a] font-mono">
                  {validationResult.freeTierLaunchCost}
                </span>
              </div>
            </div>

            {/* Details */}
            <div className="space-y-4 text-xs leading-relaxed">
              <div className="p-4 bg-[#1c1a17] rounded-xl border border-[#2e2a25] space-y-1">
                <span className="font-mono text-[#da684a] font-bold block uppercase text-[11px]">
                  Market Demand & Evidence
                </span>
                <p className="text-[#f4efe6]">{validationResult.demandProof}</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-4 bg-[#1c1a17] rounded-xl border border-[#2e2a25] space-y-1">
                  <span className="font-mono text-[#e58e38] font-bold block uppercase text-[11px]">
                    Customer Pain Severity
                  </span>
                  <p className="text-[#9e988f]">{validationResult.painSeverity}</p>
                </div>

                <div className="p-4 bg-[#1c1a17] rounded-xl border border-[#2e2a25] space-y-1">
                  <span className="font-mono text-[#e58e38] font-bold block uppercase text-[11px]">
                    Unserved Competitor Gap
                  </span>
                  <p className="text-[#9e988f]">{validationResult.competitorGap}</p>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="p-4 bg-[#1c1a17] rounded-xl border border-[#2e2a25] space-y-2">
                  <span className="font-mono text-[#f4efe6] font-bold block uppercase text-[11px]">
                    Target Buyer Segments
                  </span>
                  <ul className="space-y-1">
                    {validationResult.targetAudience.map((aud, i) => (
                      <li key={i} className="flex items-center gap-1.5 text-[#9e988f]">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#da684a] shrink-0" />
                        <span>{aud}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-4 bg-[#1c1a17] rounded-xl border border-[#2e2a25] space-y-2">
                  <span className="font-mono text-[#f4efe6] font-bold block uppercase text-[11px]">
                    Organic Distribution Channels
                  </span>
                  <ul className="space-y-1">
                    {validationResult.organicChannels.map((chan, i) => (
                      <li key={i} className="flex items-center gap-1.5 text-[#9e988f]">
                        <Rocket className="w-3.5 h-3.5 text-[#e58e38] shrink-0" />
                        <span>{chan}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Screenshots & Evidence Proof Visualizer */}
              <ValidationProofScreenshots
                idea={{
                  id: 'temp-analyzed',
                  title: validationResult.niche,
                  tagline: validationResult.demandProof,
                  category: 'B2B SaaS',
                  trendingScore: validationResult.validationScore,
                  estimatedMRR: '$15,000/mo Potential',
                  timeToMVP: '48 hours',
                  buildDifficulty: 'Easy',
                  canBuildWithAI: true,
                  platforms: ['Web'],
                  vibeScore: { score: validationResult.validationScore, level: 'High Feasibility', buildTime: '48 hours', breakdown: validationResult.painSeverity },
                  overview: { problem: validationResult.painSeverity, targetMarket: validationResult.targetAudience.join(', '), whyNow: validationResult.demandProof, marketValidation: validationResult.demandProof, competitorGap: validationResult.competitorGap },
                  recommendedStack: { frontend: 'React + Vite', backend: 'Node/Express', aiModel: 'Gemini 3.6 Flash', database: 'Supabase', hosting: 'Cloud Run', analytics: 'PostHog' },
                  starterPrompt: '',
                  templateBoilerplate: '',
                  marketingStrategy: { day1To10: [], day11To20: [], day21To30: [], distributionChannels: validationResult.organicChannels, twitterHook: '', productHuntHook: '', positioning: '', monetizationHooks: [] },
                  similarSuccessfulApps: [],
                  pricingTiers: { Starter: { price: 29 }, Pro: { price: 79 }, Agency: { price: 199 } },
                  validationData: {
                    demandProof: validationResult.demandProof,
                    searchVolume: validationResult.searchVolume,
                    starterKitFeatures: ['Express + Gemini API', '.cursorrules Spec', 'Marketing Script'],
                    deploymentTimeMinutes: 20,
                  },
                }}
              />
            </div>
          </div>
        )}
      </section>

      {/* Validated Ideas Vault Section */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <div className="inline-flex items-center gap-1.5 bg-[#26231e] text-[#e58e38] border border-[#e58e38]/30 px-3 py-0.5 rounded-full text-xs font-mono font-bold mb-1">
              <ShieldCheck className="w-3.5 h-3.5" />
              100% PRE-VALIDATED KITS
            </div>
            <h2 className="text-xl sm:text-3xl font-serif text-[#f4efe6]">
              Vault Validated Startup Blueprints ({validatedKits.length})
            </h2>
          </div>
          <Link
            to="/"
            className="text-xs font-semibold text-[#da684a] hover:underline flex items-center gap-1"
          >
            <span>Browse Full Vault</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {isLoading ? (
          <SkeletonGrid count={3} />
        ) : (
          <div className="bg-[#2e2a25] border border-[#2e2a25] rounded-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-[1px] shadow-xl">
            {validatedKits.map((idea) => (
              <IdeaCard key={idea.id} idea={idea} />
            ))}
          </div>
        )}
      </section>

      {/* Category Market Health Matrix Table */}
      <section className="bg-[#1c1a17] border border-[#2e2a25] rounded-2xl sm:rounded-3xl p-5 sm:p-8 shadow-xl space-y-6">
        <div className="space-y-1">
          <span className="text-xs font-mono text-[#e58e38] font-bold uppercase tracking-wider block">
            Category Market Benchmarks
          </span>
          <h2 className="text-xl sm:text-2xl font-serif text-[#f4efe6]">
            Market Velocity & Churn Risk Matrix
          </h2>
          <p className="text-xs text-[#9e988f]">
            Comparative evaluation across indie hacker business models based on 2026 search trends and ARR benchmarks.
          </p>
        </div>

        <div className="overflow-x-auto w-full scrollbar-thin">
          <table className="w-full text-left text-xs font-sans min-w-[680px]">
            <thead className="bg-[#131211] text-[#9e988f] font-mono text-[11px] uppercase border-b border-[#2e2a25]">
              <tr>
                <th className="py-3 px-4">Category</th>
                <th className="py-3 px-4">Search Velocity</th>
                <th className="py-3 px-4">Avg Ticket Size</th>
                <th className="py-3 px-4">Churn Risk</th>
                <th className="py-3 px-4">Distribution Ease</th>
                <th className="py-3 px-4 text-center">AI Codeability</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#2e2a25] text-[#f4efe6]">
              <tr>
                <td className="py-3.5 px-4 font-bold text-[#f4efe6]">B2B SaaS</td>
                <td className="py-3.5 px-4 text-emerald-400 font-mono">High (80k+/mo)</td>
                <td className="py-3.5 px-4 font-mono">$49 – $299/mo</td>
                <td className="py-3.5 px-4 text-emerald-400">Low (&lt; 3%)</td>
                <td className="py-3.5 px-4 text-[#9e988f]">Cold Email / LinkedIn</td>
                <td className="py-3.5 px-4 text-center font-mono font-bold text-[#da684a]">94%</td>
              </tr>
              <tr>
                <td className="py-3.5 px-4 font-bold text-[#f4efe6]">AI Productivity Tools</td>
                <td className="py-3.5 px-4 text-emerald-400 font-mono">Very High (150k+/mo)</td>
                <td className="py-3.5 px-4 font-mono">$19 – $49/mo</td>
                <td className="py-3.5 px-4 text-amber-400">Medium (~6%)</td>
                <td className="py-3.5 px-4 text-[#9e988f]">ProductHunt / Twitter / TikTok</td>
                <td className="py-3.5 px-4 text-center font-mono font-bold text-[#da684a]">98%</td>
              </tr>
              <tr>
                <td className="py-3.5 px-4 font-bold text-[#f4efe6]">Micro-SaaS</td>
                <td className="py-3.5 px-4 text-[#e58e38] font-mono">Moderate (25k+/mo)</td>
                <td className="py-3.5 px-4 font-mono">$29 – $99/mo</td>
                <td className="py-3.5 px-4 text-emerald-400">Low (~4%)</td>
                <td className="py-3.5 px-4 text-[#9e988f]">SEO / Niche Communities</td>
                <td className="py-3.5 px-4 text-center font-mono font-bold text-[#da684a]">96%</td>
              </tr>
              <tr>
                <td className="py-3.5 px-4 font-bold text-[#f4efe6]">Chrome Extensions</td>
                <td className="py-3.5 px-4 text-emerald-400 font-mono">High (60k+/mo)</td>
                <td className="py-3.5 px-4 font-mono">$9 – $29/mo</td>
                <td className="py-3.5 px-4 text-amber-400">Medium (~7%)</td>
                <td className="py-3.5 px-4 text-[#9e988f]">Chrome Web Store SEO</td>
                <td className="py-3.5 px-4 text-center font-mono font-bold text-[#da684a]">99%</td>
              </tr>
              <tr>
                <td className="py-3.5 px-4 font-bold text-[#f4efe6]">Developer Tools</td>
                <td className="py-3.5 px-4 text-[#e58e38] font-mono">Moderate (30k+/mo)</td>
                <td className="py-3.5 px-4 font-mono">$19 – $149/mo</td>
                <td className="py-3.5 px-4 text-emerald-400">Very Low (&lt; 2%)</td>
                <td className="py-3.5 px-4 text-[#9e988f]">GitHub / Hacker News / Reddit</td>
                <td className="py-3.5 px-4 text-center font-mono font-bold text-[#da684a]">92%</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* 5-Step Solo Builder Validation Checklist */}
      <section className="bg-[#1c1a17] border border-[#2e2a25] rounded-2xl sm:rounded-3xl p-5 sm:p-8 shadow-xl space-y-6">
        <div className="space-y-1">
          <span className="text-xs font-mono text-[#da684a] font-bold uppercase tracking-wider block">
            Framework Playbook
          </span>
          <h2 className="text-xl sm:text-2xl font-serif text-[#f4efe6]">
            The 5-Step Solo Builder Market Validation Checklist
          </h2>
          <p className="text-xs text-[#9e988f]">
            Follow this framework before writing a line of code to guarantee demand and willingness-to-pay.
          </p>
        </div>

        <div className="space-y-3">
          {[
            {
              step: '01',
              title: 'Confirm Organic Search Intent (>5,000/mo)',
              desc: 'Verify that buyers actively type problem-focused keywords into Google, Reddit, or Twitter daily.',
            },
            {
              step: '02',
              title: 'Locate 2+ Revenue-Generating Competitors',
              desc: 'Competition proves there is a paying budget. Look for apps making $10k–$100k/mo MRR with missing niche features.',
            },
            {
              step: '03',
              title: 'Identify a Specific Feature or Price Gap',
              desc: 'Do competitors cost $300/mo with enterprise bloat? Build a focused $29/mo lightweight alternative.',
            },
            {
              step: '04',
              title: 'Ensure 48-Hour Technical Buildability',
              desc: 'Limit scope to 1 core value loop that can be shipped on Vercel/Railway using Express + Gemini API in <3 days.',
            },
            {
              step: '05',
              title: 'Pinpoint Day-1 Distribution Channel',
              desc: 'Identify 3 specific subreddits, Slack/Discord groups, or a cold email list where your target buyers hang out.',
            },
          ].map((item, idx) => (
            <div
              key={idx}
              className="p-4 bg-[#131211] rounded-xl border border-[#2e2a25] flex items-start gap-4"
            >
              <div className="w-8 h-8 rounded-lg bg-[#26231e] text-[#e58e38] border border-[#e58e38]/30 flex items-center justify-center font-mono font-bold text-xs shrink-0">
                {item.step}
              </div>
              <div className="space-y-1">
                <h4 className="text-sm font-bold text-[#f4efe6]">{item.title}</h4>
                <p className="text-xs text-[#9e988f] leading-relaxed">{item.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default MarketValidationPage;

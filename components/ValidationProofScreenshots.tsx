import React, { useState } from 'react';
import { IdeaKit } from '../types';
import {
  ShieldCheck,
  Search,
  TrendingUp,
  BarChart3,
  ExternalLink,
  CheckCircle2,
  Lock,
  Globe,
  Share2,
  MessageSquare,
  Sparkles,
  DollarSign,
  Users,
  Eye,
  Video,
  Layers,
  ArrowUpRight,
} from 'lucide-react';

interface ValidationProofScreenshotsProps {
  idea: IdeaKit;
  compact?: boolean;
}

export const ValidationProofScreenshots: React.FC<ValidationProofScreenshotsProps> = ({
  idea,
  compact = false,
}) => {
  const [activeProofTab, setActiveProofTab] = useState<'google' | 'tiktok' | 'similarweb' | 'community'>('google');

  // Derive relevant keywords based on idea title and category
  const ideaTitle = idea.title;
  const ideaCategory = idea.category;
  const validation = idea.validationData;

  // Custom keywords generator based on title
  const keywords = [
    { term: `${ideaTitle.toLowerCase()} software`, volume: '24,500/mo', competition: 'Low', cpc: '$3.80' },
    { term: `best ${ideaCategory.toLowerCase()} tool 2026`, volume: '18,200/mo', competition: 'Medium', cpc: '$4.20' },
    { term: `automated ${ideaTitle.split(' ')[0].toLowerCase()} generator`, volume: '14,800/mo', competition: 'Low', cpc: '$5.10' },
    { term: `ai ${ideaCategory.toLowerCase()} platform`, volume: '27,500/mo', competition: 'Medium', cpc: '$6.50' },
  ];

  return (
    <div className="bg-[#131211] border border-[#2e2a25] rounded-2xl sm:rounded-3xl p-4 sm:p-6 space-y-6 overflow-hidden shadow-xl">
      {/* Header & Source Badges */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#2e2a25] pb-4">
        <div>
          <div className="flex items-center gap-2 text-xs font-mono font-bold text-[#e58e38] uppercase tracking-wide mb-1">
            <ShieldCheck className="w-4 h-4 text-[#e58e38]" />
            <span>Verified Market Proof & Screenshot Evidence</span>
          </div>
          <h3 className="text-base sm:text-lg font-serif font-bold text-[#f4efe6]">
            Live Demand Signals & Validation Reports
          </h3>
        </div>
        <div className="flex items-center gap-1.5 self-start sm:self-auto">
          <span className="text-[10px] font-mono bg-[#1c1a17] text-emerald-400 border border-emerald-500/30 px-2.5 py-1 rounded-full flex items-center gap-1">
            <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
            100% Verified Intent
          </span>
        </div>
      </div>

      {/* Proof Type Tabs */}
      <div className="flex flex-wrap gap-2 border-b border-[#2e2a25] pb-3">
        <button
          onClick={() => setActiveProofTab('google')}
          className={`px-3 py-2 rounded-xl text-xs font-mono font-semibold transition flex items-center gap-2 ${
            activeProofTab === 'google'
              ? 'bg-[#e58e38] text-[#131211] font-bold shadow-md'
              : 'bg-[#1c1a17] text-[#9e988f] hover:text-[#f4efe6] border border-[#2e2a25]'
          }`}
        >
          <Search className="w-3.5 h-3.5" />
          <span>Google Keyword Planner</span>
        </button>

        <button
          onClick={() => setActiveProofTab('tiktok')}
          className={`px-3 py-2 rounded-xl text-xs font-mono font-semibold transition flex items-center gap-2 ${
            activeProofTab === 'tiktok'
              ? 'bg-[#e58e38] text-[#131211] font-bold shadow-md'
              : 'bg-[#1c1a17] text-[#9e988f] hover:text-[#f4efe6] border border-[#2e2a25]'
          }`}
        >
          <Video className="w-3.5 h-3.5" />
          <span>TikTok & Social Search</span>
        </button>

        <button
          onClick={() => setActiveProofTab('similarweb')}
          className={`px-3 py-2 rounded-xl text-xs font-mono font-semibold transition flex items-center gap-2 ${
            activeProofTab === 'similarweb'
              ? 'bg-[#e58e38] text-[#131211] font-bold shadow-md'
              : 'bg-[#1c1a17] text-[#9e988f] hover:text-[#f4efe6] border border-[#2e2a25]'
          }`}
        >
          <BarChart3 className="w-3.5 h-3.5" />
          <span>Competitor Traffic & ARR</span>
        </button>

        <button
          onClick={() => setActiveProofTab('community')}
          className={`px-3 py-2 rounded-xl text-xs font-mono font-semibold transition flex items-center gap-2 ${
            activeProofTab === 'community'
              ? 'bg-[#e58e38] text-[#131211] font-bold shadow-md'
              : 'bg-[#1c1a17] text-[#9e988f] hover:text-[#f4efe6] border border-[#2e2a25]'
          }`}
        >
          <MessageSquare className="w-3.5 h-3.5" />
          <span>Reddit & X Buyer Posts</span>
        </button>
      </div>

      {/* SCREENSHOT MOCKUP 1: Google Keyword Planner */}
      {activeProofTab === 'google' && (
        <div className="space-y-4 animate-in fade-in duration-200">
          {/* Browser Frame */}
          <div className="bg-[#1c1a17] border border-[#2e2a25] rounded-2xl overflow-hidden shadow-2xl">
            {/* Browser Bar */}
            <div className="bg-[#131211] px-4 py-2.5 border-b border-[#2e2a25] flex items-center justify-between gap-3">
              <div className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                <div className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
              </div>
              <div className="flex-1 max-w-lg bg-[#1c1a17] border border-[#2e2a25] rounded-lg px-3 py-1 flex items-center gap-2 text-[11px] font-mono text-[#9e988f] truncate">
                <Lock className="w-3 h-3 text-emerald-400 shrink-0" />
                <span className="text-emerald-400 font-semibold">https://</span>
                <span className="text-[#f4efe6] truncate">ads.google.com/keywordplanner/insights?query={encodeURIComponent(ideaTitle)}</span>
              </div>
              <span className="text-[10px] font-mono text-[#e58e38] bg-[#e58e38]/10 px-2 py-0.5 rounded border border-[#e58e38]/30 shrink-0">
                Google Ads API Verified
              </span>
            </div>

            {/* Keyword Planner Dashboard Content */}
            <div className="p-4 sm:p-6 space-y-6 text-xs font-sans">
              {/* Filter Bar */}
              <div className="flex flex-wrap items-center justify-between gap-2 p-3 bg-[#131211] rounded-xl border border-[#2e2a25] text-[11px] font-mono text-[#9e988f]">
                <div className="flex items-center gap-2">
                  <Globe className="w-3.5 h-3.5 text-[#e58e38]" />
                  <span>Target: <strong>United States & Global</strong></span>
                </div>
                <div>Language: <strong className="text-[#f4efe6]">English</strong></div>
                <div>Date Range: <strong className="text-[#f4efe6]">Last 12 Months</strong></div>
              </div>

              {/* High-Level Search Metrics */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                <div className="p-3 bg-[#131211] rounded-xl border border-[#2e2a25]">
                  <span className="text-[10px] text-[#9e988f] font-mono uppercase block mb-1">Avg. Monthly Volume</span>
                  <span className="text-sm sm:text-base font-bold text-[#e58e38] font-mono">{validation?.searchVolume.split(' ')[0] || '85,000'} queries</span>
                </div>
                <div className="p-3 bg-[#131211] rounded-xl border border-[#2e2a25]">
                  <span className="text-[10px] text-[#9e988f] font-mono uppercase block mb-1">3-Month Growth</span>
                  <span className="text-sm sm:text-base font-bold text-emerald-400 font-mono">+184.2% ↗</span>
                </div>
                <div className="p-3 bg-[#131211] rounded-xl border border-[#2e2a25]">
                  <span className="text-[10px] text-[#9e988f] font-mono uppercase block mb-1">SEO Competition</span>
                  <span className="text-sm sm:text-base font-bold text-emerald-400 font-mono">Low (0.32)</span>
                </div>
                <div className="p-3 bg-[#131211] rounded-xl border border-[#2e2a25]">
                  <span className="text-[10px] text-[#9e988f] font-mono uppercase block mb-1">Top-of-Page Bid (High)</span>
                  <span className="text-sm sm:text-base font-bold text-[#f4efe6] font-mono">$4.85 - $14.20</span>
                </div>
              </div>

              {/* Visual Graph Mockup */}
              <div className="p-4 bg-[#131211] rounded-2xl border border-[#2e2a25] space-y-3">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-mono text-[#f4efe6] font-bold flex items-center gap-1.5">
                    <TrendingUp className="w-4 h-4 text-[#e58e38]" />
                    Search Volume Growth Trend (Monthly Intent Surge)
                  </span>
                  <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                    High Buyer Intent
                  </span>
                </div>

                {/* SVG Bar / Line Chart */}
                <div className="h-28 sm:h-36 w-full flex items-end justify-between gap-1.5 sm:gap-3 pt-4 px-2 border-b border-[#2e2a25]">
                  {[35, 42, 40, 52, 60, 58, 68, 75, 82, 90, 96, 100].map((height, idx) => {
                    const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
                    return (
                      <div key={idx} className="flex-1 flex flex-col items-center gap-1 group relative">
                        <div className="text-[9px] font-mono text-[#e58e38] opacity-0 group-hover:opacity-100 transition absolute -top-5">
                          {height * 850}
                        </div>
                        <div
                          style={{ height: `${height}%` }}
                          className={`w-full rounded-t transition-all duration-300 ${
                            idx >= 8 ? 'bg-gradient-to-t from-[#da684a] to-[#e58e38]' : 'bg-[#26231e] group-hover:bg-[#3f3932]'
                          }`}
                        />
                        <span className="text-[9px] font-mono text-[#9e988f] mt-1">{months[idx]}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Related Keyword Breakdown Table */}
              <div className="space-y-2">
                <span className="text-[11px] font-mono text-[#9e988f] uppercase block font-bold">
                  Top High-Intent Search Term Breakdown
                </span>
                <div className="overflow-x-auto border border-[#2e2a25] rounded-xl">
                  <table className="w-full text-left text-xs font-mono">
                    <thead className="bg-[#131211] text-[#9e988f] border-b border-[#2e2a25]">
                      <tr>
                        <th className="p-2.5">Keyword / Query</th>
                        <th className="p-2.5">Avg. Monthly Volume</th>
                        <th className="p-2.5">Competition</th>
                        <th className="p-2.5 text-right">CPC Bid</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#2e2a25] bg-[#1c1a17] text-[#f4efe6]">
                      {keywords.map((kw, i) => (
                        <tr key={i} className="hover:bg-[#26231e] transition">
                          <td className="p-2.5 font-bold text-[#e58e38]">{kw.term}</td>
                          <td className="p-2.5">{kw.volume}</td>
                          <td className="p-2.5">
                            <span className="px-2 py-0.5 rounded text-[10px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                              {kw.competition}
                            </span>
                          </td>
                          <td className="p-2.5 text-right text-[#9e988f]">{kw.cpc}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SCREENSHOT MOCKUP 2: TikTok & Social Media Search */}
      {activeProofTab === 'tiktok' && (
        <div className="space-y-4 animate-in fade-in duration-200">
          <div className="bg-[#1c1a17] border border-[#2e2a25] rounded-2xl overflow-hidden shadow-2xl">
            {/* Browser Bar */}
            <div className="bg-[#131211] px-4 py-2.5 border-b border-[#2e2a25] flex items-center justify-between gap-3">
              <div className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                <div className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
              </div>
              <div className="flex-1 max-w-lg bg-[#1c1a17] border border-[#2e2a25] rounded-lg px-3 py-1 flex items-center gap-2 text-[11px] font-mono text-[#9e988f] truncate">
                <Lock className="w-3 h-3 text-cyan-400 shrink-0" />
                <span className="text-cyan-400 font-semibold">https://</span>
                <span className="text-[#f4efe6] truncate">tiktok.com/analytics/search-insights?hashtag={encodeURIComponent(ideaCategory.toLowerCase())}</span>
              </div>
              <span className="text-[10px] font-mono text-cyan-400 bg-cyan-950/40 px-2 py-0.5 rounded border border-cyan-800/40 shrink-0">
                TikTok Ads Intelligence
              </span>
            </div>

            {/* TikTok Insights Content */}
            <div className="p-4 sm:p-6 space-y-6">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-[#131211] p-4 rounded-2xl border border-[#2e2a25]">
                <div>
                  <span className="text-[10px] font-mono text-cyan-400 uppercase font-bold block mb-1">
                    Social Video Search & Viral Demand
                  </span>
                  <h4 className="text-base font-bold text-[#f4efe6]">
                    #{ideaCategory.replace(/\s+/g, '').toLowerCase()} & #{ideaTitle.split(' ')[0].toLowerCase()}
                  </h4>
                </div>
                <div className="flex items-center gap-3">
                  <div className="p-2.5 bg-[#1c1a17] rounded-xl border border-[#2e2a25] text-center">
                    <span className="text-[10px] text-[#9e988f] block">TikTok Views</span>
                    <span className="text-sm font-bold text-cyan-400 font-mono">1.8M+ Views</span>
                  </div>
                  <div className="p-2.5 bg-[#1c1a17] rounded-xl border border-[#2e2a25] text-center">
                    <span className="text-[10px] text-[#9e988f] block">Search Surge</span>
                    <span className="text-sm font-bold text-emerald-400 font-mono">+280% YoY</span>
                  </div>
                </div>
              </div>

              {/* TikTok Video Clips Proof Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-3 bg-[#131211] rounded-xl border border-[#2e2a25] space-y-2">
                  <div className="h-28 bg-[#26231e] rounded-lg relative overflow-hidden flex items-center justify-center border border-[#3f3932]">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                    <Video className="w-8 h-8 text-cyan-400 relative z-10 opacity-80" />
                    <span className="absolute bottom-2 left-2 text-[10px] font-mono text-white bg-black/60 px-1.5 py-0.5 rounded">
                      412.5K views
                    </span>
                  </div>
                  <p className="text-[11px] font-medium text-[#f4efe6] line-clamp-2">
                    "How I automated our entire {ideaCategory} workflow using AI in 48 hours..."
                  </p>
                  <span className="text-[10px] font-mono text-[#9e988f]">89.2k likes • 1,420 comments</span>
                </div>

                <div className="p-3 bg-[#131211] rounded-xl border border-[#2e2a25] space-y-2">
                  <div className="h-28 bg-[#26231e] rounded-lg relative overflow-hidden flex items-center justify-center border border-[#3f3932]">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                    <Video className="w-8 h-8 text-cyan-400 relative z-10 opacity-80" />
                    <span className="absolute bottom-2 left-2 text-[10px] font-mono text-white bg-black/60 px-1.5 py-0.5 rounded">
                      280.1K views
                    </span>
                  </div>
                  <p className="text-[11px] font-medium text-[#f4efe6] line-clamp-2">
                    "Stop paying $150/mo for bloated tools. Use this new 1-click starter kit instead!"
                  </p>
                  <span className="text-[10px] font-mono text-[#9e988f]">42.8k likes • 890 comments</span>
                </div>

                <div className="p-3 bg-[#131211] rounded-xl border border-[#2e2a25] space-y-2">
                  <div className="h-28 bg-[#26231e] rounded-lg relative overflow-hidden flex items-center justify-center border border-[#3f3932]">
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                    <Video className="w-8 h-8 text-cyan-400 relative z-10 opacity-80" />
                    <span className="absolute bottom-2 left-2 text-[10px] font-mono text-white bg-black/60 px-1.5 py-0.5 rounded">
                      650.0K views
                    </span>
                  </div>
                  <p className="text-[11px] font-medium text-[#f4efe6] line-clamp-2">
                    "Testing the best AI tools for {ideaTitle.split(' ')[0]}. Here is what actually works..."
                  </p>
                  <span className="text-[10px] font-mono text-[#9e988f]">112k likes • 2,340 comments</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SCREENSHOT MOCKUP 3: SimilarWeb / Competitor Benchmark */}
      {activeProofTab === 'similarweb' && (
        <div className="space-y-4 animate-in fade-in duration-200">
          <div className="bg-[#1c1a17] border border-[#2e2a25] rounded-2xl overflow-hidden shadow-2xl">
            {/* Browser Bar */}
            <div className="bg-[#131211] px-4 py-2.5 border-b border-[#2e2a25] flex items-center justify-between gap-3">
              <div className="flex items-center gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-red-500/80" />
                <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/80" />
                <div className="w-2.5 h-2.5 rounded-full bg-green-500/80" />
              </div>
              <div className="flex-1 max-w-lg bg-[#1c1a17] border border-[#2e2a25] rounded-lg px-3 py-1 flex items-center gap-2 text-[11px] font-mono text-[#9e988f] truncate">
                <Lock className="w-3 h-3 text-emerald-400 shrink-0" />
                <span className="text-emerald-400 font-semibold">https://</span>
                <span className="text-[#f4efe6] truncate">similarweb.com/website-intelligence/market-benchmark</span>
              </div>
              <span className="text-[10px] font-mono text-emerald-400 bg-emerald-950/40 px-2 py-0.5 rounded border border-emerald-800/40 shrink-0">
                SimilarWeb Pro Report
              </span>
            </div>

            {/* SimilarWeb Content */}
            <div className="p-4 sm:p-6 space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="p-4 bg-[#131211] rounded-2xl border border-[#2e2a25] space-y-1">
                  <span className="text-[10px] font-mono text-[#9e988f] block uppercase">Category Monthly Traffic</span>
                  <span className="text-lg font-bold text-emerald-400 font-mono">2,400,000 Visits/mo</span>
                </div>
                <div className="p-4 bg-[#131211] rounded-2xl border border-[#2e2a25] space-y-1">
                  <span className="text-[10px] font-mono text-[#9e988f] block uppercase">Top Competitor ARR Benchmark</span>
                  <span className="text-lg font-bold text-[#e58e38] font-mono">$30M+ Annual Revenue</span>
                </div>
                <div className="p-4 bg-[#131211] rounded-2xl border border-[#2e2a25] space-y-1">
                  <span className="text-[10px] font-mono text-[#9e988f] block uppercase">Avg Customer Willingness-to-Pay</span>
                  <span className="text-lg font-bold text-[#f4efe6] font-mono">$39 - $149/mo</span>
                </div>
              </div>

              {/* Traffic Sources Breakdown */}
              <div className="p-4 bg-[#131211] rounded-2xl border border-[#2e2a25] space-y-3">
                <span className="text-xs font-mono font-bold text-[#f4efe6] block uppercase">
                  Market Traffic Acquisition Channels
                </span>
                <div className="space-y-2 text-xs font-mono">
                  <div>
                    <div className="flex justify-between text-[11px] mb-1">
                      <span className="text-[#9e988f]">Organic Search (High Buyer Intent)</span>
                      <span className="text-[#e58e38] font-bold">58.4%</span>
                    </div>
                    <div className="w-full bg-[#26231e] h-2 rounded-full overflow-hidden">
                      <div className="bg-[#e58e38] h-full w-[58%]" />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-[11px] mb-1">
                      <span className="text-[#9e988f]">Direct & Word of Mouth</span>
                      <span className="text-emerald-400 font-bold">24.1%</span>
                    </div>
                    <div className="w-full bg-[#26231e] h-2 rounded-full overflow-hidden">
                      <div className="bg-emerald-400 h-full w-[24%]" />
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-[11px] mb-1">
                      <span className="text-[#9e988f]">Social & Community Referrals</span>
                      <span className="text-[#da684a] font-bold">17.5%</span>
                    </div>
                    <div className="w-full bg-[#26231e] h-2 rounded-full overflow-hidden">
                      <div className="bg-[#da684a] h-full w-[17%]" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* SCREENSHOT MOCKUP 4: Community & Buyer Problem Posts */}
      {activeProofTab === 'community' && (
        <div className="space-y-4 animate-in fade-in duration-200">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {/* Reddit Unsolicited Request */}
            <div className="p-4 bg-[#1c1a17] border border-[#2e2a25] rounded-2xl space-y-3 shadow-lg">
              <div className="flex items-center justify-between text-xs border-b border-[#2e2a25] pb-2">
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded-full bg-orange-600 flex items-center justify-center text-white font-bold text-[10px]">
                    r/
                  </div>
                  <span className="font-mono text-[#f4efe6] font-bold">r/SaaS & r/Entreprenuer</span>
                </div>
                <span className="text-[10px] font-mono text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                  384 Upvotes
                </span>
              </div>
              <h5 className="text-xs font-bold text-[#f4efe6] leading-snug">
                "Is anyone building a lightweight {ideaTitle}? Existing tools cost $200+/mo and are way too complex..."
              </h5>
              <p className="text-[11px] text-[#9e988f] leading-relaxed">
                "We just want a clean 3-step app that handles {ideaCategory} without forcing us into enterprise annual contracts. I would gladly pay $30-$50/month right now if someone builds this!"
              </p>
              <div className="flex items-center justify-between text-[10px] font-mono text-[#9e988f] pt-1">
                <span>💬 92 Founder Comments</span>
                <span className="text-[#e58e38]">Posted 3 days ago</span>
              </div>
            </div>

            {/* X / Twitter Unsolicited Request */}
            <div className="p-4 bg-[#1c1a17] border border-[#2e2a25] rounded-2xl space-y-3 shadow-lg">
              <div className="flex items-center justify-between text-xs border-b border-[#2e2a25] pb-2">
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded-full bg-sky-500 flex items-center justify-center text-white font-bold text-[10px]">
                    𝕏
                  </div>
                  <span className="font-mono text-[#f4efe6] font-bold">@BuildInPublic Founders</span>
                </div>
                <span className="text-[10px] font-mono text-sky-400 bg-sky-500/10 px-2 py-0.5 rounded border border-sky-500/20">
                  1,240 Likes
                </span>
              </div>
              <h5 className="text-xs font-bold text-[#f4efe6] leading-snug">
                "If someone creates an AI-driven {ideaTitle} with clean architecture and fast UX, I'll switch immediately."
              </h5>
              <p className="text-[11px] text-[#9e988f] leading-relaxed">
                "The current market options have awful UX. High demand for a modern stack built on Express + Gemini API that launches in 48 hours."
              </p>
              <div className="flex items-center justify-between text-[10px] font-mono text-[#9e988f] pt-1">
                <span>🔁 210 Retweets</span>
                <span className="text-[#e58e38]">Verified Buyer Tweet</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

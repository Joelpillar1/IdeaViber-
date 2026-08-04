import React, { useState } from 'react';
import { Idea } from '../types';
import { Calculator, TrendingUp, DollarSign, Users, RefreshCw, Zap, Sparkles, PieChart, ShieldCheck } from 'lucide-react';

interface RevenueSimulatorProps {
  idea: Idea;
}

export const RevenueSimulator: React.FC<RevenueSimulatorProps> = ({ idea }) => {
  // Parse numeric base values from idea if available
  const initialPrice = idea.pricingTiers && idea.pricingTiers.length > 0
    ? parseInt(idea.pricingTiers[0].price.replace(/[^0-9]/g, '')) || 29
    : 29;

  const [monthlyPrice, setMonthlyPrice] = useState<number>(initialPrice || 29);
  const [subscribers, setSubscribers] = useState<number>(250);
  const [churnRate, setChurnRate] = useState<number>(5); // 5%
  const [cac, setCac] = useState<number>(18); // $18 CAC
  const [monthlyServerCost, setMonthlyServerCost] = useState<number>(120);

  // Math calculations
  const grossMRR = subscribers * monthlyPrice;
  const grossARR = grossMRR * 12;
  const grossMargin = 0.88; // ~88% SaaS margin
  const netMRR = (grossMRR * grossMargin) - monthlyServerCost;
  const ltv = monthlyPrice / (churnRate / 100 || 0.05);
  const ltvCacRatio = cac > 0 ? (ltv / cac).toFixed(1) : '∞';

  // 12-Month MRR Projections assuming monthly net subscriber growth of 12%
  const monthlyGrowthRate = 0.12;
  const projectionMonths = Array.from({ length: 12 }, (_, i) => {
    const monthIndex = i + 1;
    const projectedSubs = Math.round(subscribers * Math.pow(1 + monthlyGrowthRate - churnRate / 100, i));
    const projectedMRR = projectedSubs * monthlyPrice;
    return {
      month: `M${monthIndex}`,
      subs: projectedSubs,
      mrr: projectedMRR,
    };
  });

  const maxProjectedMRR = Math.max(...projectionMonths.map(p => p.mrr), 1);

  const resetToDefaults = () => {
    setMonthlyPrice(initialPrice || 29);
    setSubscribers(250);
    setChurnRate(5);
    setCac(18);
    setMonthlyServerCost(120);
  };

  return (
    <div className="bg-[#1c1a17] border border-[#2e2a25] rounded-3xl p-6 sm:p-8 space-y-6 text-[#f4efe6]">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-[#2e2a25] pb-5">
        <div className="flex items-start sm:items-center gap-3.5">
          <div className="p-3 bg-[#26231e] rounded-2xl border border-[#e58e38]/30 text-[#e58e38] shrink-0 mt-0.5 sm:mt-0">
            <Calculator className="w-6 h-6 text-[#e58e38]" />
          </div>
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2.5">
              <h3 className="text-xl sm:text-2xl font-serif text-[#f4efe6] leading-tight">
                Interactive ROI & Revenue Simulator
              </h3>
              <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider bg-[#da684a]/20 text-[#da684a] border border-[#da684a]/30 whitespace-nowrap shrink-0">
                <span className="w-1.5 h-1.5 rounded-full bg-[#da684a] animate-pulse"></span>
                Live Tool
              </span>
            </div>
            <p className="text-xs sm:text-sm text-[#9e988f]">
              Model revenue potential, customer retention, and unit economics for <strong className="text-[#f4efe6] font-medium">{idea.title}</strong>
            </p>
          </div>
        </div>

        <button
          onClick={resetToDefaults}
          className="self-start sm:self-center shrink-0 flex items-center gap-1.5 px-3 py-1.5 bg-[#26231e] hover:bg-[#2d2a24] text-[#9e988f] hover:text-[#f4efe6] text-xs font-mono rounded-xl border border-[#2e2a25] transition"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Reset Defaults</span>
        </button>
      </div>

      {/* Main Grid: Controls + Key Metrics */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        
        {/* Sliders / Inputs Column (7 cols) */}
        <div className="lg:col-span-7 space-y-5 bg-[#131211] p-5 sm:p-6 rounded-2xl border border-[#2e2a25]">
          <h4 className="text-xs font-mono font-bold uppercase text-[#e58e38] tracking-wider flex items-center gap-2">
            <Zap className="w-4 h-4 text-[#e58e38]" />
            Adjust Growth Drivers
          </h4>

          {/* Slider 1: Monthly Pricing */}
          <div className="space-y-2">
            <div className="flex justify-between items-center text-xs sm:text-sm">
              <label className="text-[#f4efe6] font-medium flex items-center gap-1.5">
                <DollarSign className="w-4 h-4 text-[#e58e38]" /> Average Plan Price (ARPU)
              </label>
              <span className="font-mono text-[#e58e38] font-bold text-base">${monthlyPrice}/mo</span>
            </div>
            <input
              type="range"
              min="5"
              max="299"
              step="1"
              value={monthlyPrice}
              onChange={(e) => setMonthlyPrice(Number(e.target.value))}
              className="w-full accent-[#e58e38] cursor-pointer bg-[#2e2a25] h-2 rounded-lg"
            />
            <div className="flex justify-between text-[11px] text-[#9e988f] font-mono">
              <span>$5/mo</span>
              <span>$150/mo</span>
              <span>$299/mo</span>
            </div>
          </div>

          {/* Slider 2: Subscriber Count */}
          <div className="space-y-2 pt-2 border-t border-[#2e2a25]/60">
            <div className="flex justify-between items-center text-xs sm:text-sm">
              <label className="text-[#f4efe6] font-medium flex items-center gap-1.5">
                <Users className="w-4 h-4 text-[#da684a]" /> Active Paying Customers
              </label>
              <span className="font-mono text-[#da684a] font-bold text-base">{subscribers.toLocaleString()} subs</span>
            </div>
            <input
              type="range"
              min="10"
              max="2500"
              step="10"
              value={subscribers}
              onChange={(e) => setSubscribers(Number(e.target.value))}
              className="w-full accent-[#da684a] cursor-pointer bg-[#2e2a25] h-2 rounded-lg"
            />
            <div className="flex justify-between text-[11px] text-[#9e988f] font-mono">
              <span>10</span>
              <span>1,000</span>
              <span>2,500</span>
            </div>
          </div>

          {/* Slider 3: Monthly Churn Rate */}
          <div className="space-y-2 pt-2 border-t border-[#2e2a25]/60">
            <div className="flex justify-between items-center text-xs sm:text-sm">
              <label className="text-[#f4efe6] font-medium flex items-center gap-1.5">
                <PieChart className="w-4 h-4 text-emerald-400" /> Monthly Churn Rate
              </label>
              <span className="font-mono text-emerald-400 font-bold text-base">{churnRate}%</span>
            </div>
            <input
              type="range"
              min="1"
              max="15"
              step="0.5"
              value={churnRate}
              onChange={(e) => setChurnRate(Number(e.target.value))}
              className="w-full accent-emerald-500 cursor-pointer bg-[#2e2a25] h-2 rounded-lg"
            />
            <div className="flex justify-between text-[11px] text-[#9e988f] font-mono">
              <span>1% (Low)</span>
              <span>5% (Avg)</span>
              <span>15% (High)</span>
            </div>
          </div>

          {/* Slider 4: Customer Acquisition Cost (CAC) */}
          <div className="space-y-2 pt-2 border-t border-[#2e2a25]/60">
            <div className="flex justify-between items-center text-xs sm:text-sm">
              <label className="text-[#f4efe6] font-medium flex items-center gap-1.5">
                <TrendingUp className="w-4 h-4 text-sky-400" /> Est. CAC (Acquisition Cost)
              </label>
              <span className="font-mono text-sky-400 font-bold text-base">${cac}</span>
            </div>
            <input
              type="range"
              min="0"
              max="120"
              step="1"
              value={cac}
              onChange={(e) => setCac(Number(e.target.value))}
              className="w-full accent-sky-400 cursor-pointer bg-[#2e2a25] h-2 rounded-lg"
            />
            <div className="flex justify-between text-[11px] text-[#9e988f] font-mono">
              <span>$0 (Organic)</span>
              <span>$50</span>
              <span>$120</span>
            </div>
          </div>

          {/* Input 5: Server / Infra Overhead */}
          <div className="pt-2 border-t border-[#2e2a25]/60 flex items-center justify-between text-xs sm:text-sm">
            <span className="text-[#9e988f]">Est. Monthly Infra & API Overhead:</span>
            <div className="flex items-center gap-1">
              <span className="font-mono text-[#9e988f]">$</span>
              <input
                type="number"
                min="0"
                max="5000"
                value={monthlyServerCost}
                onChange={(e) => setMonthlyServerCost(Number(e.target.value) || 0)}
                className="w-20 bg-[#1c1a17] border border-[#2e2a25] rounded px-2 py-1 font-mono text-xs text-[#f4efe6] text-right focus:border-[#e58e38] outline-none"
              />
            </div>
          </div>
        </div>

        {/* Live Metrics Column (5 cols) */}
        <div className="lg:col-span-5 space-y-4 flex flex-col justify-between">
          {/* Top Big MRR Card */}
          <div className="bg-[#211e19] p-5 sm:p-6 rounded-2xl border border-[#e58e38]/60 space-y-3 relative overflow-hidden shadow-lg">
            <div className="absolute top-0 right-0 w-32 h-32 bg-[#e58e38]/15 rounded-full blur-2xl pointer-events-none" />
            <div className="text-xs font-mono uppercase text-[#ff9e42] font-bold tracking-wider flex items-center gap-1.5 relative z-10">
              <Sparkles className="w-3.5 h-3.5 text-[#ff9e42]" /> Estimated Monthly Revenue (MRR)
            </div>
            <div className="text-3xl sm:text-4xl font-mono font-bold text-white flex items-baseline gap-1 relative z-10">
              <span>${grossMRR.toLocaleString()}</span>
              <span className="text-sm font-normal text-stone-300">/mo</span>
            </div>
            <div className="text-xs text-stone-300 font-mono pt-2 border-t border-[#3d3730] relative z-10 flex items-center justify-between">
              <span>Annualized Run Rate (ARR):</span>
              <strong className="text-white text-sm font-bold">${grossARR.toLocaleString()}</strong>
            </div>
          </div>

          {/* Secondary Metric Badges */}
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-[#131211] p-4 rounded-xl border border-[#2e2a25] space-y-1">
              <span className="text-[11px] font-mono text-[#9e988f] uppercase block">Customer LTV</span>
              <span className="text-lg font-mono font-bold text-emerald-400">${Math.round(ltv).toLocaleString()}</span>
              <span className="text-[10px] text-[#9e988f] block">Lifetime Value</span>
            </div>

            <div className="bg-[#131211] p-4 rounded-xl border border-[#2e2a25] space-y-1">
              <span className="text-[11px] font-mono text-[#9e988f] uppercase block">LTV : CAC Ratio</span>
              <span className="text-lg font-mono font-bold text-sky-400">{ltvCacRatio}x</span>
              <span className="text-[10px] text-[#9e988f] block">{Number(ltvCacRatio) >= 3 ? 'Healthy (>3x)' : 'Moderate'}</span>
            </div>
          </div>

          {/* Net Profit Card */}
          <div className="bg-[#131211] p-4 sm:p-5 rounded-2xl border border-[#2e2a25] space-y-2">
            <div className="flex justify-between items-center text-xs font-mono">
              <span className="text-[#9e988f] uppercase">Est. Net Monthly Profit</span>
              <span className={`font-bold ${netMRR >= 0 ? 'text-emerald-400' : 'text-rose-400'}`}>
                ${Math.round(netMRR).toLocaleString()}/mo
              </span>
            </div>
            <div className="w-full bg-[#1c1a17] h-2 rounded-full overflow-hidden border border-[#2e2a25]">
              <div
                className="bg-emerald-500 h-full transition-all duration-300"
                style={{ width: `${Math.min(100, Math.max(5, (netMRR / (grossMRR || 1)) * 100))}%` }}
              />
            </div>
            <p className="text-[11px] text-[#9e988f] leading-snug">
              Calculated after deducting ~12% payment gateway fees and baseline ${monthlyServerCost}/mo server/API costs.
            </p>
          </div>
        </div>
      </div>

      {/* 12-Month Projected Growth Chart */}
      <div className="space-y-3 pt-4 border-t border-[#2e2a25]">
        <div className="flex justify-between items-center">
          <h4 className="text-xs font-mono font-bold uppercase text-[#f4efe6] tracking-wider flex items-center gap-2">
            <TrendingUp className="w-4 h-4 text-[#e58e38]" />
            12-Month Projected Revenue Growth Trend
          </h4>
          <span className="text-[11px] font-mono text-[#9e988f]">Assumes 12% MoM Organic Acquisition</span>
        </div>

        {/* Visual Bar Chart */}
        <div className="bg-[#131211] p-4 sm:p-5 rounded-2xl border border-[#2e2a25]">
          <div className="grid grid-cols-12 gap-1.5 sm:gap-2 h-36 sm:h-44 items-end pt-6 pb-2 border-b border-[#2e2a25]">
            {projectionMonths.map((item, idx) => {
              const heightPercent = Math.max(8, Math.round((item.mrr / maxProjectedMRR) * 100));
              return (
                <div key={idx} className="flex flex-col items-center h-full justify-end group relative">
                  {/* Tooltip on Hover */}
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity absolute -top-8 bg-[#1a1815] border border-[#e58e38] text-[10px] font-mono text-white font-semibold px-1.5 py-0.5 rounded shadow-lg pointer-events-none whitespace-nowrap z-20">
                    ${item.mrr.toLocaleString()} ({item.subs} subs)
                  </div>

                  {/* Bar */}
                  <div
                    className="w-full bg-gradient-to-t from-[#da684a]/40 to-[#e58e38] rounded-t-md transition-all duration-300 group-hover:from-[#da684a] group-hover:to-[#ffd166]"
                    style={{ height: `${heightPercent}%` }}
                  />
                  <span className="text-[10px] font-mono text-[#9e988f] mt-2">{item.month}</span>
                </div>
              );
            })}
          </div>

          <div className="flex justify-between items-center pt-3 text-xs text-[#9e988f] font-mono">
            <span>Start: <strong>${projectionMonths[0].mrr.toLocaleString()}</strong> /mo</span>
            <span>Month 12 Target: <strong className="text-[#e58e38]">${projectionMonths[11].mrr.toLocaleString()}</strong> /mo</span>
          </div>
        </div>
      </div>
    </div>
  );
};

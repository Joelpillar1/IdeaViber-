import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { IdeaKit, PricingTierName } from '../types';
import { getDefaultCostModel } from '../utils/costModel';
import {
  Sparkles,
  Zap,
  X,
  Loader2,
  Terminal,
  TrendingUp,
  CheckCircle2,
  ArrowRight,
  AlertCircle,
  Wand2,
} from 'lucide-react';

interface VibeGeneratorModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const SAMPLE_PROMPTS = [
  'A mobile app that records family oral histories and converts them into illustrated hardcover books.',
  'A Chrome extension that auto-detects Amazon price drop history and alerts on Reddit deals.',
  'A micro-SaaS for podcast hosts that converts episode transcripts into SEO blog posts & Twitter threads.',
  'An AI iOS app for gym enthusiasts that calculates maximum bench press based on velocity sensors.',
];

const VibeGeneratorModal: React.FC<VibeGeneratorModalProps> = ({ isOpen, onClose }) => {
  const { addCustomBlueprint } = useAuth();
  const navigate = useNavigate();

  const [ideaInput, setIdeaInput] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('Micro-SaaS');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loadingStep, setLoadingStep] = useState(0);

  if (!isOpen) return null;

  const steps = [
    'Analyzing market & competitor gap...',
    'Architecting tech stack & database schema...',
    'Engineering Cursor/Claude system prompt...',
    'Formulating 0-to-1 marketing battleplan...',
  ];

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!ideaInput.trim()) {
      setError('Please enter a brief description of your app idea or problem statement.');
      return;
    }

    setLoading(true);
    setError(null);
    setLoadingStep(0);

    const stepInterval = setInterval(() => {
      setLoadingStep((prev) => (prev < steps.length - 1 ? prev + 1 : prev));
    }, 1200);

    try {
      const res = await fetch('/api/generate-blueprint', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ideaText: ideaInput, category: selectedCategory }),
      });

      clearInterval(stepInterval);

      const data = await res.json();
      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed to generate custom AI blueprint.');
      }

      const generated: IdeaKit = {
        id: `custom-${Date.now()}`,
        title: data.blueprint.title || 'Custom AI App Idea',
        tagline: data.blueprint.tagline || ideaInput,
        category: (data.blueprint.category as any) || selectedCategory,
        trendingScore: data.blueprint.trendingScore || 95,
        estimatedMRR: (data.blueprint.estimatedMRR || '$10,000/mo Potential').replace(/EST/gi, 'Potential'),
        timeToMVP: data.blueprint.timeToMVP || '48 hours',
        platforms: ['Web', 'Mobile Apps'],
        vibeScore: data.blueprint.vibeScore || {
          score: 95,
          level: 'Ultra Vibeable (48h)',
          buildTime: '2 Days',
          breakdown: 'High feasibility with AI code generation tools.',
        },
        overview: data.blueprint.overview,
        recommendedStack: data.blueprint.recommendedStack,
        starterPrompt: data.blueprint.starterPrompt,
        templateBoilerplate: data.blueprint.templateBoilerplate,
        marketingStrategy: data.blueprint.marketingStrategy,
        similarSuccessfulApps: data.blueprint.similarSuccessfulApps || [],
        costModel: data.blueprint.costModel || getDefaultCostModel({ category: selectedCategory, title: data.blueprint.title, recommendedStack: data.blueprint.recommendedStack }),
        pricingTiers: {
          [PricingTierName.FREE_TEASER]: { price: 0 },
          [PricingTierName.PRO_BUILDER]: { price: 19 },
          [PricingTierName.FOUNDER_LIFETIME]: { price: 49 },
        },
      };

      addCustomBlueprint(generated);
      setLoading(false);
      onClose();
      navigate(`/idea/${generated.id}`);
    } catch (err: any) {
      clearInterval(stepInterval);
      setLoading(false);
      setError(err.message || 'Error communicating with AI Blueprint generator.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#131211]/85 backdrop-blur-md animate-in fade-in duration-200">
      <div className="bg-[#1c1a17] border border-[#2e2a25] rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl relative text-[#f4efe6] font-sans">
        
        {/* Close button */}
        <button
          onClick={onClose}
          disabled={loading}
          className="absolute top-5 right-5 p-2 rounded-xl text-[#9e988f] hover:text-[#f4efe6] hover:bg-[#26231e] transition disabled:opacity-50"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-10 h-10 rounded-xl bg-[#26231e] border border-[#3f3932] flex items-center justify-center text-[#e58e38]">
            <Wand2 className="w-5 h-5" />
          </div>
          <div>
            <h2 className="text-xl font-serif text-[#f4efe6] flex items-center gap-2">
              AI Blueprint Generator Studio
              <span className="text-[10px] font-mono bg-[#26231e] text-[#da684a] px-2 py-0.5 rounded-full border border-[#da684a]/30">
                Gemini 3.6
              </span>
            </h2>
            <p className="text-xs text-[#9e988f] mt-0.5">
              Input any app idea or url to generate a human-quality execution kit in 10 seconds.
            </p>
          </div>
        </div>

        {/* Loading state overlay */}
        {loading ? (
          <div className="py-12 px-4 text-center space-y-6">
            <div className="w-16 h-16 rounded-2xl bg-[#26231e] border border-[#da684a]/40 flex items-center justify-center mx-auto text-[#da684a]">
              <Loader2 className="w-8 h-8 animate-spin" />
            </div>

            <div className="space-y-2 max-w-md mx-auto">
              <h3 className="text-base font-bold text-[#f4efe6]">
                Generating Your Custom Blueprint...
              </h3>
              <p className="text-xs text-[#e58e38] font-mono transition-all">
                {steps[loadingStep]}
              </p>
            </div>

            {/* Progress indicators */}
            <div className="grid grid-cols-4 gap-2 max-w-sm mx-auto pt-2">
              {steps.map((_, idx) => (
                <div
                  key={idx}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    idx <= loadingStep ? 'bg-[#da684a]' : 'bg-[#26231e]'
                  }`}
                />
              ))}
            </div>
          </div>
        ) : (
          /* Input Form */
          <form onSubmit={handleGenerate} className="space-y-5">
            {error && (
              <div className="p-3 bg-[#26231e] border border-[#da684a]/50 rounded-xl text-[#da684a] text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <div>
              <label className="block text-xs font-mono uppercase text-[#9e988f] font-semibold mb-2">
                Describe Your App Idea / Concept
              </label>
              <textarea
                value={ideaInput}
                onChange={(e) => setIdeaInput(e.target.value)}
                placeholder="e.g. A mobile app for dog owners that tracks daily walks with GPS and calculates calories burned using phone motion sensors..."
                rows={4}
                className="w-full bg-[#131211] border border-[#2e2a25] rounded-xl p-3.5 text-sm text-[#f4efe6] placeholder-[#9e988f]/50 focus:outline-none focus:border-[#da684a] transition resize-none font-sans"
              />
            </div>

            {/* Category selector */}
            <div>
              <label className="block text-xs font-mono uppercase text-[#9e988f] font-semibold mb-2">
                App Format / Category
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                {['Mobile Apps', 'Micro-SaaS', 'AI Tools', 'Chrome Extensions'].map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`py-2 px-3 rounded-xl text-xs font-medium border transition text-center ${
                      selectedCategory === cat
                        ? 'bg-[#da684a] border-[#da684a] text-white font-semibold'
                        : 'bg-[#131211] border-[#2e2a25] text-[#9e988f] hover:text-[#f4efe6]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Quick Sample Prompts */}
            <div>
              <label className="block text-[11px] font-mono text-[#9e988f] mb-1.5">
                Need inspiration? Try clicking a sample prompt:
              </label>
              <div className="space-y-1.5">
                {SAMPLE_PROMPTS.slice(0, 2).map((prompt, idx) => (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => setIdeaInput(prompt)}
                    className="w-full text-left p-2 rounded-lg bg-[#131211] hover:bg-[#26231e] border border-[#2e2a25] text-xs text-[#9e988f] hover:text-[#f4efe6] transition truncate"
                  >
                    💡 "{prompt}"
                  </button>
                ))}
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-2 flex justify-end gap-3">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 rounded-xl text-xs font-medium text-[#9e988f] hover:text-[#f4efe6] transition"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-5 py-2.5 rounded-xl bg-[#da684a] hover:bg-[#f0785a] text-white text-xs font-semibold flex items-center gap-2 shadow-lg shadow-[#da684a]/20 transition active:scale-95"
              >
                <Sparkles className="w-4 h-4 text-amber-200" />
                <span>Generate Human Blueprint</span>
                <ArrowRight className="w-3.5 h-3.5 text-white" />
              </button>
            </div>
          </form>
        )}

      </div>
    </div>
  );
};

export default VibeGeneratorModal;

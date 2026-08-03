import React, { useState, useEffect } from 'react';
import { useAuth } from '../hooks/useAuth';
import { Link } from 'react-router-dom';
import { INITIAL_IDEAS } from '../constants';
import IdeaCard from '../components/IdeaCard';
import { SkeletonGrid } from '../components/IdeaCardSkeleton';
import VibeGeneratorModal from '../components/VibeGeneratorModal';
import {
  Bookmark,
  Sparkles,
  Zap,
  Terminal,
  User as UserIcon,
  Plus,
  Copy,
  Check,
  ArrowRight,
  Code2,
  Rocket,
  FolderPlus,
} from 'lucide-react';

const DashboardPage: React.FC = () => {
  const { user, savedIdeaIds, customBlueprints } = useAuth();
  const [isGeneratorOpen, setGeneratorOpen] = useState(false);
  const [activeTab, setActiveTab] = useState<'saved' | 'custom'>('saved');
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    setIsLoading(true);
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 250);
    return () => clearTimeout(timer);
  }, [activeTab]);

  // Combine initial ideas with custom blueprints
  const allIdeas = [...customBlueprints, ...INITIAL_IDEAS];

  const savedIdeas = allIdeas.filter((idea) => savedIdeaIds.includes(idea.id));

  return (
    <div className="max-w-6xl mx-auto space-y-8 text-[#f4efe6] font-sans">
      
      {/* User Header Profile */}
      <div className="bg-[#1c1a17] border border-[#2e2a25] rounded-3xl p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-6 shadow-2xl relative overflow-hidden">

        <div className="flex items-center gap-4 relative z-10">
          <div className="w-14 h-14 rounded-2xl bg-[#da684a] flex items-center justify-center text-white font-serif font-black text-2xl shadow-lg shadow-[#da684a]/20 shrink-0">
            {user?.name ? user.name[0].toUpperCase() : 'A'}
          </div>
          <div className="space-y-1">
            <h1 className="text-xl sm:text-2xl font-serif text-[#f4efe6] tracking-tight">
              {user?.name || 'Indie Founder'}
            </h1>
            <p className="text-xs text-[#9e988f] font-mono">
              {user?.email || 'builder@ideaviber.io'} • <span className="text-[#e58e38]">Verified Builder</span>
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 relative z-10">
          <button
            onClick={() => setGeneratorOpen(true)}
            className="bg-[#da684a] hover:bg-[#f0785a] text-white font-semibold text-xs px-4 py-2.5 rounded-xl transition flex items-center gap-2 shadow-lg shadow-[#da684a]/20"
          >
            <Sparkles className="w-4 h-4 text-amber-200" />
            <span>Generate New Blueprint</span>
          </button>
        </div>
      </div>

      {/* Tabs */}
      <div className="border-b border-[#2e2a25] flex items-center gap-3">
        <button
          onClick={() => setActiveTab('saved')}
          className={`px-4 py-2.5 rounded-xl text-xs font-semibold transition flex items-center gap-2 ${
            activeTab === 'saved'
              ? 'bg-[#da684a] text-white font-bold'
              : 'text-[#9e988f] hover:text-[#f4efe6] hover:bg-[#1c1a17]'
          }`}
        >
          <Bookmark className="w-4 h-4" />
          <span>My Saved Blueprints ({savedIdeas.length})</span>
        </button>

        <button
          onClick={() => setActiveTab('custom')}
          className={`px-4 py-2.5 rounded-xl text-xs font-semibold transition flex items-center gap-2 ${
            activeTab === 'custom'
              ? 'bg-[#da684a] text-white font-bold'
              : 'text-[#9e988f] hover:text-[#f4efe6] hover:bg-[#1c1a17]'
          }`}
        >
          <FolderPlus className="w-4 h-4" />
          <span>Custom AI Generated ({customBlueprints.length})</span>
        </button>
      </div>

      {/* Content */}
      {isLoading ? (
        <SkeletonGrid count={3} />
      ) : activeTab === 'saved' ? (
        <div className="space-y-6">
          {savedIdeas.length === 0 ? (
            <div className="bg-[#1c1a17] border border-[#2e2a25] rounded-3xl p-12 text-center space-y-4">
              <div className="w-12 h-12 bg-[#26231e] rounded-2xl flex items-center justify-center text-[#9e988f] mx-auto">
                <Bookmark className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-[#f4efe6]">No saved blueprints yet</h3>
              <p className="text-xs text-[#9e988f] max-w-sm mx-auto">
                Browse our vault of trending mobile apps, micro-SaaS, and Chrome extensions to save ideas to your personal stack.
              </p>
              <Link
                to="/"
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#da684a] hover:bg-[#f0785a] text-white text-xs font-semibold rounded-xl transition"
              >
                <span>Browse Vault</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {savedIdeas.map((idea) => (
                <IdeaCard key={idea.id} idea={idea} />
              ))}
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-6">
          {customBlueprints.length === 0 ? (
            <div className="bg-[#1c1a17] border border-[#2e2a25] rounded-3xl p-12 text-center space-y-4">
              <div className="w-12 h-12 bg-[#26231e] rounded-2xl flex items-center justify-center text-[#e58e38] mx-auto">
                <Sparkles className="w-6 h-6" />
              </div>
              <h3 className="text-lg font-bold text-[#f4efe6]">No custom AI blueprints generated</h3>
              <p className="text-xs text-[#9e988f] max-w-sm mx-auto">
                Use our AI Blueprint Studio to evaluate any custom app idea or problem statement in 10 seconds.
              </p>
              <button
                onClick={() => setGeneratorOpen(true)}
                className="inline-flex items-center gap-1.5 px-4 py-2 bg-[#da684a] hover:bg-[#f0785a] text-white text-xs font-semibold rounded-xl transition"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-200" />
                <span>Evaluate Any Custom Idea</span>
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {customBlueprints.map((idea) => (
                <IdeaCard key={idea.id} idea={idea} />
              ))}
            </div>
          )}
        </div>
      )}

      {/* Generator Modal */}
      <VibeGeneratorModal isOpen={isGeneratorOpen} onClose={() => setGeneratorOpen(false)} />

    </div>
  );
};

export default DashboardPage;

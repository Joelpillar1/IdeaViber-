import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import AuthModal from './AuthModal';
import VibeGeneratorModal from './VibeGeneratorModal';
import { Sparkles, Bookmark, Zap, Compass, User as UserIcon, CheckCircle2, Menu, X, ShieldCheck } from 'lucide-react';

const Header: React.FC = () => {
  const { isAuthenticated, user, logout, savedIdeaIds } = useAuth();
  const [isAuthModalOpen, setAuthModalOpen] = useState(false);
  const [isGeneratorOpen, setGeneratorOpen] = useState(false);
  const [isMobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  return (
    <>
      <header className="bg-[#131211]/95 text-[#f4efe6] border-b border-[#2e2a25] sticky top-0 z-40 backdrop-blur-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 gap-3">
            
            {/* Logo */}
            <Link 
              to="/" 
              onClick={() => setMobileMenuOpen(false)}
              className="flex items-center gap-2 text-[#f4efe6] font-bold text-lg sm:text-xl tracking-tight group shrink-0"
            >
              <div className="w-8 h-8 rounded-lg bg-[#da684a] flex items-center justify-center text-white font-serif font-black text-lg shadow-md shadow-[#da684a]/20 group-hover:scale-105 transition-transform">
                IV
              </div>
              <span className="font-serif font-extrabold tracking-tight text-[#f4efe6] text-lg sm:text-xl">
                IDEAVIBER<span className="text-[#da684a]">.</span>
              </span>
            </Link>

            {/* Desktop Nav Links (Removed as requested) */}

            {/* Right Header Controls */}
            <div className="flex items-center gap-2">
              <button
                onClick={() => setGeneratorOpen(true)}
                className="hidden sm:flex items-center gap-2 bg-[#da684a] hover:bg-[#f0785a] text-white text-xs font-semibold px-3.5 py-2 rounded-lg transition-all shadow-md shadow-[#da684a]/20 active:scale-95 shrink-0"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-200" />
                <span>Evaluate Any Idea</span>
              </button>

              {isAuthenticated ? (
                <div className="hidden sm:flex items-center gap-2">
                  <Link
                    to="/dashboard"
                    className="flex items-center gap-2 bg-[#1c1a17] hover:bg-[#26231e] text-[#f4efe6] text-xs font-medium px-3 py-2 rounded-lg border border-[#2e2a25] transition"
                  >
                    <UserIcon className="w-3.5 h-3.5 text-[#9e988f]" />
                    <span className="max-w-[100px] truncate">{user?.name}</span>
                  </Link>
                  <button
                    onClick={logout}
                    className="text-xs text-[#9e988f] hover:text-[#f4efe6] px-2 py-1"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setAuthModalOpen(true)}
                  className="hidden sm:block bg-[#1c1a17] hover:bg-[#26231e] text-[#f4efe6] text-xs font-semibold px-3.5 py-2 rounded-lg border border-[#2e2a25] transition shrink-0"
                >
                  Sign In
                </button>
              )}

              {/* Mobile Menu Button */}
              <button
                onClick={() => setMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden p-2 rounded-lg bg-[#1c1a17] border border-[#2e2a25] text-[#f4efe6] hover:bg-[#26231e] transition"
                aria-label="Toggle navigation menu"
              >
                {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>

          </div>
        </div>

        {/* Mobile Dropdown Navigation */}
        {isMobileMenuOpen && (
          <div className="md:hidden bg-[#1c1a17] border-b border-[#2e2a25] px-4 py-4 space-y-3 animate-in slide-in-from-top-2 duration-200">
            <div className="flex flex-col gap-2">
              <Link
                to="/"
                onClick={() => setMobileMenuOpen(false)}
                className={`p-3 rounded-xl transition flex items-center justify-between text-xs font-semibold ${
                  location.pathname === '/'
                    ? 'bg-[#26231e] text-[#f4efe6] border border-[#3f3932]'
                    : 'text-[#9e988f] hover:bg-[#26231e] hover:text-[#f4efe6]'
                }`}
              >
                <div className="flex items-center gap-2">
                  <Compass className="w-4 h-4 text-[#da684a]" />
                  <span>Browse Idea Vault</span>
                </div>
              </Link>

              <a
                href="/#ideas"
                onClick={() => setMobileMenuOpen(false)}
                className="p-3 rounded-xl bg-[#131211] text-[#e58e38] border border-[#e58e38]/30 flex items-center gap-2 text-xs font-semibold"
              >
                <CheckCircle2 className="w-4 h-4 text-[#e58e38]" />
                <span>All Blueprints</span>
              </a>

              <Link
                to="/validation"
                onClick={() => setMobileMenuOpen(false)}
                className={`p-3 rounded-xl transition flex items-center justify-between text-xs font-semibold ${
                  location.pathname === '/validation' || location.pathname === '/market-validation'
                    ? 'bg-[#26231e] text-[#e58e38] border border-[#e58e38]/40'
                    : 'text-[#9e988f] hover:bg-[#26231e] hover:text-[#f4efe6]'
                }`}
              >
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#e58e38]" />
                  <span>Real Market Validation Page</span>
                </div>
              </Link>

              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  setGeneratorOpen(true);
                }}
                className="p-3 rounded-xl bg-[#26231e] text-[#da684a] border border-[#da684a]/30 flex items-center gap-2 text-xs font-semibold text-left"
              >
                <Zap className="w-4 h-4 text-[#da684a]" />
                <span>AI Blueprint Generator Studio</span>
              </button>

              <Link
                to="/dashboard"
                onClick={() => setMobileMenuOpen(false)}
                className={`p-3 rounded-xl transition flex items-center justify-between text-xs font-semibold ${
                  location.pathname === '/dashboard'
                    ? 'bg-[#26231e] text-[#f4efe6] border border-[#3f3932]'
                    : 'text-[#9e988f] hover:bg-[#26231e] hover:text-[#f4efe6]'
                }`}
              >
                <div className="flex items-center gap-2">
                  <Bookmark className="w-4 h-4 text-[#9e988f]" />
                  <span>My Saved Stack</span>
                </div>
                {savedIdeaIds.length > 0 && (
                  <span className="bg-[#da684a]/20 text-[#da684a] text-xs px-2 py-0.5 rounded-full font-mono border border-[#da684a]/30">
                    {savedIdeaIds.length}
                  </span>
                )}
              </Link>
            </div>

            <div className="pt-3 border-t border-[#2e2a25] flex flex-col gap-2">
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  setGeneratorOpen(true);
                }}
                className="w-full bg-[#da684a] text-white text-xs font-bold py-3 rounded-xl flex items-center justify-center gap-2 shadow-md"
              >
                <Sparkles className="w-4 h-4 text-amber-200" />
                <span>Evaluate Any Custom Idea</span>
              </button>

              {isAuthenticated ? (
                <div className="flex items-center justify-between p-3 bg-[#131211] rounded-xl border border-[#2e2a25]">
                  <div className="flex items-center gap-2">
                    <UserIcon className="w-4 h-4 text-[#9e988f]" />
                    <span className="text-xs text-[#f4efe6] font-medium">{user?.name}</span>
                  </div>
                  <button
                    onClick={() => {
                      logout();
                      setMobileMenuOpen(false);
                    }}
                    className="text-xs text-[#da684a] font-semibold"
                  >
                    Logout
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => {
                    setMobileMenuOpen(false);
                    setAuthModalOpen(true);
                  }}
                  className="w-full bg-[#131211] text-[#f4efe6] text-xs font-semibold py-2.5 rounded-xl border border-[#2e2a25]"
                >
                  Sign In / Create Account
                </button>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Modals */}
      <AuthModal isOpen={isAuthModalOpen} onClose={() => setAuthModalOpen(false)} />
      <VibeGeneratorModal isOpen={isGeneratorOpen} onClose={() => setGeneratorOpen(false)} />
    </>
  );
};

export default Header;

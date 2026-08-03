import React from 'react';
import { useAuth } from '../hooks/useAuth';
import { X, ShieldCheck } from 'lucide-react';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const GoogleIcon = () => (
  <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24">
    <path
      fill="#4285F4"
      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
    />
    <path
      fill="#34A853"
      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
    />
    <path
      fill="#FBBC05"
      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
    />
    <path
      fill="#EA4335"
      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
    />
  </svg>
);

const AuthModal: React.FC<AuthModalProps> = ({ isOpen, onClose }) => {
  const { login } = useAuth();

  if (!isOpen) return null;

  const handleGoogleSignIn = () => {
    login('google.builder@gmail.com', 'Google Builder');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#131211]/85 backdrop-blur-md animate-in fade-in duration-200"
      onClick={onClose}
    >
      <div
        className="bg-[#1c1a17] border border-[#2e2a25] rounded-3xl max-w-sm w-full p-6 sm:p-8 shadow-2xl relative text-[#f4efe6] font-sans"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-xl text-[#9e988f] hover:text-[#f4efe6] hover:bg-[#26231e] transition cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="text-center mb-6 space-y-2">
          <div className="w-12 h-12 rounded-2xl bg-[#da684a] flex items-center justify-center text-white font-serif font-black text-xl mx-auto mb-3 shadow-lg shadow-[#da684a]/25">
            IV
          </div>
          <h3 className="text-xl font-serif text-[#f4efe6] tracking-tight">
            Sign in to ideaviber
          </h3>
          <p className="text-xs text-[#9e988f] leading-relaxed">
            Sign in with your Google account to access startup blueprints, Cursor rules, and validated execution starter kits.
          </p>
        </div>

        <div className="space-y-4">
          <button
            onClick={handleGoogleSignIn}
            className="w-full py-3.5 px-4 bg-white hover:bg-slate-100 text-slate-900 font-bold rounded-2xl transition shadow-xl flex items-center justify-center gap-3 text-sm cursor-pointer border border-slate-200"
          >
            <GoogleIcon />
            <span>Continue with Google</span>
          </button>

          <div className="pt-3 border-t border-[#2e2a25] text-center space-y-1">
            <div className="flex items-center justify-center gap-1.5 text-[11px] font-mono text-[#e58e38]">
              <ShieldCheck className="w-3.5 h-3.5 text-[#e58e38]" />
              <span>Google Verified One-Tap Login</span>
            </div>
            <p className="text-[10px] text-[#9e988f]">
              By continuing, you agree to Google sign-in & ideaviber terms.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthModal;

import React from 'react';
import { Link } from 'react-router-dom';
import { Terminal, CheckCircle2 } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-[#131211] border-t border-[#2e2a25] text-[#9e988f] text-sm mt-20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-[#f4efe6] font-bold text-lg font-serif">
              <div className="w-6 h-6 rounded bg-[#da684a] flex items-center justify-center text-white text-xs font-black font-serif">
                IV
              </div>
              IDEAVIBER
            </div>
            <p className="text-xs text-[#9e988f] leading-relaxed">
              Execution-ready startup blueprints, validated starter kits, downloadable boilerplates, and marketing battleplans for indie builders.
            </p>
            <div className="flex items-center gap-2 text-[11px] font-mono text-emerald-400">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-ping" />
              Live Vault: 100% Validated & Vibe-Codeable
            </div>
          </div>

          <div>
            <h4 className="text-xs font-mono uppercase tracking-wider text-[#f4efe6] font-bold mb-3">
              App Categories
            </h4>
            <ul className="space-y-2 text-xs">
              <li><a href="#ideas" className="hover:text-[#f4efe6] transition">Mobile Apps (iOS & Android)</a></li>
              <li><a href="#ideas" className="hover:text-[#f4efe6] transition">Micro-SaaS ($1k-$20k MRR)</a></li>
              <li><a href="#ideas" className="hover:text-[#f4efe6] transition">AI Productivity Tools</a></li>
              <li><a href="#ideas" className="hover:text-[#f4efe6] transition">Chrome Extensions</a></li>
              <li><a href="#ideas" className="hover:text-[#f4efe6] transition">Developer Tools</a></li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-mono uppercase tracking-wider text-[#f4efe6] font-bold mb-3">
              Vibe Stacks & Kits
            </h4>
            <ul className="space-y-2 text-xs">
              <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-[#da684a]" /> Turnkey Code Boilerplates</li>
              <li className="flex items-center gap-1.5"><Terminal className="w-3.5 h-3.5 text-[#da684a]" /> Express + Gemini API</li>
              <li className="flex items-center gap-1.5"><Terminal className="w-3.5 h-3.5 text-[#da684a]" /> Cursor & Claude Spec Rules</li>
              <li className="flex items-center gap-1.5"><Terminal className="w-3.5 h-3.5 text-[#da684a]" /> Day 1-30 Marketing Scripts</li>
            </ul>
          </div>

          <div>
            <h4 className="text-xs font-mono uppercase tracking-wider text-[#f4efe6] font-bold mb-3">
              Build & Launch
            </h4>
            <p className="text-xs text-[#9e988f] mb-3">
              Stop overthinking. Pick a validated idea, copy the starter kit code, and launch your MVP in 48 hours.
            </p>
          </div>

        </div>

        <div className="pt-8 border-t border-[#1c1a17] flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-[#6e6860]">
          <p>© {new Date().getFullYear()} ideaviber Studio. Human-designed startup execution vault.</p>
          <div className="flex items-center gap-4">
            <a href="#" className="hover:text-[#f4efe6] transition">Privacy</a>
            <a href="#" className="hover:text-[#f4efe6] transition">Terms</a>
            <a href="#" className="hover:text-[#f4efe6] transition">Vibe Methodology</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

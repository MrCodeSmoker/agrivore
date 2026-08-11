import React from 'react';
import { ArrowRight, Sprout } from 'lucide-react';

const CTASection = ({ onNavigate }) => {
  return (
    <section className="py-24 px-4 bg-[#0b0f19] relative overflow-hidden">
      {/* Glow highlight */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 rounded-full bg-emerald-500/5 blur-3xl pointer-events-none"></div>

      <div className="max-w-4xl mx-auto text-center relative z-10 glass-card p-12 border border-white/5 dark:border-slate-800/80 bg-gradient-to-br from-[#0d1222]/80 to-slate-950/80 shadow-2xl">
        <div className="flex justify-center mb-6">
          <div className="bg-emerald-500/10 p-3 rounded-full text-emerald-450 border border-emerald-500/20">
            <Sprout className="w-8 h-8" />
          </div>
        </div>

        <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight mb-4">
          Your Next Harvest Has a Market.
        </h2>
        
        <p className="text-slate-400 max-w-xl mx-auto text-sm md:text-base leading-relaxed mb-8">
          Whether you're growing or sourcing, AgriVore helps you find the right connection. Join the direct-trade network powered by intelligence today.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button
            onClick={() => onNavigate('signup')}
            className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-bold px-8 py-3.5 rounded-xl shadow-lg transition-all duration-200 hover:scale-105 active:scale-95"
          >
            Start Selling
          </button>
          <button
            onClick={() => {
              const element = document.getElementById('marketplace');
              if (element) element.scrollIntoView({ behavior: 'smooth' });
            }}
            className="bg-slate-900 border border-slate-800 hover:border-emerald-500/20 text-slate-300 hover:text-white font-bold px-8 py-3.5 rounded-xl transition-all duration-200"
          >
            Start Buying
          </button>
        </div>
      </div>
    </section>
  );
};

export default CTASection;

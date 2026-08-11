import React, { useState } from 'react';
import { sampleMatches } from '../../data/mockData';
import { Sparkles, ArrowRight, CheckCircle2, ChevronRight, Search } from 'lucide-react';

const AIMatchCard = () => {
  const [matching, setMatching] = useState(false);
  const [showResults, setShowResults] = useState(true);

  const triggerMatch = () => {
    setMatching(true);
    setTimeout(() => {
      setMatching(false);
      setShowResults(true);
    }, 1200);
  };

  return (
    <section id="ai-matching" className="py-24 px-4 bg-[#080c14] relative">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-4 py-1.5 rounded-full text-xs font-semibold tracking-wider uppercase inline-flex items-center gap-1.5 mb-3">
            <Sparkles className="w-3.5 h-3.5" /> Intelligent Matchmaking
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold text-white tracking-tight mb-4">
            Don't Search. Let AI Find the Right Farm.
          </h2>
          <p className="text-slate-400 max-w-2xl mx-auto text-sm md:text-base leading-relaxed">
            Our AI engine parses supply specifications and demand parameters to establish instantaneous, optimal transaction pathways.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-stretch w-full max-w-5xl mx-auto">
          
          {/* Left Side - Requirement */}
          <div className="lg:col-span-5 flex flex-col justify-between glass-card p-6 border border-slate-800 bg-[#0d1222]/40 relative">
            <div>
              <h3 className="text-white font-bold text-sm uppercase tracking-wider mb-4 flex items-center gap-2">
                <Search className="w-4 h-4 text-emerald-450" /> Buyer Requirement
              </h3>
              <div className="p-4 bg-slate-950/60 border border-slate-800/80 rounded-xl">
                <p className="text-xs text-emerald-400 font-bold uppercase tracking-wider mb-1">Target Prompt</p>
                <p className="text-sm text-slate-200 font-semibold leading-relaxed">
                  "I need 200kg of fresh Grade-A tomatoes within 30km under ₹32/kg."
                </p>
              </div>
            </div>

            <button
              onClick={triggerMatch}
              disabled={matching}
              className="w-full mt-6 bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-bold py-3 rounded-xl shadow-lg transition-all duration-200 flex items-center justify-center gap-2 disabled:opacity-50"
            >
              {matching ? (
                <>
                  <div className="w-4 h-4 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                  Analyzing listings...
                </>
              ) : (
                <>
                  Find Best Match <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </div>

          {/* Right Side - Results */}
          <div className="lg:col-span-7 glass-card p-6 border border-slate-800 bg-[#0d1222]/40 flex flex-col justify-center min-h-[350px]">
            {showResults && !matching ? (
              <div className="space-y-4">
                <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400 mb-2">AI Match Results</h3>
                {sampleMatches.map((match) => (
                  <div key={match.id} className="p-4 bg-slate-950/50 border border-slate-800/60 hover:border-emerald-500/30 rounded-xl transition-all duration-200">
                    <div className="flex justify-between items-start">
                      <div>
                        <div className="flex items-center gap-2">
                          <span className="font-extrabold text-white text-sm">{match.farmer}</span>
                          <span className="text-[10px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded-full font-bold uppercase">
                            {match.score}% Match
                          </span>
                        </div>
                        <p className="text-[10px] text-slate-500 mt-1">
                          {match.grade} • {match.distance} km away • {match.available}kg available
                        </p>
                      </div>
                      <span className="text-emerald-400 font-extrabold text-sm">₹{match.price}/kg</span>
                    </div>
                    <div className="mt-3 flex flex-wrap gap-2">
                      {match.reasons.map((reason, i) => (
                        <span key={i} className="inline-flex items-center gap-1 text-[9px] bg-slate-900 text-slate-300 px-2.5 py-0.5 rounded-md border border-slate-800">
                          <CheckCircle2 className="w-2.5 h-2.5 text-emerald-400" />
                          {reason}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-center p-8">
                <Sparkles className="w-8 h-8 text-slate-650 mx-auto animate-pulse" />
                <p className="text-xs text-slate-500 mt-2">Trigger match request from buyer panel</p>
              </div>
            )}
          </div>

        </div>
      </div>
    </section>
  );
};

export default AIMatchCard;

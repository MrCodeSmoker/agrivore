import React, { useState } from 'react';
import { ArrowRight, Sprout, Cloud, TrendingUp, Users, ShieldAlert, X, Thermometer, Droplets, Wind, Sparkles } from 'lucide-react';

const Hero = ({ onNavigate }) => {
  const [showWeatherModal, setShowWeatherModal] = useState(false);

  const handleItemClick = (label) => {
    if (label === 'Weather Alerts') {
      setShowWeatherModal(true);
    } else if (label === 'Market Rates' || label === 'Demand Intelligence') {
      const element = document.getElementById('market-intelligence');
      if (element) element.scrollIntoView({ behavior: 'smooth' });
    } else if (label === 'Buyer Connect') {
      const element = document.getElementById('ai-matching');
      if (element) element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="relative pt-36 pb-24 px-4 overflow-hidden bg-gradient-to-br from-emerald-950/20 via-teal-950/10 to-[#0b0f19]">
      {/* Background grids */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f293708_1px,transparent_1px),linear-gradient(to_bottom,#1f293708_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto grid lg:grid-cols-2 gap-12 items-center relative z-10">
        
        {/* Left Content */}
        <div className="text-center lg:text-left space-y-6">
          <span className="bg-emerald-500/10 text-emerald-450 border border-emerald-500/20 px-4 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider inline-flex items-center gap-1.5">
            <Sprout className="w-3.5 h-3.5" /> AI-Powered Agriculture
          </span>
          
          <h1 className="text-4xl sm:text-6xl font-black text-white leading-[1.1] tracking-tight">
            From Farm to <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">Market</span>.<br />
            Powered by <span className="bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">Intelligence</span>.
          </h1>
          
          <p className="text-lg text-slate-400 max-w-xl mx-auto lg:mx-0 leading-relaxed">
            Connect directly with verified farmers, discover fresh produce, understand market prices, and let AI find the right agricultural supply for your needs.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
            <button
              onClick={() => {
                const element = document.getElementById('marketplace');
                if (element) element.scrollIntoView({ behavior: 'smooth' });
              }}
              className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-bold px-8 py-4 rounded-xl shadow-lg shadow-emerald-600/10 hover:scale-105 active:scale-95 transition-all duration-200 flex items-center justify-center gap-2"
            >
              Explore Marketplace <ArrowRight className="w-5 h-5" />
            </button>
            <button
              onClick={() => onNavigate('signup')}
              className="bg-slate-900/60 hover:bg-slate-900 border border-slate-800 hover:border-emerald-500/30 text-slate-350 hover:text-white font-bold px-8 py-4 rounded-xl transition-all duration-200 flex items-center justify-center"
            >
              Join as Farmer
            </button>
          </div>
        </div>

        {/* Right Content - Panel */}
        <div className="relative flex justify-center">
          <div className="absolute -inset-1 bg-gradient-to-br from-emerald-500 to-teal-500 rounded-2xl blur-2xl opacity-10 animate-pulse pointer-events-none"></div>

          <div className="w-full max-w-md glass-card p-8 border border-white/10 dark:border-slate-800/80 shadow-2xl relative">
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-800/50">
              <div className="flex items-center gap-2.5">
                <div className="bg-emerald-500/10 p-2 rounded-lg text-emerald-450 border border-emerald-500/20">
                  <Sprout className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-extrabold text-white text-sm">AgriVore Control Room</h3>
                  <p className="text-[10px] text-emerald-400 font-semibold tracking-wider uppercase mt-0.5">Smart Dashboard</p>
                </div>
              </div>
              <span className="flex items-center gap-1 px-2.5 py-0.5 bg-emerald-500/10 text-emerald-400 text-[10px] font-bold rounded-full border border-emerald-500/20 uppercase tracking-widest animate-pulse">
                AI Ready
              </span>
            </div>

            <div className="space-y-4">
              {[
                { label: 'Weather Alerts', status: 'Active', icon: <Cloud className="w-4.5 h-4.5 text-blue-500" /> },
                { label: 'Market Rates', status: 'Live', icon: <TrendingUp className="w-4.5 h-4.5 text-emerald-500" /> },
                { label: 'Buyer Connect', status: 'Online', icon: <Users className="w-4.5 h-4.5 text-purple-500" /> },
                { label: 'Demand Intelligence', status: 'Ready', icon: <ShieldAlert className="w-4.5 h-4.5 text-teal-500" /> }
              ].map((item, i) => (
                <button
                  key={i}
                  onClick={() => handleItemClick(item.label)}
                  className="w-full flex items-center justify-between p-4 bg-[#0d1222] border border-slate-800/40 rounded-xl hover:border-emerald-500/30 hover:bg-[#0e162d] transition-all duration-200 group text-left focus:outline-none"
                >
                  <div className="flex items-center gap-3">
                    <div className="p-2 bg-slate-900 rounded-lg group-hover:scale-105 transition-transform">
                      {item.icon}
                    </div>
                    <span className="text-sm font-semibold text-slate-200 group-hover:text-white transition-colors">{item.label}</span>
                  </div>
                  <span className="text-[10px] bg-emerald-500/10 text-emerald-405 border border-emerald-500/20 px-3 py-1 rounded-full font-bold uppercase tracking-wider">
                    {item.status}
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>

      </div>

      {/* Weather Alerts Modal Activation */}
      {showWeatherModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="w-full max-w-sm glass-card p-6 border border-white/10 bg-[#0d1222] shadow-2xl relative animate-in fade-in zoom-in-95 duration-200">
            <button
              onClick={() => setShowWeatherModal(false)}
              className="absolute top-4 right-4 p-1 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 mb-6">
              <Cloud className="w-6 h-6 text-blue-500" />
              <h3 className="text-lg font-bold text-white">Live Weather Intel</h3>
            </div>

            <div className="space-y-4">
              <div className="grid grid-cols-3 gap-3">
                <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-850 text-center">
                  <Thermometer className="w-5 h-5 text-orange-400 mx-auto mb-1" />
                  <span className="text-xs text-slate-500 block">Temp</span>
                  <span className="text-sm font-bold text-white">28°C</span>
                </div>
                <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-850 text-center">
                  <Droplets className="w-5 h-5 text-blue-400 mx-auto mb-1" />
                  <span className="text-xs text-slate-500 block">Humidity</span>
                  <span className="text-sm font-bold text-white">82%</span>
                </div>
                <div className="p-3 bg-slate-950/60 rounded-xl border border-slate-850 text-center">
                  <Wind className="w-5 h-5 text-teal-400 mx-auto mb-1" />
                  <span className="text-xs text-slate-500 block">Wind</span>
                  <span className="text-sm font-bold text-white">14 km/h</span>
                </div>
              </div>

              <div className="p-4 bg-emerald-500/5 border border-emerald-500/10 rounded-xl">
                <div className="flex items-center gap-1.5 text-xs text-emerald-450 font-bold mb-1">
                  <Sparkles className="w-3.5 h-3.5" /> AI Sowing Advice
                </div>
                <p className="text-xs text-slate-300 leading-relaxed">
                  Weather parameters are optimal for tomato and chilli sowing. Maintain a balanced irrigation cycle to compensate for 82% humidity levels.
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};

export default Hero;

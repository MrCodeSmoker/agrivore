import React from 'react';
import { marketSignals, platformStats } from '../../data/mockData';
import { ArrowUpRight, ArrowDownRight, TrendingUp, BarChart2, DollarSign, Activity, MapPin } from 'lucide-react';
import SectionHeader from '../common/SectionHeader';

const LiveIntelligence = () => {
  return (
    <section id="market-intelligence" className="py-24 px-4 bg-[#080c14]">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          badge="Live Agri Signals"
          title="See What the Market Is Saying."
          subtitle="Real-time marketplace signals help farmers and buyers make better decisions."
        />

        {/* Market Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {marketSignals.map((signal) => {
            const isUp = signal.trend === 'up';
            return (
              <div key={signal.id} className="glass-card p-6 border border-slate-800/80 bg-[#0d1222]/50 hover:border-emerald-500/20 transition-all duration-300">
                <div className="flex justify-between items-start">
                  <div>
                    <h4 className="text-slate-400 text-xs font-bold uppercase tracking-wider">{signal.name}</h4>
                    <p className="text-2xl font-black text-white mt-1">{signal.name === 'Tomato' ? '₹30/kg' : signal.name === 'Potato' ? '₹24/kg' : '₹35/kg'}</p>
                  </div>
                  <span className={`inline-flex items-center gap-1 text-[10px] font-bold px-2.5 py-1 rounded-full uppercase tracking-wider border ${
                    isUp 
                      ? 'bg-emerald-500/10 text-emerald-450 border-emerald-500/20' 
                      : 'bg-slate-500/10 text-slate-400 border-slate-800'
                  }`}>
                    {isUp ? <ArrowUpRight className="w-3 h-3" /> : <Activity className="w-3 h-3" />}
                    {signal.status}
                  </span>
                </div>
                <div className="mt-4 flex items-center justify-between">
                  <span className="text-xs text-slate-500">Modal price change</span>
                  <span className={`text-xs font-bold ${isUp ? 'text-emerald-400' : 'text-slate-400'}`}>
                    {isUp ? '+' : ''}{signal.change}%
                  </span>
                </div>
              </div>
            );
          })}
        </div>

        {/* Dashboard panel */}
        <div className="glass-card p-8 border border-white/5 dark:border-slate-800/80 bg-[#0d1222]/20 relative">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="p-4 bg-slate-950/40 rounded-2xl border border-slate-800/40">
              <div className="flex items-center gap-2.5 text-slate-400">
                <Activity className="w-4 h-4 text-emerald-500" />
                <span className="text-xs font-bold uppercase tracking-wider">Active Listings</span>
              </div>
              <p className="text-2xl font-black text-white mt-2">{platformStats.activeListings}</p>
              <p className="text-[10px] text-slate-500 mt-1">Verified farm products</p>
            </div>

            <div className="p-4 bg-slate-950/40 rounded-2xl border border-slate-800/40">
              <div className="flex items-center gap-2.5 text-slate-400">
                <DollarSign className="w-4 h-4 text-emerald-500" />
                <span className="text-xs font-bold uppercase tracking-wider">Avg Market Price</span>
              </div>
              <p className="text-2xl font-black text-white mt-2">₹{platformStats.avgMarketPrice}/kg</p>
              <p className="text-[10px] text-slate-500 mt-1">Updated modal rate</p>
            </div>

            <div className="p-4 bg-slate-950/40 rounded-2xl border border-slate-800/40">
              <div className="flex items-center gap-2.5 text-slate-400">
                <TrendingUp className="w-4 h-4 text-emerald-500" />
                <span className="text-xs font-bold uppercase tracking-wider">Demand Index</span>
              </div>
              <p className="text-2xl font-black text-white mt-2">{platformStats.demandIndex}/100</p>
              <p className="text-[10px] text-emerald-450 mt-1 font-bold">↑ High Demand</p>
            </div>

            <div className="p-4 bg-slate-950/40 rounded-2xl border border-slate-800/40">
              <div className="flex items-center gap-2.5 text-slate-400">
                <MapPin className="w-4 h-4 text-emerald-500" />
                <span className="text-xs font-bold uppercase tracking-wider">Nearby Farms</span>
              </div>
              <p className="text-2xl font-black text-white mt-2">{platformStats.nearbyFarms}</p>
              <p className="text-[10px] text-slate-500 mt-1">Within search region</p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default LiveIntelligence;

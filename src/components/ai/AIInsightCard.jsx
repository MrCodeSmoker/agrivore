import React from 'react';
import { cropTrends } from '../../data/mockData';
import { TrendingUp, BarChart2, DollarSign } from 'lucide-react';
import SectionHeader from '../common/SectionHeader';

const AIInsightCard = () => {
  const tomatoData = cropTrends.tomato;

  return (
    <section className="py-24 px-4 bg-[#0b0f19]">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          badge="Agri Analytics"
          title="Know the Market Before You Sell."
          subtitle="AGRIVORE combines marketplace activity, product availability, and demand signals to provide actionable market insights."
        />

        <div className="grid lg:grid-cols-12 gap-8 items-center w-full max-w-5xl mx-auto">
          {/* Left panel: Info */}
          <div className="lg:col-span-5 space-y-6 text-left">
            <h3 className="text-white font-extrabold text-2xl tracking-tight uppercase">TOMATO MARKET</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              AgriVore's Market Intelligence engine monitors transaction volumes, pricing spreads, and seasonal supply indexes. We provide a transparent view of pricing dynamics to empower negotiation confidence.
            </p>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="p-4 bg-[#0d1222]/40 border border-slate-800 rounded-xl">
                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Suggested Range</p>
                <p className="text-lg font-black text-emerald-400 mt-1">{tomatoData.range}</p>
              </div>
              <div className="p-4 bg-[#0d1222]/40 border border-slate-800 rounded-xl">
                <p className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">7-Day Trend</p>
                <p className="text-lg font-black text-emerald-450 mt-1">{tomatoData.trend}</p>
              </div>
            </div>
          </div>

          {/* Right panel: Dashboard interface */}
          <div className="lg:col-span-7 glass-card p-6 border border-slate-800 bg-[#0d1222]/40">
            <div className="flex justify-between items-center mb-6 pb-4 border-b border-slate-800/40">
              <div className="flex items-center gap-2">
                <BarChart2 className="w-5 h-5 text-emerald-450" />
                <span className="text-xs font-bold text-white uppercase tracking-wider">Mandi Price Index</span>
              </div>
              <span className="text-[10px] bg-slate-900 border border-slate-800 px-2.5 py-0.5 rounded-full text-slate-400 font-bold">
                WEEKLY TREND
              </span>
            </div>

            {/* Simulated bar chart */}
            <div className="h-44 flex items-end gap-3 justify-between px-2 pt-4">
              {tomatoData.history.map((day, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-2 h-full justify-end group">
                  <div className="text-[10px] text-emerald-400 font-bold opacity-0 group-hover:opacity-100 transition-opacity">
                    ₹{day.price}
                  </div>
                  {/* Visual Bar element */}
                  <div 
                    style={{ height: `${(day.price / 35) * 100}%` }}
                    className="w-full bg-gradient-to-t from-emerald-600/40 to-emerald-500 rounded-md border-t border-emerald-450 hover:to-emerald-400 transition-all duration-350 shadow-md shadow-emerald-500/5 cursor-pointer"
                  ></div>
                  <div className="text-[10px] text-slate-500 font-semibold">{day.date}</div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default AIInsightCard;

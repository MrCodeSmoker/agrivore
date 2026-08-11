import React from 'react';
import { Sprout, ShoppingCart, Users, ArrowRight, Store, ArrowLeftRight } from 'lucide-react';
import SectionHeader from '../common/SectionHeader';

const DirectNetwork = () => {
  return (
    <section className="py-24 px-4 bg-[#0b0f19]">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          badge="Direct Connectivity"
          title="One Network. Thousands of Farms."
          subtitle="AgriVore connects farmers directly with buyers, completely eliminating middlemen."
        />

        <div className="relative flex flex-col items-center justify-center py-12">
          {/* Connector Glow line background */}
          <div className="absolute w-full max-w-3xl h-0.5 bg-gradient-to-r from-emerald-500/0 via-emerald-500/50 to-teal-500/0 top-1/2 -translate-y-1/2 hidden md:block z-0 animate-pulse"></div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center w-full max-w-4xl relative z-10">
            {/* Farmers Section */}
            <div className="space-y-4">
              <h3 className="text-center text-sm font-bold uppercase tracking-wider text-emerald-450 mb-2">Verified Suppliers</h3>
              {['Kumar Farms', 'Arun Farms', 'Ravi Farms'].map((farmer, i) => (
                <div key={i} className="glass-card p-4 border border-slate-800 bg-[#0d1222]/80 flex items-center gap-3 shadow-lg shadow-black/40">
                  <div className="p-2 bg-emerald-500/10 rounded-lg text-emerald-400">
                    <Sprout className="w-4 h-4" />
                  </div>
                  <div className="text-left">
                    <p className="font-bold text-white text-sm">{farmer}</p>
                    <p className="text-[10px] text-slate-500">Farmer • Verified ✓</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Center Core Hub */}
            <div className="flex flex-col items-center justify-center p-6">
              <div className="relative group cursor-pointer">
                <div className="absolute -inset-4 bg-gradient-to-r from-emerald-500 to-teal-500 rounded-full blur-xl opacity-30 group-hover:opacity-50 transition-opacity"></div>
                <div className="relative bg-[#0d1222] border-2 border-emerald-500 rounded-full p-7 flex items-center justify-center shadow-2xl">
                  <Sprout className="w-10 h-10 text-emerald-400" />
                </div>
              </div>
              <h4 className="text-white font-extrabold text-lg mt-4">AGRIVORE CORE</h4>
              <p className="text-xs text-emerald-450 font-bold uppercase tracking-wider mt-1">AI Match Engine</p>
              <div className="flex gap-2 mt-4 md:hidden text-slate-500">
                <ArrowLeftRight className="w-5 h-5 animate-pulse" />
              </div>
            </div>

            {/* Buyers Section */}
            <div className="space-y-4">
              <h3 className="text-center text-sm font-bold uppercase tracking-wider text-teal-450 mb-2">Direct Buyers</h3>
              {['AgriCorp Retail', 'Fresh Foods Cafe', 'Local Market Wholesaler'].map((buyer, i) => (
                <div key={i} className="glass-card p-4 border border-slate-800 bg-[#0d1222]/80 flex items-center gap-3 shadow-lg shadow-black/40">
                  <div className="p-2 bg-teal-500/10 rounded-lg text-teal-400">
                    <Store className="w-4 h-4" />
                  </div>
                  <div className="text-left">
                    <p className="font-bold text-white text-sm">{buyer}</p>
                    <p className="text-[10px] text-slate-500">Enterprise Buyer ✓</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

export default DirectNetwork;

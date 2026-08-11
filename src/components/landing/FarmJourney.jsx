import React from 'react';
import { Sprout, Package, Sparkles, PhoneCall, ShoppingBag, TrendingUp } from 'lucide-react';
import SectionHeader from '../common/SectionHeader';

const FarmJourney = () => {
  const steps = [
    { num: '01', title: 'FARM', desc: 'Farmer registers profile', icon: <Sprout className="w-5 h-5" /> },
    { num: '02', title: 'LIST', desc: 'Crop listing created', icon: <Package className="w-5 h-5" /> },
    { num: '03', title: 'MATCH', desc: 'AI finds suitable buyers', icon: <Sparkles className="w-5 h-5" /> },
    { num: '04', title: 'CONNECT', desc: 'Direct secure chat open', icon: <PhoneCall className="w-5 h-5" /> },
    { num: '05', title: 'ORDER', desc: 'Buyer places direct order', icon: <ShoppingBag className="w-5 h-5" /> },
    { num: '06', title: 'GROW', desc: 'Platform refines models', icon: <TrendingUp className="w-5 h-5" /> }
  ];

  return (
    <section id="how-it-works" className="py-24 px-4 bg-[#080c14]">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          badge="Agri Pipeline"
          title="From Harvest to Buyer."
          subtitle="AgriVore coordinates every milestone of the agricultural trading process."
        />

        <div className="relative mt-8">
          {/* Horizontal connecting line */}
          <div className="absolute top-[38px] left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-emerald-500/20 via-emerald-500 to-teal-500/20 hidden lg:block z-0 pointer-events-none animate-pulse"></div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-6 gap-6 relative z-10">
            {steps.map((step, i) => (
              <div key={i} className="flex flex-col items-center text-center group">
                <div className="relative flex items-center justify-center bg-[#0d1222] border border-slate-800 group-hover:border-emerald-500/40 rounded-full w-16 h-16 shadow-lg transition-all duration-300 z-10">
                  <div className="absolute -top-1 -right-1 bg-emerald-500 text-black text-[9px] font-extrabold w-5 h-5 rounded-full flex items-center justify-center">
                    {step.num}
                  </div>
                  <div className="text-emerald-450 group-hover:text-emerald-400 transition-colors">
                    {step.icon}
                  </div>
                </div>
                <h4 className="text-white font-extrabold text-sm uppercase mt-4 tracking-wider">{step.title}</h4>
                <p className="text-[11px] text-slate-500 mt-1 max-w-[140px] leading-relaxed">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};

export default FarmJourney;

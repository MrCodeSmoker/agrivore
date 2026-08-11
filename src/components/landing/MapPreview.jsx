import React from 'react';
import { MapPin, Sprout, ShieldCheck } from 'lucide-react';
import SectionHeader from '../common/SectionHeader';

const MapPreview = () => {
  const regions = [
    { name: 'Coimbatore', count: 820 },
    { name: 'Pollachi', count: 640 },
    { name: 'Erode', count: 530 },
    { name: 'Tiruppur', count: 480 },
    { name: 'Salem', count: 370 }
  ];

  return (
    <section className="py-24 px-4 bg-[#080c14]">
      <div className="max-w-7xl mx-auto">
        <SectionHeader
          badge="Geo Network"
          title="Find Farms Near You."
          subtitle="AgriVore maps supply channels dynamically to optimize local shipping paths."
        />

        <div className="grid lg:grid-cols-12 gap-8 items-center w-full max-w-5xl mx-auto">
          
          {/* Left panel: Region listings */}
          <div className="lg:col-span-5 space-y-4">
            <div className="p-5 bg-gradient-to-br from-emerald-500/10 to-teal-500/5 border border-emerald-500/20 rounded-2xl">
              <h3 className="text-xl font-bold text-white mb-2">2,840 Active Farms</h3>
              <p className="text-xs text-slate-450 leading-relaxed">
                Connect with local suppliers in Tamil Nadu to minimize logistical wait-times and secure fresher produce.
              </p>
            </div>

            <div className="space-y-2.5">
              {regions.map((region, i) => (
                <div key={i} className="flex justify-between items-center p-3.5 bg-[#0d1222]/50 border border-slate-800 rounded-xl">
                  <span className="text-sm font-semibold text-slate-200 flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-emerald-450" /> {region.name}
                  </span>
                  <span className="text-xs bg-slate-900 border border-slate-800 px-3 py-0.5 rounded-full text-slate-400 font-bold">
                    {region.count} Farms
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right panel: Stylized dark map */}
          <div className="lg:col-span-7 glass-card p-6 border border-slate-800 bg-[#0d1222]/40 relative overflow-hidden min-h-[350px] flex items-center justify-center">
            
            {/* Dark grid background */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#1f293708_1px,transparent_1px),linear-gradient(to_bottom,#1f293708_1px,transparent_1px)] bg-[size:1.5rem_1.5rem] pointer-events-none"></div>

            {/* Stylized vector map representation */}
            <div className="relative w-full max-w-sm aspect-video border border-dashed border-slate-800/80 rounded-xl bg-slate-950/40 p-6 flex flex-col justify-between">
              
              <div className="absolute top-1/4 left-1/3 flex items-center gap-1.5 animate-bounce">
                <MapPin className="w-4 h-4 text-emerald-450 fill-emerald-500/20" />
                <span className="text-[9px] bg-slate-900 border border-slate-800 px-2 py-0.5 rounded-md text-white font-bold">Pollachi</span>
              </div>

              <div className="absolute top-1/2 left-1/2 flex items-center gap-1.5 animate-pulse">
                <MapPin className="w-4 h-4 text-emerald-450 fill-emerald-500/20" />
                <span className="text-[9px] bg-slate-900 border border-slate-800 px-2 py-0.5 rounded-md text-white font-bold">Coimbatore</span>
              </div>

              <div className="absolute bottom-1/4 right-1/3 flex items-center gap-1.5 animate-bounce">
                <MapPin className="w-4 h-4 text-emerald-450 fill-emerald-500/20" />
                <span className="text-[9px] bg-slate-900 border border-slate-800 px-2 py-0.5 rounded-md text-white font-bold">Erode</span>
              </div>

              <span className="text-[10px] text-slate-500 font-bold tracking-widest uppercase mt-auto">
                Interactive Geo-Discovery Preview
              </span>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
};

export default MapPreview;

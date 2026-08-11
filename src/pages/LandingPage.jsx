import React, { useState, useEffect } from 'react';
import Navbar from '../components/common/Navbar';
import Hero from '../components/landing/Hero';
import LiveIntelligence from '../components/landing/LiveIntelligence';
import DirectNetwork from '../components/landing/DirectNetwork';
import AIMatchCard from '../components/ai/AIMatchCard';
import AIInsightCard from '../components/ai/AIInsightCard';
import FarmJourney from '../components/landing/FarmJourney';
import CategoryTabs from '../components/marketplace/CategoryTabs';
import ProductCard from '../components/marketplace/ProductCard';
import MapPreview from '../components/landing/MapPreview';
import CTASection from '../components/landing/CTASection';
import Footer from '../components/common/Footer';
import SectionHeader from '../components/common/SectionHeader';
import { sampleProducts } from '../data/mockData';
import { ShieldCheck, Sprout, Terminal } from 'lucide-react';

const LandingPage = ({ onNavigate }) => {
  const [loading, setLoading] = useState(true);
  const [logIndex, setLogIndex] = useState(0);
  const [activeCategory, setActiveCategory] = useState('All');

  const consoleLogs = [
    'System initialization...',
    '[AgriVore Core] Initializing AI matchmaking engine...',
    '[AgriVore Geo] Mapping Erode, Pollachi & Coimbatore agricultural nodes...',
    '[AgriVore Market] Calibrating live crop pricing feeds...',
    '[AgriVore Network] Connection established. System ready.'
  ];

  useEffect(() => {
    // Step through logs
    const logInterval = setInterval(() => {
      setLogIndex(prev => (prev < consoleLogs.length - 1 ? prev + 1 : prev));
    }, 320);

    const loadTimer = setTimeout(() => {
      setLoading(false);
    }, 1800);

    return () => {
      clearInterval(logInterval);
      clearTimeout(loadTimer);
    };
  }, []);

  const filteredProducts = activeCategory === 'All'
    ? sampleProducts
    : sampleProducts.filter(p => p.category === activeCategory);

  if (loading) {
    return (
      <div className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#0b0f19] px-4">
        {/* Glow behind loader */}
        <div className="absolute w-60 h-60 rounded-full bg-emerald-500/5 blur-3xl pointer-events-none"></div>

        <div className="relative flex items-center justify-center mb-6">
          {/* Main spinner */}
          <div className="w-16 h-16 rounded-full border-4 border-slate-800 border-t-emerald-500 animate-spin"></div>
          {/* Center brand dot */}
          <div className="absolute w-3.5 h-3.5 rounded-full bg-emerald-500 animate-pulse"></div>
        </div>

        {/* Brand Text */}
        <div className="text-center">
          <h2 className="text-xl font-black text-white tracking-widest uppercase">
            AGRIVORE
          </h2>
          <p className="text-[10px] text-emerald-450 font-bold uppercase tracking-widest mt-1.5 animate-pulse">
            Connecting Sourcing with Intelligence
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-[#0b0f19] text-slate-100 min-h-screen">
      <Navbar onNavigate={onNavigate} />
      
      {/* Hero */}
      <Hero onNavigate={onNavigate} />

      {/* Live Market Signals */}
      <LiveIntelligence />

      {/* Direct Network connectivity */}
      <DirectNetwork />

      {/* AI Matchmaking */}
      <AIMatchCard />

      {/* Market Price Intelligence */}
      <AIInsightCard />

      {/* Verified Agriculture */}
      <section className="py-24 px-4 bg-[#080c14] border-t border-slate-900">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            badge="Trust Engine"
            title="Trust Every Transaction."
            subtitle="AgriVore ensures robust validation procedures across all participants and assets."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto mt-12">
            {[
              { title: 'Verified Farmers', desc: 'Farmers complete strict identity checks and land documentation verification.', icon: <ShieldCheck className="w-5 h-5 text-emerald-450" /> },
              { title: 'Verified Products', desc: 'Crop batches undergo organic and grade checks before active matching starts.', icon: <ShieldCheck className="w-5 h-5 text-emerald-450" /> },
              { title: 'Transparent Pricing', desc: 'Direct bids and historical trends are public to prevent hidden fees.', icon: <ShieldCheck className="w-5 h-5 text-emerald-450" /> },
              { title: 'Secure Transactions', desc: 'Funds are secured in escrow until shipment delivery is confirmed.', icon: <ShieldCheck className="w-5 h-5 text-emerald-450" /> }
            ].map((card, i) => (
              <div key={i} className="glass-card p-6 border border-slate-800 bg-[#0d1222]/50 hover:border-emerald-500/20 transition-all duration-300">
                <div className="bg-slate-950 p-2.5 rounded-lg w-fit text-emerald-400 border border-slate-800 mb-4">
                  {card.icon}
                </div>
                <h4 className="text-white font-extrabold text-sm uppercase tracking-wider mb-2">{card.title}</h4>
                <p className="text-xs text-slate-500 leading-relaxed">{card.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Harvest Sourcing Journey */}
      <FarmJourney />

      {/* Sourcing Preview */}
      <section id="marketplace" className="py-24 px-4 bg-[#0b0f19]">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            badge="Agri Catalog"
            title="Explore Fresh Supply."
            subtitle="Discover high-quality produce cataloged directly from verified farms."
          />

          <CategoryTabs activeCategory={activeCategory} onCategoryChange={setActiveCategory} />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 max-w-5xl mx-auto">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Geo Location Map preview */}
      <MapPreview />

      {/* Sourcing Impact */}
      <section className="py-24 px-4 bg-[#080c14] border-t border-slate-900">
        <div className="max-w-7xl mx-auto">
          <SectionHeader
            badge="Network Impact"
            title="Building a More Connected Agricultural Economy."
          />

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 max-w-4xl mx-auto text-center mt-12">
            {[
              { label: 'Farmers Connected', val: '10K+' },
              { label: 'Registered Buyers', val: '5K+' },
              { label: 'Marketplace Listings', val: '50K+' },
              { label: 'Regions Active', val: '15+' }
            ].map((stat, i) => (
              <div key={i} className="p-6 bg-slate-950/40 border border-slate-850 rounded-2xl">
                <div className="text-3xl font-black text-white bg-gradient-to-r from-emerald-400 to-teal-400 bg-clip-text text-transparent">{stat.val}</div>
                <div className="text-xs text-slate-500 font-bold uppercase tracking-wider mt-1">{stat.label}</div>
              </div>
            ))}
          </div>
          <div className="max-w-xl mx-auto text-center mt-8">
            <p className="text-[10px] text-slate-600 font-bold uppercase tracking-wider">
              * Note: The metrics displayed above represent demo and simulation goals for the Hackathon.
            </p>
          </div>
        </div>
      </section>

      {/* CTA section */}
      <CTASection onNavigate={onNavigate} />

      {/* Footer */}
      <Footer onNavigate={onNavigate} />
    </div>
  );
};

export default LandingPage;

import React from 'react';
import { Sprout, Facebook, Twitter, Instagram, Linkedin } from 'lucide-react';

const Footer = ({ onNavigate }) => {
  return (
    <footer className="bg-[#070b13] border-t border-slate-800/65 text-slate-400 py-16 px-4">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10">
        
        {/* Brand */}
        <div className="lg:col-span-2 space-y-4">
          <div className="flex items-center gap-2">
            <div className="bg-gradient-to-br from-emerald-500 to-teal-600 p-2 rounded-lg text-white">
              <Sprout className="w-5 h-5" />
            </div>
            <span className="text-lg font-extrabold text-white tracking-wider">AGRIVORE</span>
          </div>
          <p className="text-sm text-slate-450 leading-relaxed max-w-sm">
            Connecting agriculture with intelligence. Break free from middlemen, leverage real-time market trends, and secure your trades directly.
          </p>
          <div className="flex gap-4 pt-2">
            {[<Facebook className="w-5 h-5" />, <Twitter className="w-5 h-5" />, <Instagram className="w-5 h-5" />, <Linkedin className="w-5 h-5" />].map((icon, i) => (
              <a key={i} href="#" className="bg-slate-900 hover:bg-emerald-500/10 p-2.5 rounded-lg border border-slate-800 hover:border-emerald-500/20 hover:text-emerald-400 transition-all duration-200">
                {icon}
              </a>
            ))}
          </div>
        </div>

        {/* Platform Links */}
        <div>
          <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">Platform</h4>
          <ul className="space-y-2.5 text-xs">
            <li><a href="#marketplace" className="hover:text-emerald-400 transition-colors">Marketplace</a></li>
            <li><a href="#ai-matching" className="hover:text-emerald-400 transition-colors">AI Matching</a></li>
            <li><a href="#market-intelligence" className="hover:text-emerald-400 transition-colors">Market Intelligence</a></li>
            <li><a href="#how-it-works" className="hover:text-emerald-400 transition-colors">How It Works</a></li>
            <li>
              <button
                onClick={() => {
                  window.history.pushState({}, '', '/admin/login');
                  onNavigate('admin-login');
                }}
                className="hover:text-emerald-400 transition-colors text-left font-bold text-slate-300"
              >
                Admin Terminal
              </button>
            </li>
          </ul>
        </div>

        {/* Company Links */}
        <div>
          <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">Company</h4>
          <ul className="space-y-2.5 text-xs">
            <li><a href="#about" className="hover:text-emerald-400 transition-colors">About Us</a></li>
            <li><a href="#contact" className="hover:text-emerald-400 transition-colors">Contact</a></li>
            <li><a href="#" className="hover:text-emerald-400 transition-colors">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-emerald-400 transition-colors">Terms of Service</a></li>
          </ul>
        </div>

        {/* Farmers & Buyers links */}
        <div>
          <h4 className="text-white font-bold text-sm uppercase tracking-wider mb-4">For Farmers</h4>
          <ul className="space-y-2.5 text-xs">
            <li><button onClick={() => onNavigate('signup')} className="hover:text-emerald-400 transition-colors text-left">Join as Farmer</button></li>
            <li><button onClick={() => onNavigate('login')} className="hover:text-emerald-400 transition-colors text-left">List Products</button></li>
            <li><a href="#market-intelligence" className="hover:text-emerald-400 transition-colors">Market Insights</a></li>
          </ul>
        </div>

      </div>

      <div className="max-w-7xl mx-auto border-t border-slate-900 mt-12 pt-8 text-center text-xs text-slate-500">
        © {new Date().getFullYear()} AgriVore. All rights reserved. mock data / demo mode.
      </div>
    </footer>
  );
};

export default Footer;

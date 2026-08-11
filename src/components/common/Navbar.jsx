import React, { useState } from 'react';
import { Sprout, Menu, X } from 'lucide-react';

const Navbar = ({ onNavigate }) => {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { label: 'Home', sectionId: 'home' },
    { label: 'Marketplace', sectionId: 'marketplace' },
    { label: 'AI Matching', sectionId: 'ai-matching' },
    { label: 'Market Intelligence', sectionId: 'market-intelligence' },
    { label: 'How It Works', sectionId: 'how-it-works' },
    { label: 'About', sectionId: 'about' }
  ];

  const handleScroll = (id) => {
    setIsOpen(false);
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <nav className="fixed top-0 w-full bg-[#0b0f19]/80 backdrop-blur-md border-b border-slate-800/60 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <div className="flex items-center gap-2 cursor-pointer" onClick={() => handleScroll('home')}>
            <div className="bg-gradient-to-br from-emerald-500 to-teal-600 p-2.5 rounded-xl shadow-lg shadow-emerald-500/10">
              <Sprout className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-extrabold text-white tracking-wider">AGRIVORE</span>
          </div>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            {menuItems.map((item) => (
              <button
                key={item.label}
                onClick={() => handleScroll(item.sectionId)}
                className="text-slate-400 hover:text-emerald-400 font-semibold text-sm transition-colors duration-200"
              >
                {item.label}
              </button>
            ))}
          </div>

          {/* Action Buttons */}
          <div className="hidden lg:flex items-center gap-4">
            <button
              onClick={() => onNavigate('login')}
              className="text-slate-300 hover:text-white font-bold text-sm px-4 py-2 transition-colors duration-200"
            >
              Login
            </button>
            <button
              onClick={() => onNavigate('signup')}
              className="bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white font-bold text-sm px-6 py-2.5 rounded-xl transition-all duration-200 hover:shadow-lg hover:shadow-emerald-500/10 hover:scale-105 active:scale-95"
            >
              Get Started
            </button>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden p-2 text-slate-400 hover:text-white focus:outline-none"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-[#0b0f19] border-t border-slate-800/80 px-4 py-6 space-y-4">
          {menuItems.map((item) => (
            <button
              key={item.label}
              onClick={() => handleScroll(item.sectionId)}
              className="block w-full text-left text-slate-450 hover:text-emerald-450 font-bold text-base py-2 transition-colors duration-200"
            >
              {item.label}
            </button>
          ))}
          <div className="pt-4 border-t border-slate-800 flex flex-col gap-3">
            <button
              onClick={() => { setIsOpen(false); onNavigate('login'); }}
              className="w-full text-center text-slate-350 hover:text-white font-bold py-2.5 transition-colors"
            >
              Login
            </button>
            <button
              onClick={() => { setIsOpen(false); onNavigate('signup'); }}
              className="w-full text-center bg-gradient-to-r from-emerald-600 to-teal-600 text-white font-bold py-3 rounded-xl shadow-lg"
            >
              Get Started
            </button>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

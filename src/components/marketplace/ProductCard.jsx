import React from 'react';
import VerificationBadge from '../common/VerificationBadge';
import { MapPin, Sprout, Sparkles } from 'lucide-react';

const ProductCard = ({ product }) => {
  return (
    <div className="glass-card p-5 border border-slate-800 bg-[#0d1222]/40 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group shadow-lg shadow-black/40">
      <div>
        <div className="flex justify-between items-start gap-2 mb-3">
          <span className="text-xs font-extrabold text-white group-hover:text-emerald-450 transition-colors">
            {product.title}
          </span>
          <span className="text-[10px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded-md font-bold shrink-0 flex items-center gap-1">
            <Sparkles className="w-2.5 h-2.5" /> {product.matchScore}% Match
          </span>
        </div>

        <div className="flex items-center gap-1.5 mb-4">
          <span className="text-xs font-semibold text-slate-350">{product.farmer}</span>
          <VerificationBadge size="xs" />
        </div>

        <div className="space-y-2.5 py-3 border-t border-b border-slate-800/40 my-3">
          <div className="flex justify-between text-xs">
            <span className="text-slate-500">Price</span>
            <span className="text-emerald-400 font-extrabold">₹{product.price}/{product.unit}</span>
          </div>
          <div className="flex justify-between text-xs">
            <span className="text-slate-500">Available</span>
            <span className="text-slate-300 font-semibold">{product.available} {product.unit}</span>
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between mt-2 pt-1 text-[11px] text-slate-500">
        <span className="flex items-center gap-1">
          <MapPin className="w-3.5 h-3.5 text-emerald-455" /> {product.location}
        </span>
        <span className="bg-slate-900 border border-slate-800/80 px-2.5 py-0.5 rounded-full text-[9px] font-bold text-slate-400 uppercase tracking-wider">
          {product.category}
        </span>
      </div>
    </div>
  );
};

export default ProductCard;

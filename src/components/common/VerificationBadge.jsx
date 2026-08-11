import React from 'react';
import { CheckCircle2 } from 'lucide-react';

const VerificationBadge = ({ label = "Verified", size = "sm" }) => {
  return (
    <span className={`inline-flex items-center gap-1 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-semibold rounded-full uppercase tracking-wider ${
      size === 'xs' ? 'px-1.5 py-0.5 text-[8px]' : 'px-2.5 py-1 text-[10px]'
    }`}>
      <CheckCircle2 className={size === 'xs' ? 'w-2.5 h-2.5' : 'w-3 h-3'} />
      {label}
    </span>
  );
};

export default VerificationBadge;

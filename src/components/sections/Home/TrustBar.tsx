import React from 'react';
import { Zap } from 'lucide-react';

const TrustBar = () => {
  return (
    <div className="bg-primary-navy py-4 border-b border-white/20 overflow-hidden relative shadow-lg">
      <div className="container mx-auto px-6 flex items-center justify-center gap-8 whitespace-nowrap animate-marquee" aria-label="Qualified Performance Metrics">
        <div className="flex items-center gap-2">
          <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full animate-pulse shadow-[0_0_10px_rgba(16,185,129,0.5)]" />
          <p className="text-xs font-black text-white uppercase tracking-widest">Total Claims Volume Managed:</p>
          <p className="text-base font-black text-teal-accent tabular-nums">$1,248,392,104.00</p>
        </div>
        <div className="w-px h-5 bg-white/30" />
        <div className="flex items-center gap-2">
          <p className="text-xs font-black text-white uppercase tracking-widest">Verified Providers:</p>
          <p className="text-base font-black text-teal-accent">500+</p>
        </div>
        <div className="w-px h-5 bg-white/30" />
        <div className="flex items-center gap-2">
          <p className="text-xs font-black text-white uppercase tracking-widest">Net Collection Rate:</p>
          <p className="text-base font-black text-teal-accent">98.4%</p>
        </div>
        <div className="w-px h-5 bg-white/30" />
        <div className="flex items-center gap-2">
          <p className="text-xs font-black text-white uppercase tracking-widest">AAPC Certified Coders:</p>
          <p className="text-base font-black text-teal-accent">100%</p>
        </div>
      </div>
      
      {/* Live Lead Ticker Overlay */}
      <div className="absolute top-0 left-0 h-full bg-primary-navy px-6 flex items-center gap-3 z-20 shadow-[10px_0_20px_rgba(0,0,0,0.3)] border-r border-white/20">
        <Zap size={16} className="text-teal-accent animate-pulse" />
        <p className="text-xs font-black text-white uppercase tracking-widest">Recent Audit: Cardiology Group (Texas)</p>
      </div>
    </div>
  );
};

export default TrustBar;

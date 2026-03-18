import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Map, AlertTriangle, TrendingUp, Info, ShieldAlert } from 'lucide-react';

const PayerDenialHeatmap = () => {
  const [selectedRegion, setSelectedRegion] = useState('South');

  const regions = [
    { name: 'South', rate: '18.4%', trend: '+2.1%', topPayer: 'BCBS Texas', topReason: 'Medical Necessity' },
    { name: 'Northeast', rate: '12.2%', trend: '-0.5%', topPayer: 'Aetna NY', topReason: 'Credentialing' },
    { name: 'Midwest', rate: '15.8%', trend: '+1.2%', topPayer: 'UHC Illinois', topReason: 'Prior Auth' },
    { name: 'West', rate: '14.1%', trend: '+0.8%', topPayer: 'Kaiser CA', topReason: 'Eligibility' },
  ];

  const currentData = regions.find(r => r.name === selectedRegion) || regions[0];

  return (
    <div className="bento-card bg-white p-8 lg:p-12 shadow-premium border-none relative overflow-hidden">
      <div className="grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-8">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-500/10 text-red-600 font-bold text-sm tracking-wide uppercase">
              <ShieldAlert size={16} /> Live Denial Heatmap
            </div>
            <h3 className="text-4xl font-black text-primary-navy tracking-tighter">
              Regional Denial <br />
              <span className="text-conversion-red italic">Hotspots.</span>
            </h3>
            <p className="text-muted-text text-lg">
              Visualizing real-time payer rejection trends across the United States.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            {regions.map((region) => (
              <button
                key={region.name}
                onClick={() => setSelectedRegion(region.name)}
                className={`p-6 rounded-2xl border-2 transition-all text-left space-y-2 ${
                  selectedRegion === region.name 
                    ? 'border-conversion-red bg-red-50 text-primary-navy shadow-lg' 
                    : 'border-gray-100 bg-soft-ice hover:border-gray-200'
                }`}
              >
                <p className="text-[10px] font-black uppercase tracking-widest opacity-60">{region.name}</p>
                <p className="text-2xl font-black">{region.rate}</p>
                <div className={`text-[10px] font-bold flex items-center gap-1 ${region.trend.startsWith('+') ? 'text-red-500' : 'text-emerald-500'}`}>
                  <TrendingUp size={12} className={region.trend.startsWith('-') ? 'rotate-180' : ''} /> {region.trend}
                </div>
              </button>
            ))}
          </div>
        </div>

        <div className="relative">
          <motion.div 
            key={selectedRegion}
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="p-8 rounded-[2.5rem] bg-primary-navy text-white space-y-8 shadow-2xl"
          >
            <div className="flex justify-between items-start">
              <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center">
                <Map className="text-teal-accent" size={24} />
              </div>
              <div className="text-right">
                <p className="text-[10px] font-black uppercase tracking-widest text-white/40">Active Alert</p>
                <p className="text-xl font-black text-conversion-red">{selectedRegion} Region</p>
              </div>
            </div>

            <div className="space-y-6">
              <div className="p-6 rounded-2xl bg-white/5 border border-white/10 space-y-4">
                <div className="flex items-center gap-3">
                  <AlertTriangle className="text-amber-500" size={20} />
                  <p className="font-bold text-sm">Primary Denial Catalyst</p>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-widest text-white/40">Top Payer</p>
                    <p className="text-lg font-black text-teal-accent">{currentData.topPayer}</p>
                  </div>
                  <div>
                    <p className="text-[10px] font-black uppercase tracking-widest text-white/40">Top Reason</p>
                    <p className="text-lg font-black">{currentData.topReason}</p>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 rounded-xl bg-conversion-red/20 border border-conversion-red/30">
                <Info size={20} className="text-conversion-red shrink-0" />
                <p className="text-xs font-medium leading-relaxed">
                  Forensic data suggests a <span className="font-black">12% increase</span> in {currentData.topReason} rejections for {currentData.topPayer} in the last 30 days.
                </p>
              </div>
            </div>

            <button className="w-full py-4 rounded-xl bg-white text-primary-navy font-black uppercase tracking-widest text-xs hover:bg-teal-accent hover:text-white transition-all">
              Download Regional Mitigation Guide
            </button>
          </motion.div>
          
          {/* Decorative Map Background (Simulated) */}
          <div className="absolute -z-10 top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full opacity-5 pointer-events-none">
            <svg viewBox="0 0 100 100" className="w-full h-full fill-primary-navy">
              <path d="M10,30 Q30,10 50,30 T90,30 T90,70 T50,90 T10,70 Z" />
            </svg>
          </div>
        </div>
      </div>
    </div>
  );
};

export default PayerDenialHeatmap;

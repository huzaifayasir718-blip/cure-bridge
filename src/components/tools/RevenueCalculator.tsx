import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Calculator as CalcIcon, TrendingDown, ArrowRight, DollarSign, Percent } from 'lucide-react';

const RevenueCalculator = () => {
  const [monthlyRevenue, setMonthlyRevenue] = useState(100000);
  const [denialRate, setDenialRate] = useState(12);

  const results = useMemo(() => {
    const annualRevenue = monthlyRevenue * 12;
    const annualLoss = annualRevenue * (denialRate / 100);
    const potentialRecovery = annualLoss * 0.85; // Assume 85% recovery rate
    const monthlyRecovery = potentialRecovery / 12;

    return {
      annualLoss,
      potentialRecovery,
      monthlyRecovery,
    };
  }, [monthlyRevenue, denialRate]);

  return (
    <div className="bento-card overflow-hidden">
      <div className="grid lg:grid-cols-2 gap-12">
        <div className="space-y-8">
          <div className="flex items-center gap-3 text-teal-accent">
            <CalcIcon size={24} />
            <span className="font-black uppercase tracking-widest text-sm">Revenue Leakage Calculator</span>
          </div>
          <h3 className="text-3xl font-bold text-primary-navy">See How Much You're <span className="text-conversion-red">Losing</span></h3>
          <p className="text-muted-text">Enter your practice's current metrics to estimate the hidden revenue trapped in your denial cycle.</p>
          
          <div className="space-y-6">
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <label className="font-bold text-primary-navy flex items-center gap-2">
                  <DollarSign size={16} /> Monthly Collections
                </label>
                <span className="text-teal-accent font-black">${monthlyRevenue.toLocaleString()}</span>
              </div>
              <input 
                type="range" 
                min="10000" 
                max="1000000" 
                step="10000"
                value={monthlyRevenue}
                onChange={(e) => setMonthlyRevenue(Number(e.target.value))}
                className="w-full h-2 bg-gray-100 rounded-lg appearance-none cursor-pointer accent-teal-accent"
              />
            </div>

            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <label className="font-bold text-primary-navy flex items-center gap-2">
                  <Percent size={16} /> Current Denial Rate
                </label>
                <span className="text-conversion-red font-black">{denialRate}%</span>
              </div>
              <input 
                type="range" 
                min="1" 
                max="30" 
                step="1"
                value={denialRate}
                onChange={(e) => setDenialRate(Number(e.target.value))}
                className="w-full h-2 bg-gray-100 rounded-lg appearance-none cursor-pointer accent-conversion-red"
              />
            </div>
          </div>

          <div className="p-6 bg-soft-ice rounded-2xl border border-teal-accent/10">
            <p className="text-sm text-muted-text italic">
              *This is an estimate based on industry averages. For a precise analysis, request a full forensic revenue audit.
            </p>
          </div>
        </div>

        <div className="bg-primary-navy rounded-3xl p-8 text-white flex flex-col justify-between relative overflow-hidden">
          <div className="relative z-10 space-y-8">
            <div className="space-y-2">
              <p className="text-xs font-bold opacity-60 uppercase tracking-widest">Estimated Annual Revenue Leakage</p>
              <motion.p 
                key={results.annualLoss}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-5xl font-black text-conversion-red"
              >
                ${results.annualLoss.toLocaleString()}
              </motion.p>
            </div>

            <div className="space-y-6 pt-8 border-t border-white/10">
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium opacity-70">Potential Recovery (Annual)</span>
                <span className="text-xl font-bold text-teal-accent">+${results.potentialRecovery.toLocaleString()}</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-sm font-medium opacity-70">Monthly Cash Flow Boost</span>
                <span className="text-xl font-bold text-teal-accent">+${results.monthlyRecovery.toLocaleString()}</span>
              </div>
            </div>

            <button className="w-full py-5 rounded-2xl bg-teal-accent text-white font-black text-lg hover:bg-teal-600 transition-all shadow-xl shadow-teal-500/20 flex items-center justify-center gap-3 group">
              Claim This Revenue <ArrowRight className="group-hover:translate-x-2 transition-transform" />
            </button>
          </div>

          {/* Abstract Background Element */}
          <div className="absolute -bottom-20 -right-20 w-64 h-64 bg-teal-accent/10 rounded-full blur-3xl" />
        </div>
      </div>
    </div>
  );
};

export default RevenueCalculator;

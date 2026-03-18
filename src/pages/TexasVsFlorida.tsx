import React from 'react';
import { motion } from 'framer-motion';
import { 
  TrendingUp, 
  ShieldCheck, 
  Zap, 
  ArrowRight, 
  CheckCircle2,
  BarChart3,
  Target,
  Users,
  Building2,
  Scale
} from 'lucide-react';
import { Link } from 'react-router-dom';
import RevenueCalculator from '../components/tools/RevenueCalculator';
import PayerRateComparison from '../components/tools/PayerRateComparison';
import LiveAuditQueue from '../components/ui/LiveAuditQueue';

const TexasVsFlorida = () => {
  return (
    <div className="pt-20">
      {/* Comparison Hero */}
      <section className="bg-primary-navy py-24 text-white relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-8"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-teal-accent/20 text-teal-accent font-bold text-sm tracking-wide uppercase">
                <Scale size={16} /> Market Comparison
              </div>
              <h1 className="text-6xl lg:text-8xl font-display font-black tracking-tighter leading-[0.85]">
                Texas vs. Florida: <br />
                <span className="text-teal-accent italic">The RCM Battle.</span>
              </h1>
              <p className="text-2xl text-white/60 leading-relaxed max-w-xl">
                Two massive markets. Two unique regulatory landscapes. One dominant RCM partner. See how we're optimizing revenue across the South.
              </p>
              <div className="flex flex-wrap gap-6">
                <Link to="/contact" className="bg-conversion-red text-white px-12 py-6 rounded-2xl font-black text-2xl hover:bg-red-600 transition-all shadow-2xl pulse-red">
                  Audit My Practice
                </Link>
              </div>
            </motion.div>
            
            <div className="relative">
              <div className="bento-card p-8 bg-white/5 border border-white/10 backdrop-blur-xl">
                <LiveAuditQueue />
              </div>
              <div className="absolute -top-10 -right-10 w-64 h-64 bg-teal-accent/20 blur-[100px] rounded-full" />
            </div>
          </div>
        </div>
      </section>

      {/* Market Stats Grid */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Texas Stats */}
            <div className="bento-card p-12 !bg-soft-ice dark:!bg-gray-800 border-none relative overflow-hidden group">
              <div className="relative z-10 space-y-8">
                <div className="flex justify-between items-center">
                  <h3 className="text-4xl font-black text-primary-navy">Texas Hub</h3>
                  <div className="px-4 py-1 rounded-full bg-primary-navy text-white text-xs font-black uppercase tracking-widest">#1 in TX</div>
                </div>
                <div className="grid grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <p className="text-[10px] font-black uppercase tracking-widest text-muted-text">Recovered</p>
                    <p className="text-4xl font-black text-teal-accent">$142M</p>
                  </div>
                  <div className="space-y-2">
                    <p className="text-[10px] font-black uppercase tracking-widest text-muted-text">Clean Claim Rate</p>
                    <p className="text-4xl font-black text-primary-navy">98.4%</p>
                  </div>
                </div>
                <ul className="space-y-4">
                  {['TDI Regulatory Mastery', 'Texas Prompt Pay Experts', 'TMHP Specialized Billing'].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 font-bold text-primary-navy/70">
                      <CheckCircle2 className="text-teal-accent" size={20} /> {item}
                    </li>
                  ))}
                </ul>
                <Link to="/regions/texas" className="btn-primary w-full text-center">Explore Texas Hub</Link>
              </div>
              <div className="absolute top-0 right-0 w-32 h-full bg-primary-navy/5 -skew-x-12 transform translate-x-1/2" />
            </div>

            {/* Florida Stats */}
            <div className="bento-card p-12 !bg-soft-ice dark:!bg-gray-800 border-none relative overflow-hidden group">
              <div className="relative z-10 space-y-8">
                <div className="flex justify-between items-center">
                  <h3 className="text-4xl font-black text-primary-navy">Florida Hub</h3>
                  <div className="px-4 py-1 rounded-full bg-teal-accent text-white text-xs font-black uppercase tracking-widest">#1 in FL</div>
                </div>
                <div className="grid grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <p className="text-[10px] font-black uppercase tracking-widest text-muted-text">Recovered</p>
                    <p className="text-4xl font-black text-teal-accent">$86M</p>
                  </div>
                  <div className="space-y-2">
                    <p className="text-[10px] font-black uppercase tracking-widest text-muted-text">Clean Claim Rate</p>
                    <p className="text-4xl font-black text-primary-navy">97.9%</p>
                  </div>
                </div>
                <ul className="space-y-4">
                  {['AHCA Compliance Experts', 'Florida Blue Optimization', 'Medicare Advantage Specialists'].map((item, i) => (
                    <li key={i} className="flex items-center gap-3 font-bold text-primary-navy/70">
                      <CheckCircle2 className="text-teal-accent" size={20} /> {item}
                    </li>
                  ))}
                </ul>
                <Link to="/regions/florida" className="btn-primary w-full text-center">Explore Florida Hub</Link>
              </div>
              <div className="absolute top-0 right-0 w-32 h-full bg-teal-accent/5 -skew-x-12 transform translate-x-1/2" />
            </div>
          </div>
        </div>
      </section>

      {/* Comparative Tools */}
      <section className="py-24 bg-soft-ice">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-5xl font-black text-primary-navy tracking-tight">Cross-Market <span className="text-teal-accent italic">Intelligence.</span></h2>
            <p className="text-xl text-muted-text">Compare your practice metrics against both Texas and Florida benchmarks.</p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-12">
            <div className="space-y-8">
              <div className="bento-card bg-white p-8 border-none shadow-premium">
                <h4 className="text-2xl font-bold text-primary-navy mb-6">Payer Rate Benchmarking</h4>
                <PayerRateComparison />
              </div>
            </div>
            <div className="space-y-8">
              <div className="bento-card bg-white p-8 border-none shadow-premium">
                <h4 className="text-2xl font-bold text-primary-navy mb-6">Revenue Leakage Analysis</h4>
                <RevenueCalculator />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-primary-navy text-white text-center relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <h2 className="text-5xl lg:text-7xl font-black mb-8 leading-tight">Dominating the South. <br />Optimizing Your Practice.</h2>
          <p className="text-xl text-white/60 mb-12 max-w-2xl mx-auto">Whether you're in the Lone Star State or the Sunshine State, Cure Bridge is your unfair advantage.</p>
          <Link to="/contact" className="bg-teal-accent text-white px-12 py-6 rounded-2xl font-black text-2xl hover:bg-white hover:text-primary-navy transition-all shadow-2xl pulse-teal">
            Start My Forensic Audit
          </Link>
        </div>
        <div className="absolute top-0 left-0 w-full h-full bg-white/5 skew-y-6 transform translate-y-1/2" />
      </section>
    </div>
  );
};

export default TexasVsFlorida;

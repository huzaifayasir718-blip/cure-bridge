import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Zap, Target, ArrowRight, Star, Users, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';
import NationalLeaderboard from '../components/tools/NationalLeaderboard';
import InstantContractAuditor from '../components/tools/InstantContractAuditor';
import PayerDenialHeatmap from '../components/tools/PayerDenialHeatmap';
import ROIReportGenerator from '../components/tools/ROIReportGenerator';

const GamificationHub = () => {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="bg-primary-navy py-24 text-white relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-teal-accent/20 text-teal-accent font-bold text-sm tracking-wide uppercase"
            >
              <Trophy size={16} /> Gamified Revenue Recovery
            </motion.div>
            <h1 className="text-6xl lg:text-9xl font-display font-black tracking-tighter leading-[0.85]">
              The Elite <br />
              <span className="text-teal-accent italic">Provider Network.</span>
            </h1>
            <p className="text-2xl text-white/60 leading-relaxed max-w-2xl mx-auto">
              Join the top 1% of independent practices reclaiming their revenue. Benchmark your performance, audit your contracts, and climb the national leaderboard.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-6 pt-8">
              <Link to="/contact" className="bg-conversion-red text-white px-12 py-6 rounded-2xl font-black text-2xl hover:bg-red-600 transition-all shadow-2xl pulse-red">
                Join The Network
              </Link>
            </div>
          </div>
        </div>
        
        {/* Abstract Background */}
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-teal-accent rounded-full blur-[160px] animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-conversion-red rounded-full blur-[160px] animate-pulse delay-1000" />
        </div>
      </section>

      {/* National Leaderboard Section */}
      <section className="py-24 bg-soft-ice">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-5xl font-black text-primary-navy tracking-tight">National Provider <span className="text-teal-accent italic">Leaderboard.</span></h2>
            <p className="text-xl text-muted-text">Real-time rankings of practices maximizing their revenue efficiency.</p>
          </div>
          <NationalLeaderboard />
        </div>
      </section>

      {/* Instant Auditor Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-3 gap-16 items-center mb-16">
            <div className="lg:col-span-1 space-y-6">
              <h2 className="text-4xl font-black text-primary-navy leading-tight">Instant Payer <br /><span className="text-teal-accent">Contract Feedback.</span></h2>
              <p className="text-lg text-muted-text">Don't wait for a quarterly report. Get immediate forensic feedback on your most critical CPT codes.</p>
              <div className="space-y-4">
                {[
                  'Real-time Market Benchmarking',
                  'Identify Underpaid CPT Codes',
                  'Actionable Variance Reports'
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 font-bold text-primary-navy">
                    <TrendingUp className="text-teal-accent" size={20} />
                    {item}
                  </div>
                ))}
              </div>
            </div>
            <div className="lg:col-span-2">
              <InstantContractAuditor />
            </div>
          </div>
        </div>
      </section>

      {/* Payer Denial Heatmap Section */}
      <section className="py-24 bg-soft-ice">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-5xl font-black text-primary-navy tracking-tight">Payer Denial <span className="text-conversion-red italic">Heatmap.</span></h2>
            <p className="text-xl text-muted-text">Identifying regional rejection trends before they impact your cash flow.</p>
          </div>
          <PayerDenialHeatmap />
        </div>
      </section>

      {/* ROI Report Generator Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <ROIReportGenerator />
        </div>
      </section>

      {/* Gamification Stats */}
      <section className="py-24 bg-primary-navy text-white">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { label: 'Total Recovered', value: '$842M+', icon: <TrendingUp className="text-teal-accent" /> },
              { label: 'Active Practices', value: '4,280', icon: <Users className="text-teal-accent" /> },
              { label: 'Avg. Recovery', value: '$124k', icon: <Star className="text-teal-accent" /> },
              { label: 'Market Accuracy', value: '99.9%', icon: <Target className="text-teal-accent" /> }
            ].map((stat, i) => (
              <div key={i} className="p-8 rounded-3xl bg-white/5 border border-white/10 text-center space-y-2">
                <div className="w-12 h-12 rounded-xl bg-white/5 flex items-center justify-center mx-auto mb-4">
                  {stat.icon}
                </div>
                <p className="text-4xl font-black">{stat.value}</p>
                <p className="text-xs font-black uppercase tracking-widest opacity-40">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-soft-ice text-center relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <h2 className="text-5xl lg:text-7xl font-black text-primary-navy mb-8 leading-tight">Ready to Climb <br />the Leaderboard?</h2>
          <p className="text-xl text-muted-text mb-12 max-w-2xl mx-auto">Join the elite network of providers who refuse to leave money on the table.</p>
          <Link to="/contact" className="bg-teal-accent text-white px-12 py-6 rounded-2xl font-black text-2xl hover:bg-primary-navy transition-all shadow-2xl pulse-teal">
            Start My Recovery Audit
          </Link>
        </div>
      </section>
    </div>
  );
};

export default GamificationHub;

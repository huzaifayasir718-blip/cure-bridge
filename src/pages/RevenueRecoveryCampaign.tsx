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
  FileText,
  Users
} from 'lucide-react';
import { Link } from 'react-router-dom';
import RevenueCalculator from '../components/tools/RevenueCalculator';
import PayerRateComparison from '../components/tools/PayerRateComparison';

const RevenueRecoveryCampaign = () => {
  return (
    <div className="pt-20">
      {/* Campaign Hero */}
      <section className="bg-primary-navy py-24 text-white relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-teal-accent/20 text-teal-accent font-bold text-sm tracking-wide uppercase"
            >
              <Zap size={16} /> 2024 Revenue Recovery Initiative
            </motion.div>
            <h1 className="text-6xl lg:text-9xl font-display font-black tracking-tighter leading-[0.85]">
              Stop Leaving <br />
              <span className="text-teal-accent italic">Money on the Table.</span>
            </h1>
            <p className="text-2xl text-white/60 leading-relaxed max-w-2xl mx-auto">
              Our 2024 initiative is helping independent practices recover an average of $124,000 in lost revenue within the first 90 days.
            </p>
            <div className="flex flex-col sm:flex-row justify-center gap-6 pt-8">
              <Link to="/contact" className="bg-conversion-red text-white px-12 py-6 rounded-2xl font-black text-2xl hover:bg-red-600 transition-all shadow-2xl pulse-red">
                Start My Recovery Audit
              </Link>
            </div>
          </div>
        </div>
        
        {/* Abstract Motion Background */}
        <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-teal-accent rounded-full blur-[160px] animate-pulse" />
          <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-conversion-red rounded-full blur-[160px] animate-pulse delay-1000" />
        </div>
      </section>

      {/* The "Why Now" Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-3 gap-12">
            {[
              {
                icon: <ShieldCheck size={32} />,
                title: 'Payer Rate Erosion',
                desc: 'Insurance companies are quietly reducing reimbursement rates. We identify and fight these erosions.'
              },
              {
                icon: <BarChart3 size={32} />,
                title: 'Coding Complexity',
                desc: '2024 coding updates are causing a 14% spike in denials. Our AI-driven audits catch these before they leak.'
              },
              {
                icon: <Target size={32} />,
                title: 'Forensic Recovery',
                desc: 'We look back 24 months to recover revenue from incorrectly processed claims that your current biller missed.'
              }
            ].map((item, i) => (
              <div key={i} className="bento-card p-10 !bg-soft-ice dark:!bg-gray-800 border-none hover-lift">
                <div className="text-teal-accent mb-6">{item.icon}</div>
                <h3 className="text-2xl font-bold text-primary-navy mb-4">{item.title}</h3>
                <p className="text-muted-text leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Tools Section */}
      <section className="py-24 bg-soft-ice">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16 space-y-4">
            <h2 className="text-5xl font-black text-primary-navy tracking-tight">Audit Your Practice <span className="text-teal-accent">Instantly.</span></h2>
            <p className="text-xl text-muted-text">Use our proprietary tools to see your potential recovery in real-time.</p>
          </div>
          
          <div className="space-y-24">
            <div className="bento-card p-0 bg-white border-none shadow-premium overflow-hidden">
              <div className="p-8 lg:p-12 border-b border-gray-100 bg-primary-navy text-white">
                <h3 className="text-3xl font-bold">1. Revenue Leakage Calculator</h3>
                <p className="opacity-60 mt-2">Estimate your total annual losses from denials and coding errors.</p>
              </div>
              <div className="p-8 lg:p-12">
                <RevenueCalculator />
              </div>
            </div>

            <div className="bento-card p-0 bg-white border-none shadow-premium overflow-hidden">
              <div className="p-8 lg:p-12 border-b border-gray-100 bg-teal-accent text-white">
                <h3 className="text-3xl font-bold">2. Payer Rate Benchmarking</h3>
                <p className="opacity-90 mt-2">Compare your contract rates against regional market averages.</p>
              </div>
              <div className="p-8 lg:p-12">
                <PayerRateComparison />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-primary-navy text-white text-center relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <h2 className="text-5xl lg:text-7xl font-black mb-8 leading-tight">Don't Wait for the <br />Next Denial Cycle.</h2>
          <p className="text-xl text-white/60 mb-12 max-w-2xl mx-auto">Our 2024 Revenue Recovery teams are currently accepting new practices. Secure your audit slot today.</p>
          <Link to="/contact" className="bg-teal-accent text-white px-12 py-6 rounded-2xl font-black text-2xl hover:bg-white hover:text-primary-navy transition-all shadow-2xl pulse-teal">
            Claim My Recovery Audit
          </Link>
        </div>
        <div className="absolute top-0 left-0 w-full h-full bg-white/5 skew-y-6 transform translate-y-1/2" />
      </section>
    </div>
  );
};

export default RevenueRecoveryCampaign;

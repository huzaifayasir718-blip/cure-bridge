import React from 'react';
import { motion } from 'framer-motion';
import { 
  ShieldCheck, 
  Zap, 
  TrendingUp, 
  Users, 
  Target, 
  Award, 
  CheckCircle2, 
  X,
  ArrowRight,
  Sparkles,
  BarChart3,
  Lock
} from 'lucide-react';
import { Link } from 'react-router-dom';

const WhyCureBridge = () => {
  const comparison = [
    {
      feature: 'Denial Management',
      old: 'Passive resubmission of claims.',
      new: 'Forensic root-cause analysis and prevention.'
    },
    {
      feature: 'Transparency',
      old: 'Monthly static PDF reports.',
      new: 'Real-time cloud-native KPI dashboards.'
    },
    {
      feature: 'Coding Accuracy',
      old: 'Generalist billing staff.',
      new: 'AAPC-certified specialty-specific coders.'
    },
    {
      feature: 'A/R Follow-up',
      old: 'Focus on high-dollar claims only.',
      new: 'Systematic follow-up on every single dollar.'
    },
    {
      feature: 'Pricing Model',
      old: 'Hidden fees and long-term contracts.',
      new: 'Performance-based, month-to-month.'
    }
  ];

  const pillars = [
    {
      icon: Target,
      title: 'Precision-First Culture',
      desc: 'We don\'t believe in "good enough." Every claim is scrubbed, every denial is analyzed, and every workflow is optimized for 100% accuracy.'
    },
    {
      icon: Zap,
      title: 'Technology-Driven',
      desc: 'We leverage proprietary AI to predict payer behavior, allowing us to stay ahead of changing regulations and payer policies.'
    },
    {
      icon: Users,
      title: 'Human-Centric Service',
      desc: 'Behind our tech is a team of experts who know your practice. You get a dedicated partner, not a call center.'
    }
  ];

  return (
    <div className="pt-20">
      {/* Hero Section - The Manifesto */}
      <section className="bg-primary-navy py-24 text-white relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-8"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-teal-accent/10 text-teal-accent font-bold text-sm tracking-wide uppercase">
                <Sparkles size={16} /> The RCM Revolution
              </div>
              <h1 className="text-6xl lg:text-8xl font-display font-black tracking-tighter leading-[0.9]">
                We're Not Just <br />
                <span className="text-teal-accent">Another Billing Company.</span>
              </h1>
              <p className="text-xl text-white/60 leading-relaxed max-w-2xl">
                Cure Bridge RCM was founded on a simple premise: The provider should always be the priority. We've re-engineered the revenue cycle to favor the practice, not the payer.
              </p>
            </motion.div>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-teal-accent rounded-full blur-[120px]" />
        </div>
      </section>

      {/* The Comparison Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-5xl font-black text-primary-navy">The Old Way vs. <span className="text-teal-accent">The Cure Bridge Way</span></h2>
            <p className="text-muted-text text-lg mt-4">The difference between surviving and thriving in today's healthcare economy.</p>
          </div>
          
          <div className="grid lg:grid-cols-2 gap-px bg-gray-100 rounded-[3rem] overflow-hidden border border-gray-100 shadow-xl">
            <div className="p-12 bg-white space-y-10">
              <h3 className="text-3xl font-bold text-red-500 flex items-center gap-3">
                <X size={32} /> The Traditional Model
              </h3>
              <div className="space-y-8">
                {comparison.map((item, i) => (
                  <div key={i} className="space-y-2">
                    <p className="text-xs font-black text-muted-text uppercase tracking-widest">{item.feature}</p>
                    <p className="text-lg text-primary-navy font-medium opacity-60">{item.old}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="p-12 bg-soft-ice space-y-10 relative">
              <div className="absolute top-8 right-8 px-4 py-1 bg-teal-accent text-white text-xs font-black rounded-full uppercase tracking-widest">Recommended</div>
              <h3 className="text-3xl font-bold text-teal-accent flex items-center gap-3">
                <CheckCircle2 size={32} /> The Cure Bridge Way
              </h3>
              <div className="space-y-8">
                {comparison.map((item, i) => (
                  <div key={i} className="space-y-2">
                    <p className="text-xs font-black text-teal-accent uppercase tracking-widest">{item.feature}</p>
                    <p className="text-lg text-primary-navy font-black">{item.new}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Three Pillars */}
      <section className="py-24 bg-soft-ice">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-12">
            {pillars.map((pillar, i) => (
              <div key={i} className="bento-card group">
                <div className="w-16 h-16 rounded-2xl bg-primary-navy text-white flex items-center justify-center mb-8 group-hover:bg-teal-accent transition-colors">
                  <pillar.icon size={32} />
                </div>
                <h3 className="text-2xl font-bold text-primary-navy mb-4">{pillar.title}</h3>
                <p className="text-muted-text leading-relaxed">{pillar.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The "Why" - Performance Stats */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-8">
              <h2 className="text-5xl font-black text-primary-navy leading-tight">Numbers That <br /><span className="text-teal-accent">Don't Lie.</span></h2>
              <p className="text-lg text-muted-text leading-relaxed">
                We don't just promise results; we deliver them. Our performance metrics are benchmarked against industry leaders to ensure we're always providing top-tier service.
              </p>
              <div className="grid grid-cols-2 gap-8">
                {[
                  { label: 'Clean Claim Rate', value: '98.4%' },
                  { label: 'Denial Resolution', value: '98.5%' },
                  { label: 'Days in A/R', value: '< 30' },
                  { label: 'Revenue Increase', value: '15%+' }
                ].map((stat, i) => (
                  <div key={i} className="space-y-2">
                    <p className="text-4xl font-black text-primary-navy">{stat.value}</p>
                    <p className="text-xs font-black text-muted-text uppercase tracking-widest">{stat.label}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="gradient-border p-1">
                <div className="bg-white rounded-[1.4rem] p-12 space-y-8">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 rounded-full bg-teal-accent/10 flex items-center justify-center text-teal-accent">
                      <Award size={32} />
                    </div>
                    <h4 className="text-2xl font-bold text-primary-navy">Our Commitment</h4>
                  </div>
                  <p className="text-xl text-muted-text leading-relaxed italic">
                    "We view ourselves as an extension of your practice. Your success is our success. That's why we operate on a performance-based model—we only win when you win."
                  </p>
                  <div className="pt-6 border-t border-gray-100 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <ShieldCheck className="text-teal-accent" size={20} />
                      <span className="text-sm font-bold text-primary-navy">100% Transparency</span>
                    </div>
                    <Link to="/about" className="text-teal-accent font-black uppercase tracking-widest text-xs hover:underline">
                      About Our Team
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-soft-ice">
        <div className="container mx-auto px-6 text-center">
          <div className="max-w-4xl mx-auto space-y-10">
            <h2 className="text-6xl lg:text-8xl font-display font-black text-primary-navy leading-[0.9] tracking-tighter">
              Ready for a <br />
              <span className="text-teal-accent">Better Way?</span>
            </h2>
            <p className="text-xl text-muted-text max-w-2xl mx-auto">
              Stop settling for "good enough" billing. Partner with a team that's committed to your practice's financial health.
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              <Link to="/contact" className="bg-conversion-red text-white px-12 py-6 rounded-2xl font-black text-xl hover:bg-red-600 transition-all shadow-xl">
                Book My Free Audit
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default WhyCureBridge;

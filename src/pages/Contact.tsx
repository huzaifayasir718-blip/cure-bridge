import React from 'react';
import { motion } from 'framer-motion';
import { InlineWidget } from 'react-calendly';
import { 
  CheckCircle2, 
  ShieldCheck,
  Sparkles,
  Lock,
  Award
} from 'lucide-react';

const Contact = () => {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="bg-soft-ice dark:bg-gray-900 py-24 relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10 text-center max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-teal-accent/10 text-teal-accent font-bold text-sm tracking-wide uppercase">
              <Sparkles size={16} /> Free Forensic Audit
            </div>
            <h1 className="text-6xl lg:text-[7.5rem] font-display font-black text-primary-navy dark:text-white tracking-tighter leading-[0.9]">
              Schedule Your <br />
              <span className="text-teal-accent">Revenue Audit.</span>
            </h1>
            <p className="text-2xl text-primary-navy/80 dark:text-gray-300 leading-relaxed max-w-3xl mx-auto">
              Book a time below to secure your spot for a free, forensic revenue leakage audit ($1,497 value).
            </p>
          </motion.div>
        </div>
      </section>

      {/* Calendly Section */}
      <section className="py-24 bg-white dark:bg-gray-800">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto">
            <div className="grid lg:grid-cols-3 gap-12">
              {/* Left Side: Trust Signals */}
              <div className="lg:col-span-1 space-y-12">
                <div className="space-y-6">
                  <h3 className="text-xl font-bold text-primary-navy dark:text-white">Why Audit?</h3>
                  <div className="space-y-4">
                    {[
                      'Identify 100% of hidden denials',
                      'Benchmark your payer rates',
                      'Detect coding gaps in 24 hours',
                      'Zero-obligation consultation'
                    ].map((item, i) => (
                      <div key={i} className="flex items-center gap-3 text-sm font-bold text-primary-navy dark:text-gray-300">
                        <CheckCircle2 className="text-teal-accent" size={18} />
                        {item}
                      </div>
                    ))}
                  </div>
                </div>

                <div className="p-8 rounded-3xl bg-soft-ice dark:bg-gray-700 border border-gray-100 dark:border-gray-600 space-y-6">
                  <div className="flex -space-x-2">
                    {[1, 2, 3].map(i => (
                      <img key={i} src={`https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=100&h=100`} className="w-10 h-10 rounded-full border-2 border-white dark:border-gray-700 object-cover" alt="Doctor" />
                    ))}
                  </div>
                  <p className="text-xs font-bold text-muted-text dark:text-gray-300 leading-relaxed italic">
                    "The audit alone saved us $42k in unclaimed cardiology codes. Best 30 seconds I ever spent."
                  </p>
                  <p className="text-[10px] font-black uppercase tracking-widest text-primary-navy dark:text-white">— Dr. Michael R.</p>
                </div>
              </div>

              {/* Right Side: Calendly Embed */}
              <div className="lg:col-span-2">
                <div className="bento-card p-2 shadow-premium border-teal-accent/20 min-h-[700px]">
                  <InlineWidget 
                    url="https://calendly.com/curebridge" 
                    styles={{ height: '700px', width: '100%' }}
                    pageSettings={{
                      backgroundColor: 'ffffff',
                      hideEventTypeDetails: false,
                      hideLandingPageDetails: false,
                      primaryColor: '0D99A8',
                      textColor: '0A2A49'
                    }}
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Badges Section */}
      <section className="py-24 bg-soft-ice dark:bg-gray-900">
        <div className="container mx-auto px-6">
          <div className="flex flex-wrap justify-center items-center gap-12 opacity-50">
            <div className="flex items-center gap-2 font-black text-primary-navy dark:text-white tracking-tighter text-xl">
              <ShieldCheck size={24} className="text-teal-accent" /> HIPAA COMPLIANT
            </div>
            <div className="flex items-center gap-2 font-black text-primary-navy dark:text-white tracking-tighter text-xl">
              <Lock size={24} className="text-teal-accent" /> SOC2 TYPE II
            </div>
            <div className="flex items-center gap-2 font-black text-primary-navy dark:text-white tracking-tighter text-xl">
              <Award size={24} className="text-teal-accent" /> AAPC CERTIFIED
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;

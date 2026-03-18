import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  CheckCircle2, 
  ArrowRight, 
  Zap, 
  ShieldCheck, 
  TrendingUp, 
  Clock,
  BarChart3,
  Users
} from 'lucide-react';

const SpecialtyDetail = () => {
  const { id } = useParams();
  
  // Capitalize ID for display
  const specialtyName = id ? id.charAt(0).toUpperCase() + id.slice(1).replace(/-/g, ' ') : 'Specialty';

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="bg-primary-navy py-24 text-white relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-8"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-teal-accent/20 text-teal-accent font-bold text-sm tracking-wide uppercase">
                Specialized RCM Solutions
              </div>
              <h1 className="text-6xl lg:text-8xl font-display font-black tracking-tighter leading-[0.9]">
                Expert RCM for <br />
                <span className="text-teal-accent">{specialtyName}.</span>
              </h1>
              <p className="text-xl text-white/60 leading-relaxed max-w-2xl">
                Our forensic billing teams are specialized in {specialtyName} coding and compliance. We guarantee a 98% net collection rate or you don't pay.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/contact" className="bg-conversion-red text-white px-10 py-5 rounded-2xl font-black text-xl hover:bg-red-600 transition-all shadow-xl pulse-red">
                  Get {specialtyName} Audit
                </Link>
              </div>
            </motion.div>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-teal-accent rounded-full blur-[120px]" />
        </div>
      </section>

      {/* Problem/Solution Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-8">
              <h2 className="text-4xl font-black text-primary-navy">The {specialtyName} <span className="text-teal-accent">Challenge.</span></h2>
              <p className="text-lg text-muted-text leading-relaxed">
                {specialtyName} practices face unique billing complexities, from specific modifiers to complex documentation requirements. Generalist billing companies often miss up to 15% of your potential revenue due to coding gaps.
              </p>
              <div className="space-y-4">
                {[
                  `Specialized ${specialtyName} coding expertise`,
                  'Real-time denial management',
                  'Payer-specific contract negotiation',
                  'Dedicated account management'
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 text-lg font-bold text-primary-navy">
                    <CheckCircle2 className="text-teal-accent" size={24} />
                    {item}
                  </div>
                ))}
              </div>
            </div>
            <div className="bento-card p-12 !bg-soft-ice dark:!bg-gray-800 border-none">
              <div className="space-y-8">
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-white text-teal-accent flex items-center justify-center shadow-sm">
                    <TrendingUp size={24} />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-primary-navy">Average Increase</h4>
                    <p className="text-3xl font-black text-teal-accent">+22% Revenue</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="w-12 h-12 rounded-2xl bg-white text-conversion-red flex items-center justify-center shadow-sm">
                    <Zap size={24} />
                  </div>
                  <div>
                    <h4 className="text-xl font-bold text-primary-navy">Denial Reduction</h4>
                    <p className="text-3xl font-black text-conversion-red">-45% Denials</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Lead Magnet Section */}
      <section className="py-24 bg-primary-navy text-white">
        <div className="container mx-auto px-6 text-center max-w-4xl">
          <h2 className="text-4xl lg:text-6xl font-black mb-8">Download the 2024 <span className="text-teal-accent">{specialtyName}</span> Payer Guide.</h2>
          <p className="text-xl text-white/60 mb-12">
            Learn the secrets to maximizing reimbursement for {specialtyName} in the current fiscal year.
          </p>
          <Link to="/contact" className="bg-white text-primary-navy px-10 py-5 rounded-2xl font-black text-xl hover:bg-teal-accent hover:text-white transition-all shadow-2xl">
            Download Free Guide
          </Link>
        </div>
      </section>
    </div>
  );
};

export default SpecialtyDetail;

import React from 'react';
import { motion } from 'framer-motion';
import { 
  ShieldCheck, 
  Zap, 
  FileCheck, 
  Users, 
  Clock, 
  ArrowRight,
  CheckCircle2,
  AlertCircle,
  Award
} from 'lucide-react';
import { Link } from 'react-router-dom';

const Credentialing = () => {
  const steps = [
    {
      title: 'Data Collection',
      desc: 'We gather all necessary provider documentation, including licenses, certifications, and insurance history.'
    },
    {
      title: 'Primary Source Verification',
      desc: 'Our team verifies all credentials directly with the source to ensure 100% compliance and accuracy.'
    },
    {
      title: 'Payer Application',
      desc: 'We handle the submission of all applications and follow up aggressively with payers to ensure timely enrollment.'
    },
    {
      title: 'Ongoing Maintenance',
      desc: 'We track expiration dates and handle re-credentialing automatically so you never miss a deadline.'
    }
  ];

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
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-teal-accent/10 text-teal-accent font-bold text-sm tracking-wide uppercase">
                <ShieldCheck size={16} /> Payer Enrollment Experts
              </div>
              <h1 className="text-6xl lg:text-8xl font-display font-black tracking-tighter leading-[0.9]">
                Zero-Stress <br />
                <span className="text-teal-accent">Credentialing.</span>
              </h1>
              <p className="text-xl text-white/60 leading-relaxed max-w-2xl">
                Stop fighting with payer portals. Our dedicated credentialing team handles the entire enrollment process, ensuring your providers are in-network and ready to bill faster.
              </p>
            </motion.div>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-teal-accent rounded-full blur-[120px]" />
        </div>
      </section>

      {/* The Problem Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-8">
              <h2 className="text-5xl font-black text-primary-navy leading-tight">The Bottleneck <br /><span className="text-red-500">of Practice Growth.</span></h2>
              <p className="text-lg text-muted-text leading-relaxed">
                Credentialing is often the single biggest delay in practice expansion. Every day a provider isn't enrolled is a day of lost revenue. Traditional firms take 120+ days. We aim for 60-90.
              </p>
              <div className="p-8 rounded-3xl bg-red-50 border-l-4 border-red-500 space-y-4">
                <div className="flex gap-4">
                  <AlertCircle className="text-red-500 shrink-0" size={24} />
                  <div>
                    <p className="font-bold text-red-900">The Cost of Delay</p>
                    <p className="text-sm text-red-800">A solo practitioner can lose $2,000+ per day while waiting for payer enrollment. Don't let paperwork stall your growth.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-6">
              {[
                { label: 'Avg. Enrollment Time', value: '45-90 Days' },
                { label: 'Success Rate', value: '100%' },
                { label: 'Payers Managed', value: '3,000+' },
                { label: 'Provider Satisfaction', value: '99%' }
              ].map((stat, i) => (
                <div key={i} className="bento-card text-center">
                  <p className="text-3xl font-black text-primary-navy">{stat.value}</p>
                  <p className="text-xs font-black text-muted-text uppercase tracking-widest mt-2">{stat.label}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Our Process */}
      <section className="py-24 bg-soft-ice">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-5xl font-black text-primary-navy">Our <span className="text-teal-accent">White-Glove</span> Process</h2>
            <p className="text-muted-text text-lg mt-4">We handle the complexity so you can focus on patient care.</p>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            {steps.map((step, i) => (
              <div key={i} className="relative">
                <div className="bento-card bg-white h-full group hover:border-teal-accent transition-all">
                  <div className="text-4xl font-black text-teal-accent/20 mb-6 group-hover:text-teal-accent transition-colors">0{i + 1}</div>
                  <h3 className="text-xl font-bold text-primary-navy mb-4">{step.title}</h3>
                  <p className="text-sm text-muted-text leading-relaxed">{step.desc}</p>
                </div>
                {i < steps.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 -translate-y-1/2 z-10">
                    <ArrowRight className="text-teal-accent/30" size={24} />
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us for Credentialing */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="relative">
              <div className="aspect-square rounded-[3rem] overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&q=80&w=1000" 
                  alt="Legal Documents" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-10 -right-10 glass-card p-10 rounded-3xl border-white/20 hidden lg:block">
                <div className="flex items-center gap-4">
                  <div className="w-16 h-16 rounded-full bg-teal-accent/10 flex items-center justify-center text-teal-accent">
                    <Award size={32} />
                  </div>
                  <div>
                    <p className="text-2xl font-black text-primary-navy">CAQH</p>
                    <p className="text-xs font-black text-muted-text uppercase tracking-widest">Certified Experts</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="space-y-8">
              <h2 className="text-5xl font-black text-primary-navy leading-tight">Beyond Just <br /><span className="text-teal-accent">Applications.</span></h2>
              <p className="text-lg text-muted-text leading-relaxed">
                We don't just fill out forms. We provide strategic enrollment management. We identify the highest-value payers for your specialty and ensure you're enrolled in the plans that drive the most revenue.
              </p>
              <div className="space-y-4">
                {[
                  'CAQH Profile Management & Attestation',
                  'Medicare & Medicaid Enrollment (PECOS)',
                  'Hospital Privileging Assistance',
                  'NPI Registration (Type I & II)',
                  'ERA/EFT Setup for Faster Payments'
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 font-bold text-primary-navy">
                    <CheckCircle2 className="text-teal-accent" size={20} />
                    {item}
                  </div>
                ))}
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
              Ready to <br />
              <span className="text-teal-accent">Get Enrolled?</span>
            </h2>
            <p className="text-xl text-muted-text max-w-2xl mx-auto">
              Stop letting credentialing stall your practice's growth. Partner with the experts and get in-network faster.
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              <Link to="/contact" className="bg-conversion-red text-white px-12 py-6 rounded-2xl font-black text-xl hover:bg-red-600 transition-all shadow-xl">
                Start My Enrollment
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Credentialing;

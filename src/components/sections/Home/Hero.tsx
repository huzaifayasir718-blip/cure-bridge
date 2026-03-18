import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ArrowRight, PlayCircle, Award, ShieldCheck, Sparkles, TrendingUp, Activity } from 'lucide-react';
import { Link } from 'react-router-dom';
import ComplianceNote from '../../ui/ComplianceNote';
import LiveAuditQueue from '../../ui/LiveAuditQueue';

const SLIDE_IMAGES = [
  {
    url: 'https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=2000',
    caption: 'Forensic Revenue Recovery'
  },
  {
    url: 'https://images.unsplash.com/photo-1551076805-e1869033e561?auto=format&fit=crop&q=80&w=2000',
    caption: 'Specialty-Certified Coding'
  },
  {
    url: 'https://images.unsplash.com/photo-1504868584819-f8e905b6fc79?auto=format&fit=crop&q=80&w=2000',
    caption: 'Data-Driven RCM Intelligence'
  },
  {
    url: 'https://images.unsplash.com/photo-1581056771107-24ca5f033842?auto=format&fit=crop&q=80&w=2000',
    caption: 'Independent Practice Empowerment'
  }
];

const Hero = () => {
  const [currentSlide, setCurrentSlide] = useState(0);
  const prefersReducedMotion = useReducedMotion();

  useEffect(() => {
    if (prefersReducedMotion) return;
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % SLIDE_IMAGES.length);
    }, 6000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative pt-20 pb-32 lg:pt-32 lg:pb-48 overflow-hidden min-h-[800px] flex items-center">
      {/* Background Slider */}
      <div className="absolute inset-0 z-0">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide}
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 1.1 }}
            animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            transition={prefersReducedMotion ? { duration: 0.5 } : { duration: 1.5, ease: "easeInOut" }}
            className="absolute inset-0"
          >
            <div 
              className="absolute inset-0 bg-cover bg-center bg-no-repeat"
              style={{ backgroundImage: `url(${SLIDE_IMAGES[currentSlide].url})` }}
            />
            {/* Overlays */}
            <div className="absolute inset-0 bg-gradient-to-r from-soft-ice via-soft-ice/90 to-soft-ice/60" />
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-soft-ice/40" />
          </motion.div>
        </AnimatePresence>
      </div>

      <div className="container mx-auto px-6 relative z-10">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-8"
          >
            <div className="inline-flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-navy text-white font-bold text-sm tracking-wide uppercase shadow-lg">
                <Award size={16} className="text-teal-accent" /> Premium RCM Partner for Independent Practices
              </div>
              <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-teal-accent/10 border border-teal-accent/20 text-teal-accent font-black text-[10px] tracking-[0.2em] uppercase">
                <Activity size={12} /> Authority Engine™
              </div>
            </div>
            <h1 className="text-6xl lg:text-[7.5rem] font-display font-black leading-[1.05] text-primary-navy dark:text-white tracking-tight text-balance">
              Recover Every <span className="text-teal-accent italic font-medium">Dollar</span> <br />
              Your Practice Has Earned.
            </h1>
            <p className="text-2xl text-primary-navy/80 dark:text-gray-300 max-w-2xl leading-relaxed text-balance font-medium">
              Stop letting payer denials and coding gaps leak your revenue. We deliver a disciplined, <span className="text-primary-navy dark:text-white font-black">98% net collection rate</span> through specialty-certified coding and aggressive follow-up.
            </p>
            <div className="flex flex-col space-y-4">
              <div className="flex flex-wrap gap-4 pt-4">
                <Link to="/contact" className="bg-conversion-red text-white px-10 py-5 rounded-2xl font-black text-xl hover:bg-red-600 transition-all shadow-[0_20px_50px_rgba(235,61,61,0.2)] flex items-center gap-3 group">
                  Request Free Revenue Audit <ArrowRight className="group-hover:translate-x-2 transition-transform" />
                </Link>
                <button className="bg-white/80 backdrop-blur-md text-primary-navy border-2 border-primary-navy/10 px-10 py-5 rounded-2xl font-black text-xl hover:bg-primary-navy hover:text-white transition-all flex items-center gap-3 shadow-xl">
                  <PlayCircle size={24} /> Watch Workflow Demo
                </button>
              </div>
              <ComplianceNote />
            </div>
            
            <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6 pt-8 border-t border-gray-200/50">
              <div className="flex -space-x-3">
                {[
                  "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=100&auto=format&fit=crop",
                  "https://images.unsplash.com/photo-1594824436951-7f1267da428f?q=80&w=100&auto=format&fit=crop",
                  "https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=100&auto=format&fit=crop",
                  "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=100&auto=format&fit=crop",
                  "https://images.unsplash.com/photo-1537368910025-700350fe46c7?q=80&w=100&auto=format&fit=crop"
                ].map((imgUrl, i) => (
                  <div key={i} className="w-12 h-12 rounded-full border-4 border-white bg-gray-200 overflow-hidden shadow-sm">
                    <img src={imgUrl} alt="Doctor" referrerPolicy="no-referrer" className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
              <div className="space-y-1">
                <div className="flex items-center gap-1 text-yellow-500">
                  {[1, 2, 3, 4, 5].map(i => <Sparkles key={i} size={14} fill="currentColor" />)}
                </div>
                <p className="text-sm font-bold text-primary-navy">
                  "Recovered $240k in 60 days" — <span className="text-teal-accent">Dr. Sarah J.</span>
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="relative z-10 rounded-[3rem] overflow-hidden shadow-premium border-[12px] border-white bg-white" style={{ animation: 'float 8s ease-in-out infinite' }}>
              <img 
                src="https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&q=80&w=1200" 
                alt="Medical Billing Professional Dashboard" 
                className="w-full h-auto"
                referrerPolicy="no-referrer"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-primary-navy/40 to-transparent pointer-events-none" />
            </div>
            
            {/* Floating Trust Badge */}
            <div className="absolute -top-12 -left-12 w-48 h-48 bg-white rounded-full shadow-2xl flex flex-col items-center justify-center p-6 text-center border-8 border-soft-ice z-20 rotate-[-12deg]">
              <ShieldCheck size={40} className="text-teal-accent mb-2" />
              <p className="text-[10px] font-black uppercase tracking-widest text-primary-navy">HIPAA Compliant</p>
              <p className="text-xs font-bold text-muted-text">Bank-Grade Security</p>
            </div>

            {/* Floating Live Audit Queue Card */}
            <motion.div 
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.5 }}
              className="absolute -bottom-20 -right-4 lg:-right-20 w-80 lg:w-96 bg-primary-navy p-6 rounded-[2.5rem] z-30 shadow-premium border border-white/10 backdrop-blur-xl"
            >
              <LiveAuditQueue />
            </motion.div>

            {/* Floating Performance Card */}
            <div className="absolute top-1/2 -left-16 transform -translate-y-1/2 glass-card p-6 rounded-[2rem] z-20 shadow-premium max-w-[180px] backdrop-blur-md border border-white/20">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-emerald-500/10 text-emerald-500 flex items-center justify-center">
                    <TrendingUp size={16} />
                  </div>
                  <span className="text-xs font-black text-primary-navy">Live Performance</span>
                </div>
                <div className="space-y-1">
                  <p className="text-2xl font-black text-primary-navy">99.2%</p>
                  <p className="text-[10px] font-bold text-muted-text uppercase tracking-widest">Clean Claim Rate</p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
      
      {/* Slider Indicators */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex gap-3 z-20">
        {SLIDE_IMAGES.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentSlide(index)}
            className={`h-1.5 transition-all duration-500 rounded-full ${
              currentSlide === index ? 'w-12 bg-teal-accent' : 'w-3 bg-primary-navy/20'
            }`}
          />
        ))}
      </div>
    </section>
  );
};

export default Hero;

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Download, ShieldAlert, ArrowRight } from 'lucide-react';

const ExitIntentPopup = () => {
  const [isVisible, setIsVisible] = useState(false);
  const [hasShown, setHasShown] = useState(false);

  useEffect(() => {
    const handleMouseLeave = (e: MouseEvent) => {
      if (e.clientY <= 0 && !hasShown) {
        setIsVisible(true);
        setHasShown(true);
      }
    };

    document.addEventListener('mouseleave', handleMouseLeave);
    return () => document.removeEventListener('mouseleave', handleMouseLeave);
  }, [hasShown]);

  if (!isVisible) return null;

  return (
    <AnimatePresence>
      {isVisible && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsVisible(false)}
            className="absolute inset-0 bg-primary-navy/80 backdrop-blur-sm"
          />
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="relative w-full max-w-2xl bg-white rounded-[3rem] overflow-hidden shadow-2xl"
          >
            <button 
              onClick={() => setIsVisible(false)}
              className="absolute top-6 right-6 text-muted-text hover:text-primary-navy transition-colors z-10"
            >
              <X size={24} />
            </button>

            <div className="grid md:grid-cols-2">
              <div className="bg-soft-ice p-12 flex flex-col justify-center space-y-6">
                <div className="w-16 h-16 rounded-2xl bg-teal-accent/10 text-teal-accent flex items-center justify-center">
                  <ShieldAlert size={32} />
                </div>
                <h3 className="text-3xl font-black text-primary-navy leading-tight">
                  Wait! Don't Leave <br />
                  <span className="text-teal-accent">Money On The Table.</span>
                </h3>
                <p className="text-muted-text leading-relaxed">
                  Download our <strong>"2024 Revenue Leakage Checklist"</strong> and find the hidden gaps in your billing cycle in under 10 minutes.
                </p>
              </div>
              <div className="p-12 flex flex-col justify-center space-y-8">
                <div className="space-y-4">
                  <div className="flex items-center gap-3 text-sm font-bold text-primary-navy">
                    <div className="w-2 h-2 bg-teal-accent rounded-full" />
                    Find 5-15% in hidden revenue
                  </div>
                  <div className="flex items-center gap-3 text-sm font-bold text-primary-navy">
                    <div className="w-2 h-2 bg-teal-accent rounded-full" />
                    Identify top 3 denial causes
                  </div>
                  <div className="flex items-center gap-3 text-sm font-bold text-primary-navy">
                    <div className="w-2 h-2 bg-teal-accent rounded-full" />
                    Payer contract benchmark guide
                  </div>
                </div>

                <form className="space-y-4">
                  <input 
                    type="email" 
                    placeholder="Enter your work email"
                    className="w-full px-6 py-4 rounded-xl bg-soft-ice border-transparent focus:border-teal-accent focus:bg-white outline-none transition-all"
                  />
                  <button className="w-full py-4 rounded-xl bg-conversion-red text-white font-black uppercase tracking-widest text-sm hover:bg-red-600 transition-all shadow-xl shadow-red-500/20 flex items-center justify-center gap-2">
                    Send Me The Guide <Download size={18} />
                  </button>
                </form>
                
                <p className="text-[10px] text-center text-muted-text uppercase font-black tracking-widest">
                  Join 500+ Practices Optimizing Today
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default ExitIntentPopup;

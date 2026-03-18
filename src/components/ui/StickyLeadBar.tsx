import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sparkles, ArrowRight, X } from 'lucide-react';
import { Link } from 'react-router-dom';

const StickyLeadBar = () => {
  const [isVisible, setIsVisible] = useState(true);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 100);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  if (!isVisible) return null;

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ y: -100 }}
          animate={{ y: 0 }}
          exit={{ y: -100 }}
          className={`fixed top-0 left-0 w-full z-[60] transition-all duration-300 ${
            scrolled ? 'translate-y-0' : '-translate-y-full'
          }`}
        >
          <div className="bg-teal-accent text-white py-3 px-6 shadow-2xl">
            <div className="container mx-auto flex flex-col sm:flex-row items-center justify-center gap-4 text-center sm:text-left">
              <div className="flex items-center gap-2">
                <div className="bg-white/20 p-1 rounded-md">
                  <Sparkles size={16} className="text-white" />
                </div>
                <p className="text-sm font-black uppercase tracking-widest">
                  Limited Time: <span className="text-primary-navy">Free Revenue Leakage Audit</span> (Value $1,497)
                </p>
              </div>
              <div className="flex items-center gap-4">
                <Link 
                  to="/contact" 
                  className="bg-primary-navy text-white px-6 py-1.5 rounded-full text-xs font-black uppercase tracking-widest hover:bg-white hover:text-primary-navy transition-all flex items-center gap-2"
                >
                  Claim My Audit <ArrowRight size={14} />
                </Link>
                <button 
                  onClick={() => setIsVisible(false)}
                  className="text-white/60 hover:text-white transition-colors"
                >
                  <X size={18} />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default StickyLeadBar;

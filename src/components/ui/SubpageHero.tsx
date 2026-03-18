import React from 'react';
import { motion } from 'framer-motion';

interface SubpageHeroProps {
  title: string;
  subtitle: string;
  eyebrow?: string;
  theme?: 'navy' | 'white' | 'teal';
}

const SubpageHero: React.FC<SubpageHeroProps> = ({ title, subtitle, eyebrow, theme = 'navy' }) => {
  const isNavy = theme === 'navy';
  const isTeal = theme === 'teal';

  return (
    <section className={`relative pt-24 pb-32 overflow-hidden ${
      isNavy ? 'bg-primary-navy text-white' : 
      isTeal ? 'bg-teal-accent text-white' : 
      'bg-soft-ice text-primary-navy'
    }`}>
      <div className="container mx-auto px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl"
        >
          {eyebrow && (
            <span className={`inline-block mb-4 font-black uppercase tracking-[0.3em] text-sm ${
              isNavy || isTeal ? 'text-teal-accent' : 'text-teal-accent'
            }`}>
              {eyebrow}
            </span>
          )}
          <h1 className="text-5xl lg:text-7xl font-display font-black leading-tight mb-8">
            {title}
          </h1>
          <p className={`text-xl lg:text-2xl leading-relaxed max-w-2xl ${
            isNavy || isTeal ? 'text-white/70' : 'text-muted-text'
          }`}>
            {subtitle}
          </p>
        </motion.div>
      </div>
      
      {/* Background Accents */}
      <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
        <div className={`absolute top-0 right-0 w-[600px] h-[600px] rounded-full blur-[120px] ${
          isNavy ? 'bg-teal-accent' : isTeal ? 'bg-primary-navy' : 'bg-teal-accent'
        }`} />
      </div>
    </section>
  );
};

export default SubpageHero;

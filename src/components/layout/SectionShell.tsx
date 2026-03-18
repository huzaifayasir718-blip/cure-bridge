import React from 'react';
import { motion } from 'framer-motion';

interface SectionShellProps {
  children: React.ReactNode;
  id?: string;
  className?: string;
  theme?: 'white' | 'soft-ice' | 'navy' | 'conversion-red';
  animate?: boolean;
}

const SectionShell: React.FC<SectionShellProps> = ({ 
  children, 
  id, 
  className = '', 
  theme = 'white',
  animate = true 
}) => {
  const themeClasses = {
    'white': 'bg-white dark:bg-gray-900 text-primary-navy dark:text-white border-y border-gray-100 dark:border-gray-800',
    'soft-ice': 'bg-slate-50 dark:bg-gray-800 text-primary-navy dark:text-white border-y border-gray-200 dark:border-gray-700',
    'navy': 'bg-primary-navy text-white',
    'conversion-red': 'bg-conversion-red text-white'
  };

  const content = (
    <div className={`py-24 lg:py-32 ${themeClasses[theme]} ${className}`} id={id}>
      <div className="container mx-auto px-6">
        {children}
      </div>
    </div>
  );

  if (!animate) return content;

  return (
    <motion.section
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] }}
      aria-labelledby={id ? `${id}-heading` : undefined}
    >
      {content}
    </motion.section>
  );
};

export default SectionShell;

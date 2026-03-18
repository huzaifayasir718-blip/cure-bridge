import React from 'react';
import { LucideIcon, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

interface SpecialtyCardProps {
  title: string;
  icon: LucideIcon;
  denialInsight: string;
  link: string;
}

const SpecialtyCard: React.FC<SpecialtyCardProps> = ({ title, icon: Icon, denialInsight, link }) => {
  return (
    <Link 
      to={link}
      className="group relative p-8 bg-white border border-primary-navy/5 rounded-2xl hover:shadow-2xl hover:shadow-primary-navy/10 transition-all duration-500 overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-32 h-32 bg-teal-accent/5 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-700" />
      
      <div className="relative z-10">
        <div className="w-12 h-12 bg-primary-navy/5 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary-navy group-hover:text-white transition-colors duration-500">
          <Icon className="w-6 h-6" />
        </div>
        
        <h3 className="text-xl font-bold text-primary-navy mb-3">{title}</h3>
        
        <div className="mb-6">
          <p className="text-xs font-bold text-teal-accent uppercase tracking-widest mb-2">Common Denial Risk</p>
          <p className="text-base text-primary-navy/80 dark:text-gray-300 italic leading-relaxed">"{denialInsight}"</p>
        </div>
        
        <div className="flex items-center gap-2 text-base font-bold text-primary-navy dark:text-white group-hover:gap-4 transition-all">
          <span>Explore Forensic Unit</span>
          <ArrowRight className="w-5 h-5 text-teal-accent" />
        </div>
      </div>
    </Link>
  );
};

export default SpecialtyCard;

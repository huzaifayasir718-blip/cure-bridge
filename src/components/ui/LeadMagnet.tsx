import React from 'react';
import { motion } from 'framer-motion';
import { Download, ArrowRight, ShieldCheck, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';

interface LeadMagnetProps {
  title: string;
  description: string;
  buttonText?: string;
  image?: string;
  type?: 'guide' | 'checklist' | 'report';
}

const LeadMagnet: React.FC<LeadMagnetProps> = ({ 
  title, 
  description, 
  buttonText = "Download Free Guide", 
  image = "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=600&auto=format&fit=crop",
  type = 'guide'
}) => {
  return (
    <div className="bento-card p-8 lg:p-12 !bg-primary-navy text-white border-none shadow-2xl overflow-hidden relative group">
      <div className="grid lg:grid-cols-2 gap-12 items-center relative z-10">
        <div className="space-y-6">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-teal-accent/20 text-teal-accent font-bold text-[10px] tracking-widest uppercase">
            {type === 'guide' && <Download size={12} />}
            {type === 'checklist' && <ShieldCheck size={12} />}
            {type === 'report' && <Zap size={12} />}
            Free {type}
          </div>
          <h3 className="text-3xl lg:text-4xl font-black leading-tight tracking-tighter">
            {title}
          </h3>
          <p className="text-white/60 leading-relaxed">
            {description}
          </p>
          <div className="flex flex-wrap gap-4 pt-4">
            <Link to="/contact" className="bg-teal-accent text-white px-8 py-4 rounded-xl font-black uppercase tracking-widest text-xs hover:bg-white hover:text-primary-navy transition-all flex items-center gap-2 pulse-teal">
              {buttonText} <ArrowRight size={16} />
            </Link>
          </div>
        </div>
        <div className="relative">
          <div className="rounded-2xl overflow-hidden shadow-2xl group-hover:scale-105 transition-transform duration-700">
            <img src={image} alt={title} className="w-full h-auto" referrerPolicy="no-referrer" />
          </div>
          <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-teal-accent/30 blur-3xl rounded-full" />
        </div>
      </div>
      <div className="absolute top-0 right-0 w-1/2 h-full bg-white/5 -skew-x-12 transform translate-x-1/4 pointer-events-none" />
    </div>
  );
};

export default LeadMagnet;

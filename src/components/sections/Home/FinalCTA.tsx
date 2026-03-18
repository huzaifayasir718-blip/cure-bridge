import React from 'react';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import ComplianceNote from '../../ui/ComplianceNote';

const FinalCTA = () => {
  return (
    <div className="max-w-4xl mx-auto space-y-12 text-center">
      <h2 className="text-6xl lg:text-[7.5rem] font-black text-primary-navy dark:text-white tracking-tighter leading-[0.9]">
        Ready for a <br />
        <span className="text-teal-accent italic">Revenue Revolution?</span>
      </h2>
      <p className="text-3xl text-primary-navy/80 dark:text-gray-300 max-w-3xl mx-auto leading-relaxed">
        Join 500+ providers who have secured their financial future. Get your Free Forensic Revenue Audit today.
      </p>
      <div className="flex flex-col items-center gap-6">
        <Link to="/contact" className="bg-conversion-red text-white px-12 py-6 rounded-2xl font-black text-2xl hover:bg-red-600 transition-all shadow-[0_20px_50px_rgba(235,61,61,0.3)] flex items-center gap-3 group">
          Start My Free Audit <ArrowRight className="group-hover:translate-x-2 transition-transform" />
        </Link>
        <ComplianceNote centered />
      </div>
      
      <div className="flex items-center justify-center gap-8 pt-10">
        {['No Setup Fees', 'Month-to-Month', 'HIPAA Compliant'].map((item, i) => (
          <div key={i} className="flex items-center gap-2 text-sm font-bold text-primary-navy opacity-60">
            <div className="w-1.5 h-1.5 rounded-full bg-teal-accent" />
            {item}
          </div>
        ))}
      </div>
    </div>
  );
};

export default FinalCTA;

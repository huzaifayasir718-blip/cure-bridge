import React from 'react';
import { Info } from 'lucide-react';

interface VerifiedMetricProps {
  value: string;
  label: string;
  description: string;
  className?: string;
}

const VerifiedMetric: React.FC<VerifiedMetricProps> = ({ value, label, description, className = '' }) => {
  return (
    <div className={`group relative ${className}`}>
      <div className="flex items-baseline gap-1">
        <span className="text-4xl lg:text-5xl font-bold tracking-tighter text-primary-navy group-hover:text-teal-accent transition-colors">
          {value}
        </span>
        <div className="relative">
          <Info className="w-3.5 h-3.5 text-primary-navy/30 cursor-help" />
          <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 w-48 p-2 bg-primary-navy text-white text-[10px] rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none z-50">
            {description}
          </div>
        </div>
      </div>
      <p className="text-sm font-semibold text-primary-navy/60 uppercase tracking-wider mt-1">
        {label}
      </p>
    </div>
  );
};

export default VerifiedMetric;

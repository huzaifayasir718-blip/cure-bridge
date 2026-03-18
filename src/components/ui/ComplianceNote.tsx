import React from 'react';
import { ShieldCheck } from 'lucide-react';

interface ComplianceNoteProps {
  className?: string;
  centered?: boolean;
}

const ComplianceNote: React.FC<ComplianceNoteProps> = ({ className = '', centered = false }) => {
  return (
    <div className={`flex items-center gap-2 text-xs font-medium opacity-70 ${centered ? 'justify-center' : ''} ${className}`}>
      <ShieldCheck className="w-3.5 h-3.5 text-teal-accent" />
      <span>No PHI Required. HIPAA-Compliant Inquiry Process.</span>
    </div>
  );
};

export default ComplianceNote;

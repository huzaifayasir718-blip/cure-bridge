import React from 'react';
import PracticeHealthScorecard from '../../tools/PracticeHealthScorecard';

const ForensicDiagnostic = () => {
  return (
    <div className="space-y-16">
      <div className="text-center max-w-4xl mx-auto space-y-6">
        <h2 className="text-5xl lg:text-7xl font-black text-primary-navy dark:text-white tracking-tight leading-tight">The 60-Second <br /><span className="text-teal-accent italic">Forensic Diagnostic.</span></h2>
        <p className="text-2xl text-primary-navy/80 dark:text-gray-300 leading-relaxed">Benchmark your practice against the top 1% of performers and identify hidden revenue leakage.</p>
      </div>
      <PracticeHealthScorecard />
    </div>
  );
};

export default ForensicDiagnostic;

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, ShieldCheck, AlertCircle, ArrowRight, Zap, FileText, DollarSign } from 'lucide-react';

const InstantContractAuditor = () => {
  const [payer, setPayer] = useState('');
  const [rate, setRate] = useState('');
  const [isAuditing, setIsAuditing] = useState(false);
  const [result, setResult] = useState<null | { status: 'underpaid' | 'optimal' | 'critical', loss: string, market: string }>(null);

  const handleAudit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsAuditing(true);
    
    // Simulate forensic audit
    setTimeout(() => {
      setIsAuditing(false);
      const random = Math.random();
      if (random > 0.6) {
        setResult({ status: 'underpaid', loss: '14%', market: '$142.00' });
      } else if (random > 0.3) {
        setResult({ status: 'critical', loss: '22%', market: '$158.00' });
      } else {
        setResult({ status: 'optimal', loss: '2%', market: '$128.00' });
      }
    }, 2000);
  };

  return (
    <div className="bento-card !bg-primary-navy text-white p-8 lg:p-12 border-none shadow-2xl relative overflow-hidden">
      <div className="relative z-10 grid lg:grid-cols-2 gap-12 items-center">
        <div className="space-y-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-teal-accent/20 text-teal-accent font-bold text-sm tracking-wide uppercase">
            <Zap size={16} /> Instant Forensic Audit
          </div>
          <h3 className="text-4xl lg:text-5xl font-black leading-tight tracking-tighter">
            Instant Contract <br />
            <span className="text-teal-accent italic">Auditor.</span>
          </h3>
          <p className="text-white/60 text-lg leading-relaxed">
            Enter your current reimbursement for a single CPT code to see how it benchmarks against national payer contracts.
          </p>
          
          <form onSubmit={handleAudit} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] font-black uppercase tracking-widest text-white/40 mb-2">Payer</label>
                <select 
                  className="w-full p-4 rounded-xl bg-white/5 border border-white/10 text-white font-bold focus:ring-2 focus:ring-teal-accent transition-all"
                  value={payer}
                  onChange={(e) => setPayer(e.target.value)}
                  required
                >
                  <option value="" className="bg-primary-navy">Select Payer</option>
                  <option value="medicare" className="bg-primary-navy">Medicare</option>
                  <option value="bcbs" className="bg-primary-navy">BCBS</option>
                  <option value="uhc" className="bg-primary-navy">UnitedHealthcare</option>
                  <option value="aetna" className="bg-primary-navy">Aetna</option>
                </select>
              </div>
              <div>
                <label className="block text-[10px] font-black uppercase tracking-widest text-white/40 mb-2">CPT Code</label>
                <input 
                  type="text" 
                  placeholder="e.g. 99213"
                  className="w-full p-4 rounded-xl bg-white/5 border border-white/10 text-white font-bold focus:ring-2 focus:ring-teal-accent transition-all"
                  required
                />
              </div>
            </div>
            <div>
              <label className="block text-[10px] font-black uppercase tracking-widest text-white/40 mb-2">Your Current Rate ($)</label>
              <div className="relative">
                <DollarSign className="absolute left-4 top-1/2 -translate-y-1/2 text-teal-accent" size={20} />
                <input 
                  type="number" 
                  placeholder="0.00"
                  className="w-full p-4 pl-12 rounded-xl bg-white/5 border border-white/10 text-white font-bold focus:ring-2 focus:ring-teal-accent transition-all"
                  value={rate}
                  onChange={(e) => setRate(e.target.value)}
                  required
                />
              </div>
            </div>
            <button 
              type="submit"
              disabled={isAuditing}
              className="w-full bg-teal-accent text-white py-5 rounded-2xl font-black uppercase tracking-widest text-sm hover:bg-white hover:text-primary-navy transition-all flex items-center justify-center gap-3 shadow-xl disabled:opacity-50"
            >
              {isAuditing ? (
                <>
                  <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  Analyzing Contract...
                </>
              ) : (
                <>Run Forensic Audit <ArrowRight size={20} /></>
              )}
            </button>
          </form>
        </div>

        <div className="relative min-h-[400px] flex items-center justify-center">
          <AnimatePresence mode="wait">
            {!result && !isAuditing && (
              <motion.div 
                key="idle"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="text-center space-y-6"
              >
                <div className="w-24 h-24 rounded-full bg-white/5 border border-white/10 flex items-center justify-center mx-auto">
                  <FileText size={40} className="text-white/20" />
                </div>
                <p className="text-white/40 font-bold uppercase tracking-widest text-xs">Awaiting Input Data</p>
              </motion.div>
            )}

            {isAuditing && (
              <motion.div 
                key="auditing"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 1.1 }}
                className="text-center space-y-8"
              >
                <div className="relative w-32 h-32 mx-auto">
                  <div className="absolute inset-0 border-4 border-teal-accent/20 rounded-full" />
                  <motion.div 
                    className="absolute inset-0 border-4 border-teal-accent rounded-full border-t-transparent"
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Search size={40} className="text-teal-accent" />
                  </div>
                </div>
                <div className="space-y-2">
                  <p className="text-xl font-black text-teal-accent">Forensic Scanning...</p>
                  <p className="text-xs font-bold text-white/40 uppercase tracking-widest">Comparing against 4.2M data points</p>
                </div>
              </motion.div>
            )}

            {result && !isAuditing && (
              <motion.div 
                key="result"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="w-full space-y-8"
              >
                <div className={`p-8 rounded-[2rem] border-2 text-center space-y-6 ${
                  result.status === 'optimal' ? 'bg-emerald-500/10 border-emerald-500/30' : 
                  result.status === 'critical' ? 'bg-red-500/10 border-red-500/30' : 'bg-amber-500/10 border-amber-500/30'
                }`}>
                  <div className={`w-16 h-16 rounded-full flex items-center justify-center mx-auto ${
                    result.status === 'optimal' ? 'bg-emerald-500' : 
                    result.status === 'critical' ? 'bg-red-500' : 'bg-amber-500'
                  }`}>
                    {result.status === 'optimal' ? <ShieldCheck size={32} /> : <AlertCircle size={32} />}
                  </div>
                  <div className="space-y-2">
                    <p className="text-xs font-black uppercase tracking-widest opacity-60">Audit Result</p>
                    <h4 className="text-4xl font-black uppercase tracking-tighter">
                      {result.status === 'optimal' ? 'Optimal Rate' : 
                       result.status === 'critical' ? 'Critical Leakage' : 'Underpaid Contract'}
                    </h4>
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 rounded-xl bg-white/5">
                      <p className="text-[10px] font-black uppercase tracking-widest opacity-40">Variance</p>
                      <p className={`text-2xl font-black ${result.status === 'optimal' ? 'text-emerald-400' : 'text-red-400'}`}>
                        {result.status === 'optimal' ? '-' : '+'}{result.loss}
                      </p>
                    </div>
                    <div className="p-4 rounded-xl bg-white/5">
                      <p className="text-[10px] font-black uppercase tracking-widest opacity-40">Market Avg</p>
                      <p className="text-2xl font-black text-teal-accent">{result.market}</p>
                    </div>
                  </div>
                </div>
                <button 
                  onClick={() => setResult(null)}
                  className="w-full py-4 rounded-xl border border-white/10 font-bold text-xs uppercase tracking-widest hover:bg-white/5 transition-all"
                >
                  Audit Another CPT Code
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
      
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-white/5 -skew-x-12 transform translate-x-1/4 pointer-events-none" />
    </div>
  );
};

export default InstantContractAuditor;

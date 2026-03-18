import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Activity, MapPin, CheckCircle2, Clock, ShieldCheck, Lock } from 'lucide-react';

const LiveAuditQueue = () => {
  const [audits, setAudits] = useState([
    { id: 1, city: 'Houston, TX', specialty: 'Cardiology', amount: '$24,500', time: 'Just now' },
    { id: 2, city: 'Miami, FL', specialty: 'Orthopedics', amount: '$18,200', time: '2 mins ago' },
    { id: 3, city: 'Dallas, TX', specialty: 'Family Medicine', amount: '$12,900', time: '5 mins ago' },
  ]);

  const cities = [
    'Austin, TX', 'Tampa, FL', 'Orlando, FL', 'San Antonio, TX', 
    'Jacksonville, FL', 'Fort Worth, TX', 'Naples, FL', 'El Paso, TX'
  ];
  const specialties = ['Dermatology', 'Mental Health', 'OB/GYN', 'Pediatrics', 'Neurology'];
  const amounts = ['$15,000', '$32,000', '$9,500', '$21,000', '$44,000'];

  useEffect(() => {
    const interval = setInterval(() => {
      const newAudit = {
        id: Date.now(),
        city: cities[Math.floor(Math.random() * cities.length)],
        specialty: specialties[Math.floor(Math.random() * specialties.length)],
        amount: amounts[Math.floor(Math.random() * amounts.length)],
        time: 'Just now'
      };

      setAudits(prev => [newAudit, ...prev.slice(0, 3)]);
    }, 8000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between mb-6">
        <div className="flex items-center gap-3">
          <div className="relative">
            <div className="w-2.5 h-2.5 bg-emerald-500 rounded-full" />
            <div className="absolute inset-0 w-2.5 h-2.5 bg-emerald-500 rounded-full animate-ping opacity-75" />
          </div>
          <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white/70">Live Forensic Queue</span>
        </div>
        <div className="px-2 py-1 rounded bg-teal-accent/10 border border-teal-accent/20">
          <span className="text-[10px] font-black text-teal-accent uppercase tracking-widest">
            {Math.floor(Math.random() * 20) + 40} Active Audits
          </span>
        </div>
      </div>

      <div className="space-y-3">
        <AnimatePresence initial={false}>
          {audits.map((audit) => (
            <motion.div
              key={audit.id}
              initial={{ opacity: 0, x: -20, scale: 0.95 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, x: 20, scale: 0.95 }}
              className="p-4 rounded-2xl bg-white/[0.03] border border-white/10 backdrop-blur-md flex items-center justify-between group hover:bg-white/[0.08] transition-all duration-500"
            >
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-teal-accent/20 to-primary-navy/20 flex items-center justify-center text-teal-accent border border-white/5">
                  <Activity size={18} />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <p className="text-sm font-bold text-white tracking-tight">{audit.city}</p>
                    <span className="px-1.5 py-0.5 rounded bg-white/5 text-[9px] font-black text-white/40 uppercase tracking-tighter border border-white/5">
                      {audit.specialty}
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 mt-1">
                    <ShieldCheck size={10} className="text-teal-accent" />
                    <p className="text-[10px] font-bold text-teal-accent/90">
                      Recovery Potential: <span className="text-white">{audit.amount}</span>
                    </p>
                  </div>
                </div>
              </div>
              <div className="text-right">
                <p className="text-[9px] font-black text-white/30 flex items-center gap-1 justify-end uppercase tracking-widest">
                  <Clock size={10} /> {audit.time}
                </p>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
      
      <div className="pt-4 border-t border-white/5">
        <div className="flex items-center justify-center gap-2">
          <Lock size={10} className="text-white/20" />
          <p className="text-[9px] text-center font-black text-white/20 uppercase tracking-[0.3em]">
            HIPAA-Compliant Forensic Stream
          </p>
        </div>
      </div>
    </div>
  );
};

export default LiveAuditQueue;

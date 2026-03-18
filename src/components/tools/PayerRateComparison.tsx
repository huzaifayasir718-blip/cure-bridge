import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  BarChart, 
  TrendingUp, 
  ArrowRight, 
  Search, 
  ShieldAlert, 
  CheckCircle2,
  Info,
  DollarSign
} from 'lucide-react';
import { Link } from 'react-router-dom';

const PayerRateComparison = () => {
  const [specialty, setSpecialty] = useState('Cardiology');
  const [region, setRegion] = useState('Northeast');

  const payerData = [
    { name: 'Medicare', current: 100, market: 100, status: 'Optimal' },
    { name: 'Blue Cross Blue Shield', current: 85, market: 112, status: 'Underpaid' },
    { name: 'UnitedHealthcare', current: 92, market: 108, status: 'Underpaid' },
    { name: 'Aetna', current: 78, market: 105, status: 'Critical' },
    { name: 'Cigna', current: 88, market: 102, status: 'Underpaid' },
  ];

  const specialties = ['Cardiology', 'Orthopedics', 'Family Medicine', 'Mental Health', 'Dermatology', 'OB/GYN'];
  const regions = ['Northeast', 'Southeast', 'Midwest', 'Southwest', 'West Coast'];

  return (
    <div className="bento-card bg-white p-8 lg:p-12 shadow-premium border-none overflow-hidden relative">
      <div className="grid lg:grid-cols-3 gap-12 relative z-10">
        {/* Controls */}
        <div className="space-y-8">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-navy/5 text-primary-navy font-bold text-sm tracking-wide uppercase">
            <Search size={16} className="text-teal-accent" /> Market Intelligence
          </div>
          <h3 className="text-3xl font-black text-primary-navy leading-tight">
            Payer Rate <br />
            <span className="text-teal-accent">Comparison Tool.</span>
          </h3>
          <p className="text-muted-text">
            Compare your current reimbursement rates against regional market averages to identify underpaid contracts.
          </p>
          
          <div className="space-y-4">
            <div>
              <label className="block text-xs font-black uppercase tracking-widest text-muted-text mb-2">Specialty</label>
              <select 
                value={specialty}
                onChange={(e) => setSpecialty(e.target.value)}
                className="w-full p-4 rounded-xl bg-soft-ice border-none font-bold text-primary-navy focus:ring-2 focus:ring-teal-accent transition-all"
              >
                {specialties.map(s => <option key={s} value={s}>{s}</option>)}
              </select>
            </div>
            <div>
              <label className="block text-xs font-black uppercase tracking-widest text-muted-text mb-2">Region</label>
              <select 
                value={region}
                onChange={(e) => setRegion(e.target.value)}
                className="w-full p-4 rounded-xl bg-soft-ice border-none font-bold text-primary-navy focus:ring-2 focus:ring-teal-accent transition-all"
              >
                {regions.map(r => <option key={r} value={r}>{r}</option>)}
              </select>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-primary-navy/5 border border-primary-navy/10 flex gap-3">
            <Info className="text-teal-accent shrink-0" size={20} />
            <p className="text-xs text-muted-text leading-relaxed">
              Data based on 2024 regional payer benchmarks and Cure Bridge forensic audits.
            </p>
          </div>
        </div>

        {/* Visualization */}
        <div className="lg:col-span-2 space-y-6">
          <div className="grid grid-cols-4 text-[10px] font-black uppercase tracking-widest text-muted-text px-4">
            <div className="col-span-1">Payer</div>
            <div className="col-span-2">Reimbursement Index (vs Medicare)</div>
            <div className="text-right">Status</div>
          </div>
          
          <div className="space-y-4">
            {payerData.map((payer, i) => (
              <motion.div 
                key={payer.name}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: i * 0.1 }}
                className="p-4 rounded-2xl bg-soft-ice border border-gray-100 group hover:border-teal-accent/30 transition-all"
              >
                <div className="grid grid-cols-4 items-center gap-4">
                  <div className="col-span-1">
                    <p className="font-bold text-primary-navy">{payer.name}</p>
                  </div>
                  <div className="col-span-2 space-y-2">
                    <div className="relative h-3 w-full bg-gray-200 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        animate={{ width: `${payer.current}%` }}
                        className={`absolute top-0 left-0 h-full rounded-full ${
                          payer.status === 'Optimal' ? 'bg-emerald-500' : 
                          payer.status === 'Critical' ? 'bg-conversion-red' : 'bg-teal-accent'
                        }`}
                      />
                      <div className="absolute top-0 left-[100%] w-0.5 h-full bg-primary-navy/30" /> {/* Medicare Baseline */}
                    </div>
                    <div className="flex justify-between text-[10px] font-bold">
                      <span className="text-muted-text">Your Rate: {payer.current}%</span>
                      <span className="text-teal-accent">Market Avg: {payer.market}%</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <span className={`inline-block px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest ${
                      payer.status === 'Optimal' ? 'bg-emerald-100 text-emerald-700' : 
                      payer.status === 'Critical' ? 'bg-red-100 text-red-700' : 'bg-amber-100 text-amber-700'
                    }`}>
                      {payer.status}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="pt-6">
            <div className="p-8 rounded-3xl bg-primary-navy text-white relative overflow-hidden">
              <div className="relative z-10 flex flex-col md:flex-row justify-between items-center gap-8">
                <div className="space-y-2">
                  <p className="text-xs font-black uppercase tracking-widest opacity-40">Estimated Annual Underpayment</p>
                  <p className="text-4xl font-black text-teal-accent">$84,200 - $112,000</p>
                </div>
                <Link to="/contact" className="bg-teal-accent text-white px-8 py-4 rounded-xl font-black text-sm hover:bg-white hover:text-primary-navy transition-all shadow-xl flex items-center gap-2 group">
                  Negotiate My Rates <ArrowRight size={18} className="group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>
              <div className="absolute top-0 right-0 w-32 h-full bg-white/5 -skew-x-12 transform translate-x-1/2" />
            </div>
          </div>
        </div>
      </div>
      
      {/* Decorative Background */}
      <div className="absolute top-0 left-0 w-full h-full bg-teal-accent/5 -skew-y-6 transform -translate-y-1/2 pointer-events-none" />
    </div>
  );
};

export default PayerRateComparison;

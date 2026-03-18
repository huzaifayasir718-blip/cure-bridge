import React from 'react';
import { Target, Lock, Users, ArrowRight, CheckCircle2 } from 'lucide-react';
import { Link } from 'react-router-dom';

const WhyDifferent = () => {
  return (
    <div className="container mx-auto">
      <div className="text-center max-w-4xl mx-auto mb-20 space-y-6">
        <h2 className="text-5xl lg:text-6xl font-black text-primary-navy dark:text-white tracking-tighter">Why We're <span className="text-teal-accent italic">Different.</span></h2>
        <p className="text-2xl text-primary-navy/80 dark:text-gray-300 leading-relaxed">We've re-engineered the revenue cycle from the ground up to favor the provider, not the payer.</p>
      </div>
      
      <div className="grid grid-cols-1 md:grid-cols-6 gap-6">
        {/* Large Feature */}
        <div className="md:col-span-4 p-10 bg-white rounded-[3rem] border border-gray-100 shadow-sm hover:shadow-xl transition-all group">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <div className="w-14 h-14 rounded-2xl bg-primary-navy text-white flex items-center justify-center">
                <Target size={28} />
              </div>
              <h3 className="text-3xl font-bold text-primary-navy">Precision Denial Management</h3>
              <p className="text-muted-text leading-relaxed">
                We don't just resubmit claims. Our forensic team identifies the root cause of every denial and implements workflow changes to prevent them from ever happening again.
              </p>
              <ul className="space-y-3">
                {['98.5% Resolution Rate', '48-Hour Turnaround', 'Payer-Specific Appeals'].map((f, i) => (
                  <li key={i} className="flex items-center gap-2 font-bold text-sm text-primary-navy">
                    <CheckCircle2 className="text-teal-accent" size={16} /> {f}
                  </li>
                ))}
              </ul>
            </div>
            <div className="relative rounded-3xl overflow-hidden shadow-xl aspect-square">
              <img 
                src="https://images.unsplash.com/photo-1576091160550-2173ff9e5eb3?q=80&w=600&auto=format&fit=crop" 
                alt="Precision Analysis" 
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" 
                referrerPolicy="no-referrer" 
              />
            </div>
          </div>
        </div>

        {/* Small Feature */}
        <div className="md:col-span-2 p-10 bg-primary-navy text-white rounded-[3rem] border-none flex flex-col justify-between space-y-8">
          <div className="w-14 h-14 rounded-2xl bg-teal-accent text-white flex items-center justify-center">
            <Lock size={28} />
          </div>
          <div>
            <h3 className="text-2xl font-bold mb-4">Bank-Grade Security</h3>
            <p className="text-white/60 text-sm leading-relaxed">
              Your data is protected by AES-256 encryption and strict HIPAA-compliant protocols. We are audited annually for total compliance.
            </p>
          </div>
          <div className="pt-4 border-t border-white/10">
            <span className="text-xs font-black uppercase tracking-widest text-teal-accent">SOC2 Type II Compliant</span>
          </div>
        </div>

        {/* Square Feature */}
        <div className="md:col-span-2 p-10 bg-white rounded-[3rem] border border-gray-100 shadow-sm hover:shadow-xl transition-all space-y-6">
          <div className="w-14 h-14 rounded-2xl bg-soft-ice text-primary-navy flex items-center justify-center">
            <Users size={28} />
          </div>
          <h3 className="text-2xl font-bold text-primary-navy">Dedicated Team</h3>
          <p className="text-muted-text text-sm leading-relaxed">
            You get a dedicated account manager and a team of certified coders who know your practice by name, not by ID.
          </p>
        </div>

        {/* Wide Feature */}
        <div className="md:col-span-4 p-10 bg-white rounded-[3rem] border border-gray-100 shadow-sm hover:shadow-xl transition-all flex flex-col md:flex-row gap-12 items-center">
          <div className="flex-1 space-y-4">
            <h3 className="text-2xl font-bold text-primary-navy">Real-Time Financial Intelligence</h3>
            <p className="text-muted-text text-sm leading-relaxed">
              Access our proprietary dashboard to see exactly where your money is. No more waiting for end-of-month reports to know your cash flow.
            </p>
            <Link to="/features" className="inline-flex items-center gap-2 font-black text-teal-accent text-xs uppercase tracking-widest hover:gap-4 transition-all">
              Explore the Dashboard <ArrowRight size={16} />
            </Link>
          </div>
          <div className="flex-1 grid grid-cols-2 gap-4 w-full">
            <div className="p-6 bg-soft-ice rounded-2xl text-center">
              <p className="text-3xl font-black text-primary-navy">24h</p>
              <p className="text-[10px] font-bold text-muted-text uppercase tracking-widest">Data Sync</p>
            </div>
            <div className="p-6 bg-soft-ice rounded-2xl text-center">
              <p className="text-3xl font-black text-primary-navy">100%</p>
              <p className="text-[10px] font-bold text-muted-text uppercase tracking-widest">Transparency</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default WhyDifferent;

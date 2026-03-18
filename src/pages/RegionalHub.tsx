import React from 'react';
import { motion } from 'framer-motion';
import { 
  MapPin, 
  ShieldCheck, 
  Zap, 
  TrendingUp, 
  CheckCircle2,
  ArrowRight,
  Phone,
  Building2,
  Users
} from 'lucide-react';
import { Link } from 'react-router-dom';
import RevenueCalculator from '../components/tools/RevenueCalculator';

const RegionalHub = () => {
  const region = "Texas";
  const cities = ["Houston", "Dallas", "Austin", "San Antonio", "Fort Worth", "El Paso"];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="bg-primary-navy py-24 text-white relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-8"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-teal-accent/20 text-teal-accent font-bold text-sm tracking-wide uppercase">
                <Building2 size={16} /> Regional Hub: {region}
              </div>
              <h1 className="text-6xl lg:text-8xl font-display font-black tracking-tighter leading-[0.9]">
                Empowering <br />
                <span className="text-teal-accent">{region} Doctors.</span>
              </h1>
              <p className="text-xl text-white/60 leading-relaxed max-w-xl">
                Cure Bridge RCM is the #1 choice for independent practices across the Lone Star State. We recover an average of 22% more revenue for {region} providers.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/contact" className="bg-conversion-red text-white px-10 py-5 rounded-2xl font-black text-xl hover:bg-red-600 transition-all shadow-xl pulse-red">
                  Get My {region} Audit
                </Link>
              </div>
            </motion.div>
            
            <div className="relative">
              <div className="bento-card p-8 bg-white/5 border border-white/10 backdrop-blur-xl relative z-10">
                <div className="space-y-6">
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-lg bg-teal-accent text-white flex items-center justify-center">
                      <Users size={24} />
                    </div>
                    <div>
                      <p className="text-xs font-black uppercase tracking-widest opacity-40">Active Partners</p>
                      <p className="text-2xl font-bold">1,240+ {region} Practices</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-lg bg-white text-primary-navy flex items-center justify-center">
                      <TrendingUp size={24} />
                    </div>
                    <div>
                      <p className="text-xs font-black uppercase tracking-widest opacity-40">Revenue Recovered</p>
                      <p className="text-2xl font-bold text-teal-accent">$142M in {region}</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute -top-10 -right-10 w-64 h-64 bg-teal-accent/20 blur-[100px] rounded-full" />
            </div>
          </div>
        </div>
      </section>

      {/* Local Cities Grid */}
      <section className="py-24 bg-soft-ice">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl lg:text-5xl font-black text-primary-navy tracking-tight">Serving Every Corner of <span className="text-teal-accent">{region}.</span></h2>
            <p className="text-xl text-muted-text mt-6">Click your city to see specialized RCM solutions for your local market.</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {cities.map((city, i) => (
              <Link 
                key={i} 
                to={`/locations/${city.toLowerCase().replace(/\s+/g, '-')}`}
                className="bento-card p-6 bg-white text-center hover:bg-primary-navy hover:text-white transition-all group"
              >
                <MapPin className="mx-auto mb-4 text-teal-accent group-hover:scale-110 transition-transform" size={24} />
                <p className="font-bold">{city}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Interactive Calculator Integration */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="mb-16 text-center">
            <h2 className="text-4xl font-black text-primary-navy mb-4">Calculate Your {region} Revenue Leakage</h2>
            <p className="text-muted-text">See how much revenue is being left on the table in your {region} practice.</p>
          </div>
          <RevenueCalculator />
        </div>
      </section>

      {/* Local Compliance Section */}
      <section className="py-24 bg-primary-navy text-white">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-8">
              <h2 className="text-4xl font-black leading-tight">State-Specific <br /><span className="text-teal-accent">Texas Compliance.</span></h2>
              <p className="text-xl text-white/60 leading-relaxed">
                Texas has unique prompt-pay laws and Medicare/Medicaid regulations. Our forensic billing teams are experts in the Texas Department of Insurance (TDI) requirements.
              </p>
              <div className="space-y-4">
                {[
                  'Texas Prompt Pay Act Compliance',
                  'TDI Regulatory Alignment',
                  'Local Medicare Administrative Contractor (MAC) Expertise',
                  'Texas Medicaid (TMHP) Specialized Billing'
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 text-lg font-bold">
                    <CheckCircle2 className="text-teal-accent" size={24} />
                    {item}
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <img src="https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=800&auto=format&fit=crop" className="rounded-[3rem] shadow-2xl" alt="Texas Healthcare" referrerPolicy="no-referrer" />
              <div className="absolute -bottom-10 -right-10 bg-teal-accent p-8 rounded-3xl shadow-xl">
                <p className="text-4xl font-black">98.4%</p>
                <p className="text-xs font-bold uppercase tracking-widest opacity-60">Clean Claim Rate in Texas</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default RegionalHub;

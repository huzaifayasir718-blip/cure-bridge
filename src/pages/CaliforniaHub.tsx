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
  Users,
  Palmtree
} from 'lucide-react';
import { Link } from 'react-router-dom';
import RevenueCalculator from '../components/tools/RevenueCalculator';
import PayerRateComparison from '../components/tools/PayerRateComparison';

const CaliforniaHub = () => {
  const region = "California";
  const cities = ["Los Angeles", "San Francisco", "San Diego", "San Jose", "Sacramento", "Irvine"];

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
                <Palmtree size={16} /> California RCM Hub
              </div>
              <h1 className="text-6xl lg:text-8xl font-display font-black tracking-tighter leading-[0.9]">
                Leading <br />
                <span className="text-teal-accent">{region} Healthcare.</span>
              </h1>
              <p className="text-xl text-white/60 leading-relaxed max-w-xl">
                Cure Bridge RCM provides world-class revenue cycle solutions for California's complex multi-payer environment. We help Golden State providers thrive.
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
                      <TrendingUp size={24} />
                    </div>
                    <div>
                      <p className="text-xs font-black uppercase tracking-widest opacity-40">California Impact</p>
                      <p className="text-2xl font-bold">$118M Recovered in {region}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-lg bg-white text-primary-navy flex items-center justify-center">
                      <ShieldCheck size={24} />
                    </div>
                    <div>
                      <p className="text-xs font-black uppercase tracking-widest opacity-40">Compliance</p>
                      <p className="text-2xl font-bold text-teal-accent">Medi-Cal & Knox-Keene Experts</p>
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
            <h2 className="text-4xl lg:text-5xl font-black text-primary-navy tracking-tight">Serving the <span className="text-teal-accent">Golden State.</span></h2>
            <p className="text-xl text-muted-text mt-6">From Silicon Valley to San Diego, we power California's independent practices.</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {cities.map((city, i) => (
              <Link 
                key={i} 
                to={`/locations/${city.toLowerCase().replace(/\s+/g, '-')}`}
                className="bento-card p-6 bg-white text-center hover:bg-primary-navy hover:text-white transition-all group border-none"
              >
                <MapPin className="mx-auto mb-4 text-teal-accent group-hover:scale-110 transition-transform" size={24} />
                <p className="font-bold">{city}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Payer Rate Comparison Integration */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="mb-16 text-center">
            <h2 className="text-4xl font-black text-primary-navy mb-4">California Payer Benchmarks</h2>
            <p className="text-muted-text">Compare your Kaiser, Blue Shield of CA, and Medi-Cal rates against state averages.</p>
          </div>
          <PayerRateComparison />
        </div>
      </section>

      {/* Local Compliance Section */}
      <section className="py-24 bg-primary-navy text-white">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-8">
              <h2 className="text-4xl font-black leading-tight">California-Specific <br /><span className="text-teal-accent">Regulatory Mastery.</span></h2>
              <p className="text-xl text-white/60 leading-relaxed">
                California's regulatory environment is the most complex in the nation. Our teams specialize in Knox-Keene compliance and Medi-Cal managed care optimization.
              </p>
              <div className="space-y-4">
                {[
                  'Medi-Cal Managed Care Optimization',
                  'Knox-Keene Act Compliance',
                  'California Prompt Pay Law Enforcement',
                  'Blue Shield of CA Contract Negotiation'
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 text-lg font-bold">
                    <CheckCircle2 className="text-teal-accent" size={24} />
                    {item}
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <img src="https://images.unsplash.com/photo-1538108149393-fbbd81895907?q=80&w=800&auto=format&fit=crop" className="rounded-[3rem] shadow-2xl" alt="California Healthcare" referrerPolicy="no-referrer" />
              <div className="absolute -bottom-10 -right-10 bg-teal-accent p-8 rounded-3xl shadow-xl">
                <p className="text-4xl font-black">26%</p>
                <p className="text-xs font-bold uppercase tracking-widest opacity-60">Avg. Revenue Increase in CA</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default CaliforniaHub;

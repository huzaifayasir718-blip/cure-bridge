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
  Sun
} from 'lucide-react';
import { Link } from 'react-router-dom';
import RevenueCalculator from '../components/tools/RevenueCalculator';
import PayerRateComparison from '../components/tools/PayerRateComparison';

const FloridaHub = () => {
  const region = "Florida";
  const cities = ["Miami", "Orlando", "Tampa", "Jacksonville", "Fort Lauderdale", "Naples"];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="bg-soft-ice py-24 relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-8"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-navy/5 text-primary-navy font-bold text-sm tracking-wide uppercase">
                <Sun size={16} className="text-teal-accent" /> Florida RCM Hub
              </div>
              <h1 className="text-6xl lg:text-8xl font-display font-black text-primary-navy tracking-tighter leading-[0.9]">
                Optimizing <br />
                <span className="text-teal-accent">{region} Practices.</span>
              </h1>
              <p className="text-xl text-muted-text leading-relaxed max-w-xl">
                From Miami to the Panhandle, Cure Bridge RCM is the trusted partner for {region}'s leading independent medical groups. We navigate the complex Sunshine State payer landscape.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/contact" className="bg-conversion-red text-white px-10 py-5 rounded-2xl font-black text-xl hover:bg-red-600 transition-all shadow-xl pulse-red">
                  Get My {region} Audit
                </Link>
              </div>
            </motion.div>
            
            <div className="relative">
              <div className="bento-card p-8 bg-white shadow-premium border-none relative z-10">
                <div className="space-y-6">
                  <div className="flex items-center gap-4 p-4 rounded-xl bg-soft-ice">
                    <div className="w-12 h-12 rounded-lg bg-teal-accent text-white flex items-center justify-center">
                      <TrendingUp size={24} />
                    </div>
                    <div>
                      <p className="text-xs font-black uppercase tracking-widest text-muted-text">Florida Impact</p>
                      <p className="text-lg font-bold text-primary-navy">$86M Recovered in {region}</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 p-4 rounded-xl bg-soft-ice">
                    <div className="w-12 h-12 rounded-lg bg-primary-navy text-white flex items-center justify-center">
                      <ShieldCheck size={24} />
                    </div>
                    <div>
                      <p className="text-xs font-black uppercase tracking-widest text-muted-text">Compliance</p>
                      <p className="text-lg font-bold text-primary-navy">AHCA & Florida Blue Experts</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute -top-10 -right-10 w-64 h-64 bg-teal-accent/10 blur-[100px] rounded-full" />
            </div>
          </div>
        </div>
      </section>

      {/* Local Cities Grid */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl lg:text-5xl font-black text-primary-navy tracking-tight">Serving the <span className="text-teal-accent">Sunshine State.</span></h2>
            <p className="text-xl text-muted-text mt-6">Specialized RCM solutions for Florida's diverse medical communities.</p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6">
            {cities.map((city, i) => (
              <Link 
                key={i} 
                to={`/locations/${city.toLowerCase().replace(/\s+/g, '-')}`}
                className="bento-card p-6 !bg-soft-ice dark:!bg-gray-800 text-center hover:!bg-primary-navy hover:text-white transition-all group border-none"
              >
                <MapPin className="mx-auto mb-4 text-teal-accent group-hover:scale-110 transition-transform" size={24} />
                <p className="font-bold">{city}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Payer Rate Comparison Integration */}
      <section className="py-24 bg-soft-ice">
        <div className="container mx-auto px-6">
          <div className="mb-16 text-center">
            <h2 className="text-4xl font-black text-primary-navy mb-4">Florida Payer Benchmarks</h2>
            <p className="text-muted-text">Compare your Florida Blue, Aetna, and United rates against state averages.</p>
          </div>
          <PayerRateComparison />
        </div>
      </section>

      {/* Local Compliance Section */}
      <section className="py-24 bg-primary-navy text-white">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-8">
              <h2 className="text-4xl font-black leading-tight">Florida-Specific <br /><span className="text-teal-accent">Regulatory Expertise.</span></h2>
              <p className="text-xl text-white/60 leading-relaxed">
                Florida's healthcare market is unique, with high Medicare Advantage penetration and specific AHCA regulations. We ensure your practice stays ahead.
              </p>
              <div className="space-y-4">
                {[
                  'AHCA Compliance & Reporting',
                  'Florida Blue Contract Optimization',
                  'Medicare Advantage Risk Adjustment (HCC)',
                  'Florida Medicaid Managed Care Expertise'
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 text-lg font-bold">
                    <CheckCircle2 className="text-teal-accent" size={24} />
                    {item}
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <img src="https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=800&auto=format&fit=crop" className="rounded-[3rem] shadow-2xl" alt="Florida Healthcare" referrerPolicy="no-referrer" />
              <div className="absolute -bottom-10 -right-10 bg-teal-accent p-8 rounded-3xl shadow-xl">
                <p className="text-4xl font-black">22%</p>
                <p className="text-xs font-bold uppercase tracking-widest opacity-60">Avg. Revenue Increase in FL</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default FloridaHub;

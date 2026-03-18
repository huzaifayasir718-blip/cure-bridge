import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  MapPin, 
  ShieldCheck, 
  Zap, 
  TrendingUp, 
  CheckCircle2,
  ArrowRight,
  Phone,
  Mail
} from 'lucide-react';

const LocationDetail = () => {
  const { city } = useParams();
  
  // Format city name
  const cityName = city ? city.split('-').map(word => word.charAt(0).toUpperCase() + word.slice(1)).join(' ') : 'Your City';

  return (
    <div className="pt-20">
      {/* Hero Section - Hyper-Local SEO */}
      <section className="bg-soft-ice py-24 relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="space-y-8"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-navy/5 text-primary-navy font-bold text-sm tracking-wide uppercase">
                <MapPin size={16} className="text-teal-accent" /> Local RCM Experts in {cityName}
              </div>
              <h1 className="text-6xl lg:text-8xl font-display font-black text-primary-navy tracking-tighter leading-[0.9]">
                Medical Billing <br />
                <span className="text-teal-accent">in {cityName}.</span>
              </h1>
              <p className="text-xl text-muted-text leading-relaxed max-w-xl">
                Cure Bridge RCM provides world-class revenue cycle management for private practices in {cityName}. We handle the complexity so you can focus on your patients.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/contact" className="bg-conversion-red text-white px-10 py-5 rounded-2xl font-black text-xl hover:bg-red-600 transition-all shadow-xl pulse-red">
                  Get My {cityName} Audit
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
                      <p className="text-xs font-black uppercase tracking-widest text-muted-text">Local Impact</p>
                      <p className="text-lg font-bold text-primary-navy">Recovered $4.2M for {cityName} Doctors</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4 p-4 rounded-xl bg-soft-ice">
                    <div className="w-12 h-12 rounded-lg bg-primary-navy text-white flex items-center justify-center">
                      <ShieldCheck size={24} />
                    </div>
                    <div>
                      <p className="text-xs font-black uppercase tracking-widest text-muted-text">Compliance</p>
                      <p className="text-lg font-bold text-primary-navy">100% HIPAA Compliant in {cityName}</p>
                    </div>
                  </div>
                </div>
              </div>
              <div className="absolute -top-10 -right-10 w-64 h-64 bg-teal-accent/10 blur-[100px] rounded-full" />
            </div>
          </div>
        </div>
      </section>

      {/* Local Trust Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-4xl lg:text-5xl font-black text-primary-navy tracking-tight">Why {cityName} Practices <span className="text-teal-accent text-gradient">Trust Us.</span></h2>
            <p className="text-xl text-muted-text mt-6">We understand the local payer landscape and state-specific regulations in your region.</p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Local Payer Knowledge',
                desc: `Deep expertise in ${cityName} specific insurance networks and local Medicare/Medicaid policies.`
              },
              {
                title: 'Forensic Denial Recovery',
                desc: 'Our specialized teams recover revenue that generalist billing companies in your area miss.'
              },
              {
                title: '24/7 Local Support',
                desc: `Dedicated account managers available to your ${cityName} practice during your business hours.`
              }
            ].map((feature, i) => (
              <div key={i} className="bento-card p-8 !bg-soft-ice dark:!bg-gray-800 border-none hover-lift">
                <CheckCircle2 className="text-teal-accent mb-6" size={32} />
                <h3 className="text-2xl font-bold text-primary-navy mb-4">{feature.title}</h3>
                <p className="text-muted-text leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-primary-navy text-white text-center">
        <div className="container mx-auto px-6 max-w-4xl">
          <h2 className="text-5xl lg:text-7xl font-black mb-8 leading-tight">Ready to Optimize Your <br />{cityName} Practice?</h2>
          <p className="text-xl text-white/60 mb-12">Join the hundreds of providers in your area who have achieved financial freedom with Cure Bridge RCM.</p>
          <div className="flex flex-col sm:flex-row justify-center gap-6">
            <Link to="/contact" className="bg-teal-accent text-white px-10 py-5 rounded-2xl font-black text-xl hover:bg-white hover:text-primary-navy transition-all shadow-2xl pulse-teal">
              Schedule My Free Audit
            </Link>
            <a href="tel:8882873726" className="bg-white/10 text-white border border-white/20 px-10 py-5 rounded-2xl font-black text-xl hover:bg-white hover:text-primary-navy transition-all flex items-center justify-center gap-3">
              <Phone size={24} /> (888) 287-3726
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default LocationDetail;

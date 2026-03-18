import React from 'react';
import { motion } from 'framer-motion';
import { 
  MessageSquare, 
  Phone, 
  Mail, 
  Clock, 
  ShieldCheck, 
  Zap, 
  ArrowRight,
  HelpCircle,
  Users,
  LifeBuoy
} from 'lucide-react';
import { Link } from 'react-router-dom';

const Support = () => {
  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="bg-soft-ice py-24 relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10 text-center max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-teal-accent/10 text-teal-accent font-bold text-sm tracking-wide uppercase">
              <LifeBuoy size={16} /> Help Center
            </div>
            <h1 className="text-6xl lg:text-8xl font-display font-black text-primary-navy tracking-tighter leading-[0.9]">
              We're Here <br />
              <span className="text-teal-accent">To Help You Thrive.</span>
            </h1>
            <p className="text-xl text-muted-text leading-relaxed max-w-2xl mx-auto">
              Get the support you need, when you need it. Our dedicated U.S.-based team is ready to assist with any billing or technical questions.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Support Channels */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Phone,
                title: 'Phone Support',
                desc: 'Speak directly with a billing specialist.',
                contact: '1-800-CURE-RCM',
                sub: 'Mon-Fri, 8am-6pm EST'
              },
              {
                icon: Mail,
                title: 'Email Support',
                desc: 'Get a response from our team within 2 hours.',
                contact: 'support@curebridgercm.com',
                sub: '24/7 Monitoring'
              },
              {
                icon: MessageSquare,
                title: 'Live Chat',
                desc: 'Instant support for quick questions.',
                contact: 'Start Chat',
                sub: 'Available in Dashboard'
              }
            ].map((channel, i) => (
              <div key={i} className="bento-card text-center group">
                <div className="w-16 h-16 rounded-2xl bg-soft-ice text-primary-navy flex items-center justify-center mx-auto mb-8 group-hover:bg-teal-accent group-hover:text-white transition-all">
                  <channel.icon size={32} />
                </div>
                <h3 className="text-2xl font-bold text-primary-navy mb-2">{channel.title}</h3>
                <p className="text-muted-text mb-6">{channel.desc}</p>
                <p className="text-xl font-black text-primary-navy mb-1">{channel.contact}</p>
                <p className="text-xs font-black text-teal-accent uppercase tracking-widest">{channel.sub}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* The "Cure Bridge" Support Promise */}
      <section className="py-24 bg-primary-navy text-white">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-8">
              <h2 className="text-5xl font-black leading-tight">Support That <br /><span className="text-teal-accent">Actually Supports.</span></h2>
              <p className="text-lg text-white/60 leading-relaxed">
                Most RCM companies hide behind ticket numbers and offshore call centers. We do the opposite. You get a dedicated account manager who understands your practice's unique needs.
              </p>
              <div className="space-y-6">
                {[
                  { title: 'U.S.-Based Team', desc: 'All support is handled by our experts in the United States.' },
                  { title: '2-Hour Response Time', desc: 'We guarantee a response to all critical issues within 2 hours.' },
                  { title: 'Dedicated Account Manager', desc: 'One point of contact for all your billing and strategic needs.' }
                ].map((item, i) => (
                  <div key={i} className="flex gap-6">
                    <div className="w-12 h-12 rounded-2xl bg-teal-accent/10 flex items-center justify-center text-teal-accent shrink-0">
                      <Zap size={24} />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold">{item.title}</h4>
                      <p className="text-white/60">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="aspect-video rounded-[3rem] overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1521791136064-7986c2923216?auto=format&fit=crop&q=80&w=1000" 
                  alt="Customer Support" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-10 -right-10 glass-card p-10 rounded-3xl border-white/10 hidden lg:block">
                <div className="text-center">
                  <p className="text-4xl font-black text-teal-accent">99.8%</p>
                  <p className="text-sm font-bold uppercase tracking-widest">Support Satisfaction</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 text-center">
          <div className="max-w-4xl mx-auto space-y-10">
            <h2 className="text-5xl lg:text-7xl font-display font-black text-primary-navy leading-[0.9] tracking-tighter">
              Need Immediate <br />
              <span className="text-teal-accent">Assistance?</span>
            </h2>
            <p className="text-xl text-muted-text max-w-2xl mx-auto">
              Our team is standing by to help you solve any revenue cycle challenge.
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              <Link to="/contact" className="bg-conversion-red text-white px-12 py-6 rounded-2xl font-black text-xl hover:bg-red-600 transition-all shadow-xl">
                Contact Support Now
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Support;

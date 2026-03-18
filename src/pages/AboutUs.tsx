import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { 
  Users, 
  Target, 
  Award, 
  Globe, 
  ShieldCheck, 
  Zap,
  ArrowRight,
  Heart,
  Scale,
  Lightbulb
} from 'lucide-react';
import { Link } from 'react-router-dom';
import SocialProofWall from '../components/ui/SocialProofWall';

const AboutUs = () => {
  const prefersReducedMotion = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });

  const x = useTransform(scrollYProgress, [0, 1], ["50%", "30%"]);
  const skew = useTransform(scrollYProgress, [0, 1], [-12, -20]);
  const opacity = useTransform(scrollYProgress, [0, 1], [1, 0.5]);

  const values = [
    {
      icon: Heart,
      title: 'Provider-First',
      desc: 'We exist to serve those who serve others. Every decision we make is filtered through the lens of how it benefits the healthcare provider.'
    },
    {
      icon: Scale,
      title: 'Radical Integrity',
      desc: 'We operate with absolute transparency. No hidden fees, no "black box" reporting, just honest results.'
    },
    {
      icon: Lightbulb,
      title: 'Constant Innovation',
      desc: 'The healthcare landscape is always shifting. We stay ahead by constantly evolving our technology and processes.'
    }
  ];

  const milestones = [
    { year: '2018', title: 'The Foundation', desc: 'Cure Bridge RCM was founded by a team of billing experts and tech innovators.' },
    { year: '2020', title: 'AI Integration', desc: 'Launched our proprietary AI-driven denial prediction engine.' },
    { year: '2022', title: 'National Expansion', desc: 'Expanded our specialty-specific teams to cover over 40 medical fields.' },
    { year: '2024', title: 'The Future', desc: 'Continuing to redefine RCM through precision and transparency.' }
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section ref={heroRef} className="bg-soft-ice py-24 relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-8"
            >
              <h1 className="text-6xl lg:text-[7.5rem] font-display font-black text-primary-navy dark:text-white tracking-tighter leading-[0.9]">
                Bridging the Gap <br />
                <span className="text-teal-accent">Between Care & Capital.</span>
              </h1>
              <p className="text-2xl text-primary-navy/80 dark:text-gray-300 leading-relaxed max-w-3xl mx-auto">
                Cure Bridge RCM is more than a billing company. We are a strategic financial partner dedicated to the long-term health of private medical practices.
              </p>
            </motion.div>
          </div>
        </div>
        <motion.div 
          style={{ 
            x: prefersReducedMotion ? "50%" : x, 
            skewX: prefersReducedMotion ? -12 : skew, 
            opacity 
          }}
          className="absolute top-0 right-0 w-1/3 h-full bg-primary-navy/5 transform" 
        />
      </section>

      {/* Our Story / Mission */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="relative">
              <div className="aspect-square rounded-[3rem] overflow-hidden shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1576091160550-2173dba999ef?auto=format&fit=crop&q=80&w=1000" 
                  alt="Healthcare Team" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -bottom-10 -right-10 glass-card p-10 rounded-3xl border-white/20 hidden lg:block">
                <div className="text-center">
                  <p className="text-4xl font-black text-teal-accent">150+</p>
                  <p className="text-sm font-bold text-primary-navy uppercase tracking-widest">Expert Specialists</p>
                </div>
              </div>
            </div>
            <div className="space-y-8">
              <h2 className="text-5xl font-black text-primary-navy leading-tight">Our Mission is <br /><span className="text-teal-accent">Your Prosperity.</span></h2>
              <p className="text-lg text-muted-text leading-relaxed">
                We believe that doctors should be able to focus on patients, not paperwork. Our mission is to eliminate the administrative burden of the revenue cycle, allowing practices to thrive financially and clinically.
              </p>
              <div className="space-y-6">
                {values.map((value, i) => (
                  <div key={i} className="flex gap-6">
                    <div className="w-12 h-12 rounded-2xl bg-soft-ice flex items-center justify-center text-teal-accent shrink-0">
                      <value.icon size={24} />
                    </div>
                    <div>
                      <h4 className="text-xl font-bold text-primary-navy">{value.title}</h4>
                      <p className="text-muted-text">{value.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Timeline / Milestones */}
      <section className="py-24 bg-soft-ice">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-5xl font-black text-primary-navy">Our <span className="text-teal-accent">Journey.</span></h2>
            <p className="text-muted-text text-lg mt-4">A history of innovation and commitment to healthcare excellence.</p>
          </div>
          <div className="grid md:grid-cols-4 gap-8">
            {milestones.map((m, i) => (
              <div key={i} className="bento-card relative group">
                <div className="text-4xl font-black text-teal-accent/20 group-hover:text-teal-accent transition-colors mb-4">{m.year}</div>
                <h3 className="text-xl font-bold text-primary-navy mb-2">{m.title}</h3>
                <p className="text-sm text-muted-text leading-relaxed">{m.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Social Proof Wall */}
      <section className="py-24 bg-white dark:bg-gray-900">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-5xl font-black text-primary-navy dark:text-white">The <span className="text-teal-accent italic">Social Proof.</span></h2>
            <p className="text-muted-text dark:text-gray-400 text-lg mt-4">Real feedback from providers across the national network.</p>
          </div>
          <SocialProofWall />
        </div>
      </section>

      {/* Leadership / Team Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-8">
              <h2 className="text-5xl font-black text-primary-navy leading-tight">Built by <br /><span className="text-teal-accent">Experts.</span></h2>
              <p className="text-lg text-muted-text leading-relaxed">
                Our leadership team brings together decades of experience in healthcare administration, medical coding, and financial technology. We understand the challenges you face because we've been there.
              </p>
              <div className="flex flex-wrap gap-4">
                <div className="px-6 py-3 rounded-xl bg-primary-navy text-white font-bold">AAPC Certified</div>
                <div className="px-6 py-3 rounded-xl bg-primary-navy text-white font-bold">HBMA Member</div>
                <div className="px-6 py-3 rounded-xl bg-primary-navy text-white font-bold">MGMA Partner</div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-6">
              {[
                "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=600&auto=format&fit=crop",
                "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=600&auto=format&fit=crop",
                "https://images.unsplash.com/photo-1594824436951-7f1267da428f?q=80&w=600&auto=format&fit=crop",
                "https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=600&auto=format&fit=crop"
              ].map((imgUrl, i) => (
                <div key={i} className="aspect-[4/5] rounded-3xl overflow-hidden relative group">
                  <img 
                    src={imgUrl} 
                    alt="Team Member" 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary-navy to-transparent opacity-60" />
                  <div className="absolute bottom-6 left-6 text-white">
                    <p className="font-bold text-lg">Team Member {i + 1}</p>
                    <p className="text-xs font-black uppercase tracking-widest text-teal-accent">Specialist</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-primary-navy text-white">
        <div className="container mx-auto px-6 text-center">
          <div className="max-w-4xl mx-auto space-y-10">
            <h2 className="text-6xl lg:text-8xl font-display font-black leading-[0.9] tracking-tighter">
              Join the <br />
              <span className="text-teal-accent">Cure Bridge Family.</span>
            </h2>
            <p className="text-xl text-white/60 max-w-2xl mx-auto">
              Partner with a team that's as committed to your practice's success as you are.
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              <Link to="/contact" className="bg-conversion-red text-white px-12 py-6 rounded-2xl font-black text-xl hover:bg-red-600 transition-all shadow-xl">
                Start Your Partnership
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default AboutUs;

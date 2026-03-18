import React from 'react';
import { motion } from 'framer-motion';
import { 
  Users, 
  Zap, 
  Heart, 
  Globe, 
  ArrowRight, 
  CheckCircle2,
  Sparkles,
  Award,
  Briefcase
} from 'lucide-react';
import { Link } from 'react-router-dom';

const Careers = () => {
  const openings = [
    { title: 'AAPC Certified Coder', dept: 'Operations', location: 'Remote / US' },
    { title: 'RCM Account Manager', dept: 'Client Success', location: 'Remote / US' },
    { title: 'Denial Management Specialist', dept: 'Operations', location: 'Remote / US' },
    { title: 'Full Stack Engineer', dept: 'Technology', location: 'Remote / US' }
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="bg-primary-navy py-24 text-white relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10 text-center max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-teal-accent/10 text-teal-accent font-bold text-sm tracking-wide uppercase">
              <Sparkles size={16} /> We're Hiring
            </div>
            <h1 className="text-6xl lg:text-8xl font-display font-black tracking-tighter leading-[0.9]">
              Build the Future <br />
              <span className="text-teal-accent">of Healthcare RCM.</span>
            </h1>
            <p className="text-xl text-white/60 leading-relaxed max-w-2xl mx-auto">
              Join a team of innovators, experts, and mission-driven professionals dedicated to helping healthcare providers thrive.
            </p>
          </motion.div>
        </div>
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-teal-accent rounded-full blur-[120px]" />
        </div>
      </section>

      {/* Why Join Us */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-5xl font-black text-primary-navy">Why <span className="text-teal-accent">Cure Bridge?</span></h2>
            <p className="text-muted-text text-lg mt-4">We're building a culture of excellence, transparency, and impact.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: Heart,
                title: 'Mission-Driven',
                desc: 'Every claim we process helps a doctor focus on a patient. We take that responsibility seriously.'
              },
              {
                icon: Globe,
                title: 'Remote-First',
                desc: 'We hire the best talent, regardless of location. Work from anywhere in the United States.'
              },
              {
                icon: Award,
                title: 'Growth Focused',
                desc: 'We invest in your professional development with certifications, training, and clear career paths.'
              }
            ].map((item, i) => (
              <div key={i} className="bento-card group">
                <div className="w-16 h-16 rounded-2xl bg-soft-ice text-primary-navy flex items-center justify-center mb-8 group-hover:bg-teal-accent group-hover:text-white transition-all">
                  <item.icon size={32} />
                </div>
                <h3 className="text-2xl font-bold text-primary-navy mb-4">{item.title}</h3>
                <p className="text-muted-text leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Open Positions */}
      <section className="py-24 bg-soft-ice">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-5xl font-black text-primary-navy">Open <span className="text-teal-accent">Positions.</span></h2>
            <p className="text-muted-text text-lg mt-4">Join us in redefining the revenue cycle.</p>
          </div>
          <div className="max-w-4xl mx-auto space-y-4">
            {openings.map((job, i) => (
              <div key={i} className="bg-white rounded-2xl p-8 border border-gray-100 flex flex-col md:flex-row md:items-center justify-between gap-6 hover:border-teal-accent transition-all group">
                <div>
                  <h4 className="text-xl font-bold text-primary-navy group-hover:text-teal-accent transition-colors">{job.title}</h4>
                  <div className="flex items-center gap-4 mt-2 text-sm font-bold text-muted-text">
                    <span className="flex items-center gap-1"><Briefcase size={14} /> {job.dept}</span>
                    <span className="flex items-center gap-1"><Globe size={14} /> {job.location}</span>
                  </div>
                </div>
                <Link to="/contact" className="inline-flex items-center gap-2 text-primary-navy font-black uppercase tracking-widest text-xs hover:text-teal-accent transition-colors">
                  Apply Now <ArrowRight size={16} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 text-center">
          <div className="max-w-4xl mx-auto space-y-10">
            <h2 className="text-5xl lg:text-7xl font-display font-black text-primary-navy leading-[0.9] tracking-tighter">
              Don't See a <br />
              <span className="text-teal-accent">Perfect Fit?</span>
            </h2>
            <p className="text-xl text-muted-text max-w-2xl mx-auto">
              We're always looking for talented individuals who are passionate about healthcare and technology. Send us your resume anyway.
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              <Link to="/contact" className="bg-primary-navy text-white px-12 py-6 rounded-2xl font-black text-xl hover:bg-teal-accent transition-all shadow-xl">
                Send My Resume
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Careers;

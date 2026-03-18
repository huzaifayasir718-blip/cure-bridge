import React from 'react';
import { motion } from 'framer-motion';
import { 
  BarChart3, 
  ShieldCheck, 
  Zap, 
  Search, 
  Cloud, 
  Lock, 
  ArrowRight,
  CheckCircle2,
  Smartphone,
  Cpu,
  RefreshCw,
  LineChart
} from 'lucide-react';
import { Link } from 'react-router-dom';

const Features = () => {
  const features = [
    {
      icon: Cpu,
      title: 'AI-Driven Claim Scrubbing',
      desc: 'Our proprietary AI engine predicts payer rejections before you hit submit, ensuring a 98%+ first-pass clean claim rate.',
      benefit: 'Get paid 15 days faster'
    },
    {
      icon: BarChart3,
      title: 'Real-Time KPI Dashboards',
      desc: 'Total transparency into your financial health. Track net collections, days in A/R, and denial trends from any device.',
      benefit: 'Total financial clarity'
    },
    {
      icon: ShieldCheck,
      title: 'Forensic Denial Management',
      desc: 'We don\'t just resubmit. We perform root-cause analysis on every denial to prevent them from ever happening again.',
      benefit: 'Eliminate revenue leakage'
    },
    {
      icon: Smartphone,
      title: 'Mobile-First Reporting',
      desc: 'Check your practice\'s performance on the go. Our cloud-native platform is optimized for mobile and tablet access.',
      benefit: 'Practice management anywhere'
    },
    {
      icon: RefreshCw,
      title: 'Automated A/R Follow-up',
      desc: 'Our system automatically triggers follow-up actions on claims that exceed 30 days, ensuring no dollar is left behind.',
      benefit: 'Zero missed revenue'
    },
    {
      icon: Lock,
      title: 'Bank-Grade Security',
      desc: 'HIPAA-compliant, SOC2 Type II certified infrastructure with end-to-end encryption for all patient and financial data.',
      benefit: 'Absolute peace of mind'
    }
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="bg-soft-ice py-24 relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-8"
            >
              <h1 className="text-6xl lg:text-[7.5rem] font-display font-black text-primary-navy dark:text-white tracking-tighter leading-[0.9]">
                The Tech Behind <br />
                <span className="text-teal-accent">The Results.</span>
              </h1>
              <p className="text-2xl text-primary-navy/80 dark:text-gray-300 leading-relaxed max-w-3xl">
                We've built the most advanced RCM ecosystem in healthcare. It's not just about billing; it's about providing the intelligence your practice needs to scale.
              </p>
            </motion.div>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-1/3 h-full bg-teal-accent/5 -skew-x-12 transform translate-x-1/2" />
      </section>

      {/* Features Grid */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bento-card group flex flex-col"
              >
                <div className="w-16 h-16 rounded-2xl bg-primary-navy text-white flex items-center justify-center mb-8 group-hover:bg-teal-accent transition-colors">
                  <feature.icon size={32} />
                </div>
                <h3 className="text-2xl font-bold text-primary-navy mb-4">{feature.title}</h3>
                <p className="text-muted-text leading-relaxed mb-8 flex-grow">{feature.desc}</p>
                <div className="pt-6 border-t border-gray-100">
                  <p className="text-xs font-black text-teal-accent uppercase tracking-widest">{feature.benefit}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Deep Dive Feature - Dashboards */}
      <section className="py-24 bg-primary-navy text-white overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-8">
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-teal-accent/10 text-teal-accent font-bold text-sm tracking-wide uppercase">
                <LineChart size={16} /> Total Transparency
              </div>
              <h2 className="text-5xl font-black leading-tight">Your Financial <br /><span className="text-teal-accent">Command Center.</span></h2>
              <p className="text-lg text-white/60 leading-relaxed">
                Stop waiting for monthly reports. Our real-time dashboards give you an instant pulse on your practice's health. Monitor clean claim rates, denial trends, and A/R aging in real-time.
              </p>
              <div className="space-y-4">
                {[
                  'Customizable KPI Widgets',
                  'Automated Monthly Performance Reviews',
                  'Payer Reimbursement Benchmarking',
                  'Provider-Level Productivity Tracking'
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 font-bold">
                    <CheckCircle2 className="text-teal-accent" size={20} />
                    {item}
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="glass-card p-4 rounded-[3rem] border-white/10 shadow-2xl">
                <img 
                  src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=1200&auto=format&fit=crop" 
                  alt="Dashboard Interface" 
                  className="rounded-[2.5rem] w-full"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="absolute -top-10 -right-10 w-40 h-40 bg-teal-accent rounded-full blur-[80px] opacity-20" />
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-soft-ice">
        <div className="container mx-auto px-6 text-center">
          <div className="max-w-4xl mx-auto space-y-10">
            <h2 className="text-6xl lg:text-8xl font-display font-black text-primary-navy leading-[0.9] tracking-tighter">
              Ready to <br />
              <span className="text-teal-accent">Upgrade Your RCM?</span>
            </h2>
            <p className="text-xl text-muted-text max-w-2xl mx-auto">
              Experience the power of a modern, tech-driven revenue cycle. Schedule a demo of our platform today.
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              <Link to="/contact" className="bg-conversion-red text-white px-12 py-6 rounded-2xl font-black text-xl hover:bg-red-600 transition-all shadow-xl">
                Book My Platform Demo
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Features;

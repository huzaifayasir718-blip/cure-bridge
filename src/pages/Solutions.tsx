import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'framer-motion';
import { 
  FileText, 
  Activity, 
  ShieldCheck, 
  Users, 
  TrendingUp, 
  BarChart3, 
  Clock, 
  Zap,
  CheckCircle2,
  ArrowRight,
  Target,
  Search,
  Database,
  Globe,
  Lock,
  MessageSquare
} from 'lucide-react';
import { Link } from 'react-router-dom';

const Solutions = () => {
  const prefersReducedMotion = useReducedMotion();
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"]
  });

  const y = useTransform(scrollYProgress, [0, 1], [0, 100]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.2]);
  const opacity = useTransform(scrollYProgress, [0, 0.5, 1], [0.1, 0.05, 0]);

  const mainSolutions = [
    {
      id: 'billing',
      icon: FileText,
      title: 'Full-Cycle Medical Billing',
      tagline: 'Precision execution from charge entry to payment posting.',
      description: 'Our core engine is designed to eliminate friction in the billing process. We handle the heavy lifting so your staff can focus on patient care.',
      features: [
        { title: 'Daily Charge Entry', desc: 'Claims submitted within 24 hours of service.' },
        { title: 'Electronic Remittance', desc: 'Automated payment posting and reconciliation.' },
        { title: 'Patient Statements', desc: 'Clear, professional billing for your patients.' },
        { title: 'Secondary Claims', desc: 'Aggressive follow-up on secondary insurance.' }
      ],
      outcome: '98% Clean Claim Rate',
      color: 'bg-teal-accent'
    },
    {
      id: 'coding',
      icon: Activity,
      title: 'Certified Medical Coding',
      tagline: 'Maximize reimbursement through clinical accuracy.',
      description: 'Our AAPC-certified coders ensure every encounter is documented to the highest level of specificity, reducing audit risk and maximizing revenue.',
      features: [
        { title: 'ICD-10/CPT Optimization', desc: 'Leveraging latest coding guidelines.' },
        { title: 'HCC Coding', desc: 'Specialized coding for value-based care.' },
        { title: 'Coding Audits', desc: 'Regular internal audits to ensure compliance.' },
        { title: 'Provider Education', desc: 'Feedback loops to improve documentation.' }
      ],
      outcome: '12% Average Revenue Increase',
      color: 'bg-primary-navy'
    },
    {
      id: 'denials',
      icon: Target,
      title: 'Forensic Denial Management',
      tagline: 'We don\'t just resubmit. We resolve.',
      description: 'Our denial team acts as a forensic unit, identifying payer patterns and correcting root causes to ensure you get paid for every service.',
      features: [
        { title: 'Root Cause Analysis', desc: 'Identifying why claims are being rejected.' },
        { title: 'Payer Appeals', desc: 'Aggressive, clinical-level appeals process.' },
        { title: 'Workflow Correction', desc: 'Fixing front-end errors at the source.' },
        { title: 'Denial Tracking', desc: 'Real-time visibility into denial trends.' }
      ],
      outcome: '40% Reduction in Denials',
      color: 'bg-conversion-red'
    },
    {
      id: 'ar',
      icon: Clock,
      title: 'A/R Recovery & Cleanup',
      tagline: 'Turning your aged accounts into immediate cash.',
      description: 'Stop letting old claims expire. Our dedicated A/R team hunts down every outstanding dollar, regardless of how long it\'s been on the books.',
      features: [
        { title: 'Old A/R Forensic Audit', desc: 'Deep dive into accounts 90+ days old.' },
        { title: 'Payer Follow-up', desc: 'Direct communication with insurance reps.' },
        { title: 'Appeal Management', desc: 'Systematic appeals for aged denials.' },
        { title: 'Settlement Negotiation', desc: 'Maximizing recovery on difficult accounts.' }
      ],
      outcome: '$2.4M Recovered in 2023',
      color: 'bg-premium-purple'
    }
  ];

  const technologyStack = [
    { icon: Database, title: 'Proprietary AI Engine', desc: 'Predicts payer behavior and flags potential denials before submission.' },
    { icon: Globe, title: 'Cloud-Native Platform', desc: 'Access your financial data from anywhere, on any device, in real-time.' },
    { icon: Lock, title: 'Military-Grade Encryption', desc: 'AES-256 encryption for all data at rest and in transit.' },
    { icon: Zap, title: 'EHR Agnostic', desc: 'Seamlessly integrates with Athena, eCW, Epic, NextGen, and more.' }
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section ref={heroRef} className="bg-primary-navy py-24 text-white relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <h1 className="text-6xl lg:text-[7.5rem] font-display font-black tracking-tighter leading-[0.9]">
                The Solution <br />
                <span className="text-teal-accent">Stack.</span>
              </h1>
              <p className="text-2xl text-white/80 leading-relaxed max-w-3xl">
                We've built a modular, high-performance RCM ecosystem designed to scale with your practice and maximize your profitability.
              </p>
            </motion.div>
          </div>
        </div>
        <motion.div 
          style={{ 
            y: prefersReducedMotion ? 0 : y, 
            scale: prefersReducedMotion ? 1 : scale, 
            opacity 
          }}
          className="absolute top-0 right-0 w-1/2 h-full pointer-events-none"
        >
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-teal-accent rounded-full blur-[120px]" />
        </motion.div>
      </section>

      {/* Main Solutions - The Stack */}
      <section className="py-24 bg-soft-ice">
        <div className="container mx-auto px-6">
          <div className="space-y-24">
            {mainSolutions.map((solution, index) => (
              <div key={solution.id} className={`flex flex-col lg:flex-row gap-16 items-center ${index % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
                <div className="flex-1 space-y-8">
                  <div className={`w-16 h-16 rounded-2xl ${solution.color} text-white flex items-center justify-center shadow-lg`}>
                    <solution.icon size={32} />
                  </div>
                  <div className="space-y-4">
                    <h2 className="text-4xl font-black text-primary-navy leading-tight">{solution.title}</h2>
                    <p className="text-teal-accent font-bold text-lg uppercase tracking-widest">{solution.tagline}</p>
                    <p className="text-muted-text text-lg leading-relaxed">{solution.description}</p>
                  </div>
                  <div className="grid sm:grid-cols-2 gap-6">
                    {solution.features.map((feature, fIndex) => (
                      <div key={fIndex} className="space-y-2">
                        <h4 className="font-bold text-primary-navy flex items-center gap-2">
                          <CheckCircle2 size={16} className="text-teal-accent" />
                          {feature.title}
                        </h4>
                        <p className="text-sm text-muted-text">{feature.desc}</p>
                      </div>
                    ))}
                  </div>
                  <div className="pt-6">
                    <div className="inline-flex items-center gap-4 p-4 rounded-2xl bg-white shadow-sm border border-gray-100">
                      <div className="text-center px-4 border-r border-gray-100">
                        <p className="text-xs font-bold text-muted-text uppercase">Outcome</p>
                        <p className="text-xl font-black text-primary-navy">{solution.outcome}</p>
                      </div>
                      <Link to="/contact" className="text-teal-accent font-black uppercase tracking-widest text-xs hover:underline">
                        Get Started
                      </Link>
                    </div>
                  </div>
                </div>
                <div className="flex-1 w-full">
                  <div className="relative rounded-[3rem] overflow-hidden shadow-premium group h-full min-h-[400px]">
                    <img 
                      src={
                        solution.id === 'billing' ? "https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=800&auto=format&fit=crop" :
                        solution.id === 'coding' ? "https://images.unsplash.com/photo-1576091160550-2173ff9e5eb3?q=80&w=800&auto=format&fit=crop" :
                        solution.id === 'denials' ? "https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop" :
                        "https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?q=80&w=800&auto=format&fit=crop"
                      }
                      alt={solution.title} 
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      referrerPolicy="no-referrer"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-primary-navy/60 to-transparent" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Technology Section */}
      <section className="py-24 bg-primary-navy text-white">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-8">
              <h2 className="text-5xl font-black leading-tight">Built on <br /><span className="text-teal-accent">Intelligence.</span></h2>
              <p className="text-lg text-white/60 leading-relaxed">
                Our technology stack isn't just a tool; it's a competitive advantage. We leverage advanced algorithms to predict payer behavior and automate routine tasks, allowing our experts to focus on complex problem-solving.
              </p>
              <div className="grid sm:grid-cols-2 gap-8">
                {technologyStack.map((tech, i) => (
                  <div key={i} className="space-y-4">
                    <div className="w-12 h-12 rounded-xl bg-white/10 flex items-center justify-center text-teal-accent">
                      <tech.icon size={24} />
                    </div>
                    <h4 className="font-bold text-xl">{tech.title}</h4>
                    <p className="text-sm text-white/40 leading-relaxed">{tech.desc}</p>
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="glass-card p-12 rounded-[3rem] border-white/10">
                <div className="space-y-8">
                  <div className="flex justify-between items-center">
                    <h3 className="text-2xl font-bold">Payer Matrix</h3>
                    <Globe className="text-teal-accent" />
                  </div>
                  <div className="space-y-4">
                    {[
                      { name: 'Medicare/Medicaid', status: 'Optimal', color: 'bg-emerald-500' },
                      { name: 'Blue Cross Blue Shield', status: 'High Performance', color: 'bg-emerald-500' },
                      { name: 'UnitedHealthcare', status: 'Optimal', color: 'bg-emerald-500' },
                      { name: 'Aetna/Cigna', status: 'High Performance', color: 'bg-emerald-500' },
                      { name: 'Commercial/Private', status: 'Optimal', color: 'bg-emerald-500' }
                    ].map((payer, i) => (
                      <div key={i} className="flex items-center justify-between p-4 bg-white/5 rounded-xl">
                        <span className="font-bold">{payer.name}</span>
                        <div className="flex items-center gap-2">
                          <div className={`w-2 h-2 rounded-full ${payer.color}`} />
                          <span className="text-xs font-bold opacity-60">{payer.status}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Specialized Services */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-4xl font-black text-primary-navy">Specialized RCM Services</h2>
            <p className="text-muted-text text-lg">Beyond standard billing, we offer niche solutions for complex healthcare environments.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { 
                icon: ShieldCheck, 
                title: 'Credentialing & Enrollment', 
                desc: 'Full-service provider enrollment and payer contract management to ensure you\'re always in-network and optimized.',
                link: '/credentialing'
              },
              { 
                icon: MessageSquare, 
                title: 'Patient Help Desk', 
                desc: 'Professional, white-labeled billing support for your patients, reducing the administrative burden on your front office.',
                link: '/support'
              },
              { 
                icon: Search, 
                title: 'Compliance Audits', 
                desc: 'Proactive internal audits to ensure your documentation and coding meet OIG and HIPAA standards.',
                link: '/features'
              }
            ].map((service, i) => (
              <div key={i} className="p-10 rounded-[2.5rem] bg-soft-ice border border-gray-100 hover:shadow-xl transition-all group">
                <div className="w-16 h-16 rounded-2xl bg-white text-primary-navy flex items-center justify-center mb-8 shadow-sm group-hover:bg-primary-navy group-hover:text-white transition-all">
                  <service.icon size={32} />
                </div>
                <h3 className="text-2xl font-bold text-primary-navy mb-4">{service.title}</h3>
                <p className="text-muted-text leading-relaxed mb-8">{service.desc}</p>
                <Link to={service.link} className="inline-flex items-center gap-2 font-black text-teal-accent text-xs uppercase tracking-widest hover:gap-4 transition-all">
                  Learn More <ArrowRight size={16} />
                </Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-soft-ice">
        <div className="container mx-auto px-6">
          <div className="gradient-navy rounded-[4rem] p-16 lg:p-24 text-white text-center relative overflow-hidden">
            <div className="relative z-10 space-y-8">
              <h2 className="text-5xl lg:text-7xl font-display font-black tracking-tighter leading-none">
                Ready for a <br />
                <span className="text-teal-accent">Revenue Revolution?</span>
              </h2>
              <p className="text-xl text-white/60 max-w-2xl mx-auto">
                Schedule your free revenue audit today and let our experts show you exactly how much money you're leaving on the table.
              </p>
              <div className="flex flex-wrap justify-center gap-6 pt-4">
                <Link to="/contact" className="bg-conversion-red text-white px-12 py-6 rounded-2xl font-black text-xl hover:bg-red-600 transition-all shadow-xl">
                  Book My Free Audit
                </Link>
                <Link to="/pricing" className="bg-white/10 backdrop-blur-md text-white border border-white/20 px-12 py-6 rounded-2xl font-black text-xl hover:bg-white/20 transition-all">
                  View Pricing Plans
                </Link>
              </div>
            </div>
            <div className="absolute top-0 left-0 w-full h-full opacity-10 pointer-events-none">
              <div className="absolute top-0 left-0 w-96 h-96 bg-teal-accent rounded-full blur-[100px] -translate-x-1/2 -translate-y-1/2" />
              <div className="absolute bottom-0 right-0 w-96 h-96 bg-white rounded-full blur-[100px] translate-x-1/2 translate-y-1/2" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Solutions;

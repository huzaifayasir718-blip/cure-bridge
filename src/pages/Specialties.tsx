import React from 'react';
import { motion } from 'framer-motion';
import { 
  Stethoscope, 
  Brain, 
  HeartPulse, 
  Accessibility, 
  Activity, 
  Baby, 
  Bone, 
  Eye, 
  Microscope,
  ArrowRight,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { Link } from 'react-router-dom';

const Specialties = () => {
  const specialties = [
    {
      id: 'internal-medicine',
      icon: Stethoscope,
      title: 'Internal Medicine',
      problem: 'High volume of complex chronic care management (CCM) often leads to under-coding and missed revenue.',
      solution: 'Our experts optimize CCM and AWV (Annual Wellness Visit) coding to ensure you\'re compensated for the time spent managing complex patients.',
      benefits: ['CCM Optimization', 'AWV Workflow Integration', 'Preventive Care Focus']
    },
    {
      id: 'mental-health',
      icon: Brain,
      title: 'Mental & Behavioral Health',
      problem: 'Complex psychotherapy add-on codes and telehealth regulations cause frequent denials and payment delays.',
      solution: 'We specialize in behavioral health nuances, ensuring correct use of time-based codes and telehealth modifiers for maximum reimbursement.',
      benefits: ['Telehealth Expertise', 'Time-Based Coding', 'Multi-State Compliance']
    },
    {
      id: 'cardiology',
      icon: HeartPulse,
      title: 'Cardiology',
      problem: 'High-cost procedures and complex diagnostic testing require precise documentation and prior authorizations.',
      solution: 'Our cardiology team handles the intensive documentation requirements for stress tests, echoes, and interventional procedures.',
      benefits: ['Diagnostic Accuracy', 'Prior Auth Management', 'Global Period Tracking']
    },
    {
      id: 'orthopedics',
      icon: Bone,
      title: 'Orthopedic Surgery',
      problem: 'Surgical global periods and complex modifier usage (e.g., -51, -59) often result in significant revenue leakage.',
      solution: 'We meticulously track surgical global periods and ensure correct modifier application for multiple procedures.',
      benefits: ['Surgical Coding Experts', 'Modifier Optimization', 'Implant Reimbursement']
    },
    {
      id: 'pediatrics',
      icon: Baby,
      title: 'Pediatrics',
      problem: 'High volume of low-complexity visits and vaccine administration requires extreme efficiency to maintain profitability.',
      solution: 'We streamline the high-volume pediatric workflow, ensuring every vaccine and screening is captured and billed correctly.',
      benefits: ['Vaccine VFC Tracking', 'Screening Optimization', 'High-Volume Efficiency']
    },
    {
      id: 'obgyn',
      icon: Accessibility,
      title: 'OB/GYN',
      problem: 'Global maternity billing and complex gynecological procedures create unique reconciliation challenges.',
      solution: 'Our OB/GYN specialists manage the entire global maternity cycle and ensure correct coding for in-office procedures.',
      benefits: ['Global OB Management', 'In-Office Procedure Focus', 'LARC Reimbursement']
    }
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="bg-soft-ice py-24 relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-3xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-6"
            >
              <h1 className="text-6xl lg:text-[7.5rem] font-display font-black text-primary-navy dark:text-white tracking-tighter leading-[0.9]">
                Specialty <br />
                <span className="text-teal-accent">Expertise.</span>
              </h1>
              <p className="text-2xl text-primary-navy/80 dark:text-gray-300 leading-relaxed max-w-3xl">
                Generalist billing firms miss the nuances. We provide deep, specialty-specific expertise to ensure your practice captures every dollar it's earned.
              </p>
            </motion.div>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-1/3 h-full bg-teal-accent/5 -skew-x-12 transform translate-x-1/2" />
      </section>

      {/* Specialties Grid */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12">
            {specialties.map((specialty, index) => (
              <motion.div
                key={specialty.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="bento-card group"
              >
                <div className="flex flex-col md:flex-row gap-8">
                  <div className="w-16 h-16 rounded-2xl bg-primary-navy text-white flex items-center justify-center shrink-0 group-hover:bg-teal-accent transition-colors">
                    <specialty.icon size={32} />
                  </div>
                  <div className="space-y-6">
                    <h3 className="text-3xl font-bold text-primary-navy">{specialty.title}</h3>
                    
                    <div className="space-y-4">
                      <div className="p-4 rounded-xl bg-red-50 border-l-4 border-red-500">
                        <div className="flex gap-3">
                          <AlertCircle className="text-red-500 shrink-0" size={20} />
                          <div>
                            <p className="text-xs font-black text-red-500 uppercase tracking-widest mb-1">The Problem</p>
                            <p className="text-sm text-red-900 font-medium">{specialty.problem}</p>
                          </div>
                        </div>
                      </div>
                      
                      <div className="p-4 rounded-xl bg-teal-50 border-l-4 border-teal-500">
                        <div className="flex gap-3">
                          <CheckCircle2 className="text-teal-500 shrink-0" size={20} />
                          <div>
                            <p className="text-xs font-black text-teal-500 uppercase tracking-widest mb-1">Our Solution</p>
                            <p className="text-sm text-teal-900 font-medium">{specialty.solution}</p>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="pt-4 flex flex-wrap gap-2">
                      {specialty.benefits.map((benefit, bIndex) => (
                        <span key={bIndex} className="px-3 py-1 rounded-full bg-soft-ice text-primary-navy text-[10px] font-black uppercase tracking-widest border border-gray-100">
                          {benefit}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Specialty-Agnostic Benefits */}
      <section className="py-24 bg-primary-navy text-white">
        <div className="container mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-8">
              <h2 className="text-5xl font-black leading-tight">Universal <br /><span className="text-teal-accent">Excellence.</span></h2>
              <p className="text-lg text-white/60 leading-relaxed">
                While our expertise is specialized, our commitment to excellence is universal. Every specialty we serve benefits from our core RCM infrastructure.
              </p>
              <div className="grid sm:grid-cols-2 gap-6">
                {[
                  '98% Net Collection Rate',
                  '24-Hour Claim Submission',
                  'Dedicated Account Manager',
                  'Real-Time KPI Dashboards',
                  'Certified Coding Team',
                  'HIPAA-Compliant Security'
                ].map((item, i) => (
                  <div key={i} className="flex items-center gap-3 font-bold">
                    <CheckCircle2 className="text-teal-accent" size={20} />
                    {item}
                  </div>
                ))}
              </div>
            </div>
            <div className="relative">
              <div className="glass-card p-12 rounded-[3rem] border-white/10 text-center space-y-8">
                <div className="w-20 h-20 rounded-full bg-teal-accent/20 flex items-center justify-center text-teal-accent mx-auto">
                  <Activity size={40} />
                </div>
                <h3 className="text-3xl font-bold">Don't see your specialty?</h3>
                <p className="text-white/60">
                  We serve over 40 medical specialties. Contact us for a custom audit tailored to your specific field.
                </p>
                <Link to="/contact" className="inline-flex items-center gap-2 bg-white text-primary-navy px-10 py-5 rounded-2xl font-black text-lg hover:bg-teal-accent hover:text-white transition-all">
                  Request Specialty Audit <ArrowRight size={20} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-soft-ice">
        <div className="container mx-auto px-6 text-center">
          <div className="max-w-4xl mx-auto space-y-10">
            <h2 className="text-6xl lg:text-8xl font-display font-black text-primary-navy leading-[0.9] tracking-tighter">
              Expertise That <br />
              <span className="text-teal-accent">Drives Results.</span>
            </h2>
            <p className="text-xl text-muted-text max-w-2xl mx-auto">
              Stop settling for generalist billing. Partner with a team that understands the unique challenges of your specialty.
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              <Link to="/contact" className="bg-conversion-red text-white px-12 py-6 rounded-2xl font-black text-xl hover:bg-red-600 transition-all shadow-xl">
                Book My Specialty Audit
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Specialties;

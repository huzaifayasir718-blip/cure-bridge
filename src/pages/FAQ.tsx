import React from 'react';
import { motion } from 'framer-motion';
import { 
  Plus, 
  Minus, 
  HelpCircle, 
  MessageSquare, 
  ArrowRight,
  ShieldCheck,
  Zap,
  Users
} from 'lucide-react';
import { Link } from 'react-router-dom';

const FAQ = () => {
  const [openIndex, setOpenIndex] = React.useState<number | null>(0);

  const faqs = [
    {
      question: "How long does it take to see results?",
      answer: "Most practices see a measurable increase in their clean claim rate within the first 30 days. By day 90, we typically achieve a 5-15% increase in net collections as we clear out old A/R and optimize your coding workflows."
    },
    {
      question: "Will I lose control over my billing process?",
      answer: "Absolutely not. In fact, you'll have more control than ever. Our real-time cloud dashboards give you 24/7 visibility into every claim, every denial, and every dollar. You retain full ownership of your data and bank accounts."
    },
    {
      question: "Is switching RCM companies difficult?",
      answer: "We offer a 'White Glove Migration' service. Our team handles the heavy lifting, including data extraction, payer enrollment, and staff training. We ensure there is zero downtime in your cash flow during the transition."
    },
    {
      question: "What makes your coding team different?",
      answer: "Unlike generalist firms, our coders are AAPC-certified and specialized by medical field. A cardiology coder won't touch a mental health claim. This specialization is why we maintain a 98%+ clean claim rate."
    },
    {
      question: "How do you handle patient collections?",
      answer: "We treat your patients with the same care you do. Our patient help desk is staffed by professional, empathetic specialists who focus on education and flexible payment options, reducing your bad debt while maintaining patient satisfaction."
    },
    {
      question: "Do you have a minimum collection volume?",
      answer: "We partner with practices of all sizes, from solo practitioners to large multi-specialty groups. Our performance-based pricing scales with your volume, ensuring we're always aligned with your success."
    }
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="bg-primary-navy py-24 text-white relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10 text-center max-w-3xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            <h1 className="text-6xl lg:text-8xl font-display font-black tracking-tighter leading-[0.9]">
              Common <br />
              <span className="text-teal-accent">Questions.</span>
            </h1>
            <p className="text-xl text-white/60 leading-relaxed">
              Everything you need to know about partnering with Cure Bridge RCM. Transparent answers for serious practices.
            </p>
          </motion.div>
        </div>
        <div className="absolute top-0 right-0 w-1/2 h-full opacity-10 pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-teal-accent rounded-full blur-[120px]" />
        </div>
      </section>

      {/* FAQ Accordion */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="max-w-4xl mx-auto space-y-4">
            {faqs.map((faq, i) => (
              <div 
                key={i} 
                className={`rounded-3xl border transition-all duration-300 ${
                  openIndex === i ? 'border-teal-accent bg-soft-ice shadow-xl' : 'border-gray-100 bg-white hover:border-gray-200'
                }`}
              >
                <button 
                  onClick={() => setOpenIndex(openIndex === i ? null : i)}
                  className="w-full p-8 flex items-center justify-between text-left"
                >
                  <span className="text-xl font-bold text-primary-navy">{faq.question}</span>
                  <div className={`w-10 h-10 rounded-full flex items-center justify-center transition-colors ${
                    openIndex === i ? 'bg-teal-accent text-white' : 'bg-soft-ice text-primary-navy'
                  }`}>
                    {openIndex === i ? <Minus size={20} /> : <Plus size={20} />}
                  </div>
                </button>
                {openIndex === i && (
                  <motion.div 
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    className="px-8 pb-8"
                  >
                    <p className="text-muted-text leading-relaxed text-lg">
                      {faq.answer}
                    </p>
                  </motion.div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Objection Handling Cards */}
      <section className="py-24 bg-soft-ice">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-4xl font-black text-primary-navy">Still Unsure?</h2>
            <p className="text-muted-text text-lg mt-4">We've addressed the top concerns providers have when switching RCM partners.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: ShieldCheck,
                title: "Security & Compliance",
                desc: "We are fully HIPAA-compliant and SOC2 Type II certified. Your data is encrypted at rest and in transit using bank-grade security."
              },
              {
                icon: Zap,
                title: "Implementation Speed",
                desc: "Our average go-live time is under 21 days. We handle the heavy lifting so your staff can focus on patient care."
              },
              {
                icon: Users,
                title: "Dedicated Support",
                desc: "You don't get a call center. You get a dedicated U.S.-based account manager who knows your practice by name."
              }
            ].map((item, i) => (
              <div key={i} className="bento-card group">
                <div className="w-16 h-16 rounded-2xl bg-white text-primary-navy flex items-center justify-center mb-8 shadow-sm group-hover:bg-teal-accent group-hover:text-white transition-all">
                  <item.icon size={32} />
                </div>
                <h3 className="text-2xl font-bold text-primary-navy mb-4">{item.title}</h3>
                <p className="text-muted-text leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 text-center">
          <div className="max-w-4xl mx-auto space-y-10">
            <div className="w-20 h-20 bg-teal-accent/10 text-teal-accent rounded-full flex items-center justify-center mx-auto">
              <MessageSquare size={40} />
            </div>
            <h2 className="text-5xl lg:text-7xl font-display font-black text-primary-navy leading-[0.9] tracking-tighter">
              Have a Specific <br />
              <span className="text-teal-accent">Question?</span>
            </h2>
            <p className="text-xl text-muted-text max-w-2xl mx-auto">
              Our RCM strategists are ready to provide the clarity you need. No sales pressure, just expert advice.
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              <Link to="/contact" className="bg-conversion-red text-white px-12 py-6 rounded-2xl font-black text-xl hover:bg-red-600 transition-all shadow-xl">
                Talk To An Expert
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default FAQ;

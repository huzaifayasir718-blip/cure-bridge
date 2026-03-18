import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  CheckCircle2, 
  AlertCircle, 
  TrendingUp, 
  ArrowRight, 
  Sparkles,
  FileText,
  Activity,
  ShieldCheck
} from 'lucide-react';
import { Link } from 'react-router-dom';

const PracticeHealthScorecard = () => {
  const [step, setStep] = useState(0);
  const [score, setScore] = useState(0);

  const questions = [
    {
      text: "What is your current clean claim rate?",
      options: [
        { label: "Above 95%", points: 30 },
        { label: "90% - 95%", points: 20 },
        { label: "Below 90%", points: 10 },
        { label: "I don't know", points: 0 }
      ]
    },
    {
      text: "How often do you follow up on denied claims?",
      options: [
        { label: "Daily", points: 30 },
        { label: "Weekly", points: 20 },
        { label: "Monthly", points: 10 },
        { label: "Rarely", points: 0 }
      ]
    },
    {
      text: "Are your coding audits performed by certified experts?",
      options: [
        { label: "Yes, monthly", points: 40 },
        { label: "Yes, quarterly", points: 25 },
        { label: "Occasionally", points: 10 },
        { label: "No", points: 0 }
      ]
    }
  ];

  const handleOption = (points: number) => {
    setScore(prev => prev + points);
    if (step < questions.length - 1) {
      setStep(prev => prev + 1);
    } else {
      setStep(questions.length);
    }
  };

  return (
    <div className="bento-card !bg-primary-navy text-white p-8 lg:p-16 border-none shadow-2xl overflow-hidden relative group">
      <div className="relative z-10">
        <AnimatePresence mode="wait">
          {step < questions.length ? (
            <motion.div 
              key={step}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8"
            >
              <div className="flex justify-between items-center">
                <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-teal-accent/20 text-teal-accent font-bold text-xs tracking-wide uppercase">
                  Question {step + 1} of {questions.length}
                </div>
                <div className="flex gap-1">
                  {questions.map((_, i) => (
                    <div key={i} className={`h-1 w-8 rounded-full ${i <= step ? 'bg-teal-accent' : 'bg-white/10'}`} />
                  ))}
                </div>
              </div>
              
              <h3 className="text-3xl lg:text-5xl font-black leading-tight tracking-tight">
                {questions[step].text}
              </h3>
              
              <div className="grid md:grid-cols-2 gap-4">
                {questions[step].options.map((opt, i) => (
                  <button 
                    key={i}
                    onClick={() => handleOption(opt.points)}
                    className="p-6 rounded-2xl bg-white/5 border border-white/10 text-left hover:bg-white hover:text-primary-navy transition-all font-bold text-lg group/btn flex justify-between items-center"
                  >
                    {opt.label}
                    <ArrowRight size={20} className="opacity-0 group-hover/btn:opacity-100 transition-opacity" />
                  </button>
                ))}
              </div>
            </motion.div>
          ) : (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center space-y-10"
            >
              <div className="w-24 h-24 bg-teal-accent rounded-full flex items-center justify-center mx-auto shadow-xl shadow-teal-500/20">
                <Sparkles size={48} className="text-white" />
              </div>
              
              <div className="space-y-4">
                <h3 className="text-4xl lg:text-6xl font-black">Your Health Score: <span className="text-teal-accent">{score}%</span></h3>
                <p className="text-xl text-white/60 max-w-xl mx-auto">
                  {score >= 80 ? "Your practice is performing well, but there's still room for optimization." : 
                   score >= 50 ? "Your practice has significant revenue leakage that needs immediate attention." : 
                   "Your practice is in a critical state. You are likely losing over 20% of your potential revenue."}
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-6 text-left">
                <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                  <Activity className="text-teal-accent mb-4" />
                  <p className="text-xs font-black uppercase tracking-widest opacity-40 mb-1">Efficiency</p>
                  <p className="font-bold">{score >= 80 ? 'Optimal' : 'Sub-optimal'}</p>
                </div>
                <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                  <ShieldCheck className="text-teal-accent mb-4" />
                  <p className="text-xs font-black uppercase tracking-widest opacity-40 mb-1">Compliance</p>
                  <p className="font-bold">{score >= 60 ? 'Moderate Risk' : 'High Risk'}</p>
                </div>
                <div className="p-6 rounded-2xl bg-white/5 border border-white/10">
                  <TrendingUp className="text-teal-accent mb-4" />
                  <p className="text-xs font-black uppercase tracking-widest opacity-40 mb-1">Growth Potential</p>
                  <p className="font-bold">High (+$12k/mo)</p>
                </div>
              </div>

              <div className="pt-8">
                <Link to="/contact" className="bg-teal-accent text-white px-12 py-6 rounded-2xl font-black text-2xl hover:bg-white hover:text-primary-navy transition-all shadow-2xl pulse-teal inline-flex items-center gap-3">
                  Get Full Audit Report <FileText size={24} />
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
      
      {/* Background Elements */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-white/5 -skew-x-12 transform translate-x-1/4 pointer-events-none" />
    </div>
  );
};

export default PracticeHealthScorecard;

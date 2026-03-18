import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileDown, Calculator, CheckCircle2, ArrowRight, BarChart3, PieChart, TrendingUp } from 'lucide-react';

const ROIReportGenerator = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    monthlyRevenue: '',
    denialRate: '',
    specialty: ''
  });
  const [isGenerating, setIsGenerating] = useState(false);
  const [reportReady, setReportReady] = useState(false);

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    setIsGenerating(true);
    setTimeout(() => {
      setIsGenerating(false);
      setReportReady(true);
      setStep(3);
    }, 3000);
  };

  const calculateROI = () => {
    const rev = parseFloat(formData.monthlyRevenue) || 0;
    const denial = parseFloat(formData.denialRate) || 0;
    const annualLoss = rev * (denial / 100) * 12;
    const annualRecovery = annualLoss * 0.85; // Assume 85% recovery rate
    return {
      annualLoss: annualLoss.toLocaleString('en-US', { style: 'currency', currency: 'USD' }),
      annualRecovery: annualRecovery.toLocaleString('en-US', { style: 'currency', currency: 'USD' }),
      monthlyGain: (annualRecovery / 12).toLocaleString('en-US', { style: 'currency', currency: 'USD' })
    };
  };

  const results = calculateROI();

  return (
    <div className="bento-card !bg-soft-ice dark:!bg-gray-800 p-8 lg:p-12 border-none shadow-premium relative overflow-hidden">
      <div className="relative z-10 max-w-3xl mx-auto">
        <div className="text-center mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-navy/5 text-primary-navy font-bold text-sm tracking-wide uppercase">
            <Calculator size={16} className="text-teal-accent" /> ROI Engine
          </div>
          <h3 className="text-4xl font-black text-primary-navy tracking-tighter">
            Instant ROI <span className="text-teal-accent italic">Report Generator.</span>
          </h3>
          <p className="text-muted-text">Quantify your practice's revenue leakage in 60 seconds.</p>
        </div>

        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.form 
              key="step1"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              onSubmit={(e) => { e.preventDefault(); setStep(2); }}
              className="space-y-6"
            >
              <div className="grid md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-muted-text">Average Monthly Revenue</label>
                  <input 
                    type="number" 
                    placeholder="$0.00"
                    required
                    className="w-full p-5 rounded-2xl bg-white border border-gray-100 focus:ring-2 focus:ring-teal-accent transition-all font-bold text-lg"
                    value={formData.monthlyRevenue}
                    onChange={(e) => setFormData({...formData, monthlyRevenue: e.target.value})}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-muted-text">Current Denial Rate (%)</label>
                  <input 
                    type="number" 
                    placeholder="e.g. 15"
                    required
                    className="w-full p-5 rounded-2xl bg-white border border-gray-100 focus:ring-2 focus:ring-teal-accent transition-all font-bold text-lg"
                    value={formData.denialRate}
                    onChange={(e) => setFormData({...formData, denialRate: e.target.value})}
                  />
                </div>
              </div>
              <button 
                type="submit"
                className="w-full bg-primary-navy text-white py-6 rounded-2xl font-black uppercase tracking-widest text-sm hover:bg-teal-accent transition-all flex items-center justify-center gap-3 shadow-xl"
              >
                Next Step <ArrowRight size={20} />
              </button>
            </motion.form>
          )}

          {step === 2 && (
            <motion.form 
              key="step2"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              onSubmit={handleGenerate}
              className="space-y-6"
            >
              <div className="space-y-2">
                <label className="text-[10px] font-black uppercase tracking-widest text-muted-text">Practice Specialty</label>
                <select 
                  required
                  className="w-full p-5 rounded-2xl bg-white border border-gray-100 focus:ring-2 focus:ring-teal-accent transition-all font-bold text-lg"
                  value={formData.specialty}
                  onChange={(e) => setFormData({...formData, specialty: e.target.value})}
                >
                  <option value="">Select Specialty</option>
                  <option value="cardiology">Cardiology</option>
                  <option value="orthopedics">Orthopedics</option>
                  <option value="mental-health">Mental Health</option>
                  <option value="obgyn">OB/GYN</option>
                  <option value="family-medicine">Family Medicine</option>
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <button 
                  type="button"
                  onClick={() => setStep(1)}
                  className="py-6 rounded-2xl border border-gray-200 font-black uppercase tracking-widest text-xs hover:bg-gray-50 transition-all"
                >
                  Back
                </button>
                <button 
                  type="submit"
                  disabled={isGenerating}
                  className="bg-teal-accent text-white py-6 rounded-2xl font-black uppercase tracking-widest text-sm hover:bg-primary-navy transition-all flex items-center justify-center gap-3 shadow-xl disabled:opacity-50"
                >
                  {isGenerating ? (
                    <>
                      <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>Generate Report <FileDown size={20} /></>
                  )}
                </button>
              </div>
            </motion.form>
          )}

          {step === 3 && (
            <motion.div 
              key="step3"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="space-y-8"
            >
              <div className="p-8 rounded-[2.5rem] bg-white shadow-2xl border border-teal-accent/20 space-y-8">
                <div className="flex justify-between items-center">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-full bg-emerald-500 text-white flex items-center justify-center">
                      <CheckCircle2 size={24} />
                    </div>
                    <p className="font-black text-primary-navy uppercase tracking-tighter text-xl">Report Generated</p>
                  </div>
                  <div className="px-4 py-1 rounded-full bg-teal-accent/10 text-teal-accent text-[10px] font-black uppercase tracking-widest">
                    Forensic Grade
                  </div>
                </div>

                <div className="grid md:grid-cols-3 gap-6">
                  <div className="p-6 rounded-2xl bg-soft-ice space-y-1">
                    <p className="text-[10px] font-black uppercase tracking-widest text-muted-text">Annual Leakage</p>
                    <p className="text-2xl font-black text-red-500">{results.annualLoss}</p>
                  </div>
                  <div className="p-6 rounded-2xl bg-teal-accent/5 space-y-1 border border-teal-accent/10">
                    <p className="text-[10px] font-black uppercase tracking-widest text-teal-accent">Potential Recovery</p>
                    <p className="text-2xl font-black text-primary-navy">{results.annualRecovery}</p>
                  </div>
                  <div className="p-6 rounded-2xl bg-primary-navy text-white space-y-1">
                    <p className="text-[10px] font-black uppercase tracking-widest opacity-40">Monthly Gain</p>
                    <p className="text-2xl font-black text-teal-accent">{results.monthlyGain}</p>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex items-center gap-4 p-4 rounded-xl bg-emerald-50 border border-emerald-100">
                    <TrendingUp className="text-emerald-500" size={20} />
                    <p className="text-sm font-bold text-emerald-800">
                      Forensic optimization could increase your net collection rate by <span className="text-emerald-600">8.4%</span>.
                    </p>
                  </div>
                  <button className="w-full bg-primary-navy text-white py-5 rounded-2xl font-black uppercase tracking-widest text-sm hover:bg-teal-accent transition-all flex items-center justify-center gap-3">
                    Download Full PDF Report <FileDown size={20} />
                  </button>
                </div>
              </div>
              <button 
                onClick={() => setStep(1)}
                className="w-full py-4 text-xs font-black text-muted-text uppercase tracking-[0.2em] hover:text-primary-navy transition-colors"
              >
                Start New Calculation
              </button>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full opacity-[0.03] pointer-events-none">
        <BarChart3 className="absolute top-10 right-10 w-64 h-64 rotate-12" />
        <PieChart className="absolute bottom-10 left-10 w-48 h-48 -rotate-12" />
      </div>
    </div>
  );
};

export default ROIReportGenerator;

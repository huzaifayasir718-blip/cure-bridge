import React from 'react';
import { motion } from 'framer-motion';
import { Star, Quote, CheckCircle2 } from 'lucide-react';

const testimonials = [
  {
    quote: "Cure Bridge didn't just take over our billing; they forensicly audited our entire revenue cycle. We saw a 14% increase in net collections within the first 90 days.",
    author: "Dr. Michael Chen",
    role: "Managing Partner",
    practice: "Coastal Cardiology Group",
    verified: true,
    image: "https://images.unsplash.com/photo-1612349317150-e413f6a5b16d?q=80&w=100&auto=format&fit=crop"
  },
  {
    quote: "The transparency is what sets them apart. I can see exactly where every claim is in the pipeline. Their denial management team is relentless.",
    author: "Sarah Jenkins",
    role: "Practice Administrator",
    practice: "Summit Orthopedics",
    verified: true,
    image: "https://images.unsplash.com/photo-1594824436951-7f1267da428f?q=80&w=100&auto=format&fit=crop"
  },
  {
    quote: "Switching to Cure Bridge was the best financial decision we've made. Our days in A/R dropped from 52 to 24. They truly understand the Texas payer landscape.",
    author: "Dr. Robert Martinez",
    role: "Founder",
    practice: "Lone Star Family Medicine",
    verified: true,
    image: "https://images.unsplash.com/photo-1622253692010-333f2da6031d?q=80&w=100&auto=format&fit=crop"
  },
  {
    quote: "Their specialty-certified coders found gaps in our documentation that were costing us thousands every week. The ROI was immediate.",
    author: "Dr. Emily Watson",
    role: "Medical Director",
    practice: "Watson Pediatrics & Wellness",
    verified: true,
    image: "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?q=80&w=100&auto=format&fit=crop"
  },
  {
    quote: "The forensic audit they performed uncovered $120k in aged claims we thought were lost forever. They recovered 85% of it.",
    author: "James Wilson",
    role: "CEO",
    practice: "Metro Specialty Surgery Center",
    verified: true,
    image: "https://images.unsplash.com/photo-1537368910025-700350fe46c7?q=80&w=100&auto=format&fit=crop"
  },
  {
    quote: "Finally, an RCM partner that speaks the language of independent practice. No more black-box billing. Just results and clear reporting.",
    author: "Dr. Linda Garcia",
    role: "Owner",
    practice: "Garcia Internal Medicine",
    verified: true,
    image: "https://images.unsplash.com/photo-1527613426496-f139ce96c52a?q=80&w=100&auto=format&fit=crop"
  }
];

const Testimonials = () => {
  return (
    <div className="container mx-auto">
      <div className="text-center max-w-4xl mx-auto mb-20 space-y-6">
        <h2 className="text-5xl lg:text-6xl font-black text-primary-navy dark:text-white tracking-tighter">
          Voice of <span className="text-teal-accent italic">Authority.</span>
        </h2>
        <p className="text-2xl text-primary-navy/80 dark:text-gray-300 leading-relaxed">Hear from the practice leaders who have revolutionized their revenue cycles with Cure Bridge.</p>
      </div>

      <div className="grid md:grid-cols-3 gap-8">
        {testimonials.map((t, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="p-10 bg-white rounded-[3rem] border border-gray-100 shadow-sm hover:shadow-xl transition-all relative group"
          >
            <div className="absolute -top-6 left-10 w-12 h-12 bg-teal-accent rounded-2xl flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform">
              <Quote size={24} fill="currentColor" />
            </div>
            
            <div className="space-y-6">
              <div className="flex gap-1 text-yellow-500">
                {[1, 2, 3, 4, 5].map(star => <Star key={star} size={16} fill="currentColor" />)}
              </div>
              
              <p className="text-lg text-primary-navy font-medium leading-relaxed italic">
                "{t.quote}"
              </p>
              
              <div className="pt-6 border-t border-gray-100 flex items-center gap-4">
                <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-soft-ice">
                  <img src={t.image} alt={t.author} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <p className="font-bold text-primary-navy">{t.author}</p>
                    {t.verified && <CheckCircle2 size={14} className="text-teal-accent" />}
                  </div>
                  <p className="text-xs font-bold text-muted-text uppercase tracking-widest">{t.role}</p>
                  <p className="text-xs text-teal-accent font-bold">{t.practice}</p>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
      
      <div className="mt-20 p-8 bg-primary-navy rounded-[3rem] text-center">
        <p className="text-white/60 text-sm font-bold uppercase tracking-[0.3em] mb-4 text-balance">Trusted by 500+ Providers Nationwide</p>
        <div className="flex flex-wrap justify-center items-center gap-8 md:gap-16 opacity-40 grayscale invert">
           <span className="text-xl font-black tracking-tighter text-white">MGMA Member</span>
           <span className="text-xl font-black tracking-tighter text-white">HBMA Certified</span>
           <span className="text-xl font-black tracking-tighter text-white">AAPC Partner</span>
           <span className="text-xl font-black tracking-tighter text-white">HIPAA Secure</span>
        </div>
      </div>
    </div>
  );
};

export default Testimonials;

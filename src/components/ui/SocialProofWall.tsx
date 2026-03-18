import React from 'react';
import { motion } from 'framer-motion';
import { Twitter, MessageSquare, Facebook, Instagram, Star, Quote } from 'lucide-react';

const SocialProofWall = () => {
  const testimonials = [
    {
      id: 1,
      platform: 'Twitter',
      icon: <Twitter size={16} className="text-[#1DA1F2]" />,
      author: '@DrSarahMiller',
      role: 'Cardiologist, TX',
      content: "Switching to @CureBridgeRCM was the best decision for our practice. Revenue up 22% in 3 months. The forensic audit is no joke! 🚀 #MedTwitter #RCM",
      date: '2h ago'
    },
    {
      id: 2,
      platform: 'Discord',
      icon: <MessageSquare size={16} className="text-[#5865F2]" />,
      author: 'PracticeManager99',
      role: 'Admin, FL',
      content: "Just got our first recovery report from Cure Bridge. They found $12k in underpaid BCBS claims from last year alone. Absolute game changers.",
      date: '5h ago'
    },
    {
      id: 3,
      platform: 'Instagram',
      icon: <Instagram size={16} className="text-[#E4405F]" />,
      author: 'vibrant_health_clinic',
      role: 'Multi-specialty, CA',
      content: "Workflow optimization isn't just a buzzword. Our billing team is finally breathing again thanks to the Cure Bridge automation suite. ✨",
      date: '1d ago'
    },
    {
      id: 4,
      platform: 'Facebook',
      icon: <Facebook size={16} className="text-[#1877F2]" />,
      author: 'James Wilson, MD',
      role: 'Internal Medicine',
      content: "The transparency Cure Bridge provides is unmatched. I can see exactly where every dollar is in the cycle. No more 'black box' billing.",
      date: '2d ago'
    },
    {
      id: 5,
      platform: 'Twitter',
      icon: <Twitter size={16} className="text-[#1DA1F2]" />,
      author: '@HealthTechReview',
      role: 'Industry Analyst',
      content: "Cure Bridge RCM is setting a new standard for forensic billing. Their tech-first approach is exactly what independent practices need right now.",
      date: '3d ago'
    },
    {
      id: 6,
      platform: 'LinkedIn',
      icon: <Star size={16} className="text-teal-accent" />,
      author: 'Elena Rodriguez',
      role: 'CFO, Regional Health',
      content: "We've worked with several RCM firms, but Cure Bridge's ability to identify and recover lost revenue from old contracts is unparalleled.",
      date: '4d ago'
    }
  ];

  return (
    <div className="py-12">
      <div className="columns-1 md:columns-2 lg:columns-3 gap-6 space-y-6">
        {testimonials.map((t, i) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="break-inside-avoid bento-card p-6 bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 hover:border-teal-accent/30 hover:shadow-xl transition-all group"
          >
            <div className="flex justify-between items-start mb-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-soft-ice dark:bg-gray-700 flex items-center justify-center font-bold text-primary-navy dark:text-white">
                  {t.author[0] === '@' ? t.author[1] : t.author[0]}
                </div>
                <div>
                  <p className="font-black text-sm text-primary-navy dark:text-white">{t.author}</p>
                  <p className="text-[10px] font-bold text-muted-text dark:text-gray-400 uppercase tracking-widest">{t.role}</p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="text-[10px] font-bold text-muted-text dark:text-gray-400">{t.date}</span>
                {t.icon}
              </div>
            </div>
            
            <div className="relative">
              <Quote className="absolute -top-2 -left-2 text-teal-accent/10" size={32} />
              <p className="text-sm leading-relaxed text-primary-navy/80 dark:text-gray-300 relative z-10 italic">
                "{t.content}"
              </p>
            </div>

            <div className="mt-4 pt-4 border-t border-gray-50 dark:border-gray-700 flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star key={i} size={12} className="fill-teal-accent text-teal-accent" />
              ))}
            </div>
          </motion.div>
        ))}
      </div>
      
      <div className="mt-12 text-center">
        <div className="inline-flex items-center gap-4 p-4 rounded-2xl bg-primary-navy text-white">
          <div className="flex -space-x-3">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="w-8 h-8 rounded-full border-2 border-primary-navy bg-teal-accent flex items-center justify-center text-[10px] font-bold">
                {String.fromCharCode(64 + i)}
              </div>
            ))}
          </div>
          <p className="text-sm font-bold">Join 4,200+ practices dominating their revenue cycle.</p>
        </div>
      </div>
    </div>
  );
};

export default SocialProofWall;

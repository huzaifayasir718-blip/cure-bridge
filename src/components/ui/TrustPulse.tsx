import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Users, CheckCircle2 } from 'lucide-react';

const TrustPulse = () => {
  const [currentNotification, setCurrentNotification] = useState(0);
  const [isVisible, setIsVisible] = useState(false);

  const notifications = [
    { name: 'Dr. Aris T.', action: 'just recovered $12k in denials', location: 'Texas' },
    { name: 'Midwest Cardiology', action: 'booked a Revenue Audit', location: 'Illinois' },
    { name: 'Dr. Sarah M.', action: 'switched to Cure Bridge', location: 'California' },
    { name: 'Pediatric Group', action: 'increased collections by 14%', location: 'New York' },
  ];

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 3000);
    const interval = setInterval(() => {
      setIsVisible(false);
      setTimeout(() => {
        setCurrentNotification((prev) => (prev + 1) % notifications.length);
        setIsVisible(true);
      }, 1000);
    }, 8000);

    return () => {
      clearTimeout(timer);
      clearInterval(interval);
    };
  }, []);

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0, x: -50, scale: 0.8 }}
          animate={{ opacity: 1, x: 0, scale: 1 }}
          exit={{ opacity: 0, x: -50, scale: 0.8 }}
          className="fixed bottom-8 left-8 z-50 hidden md:block"
        >
          <div className="bg-white/90 backdrop-blur-xl border border-gray-100 shadow-2xl rounded-2xl p-4 flex items-center gap-4 max-w-sm">
            <div className="w-12 h-12 rounded-full bg-teal-accent/10 text-teal-accent flex items-center justify-center shrink-0">
              <Users size={24} />
            </div>
            <div>
              <p className="text-sm font-bold text-primary-navy">
                {notifications[currentNotification].name} <span className="font-normal text-muted-text">{notifications[currentNotification].action}</span>
              </p>
              <div className="flex items-center gap-2 mt-1">
                <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
                <p className="text-[10px] font-black text-muted-text uppercase tracking-widest">Verified • {notifications[currentNotification].location}</p>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default TrustPulse;

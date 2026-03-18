import React from 'react';
import { motion } from 'framer-motion';
import { Trophy, Medal, Crown, TrendingUp, Star, MapPin } from 'lucide-react';

const NationalLeaderboard = () => {
  const leaders = [
    { id: 1, name: 'Northwest Cardiology Group', region: 'Seattle, WA', recovered: '$412,000', efficiency: '99.2%', rank: 1, trend: 'up' },
    { id: 2, name: 'Sunshine Orthopedics', region: 'Miami, FL', recovered: '$388,500', efficiency: '98.7%', rank: 2, trend: 'up' },
    { id: 3, name: 'Lone Star Family Health', region: 'Austin, TX', recovered: '$345,200', efficiency: '98.1%', rank: 3, trend: 'stable' },
    { id: 4, name: 'Empire State Mental Health', region: 'New York, NY', recovered: '$298,000', efficiency: '97.5%', rank: 4, trend: 'up' },
    { id: 5, name: 'Golden Gate Pediatrics', region: 'San Francisco, CA', recovered: '$275,400', efficiency: '97.2%', rank: 5, trend: 'down' },
  ];

  return (
    <div className="bento-card bg-white p-8 lg:p-12 shadow-premium border-none relative overflow-hidden">
      <div className="relative z-10 space-y-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary-navy/5 text-primary-navy font-bold text-sm tracking-wide uppercase">
              <Trophy size={16} className="text-teal-accent" /> National Rankings
            </div>
            <h3 className="text-3xl font-black text-primary-navy">Provider <span className="text-teal-accent">Leaderboard.</span></h3>
            <p className="text-muted-text">Top performing practices reclaiming their revenue in 2024.</p>
          </div>
          <div className="flex gap-4">
            <div className="text-center p-4 rounded-2xl bg-soft-ice">
              <p className="text-2xl font-black text-primary-navy">4,280</p>
              <p className="text-[10px] font-black uppercase tracking-widest text-muted-text">Active Practices</p>
            </div>
            <div className="text-center p-4 rounded-2xl bg-teal-accent text-white">
              <p className="text-2xl font-black">$842M</p>
              <p className="text-[10px] font-black uppercase tracking-widest opacity-60">Total Recovered</p>
            </div>
          </div>
        </div>

        <div className="space-y-4">
          {leaders.map((leader, i) => (
            <motion.div
              key={leader.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
              className={`p-6 rounded-2xl border transition-all flex flex-col md:flex-row items-center justify-between gap-6 ${
                leader.rank === 1 ? 'bg-primary-navy text-white border-none shadow-xl scale-[1.02]' : 'bg-soft-ice border-gray-100 hover:border-teal-accent/30'
              }`}
            >
              <div className="flex items-center gap-6 w-full md:w-auto">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center font-black text-xl ${
                  leader.rank === 1 ? 'bg-teal-accent text-white' : 
                  leader.rank === 2 ? 'bg-amber-100 text-amber-600' : 
                  leader.rank === 3 ? 'bg-slate-200 text-slate-600' : 'bg-white text-muted-text'
                }`}>
                  {leader.rank === 1 ? <Crown size={24} /> : leader.rank}
                </div>
                <div>
                  <p className="font-black text-lg">{leader.name}</p>
                  <p className={`text-xs flex items-center gap-1 ${leader.rank === 1 ? 'text-white/60' : 'text-muted-text'}`}>
                    <MapPin size={12} /> {leader.region}
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-8 w-full md:w-auto">
                <div className="text-center md:text-left">
                  <p className={`text-[10px] font-black uppercase tracking-widest ${leader.rank === 1 ? 'text-white/40' : 'text-muted-text'}`}>Recovered</p>
                  <p className={`text-xl font-black ${leader.rank === 1 ? 'text-teal-accent' : 'text-primary-navy'}`}>{leader.recovered}</p>
                </div>
                <div className="text-center md:text-left">
                  <p className={`text-[10px] font-black uppercase tracking-widest ${leader.rank === 1 ? 'text-white/40' : 'text-muted-text'}`}>Efficiency</p>
                  <p className="text-xl font-black">{leader.efficiency}</p>
                </div>
                <div className="flex items-center justify-center md:justify-end">
                  <div className={`px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest flex items-center gap-1 ${
                    leader.trend === 'up' ? 'bg-emerald-500/20 text-emerald-400' : 
                    leader.trend === 'down' ? 'bg-red-500/20 text-red-400' : 'bg-white/10 text-white/40'
                  }`}>
                    <TrendingUp size={12} className={leader.trend === 'down' ? 'rotate-180' : ''} /> {leader.trend}
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="pt-6 text-center">
          <button className="text-sm font-black text-teal-accent uppercase tracking-[0.2em] hover:text-primary-navy transition-colors flex items-center gap-2 mx-auto">
            View Full National Rankings <Star size={16} />
          </button>
        </div>
      </div>
      
      {/* Decorative Background */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-teal-accent/5 blur-[100px] rounded-full -translate-y-1/2 translate-x-1/2" />
    </div>
  );
};

export default NationalLeaderboard;

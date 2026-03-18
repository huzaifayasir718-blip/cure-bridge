import React from 'react';
import { motion } from 'framer-motion';
import { 
  CheckCircle2, 
  X, 
  ArrowRight, 
  ShieldCheck, 
  Zap, 
  TrendingUp, 
  Award,
  AlertTriangle,
  Sparkles
} from 'lucide-react';
import { Link } from 'react-router-dom';

const Pricing = () => {
  const comparison = [
    { feature: 'Setup Fee', cure: '$0', others: '$2,500 - $5,000' },
    { feature: 'Contract Length', cure: 'Month-to-Month', others: '12 - 24 Months' },
    { feature: 'Net Collection Rate', cure: '98%+', others: '90 - 92%' },
    { feature: 'Credentialing', cure: 'Included', others: '$500/provider' },
    { feature: 'Real-time Dashboards', cure: 'Included', others: 'Extra Fee' },
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="bg-soft-ice py-24 relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10 text-center max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-teal-accent/10 text-teal-accent font-bold text-sm tracking-wide uppercase">
              <Sparkles size={16} /> Performance-Based Model
            </div>
            <h1 className="text-6xl lg:text-[7.5rem] font-display font-black text-primary-navy dark:text-white tracking-tighter leading-[0.9]">
              We Only Win <br />
              <span className="text-teal-accent">When You Win.</span>
            </h1>
            <p className="text-2xl text-primary-navy/80 dark:text-gray-300 leading-relaxed max-w-3xl mx-auto">
              No hidden fees. No long-term contracts. Just a simple, performance-based percentage of what we actually collect for you.
            </p>
          </motion.div>
        </div>
      </section>

      {/* The "Cost of Inaction" Section */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="bg-primary-navy rounded-[3rem] p-12 lg:p-20 text-white relative overflow-hidden">
            <div className="grid lg:grid-cols-2 gap-16 items-center relative z-10">
              <div className="space-y-8">
                <h2 className="text-4xl lg:text-5xl font-black leading-tight">
                  The Real Cost of <br />
                  <span className="text-red-500">Doing Nothing.</span>
                </h2>
                <p className="text-lg text-white/60 leading-relaxed">
                  Most practices lose 5-15% of their potential revenue to poor coding, unmanaged denials, and slow A/R follow-up. On a $1M practice, that's $150,000 lost every single year.
                </p>
                <div className="space-y-4">
                  {[
                    'Average 8% revenue leakage from under-coding',
                    '35% of denials are never resubmitted by generalist firms',
                    'High staff turnover costs in-house billing teams $25k+ per hire'
                  ].map((item, i) => (
                    <div key={i} className="flex items-center gap-3 text-white/80 font-bold">
                      <AlertTriangle className="text-red-500" size={20} />
                      {item}
                    </div>
                  ))}
                </div>
              </div>
              <div className="glass-card p-10 rounded-3xl border-white/10 text-center space-y-6">
                <p className="text-sm font-black uppercase tracking-widest text-teal-accent">The Cure Bridge ROI</p>
                <p className="text-6xl font-black">$150,000+</p>
                <p className="text-xl font-bold">Potential Annual Recovery</p>
                <p className="text-white/50 text-sm italic">Based on a typical $1M/year specialty practice switching from a generalist firm.</p>
                <Link to="/contact" className="block w-full py-4 rounded-xl bg-teal-accent text-white font-black uppercase tracking-widest text-sm hover:bg-teal-600 transition-all">
                  Calculate My ROI
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Tiers (Value-Based) */}
      <section className="py-24 bg-soft-ice">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-5xl font-black text-primary-navy">Simple, <span className="text-teal-accent">Transparent</span> Pricing</h2>
            <p className="text-muted-text text-lg mt-4">We charge a flat percentage of net collections. No setup fees, no hidden costs.</p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Growth Tier */}
            <div className="bento-card bg-white p-10 flex flex-col">
              <div className="mb-8">
                <h3 className="text-2xl font-bold text-primary-navy">Growth</h3>
                <p className="text-muted-text text-sm mt-2">For emerging practices</p>
              </div>
              <div className="mb-8">
                <p className="text-5xl font-black text-primary-navy">6.5%</p>
                <p className="text-xs font-black text-muted-text uppercase tracking-widest mt-2">Of Net Collections</p>
              </div>
              <ul className="space-y-4 mb-10 flex-grow">
                {['Full Cycle Billing', 'Certified Coding', 'Denial Management', 'Basic Reporting'].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm font-bold text-primary-navy">
                    <CheckCircle2 className="text-teal-accent" size={18} />
                    {item}
                  </li>
                ))}
              </ul>
              <Link to="/contact" className="w-full py-4 rounded-xl border-2 border-primary-navy text-primary-navy font-black uppercase tracking-widest text-xs text-center hover:bg-primary-navy hover:text-white transition-all">
                Get Started
              </Link>
            </div>

            {/* Scale Tier (Popular) */}
            <div className="bento-card !bg-primary-navy text-white p-10 flex flex-col relative scale-105 shadow-2xl z-10">
              <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-teal-accent text-white px-4 py-1 rounded-full text-[10px] font-black uppercase tracking-widest">Most Popular</div>
              <div className="mb-8">
                <h3 className="text-2xl font-bold">Scale</h3>
                <p className="text-white/60 text-sm mt-2">For high-volume practices</p>
              </div>
              <div className="mb-8">
                <p className="text-5xl font-black text-teal-accent">5.5%</p>
                <p className="text-xs font-black text-white/40 uppercase tracking-widest mt-2">Of Net Collections</p>
              </div>
              <ul className="space-y-4 mb-10 flex-grow">
                {['Everything in Growth', 'Priority A/R Follow-up', 'Real-time KPI Dashboards', 'Monthly Strategy Calls', 'Free Credentialing'].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm font-bold">
                    <CheckCircle2 className="text-teal-accent" size={18} />
                    {item}
                  </li>
                ))}
              </ul>
              <Link to="/contact" className="w-full py-4 rounded-xl bg-teal-accent text-white font-black uppercase tracking-widest text-xs text-center hover:bg-white hover:text-primary-navy transition-all">
                Book My Audit
              </Link>
            </div>

            {/* Enterprise Tier */}
            <div className="bento-card bg-white p-10 flex flex-col">
              <div className="mb-8">
                <h3 className="text-2xl font-bold text-primary-navy">Enterprise</h3>
                <p className="text-muted-text text-sm mt-2">For groups & health systems</p>
              </div>
              <div className="mb-8">
                <p className="text-5xl font-black text-primary-navy">Custom</p>
                <p className="text-xs font-black text-muted-text uppercase tracking-widest mt-2">Volume-Based Pricing</p>
              </div>
              <ul className="space-y-4 mb-10 flex-grow">
                {['Dedicated RCM Team', 'Custom API Integrations', 'On-site Training', 'Quarterly Business Reviews', 'Compliance Audits'].map((item, i) => (
                  <li key={i} className="flex items-center gap-3 text-sm font-bold text-primary-navy">
                    <CheckCircle2 className="text-teal-accent" size={18} />
                    {item}
                  </li>
                ))}
              </ul>
              <Link to="/contact" className="w-full py-4 rounded-xl border-2 border-primary-navy text-primary-navy font-black uppercase tracking-widest text-xs text-center hover:bg-primary-navy hover:text-white transition-all">
                Contact Sales
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Comparison Table */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-4xl font-black text-primary-navy">How We Compare</h2>
          </div>
          <div className="max-w-4xl mx-auto overflow-hidden rounded-[2rem] border border-gray-100 shadow-xl">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-primary-navy text-white">
                  <th className="p-6 font-bold">Feature</th>
                  <th className="p-6 font-bold text-teal-accent text-center">Cure Bridge</th>
                  <th className="p-6 font-bold text-white/40 text-center">Others</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {comparison.map((row, i) => (
                  <tr key={i} className="hover:bg-soft-ice transition-colors">
                    <td className="p-6 font-bold text-primary-navy">{row.feature}</td>
                    <td className="p-6 text-center font-black text-teal-accent">{row.cure}</td>
                    <td className="p-6 text-center text-muted-text">{row.others}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* The "Hormozi" Bonuses */}
      <section className="py-24 bg-soft-ice">
        <div className="container mx-auto px-6">
          <div className="bg-white rounded-[3rem] p-12 lg:p-20 border border-gray-100 shadow-2xl relative overflow-hidden">
            <div className="relative z-10">
              <div className="text-center max-w-3xl mx-auto mb-16">
                <h2 className="text-4xl lg:text-5xl font-black text-primary-navy">Wait, There's <span className="text-teal-accent">More.</span></h2>
                <p className="text-lg text-muted-text mt-4">When you partner with Cure Bridge, you get these high-value bonuses for FREE.</p>
              </div>
              <div className="grid md:grid-cols-2 gap-8">
                {[
                  { title: 'Free Credentialing', value: '$2,500 Value', desc: 'We handle all payer credentialing for your providers at no extra cost.' },
                  { title: 'Payer Contract Audit', value: '$1,500 Value', desc: 'We benchmark your current contracts and identify negotiation opportunities.' },
                  { title: 'Staff Training Portal', value: '$997 Value', desc: 'Access to our library of front-desk and clinical documentation training.' },
                  { title: 'Real-time KPI Dashboard', value: '$1,200 Value', desc: 'Customized financial dashboards for your practice, accessible 24/7.' }
                ].map((bonus, i) => (
                  <div key={i} className="p-8 rounded-2xl bg-soft-ice border border-gray-100 flex gap-6">
                    <div className="w-12 h-12 rounded-full bg-teal-accent text-white flex items-center justify-center shrink-0">
                      <Sparkles size={24} />
                    </div>
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <h4 className="text-xl font-bold text-primary-navy">{bonus.title}</h4>
                        <span className="text-[10px] font-black text-teal-accent uppercase tracking-widest">{bonus.value}</span>
                      </div>
                      <p className="text-sm text-muted-text">{bonus.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final CTA with Guarantee */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6 text-center">
          <div className="max-w-4xl mx-auto space-y-10">
            <div className="inline-flex items-center gap-2 px-6 py-2 rounded-full bg-red-50 text-red-500 font-bold border border-red-100">
              <ShieldCheck size={20} /> 100% Risk-Free Guarantee
            </div>
            <h2 className="text-6xl lg:text-8xl font-display font-black text-primary-navy leading-[0.9] tracking-tighter">
              98% Net Collection <br />
              <span className="text-teal-accent">Or You Don't Pay.</span>
            </h2>
            <p className="text-xl text-muted-text max-w-2xl mx-auto">
              If we don't hit our performance benchmarks within the first 90 days, we'll waive our management fees until we do. That's how confident we are in our results.
            </p>
            <div className="flex flex-wrap justify-center gap-6">
              <Link to="/contact" className="bg-conversion-red text-white px-12 py-6 rounded-2xl font-black text-xl hover:bg-red-600 transition-all shadow-xl">
                Claim My Free Audit
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Pricing;

import React from 'react';
import { motion } from 'motion/react';
import { Search, BookOpen, Video, FileText, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export function Resources() {
  const articles = [
    { title: '2024 Guide to OBGYN Billing Codes', category: 'Guide', date: 'Mar 12, 2024', image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=400&auto=format&fit=crop' },
    { title: 'How to Reduce Claim Denials by 40%', category: 'Whitepaper', date: 'Feb 28, 2024', image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=400&auto=format&fit=crop' },
    { title: 'The Future of AI in Revenue Cycle Management', category: 'Article', date: 'Feb 15, 2024', image: 'https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?q=80&w=400&auto=format&fit=crop' },
    { title: 'Understanding the New E/M Coding Changes', category: 'Webinar', date: 'Jan 20, 2024', image: 'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?q=80&w=400&auto=format&fit=crop' },
    { title: 'Top 5 Billing Mistakes in Psychiatry', category: 'Article', date: 'Jan 05, 2024', image: 'https://images.unsplash.com/photo-1551076805-e18690c5e458?q=80&w=400&auto=format&fit=crop' },
    { title: 'Credentialing Checklist for New Practices', category: 'Checklist', date: 'Dec 15, 2023', image: 'https://images.unsplash.com/photo-1586281380349-632531db7ed4?q=80&w=400&auto=format&fit=crop' },
  ];

  return (
    <div className="pt-32 pb-24">
      <div className="container mx-auto px-6">
        <div className="max-w-3xl mb-20 space-y-6">
          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-5xl lg:text-6xl font-bold text-primary-navy"
          >
            Insights & <span className="text-teal-accent">Resources</span>
          </motion.h1>
          <p className="text-xl text-muted-text">
            Stay informed with the latest healthcare billing trends, regulatory updates, and practice management tips.
          </p>
        </div>

        {/* Search & Filter */}
        <div className="flex flex-col md:flex-row gap-4 mb-12">
          <div className="relative flex-grow max-w-md">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-text" size={20} />
            <input 
              type="text" 
              placeholder="Search articles, guides..." 
              className="w-full pl-12 pr-6 py-4 bg-soft-ice border border-gray-200 rounded-2xl focus:outline-none focus:border-teal-accent transition-all"
            />
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0">
            {['All', 'Guides', 'Articles', 'Webinars', 'Whitepapers'].map((cat) => (
              <button key={cat} className="px-6 py-4 bg-white border border-gray-200 rounded-2xl font-bold text-sm hover:border-teal-accent hover:text-teal-accent transition-all whitespace-nowrap">
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Featured Post */}
        <div className="mb-20">
          <Link to="/resources" className="group">
            <div className="grid lg:grid-cols-2 gap-12 items-center bg-primary-navy rounded-[3rem] overflow-hidden text-white">
              <div className="h-full min-h-[400px]">
                <img 
                  src="https://images.unsplash.com/photo-1576091160550-2173ff9e5eb3?q=80&w=800&auto=format&fit=crop" 
                  alt="Featured Article" 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
              <div className="p-12 lg:p-20 space-y-6">
                <span className="px-4 py-1 bg-teal-accent rounded-full text-xs font-bold uppercase tracking-widest">Featured Guide</span>
                <h2 className="text-4xl font-bold leading-tight">The Definitive Guide to Maximizing Practice Revenue in 2024</h2>
                <p className="text-lg text-white/60 leading-relaxed">
                  Learn the 10 critical strategies that top-performing private practices use to maintain healthy cash flow and minimize administrative overhead.
                </p>
                <div className="flex items-center gap-2 font-bold text-teal-accent group-hover:gap-4 transition-all">
                  Read the Guide <ArrowRight size={20} />
                </div>
              </div>
            </div>
          </Link>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
          {articles.map((article, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.1 }}
              className="group cursor-pointer"
            >
              <div className="rounded-[2rem] overflow-hidden mb-6 relative aspect-[4/3]">
                <img 
                  src={article.image} 
                  alt={article.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 bg-white/90 backdrop-blur-md rounded-lg text-[10px] font-bold uppercase tracking-widest text-primary-navy shadow-sm">
                    {article.category}
                  </span>
                </div>
              </div>
              <p className="text-xs font-bold text-teal-accent uppercase tracking-widest mb-3">{article.date}</p>
              <h3 className="text-2xl font-bold text-primary-navy group-hover:text-teal-accent transition-colors leading-snug">
                {article.title}
              </h3>
            </motion.div>
          ))}
        </div>

        {/* Newsletter */}
        <div className="mt-32 p-12 lg:p-20 bg-soft-ice rounded-[3rem] text-center space-y-8 border border-gray-200">
          <div className="max-w-2xl mx-auto space-y-4">
            <h2 className="text-3xl lg:text-4xl font-bold text-primary-navy">Get RCM Insights Delivered</h2>
            <p className="text-muted-text">Join 5,000+ practice managers receiving our bi-weekly newsletter on billing best practices.</p>
          </div>
          <form className="max-w-md mx-auto flex gap-2" onSubmit={(e) => e.preventDefault()}>
            <input 
              type="email" 
              placeholder="Enter your email" 
              className="flex-grow px-6 py-4 bg-white border border-gray-200 rounded-xl focus:outline-none focus:border-teal-accent transition-all"
            />
            <button className="bg-primary-navy text-white px-8 py-4 rounded-xl font-bold hover:bg-deep-blue transition-all">
              Subscribe
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}

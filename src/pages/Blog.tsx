import React from 'react';
import { motion } from 'framer-motion';
import { 
  Search, 
  ArrowRight, 
  Calendar, 
  User, 
  Tag,
  Sparkles,
  TrendingUp,
  ShieldCheck
} from 'lucide-react';
import { Link } from 'react-router-dom';
import LeadMagnet from '../components/ui/LeadMagnet';

const Blog = () => {
  const posts = [
    {
      id: 1,
      title: 'The 2024 Guide to Payer Reimbursement Trends',
      excerpt: 'Discover the key shifts in payer policies for 2024 and how your practice can stay ahead of the curve.',
      category: 'Industry Trends',
      date: 'March 15, 2024',
      author: 'Jonathan Bridge',
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop'
    },
    {
      id: 2,
      title: '5 Hidden Revenue Leaks in Private Practices',
      excerpt: 'Most practices lose 5-15% of their revenue to these common billing errors. Learn how to identify and fix them.',
      category: 'RCM Strategy',
      date: 'March 10, 2024',
      author: 'Elena Rodriguez',
      image: 'https://images.unsplash.com/photo-1554224155-8d04cb21cd6c?q=80&w=800&auto=format&fit=crop'
    },
    {
      id: 3,
      title: 'How AI is Revolutionizing Denial Management',
      excerpt: 'Explore how proprietary AI engines are predicting rejections and automating the forensic denial process.',
      category: 'Technology',
      date: 'March 5, 2024',
      author: 'Marcus Chen',
      image: 'https://images.unsplash.com/photo-1532938911079-1b06ac7ceec7?q=80&w=800&auto=format&fit=crop'
    },
    {
      id: 4,
      title: 'The Importance of Specialty-Specific Coding',
      excerpt: 'Why generalist billing firms often miss the nuances that lead to maximum reimbursement for specialized practices.',
      category: 'Coding',
      date: 'February 28, 2024',
      author: 'Sarah Jenkins',
      image: 'https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=800&auto=format&fit=crop'
    }
  ];

  return (
    <div className="pt-20">
      {/* Hero Section */}
      <section className="bg-soft-ice py-24 relative overflow-hidden">
        <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="space-y-8"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-teal-accent/10 text-teal-accent font-bold text-sm tracking-wide uppercase">
                <Sparkles size={16} /> Knowledge Hub
              </div>
              <h1 className="text-6xl lg:text-[7.5rem] font-display font-black text-primary-navy dark:text-white tracking-tighter leading-[0.9]">
                Insights for <br />
                <span className="text-teal-accent">Modern Practices.</span>
              </h1>
              <p className="text-2xl text-primary-navy/80 dark:text-gray-300 leading-relaxed max-w-3xl">
                Expert analysis, industry news, and actionable strategies to help your practice achieve financial excellence.
              </p>
            </motion.div>
          </div>
        </div>
        <div className="absolute top-0 right-0 w-1/3 h-full bg-primary-navy/5 -skew-x-12 transform translate-x-1/2" />
      </section>

      {/* Featured Post */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="bg-primary-navy rounded-[3rem] overflow-hidden shadow-2xl group">
            <div className="grid lg:grid-cols-2">
              <div className="aspect-video lg:aspect-auto relative overflow-hidden">
                <img 
                  src={posts[0].image} 
                  alt={posts[0].title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute top-8 left-8 bg-teal-accent text-white px-4 py-1 rounded-full text-xs font-black uppercase tracking-widest">Featured</div>
              </div>
              <div className="p-12 lg:p-20 flex flex-col justify-center space-y-8 text-white">
                <div className="flex items-center gap-6 text-white/60 text-sm font-bold">
                  <span className="flex items-center gap-2"><Calendar size={16} /> {posts[0].date}</span>
                  <span className="flex items-center gap-2"><Tag size={16} /> {posts[0].category}</span>
                </div>
                <h2 className="text-4xl lg:text-5xl font-black leading-tight group-hover:text-teal-accent transition-colors">
                  {posts[0].title}
                </h2>
                <p className="text-lg text-white/60 leading-relaxed">
                  {posts[0].excerpt}
                </p>
                <Link to={`/blog/${posts[0].id}`} className="inline-flex items-center gap-2 text-teal-accent font-black uppercase tracking-widest text-sm hover:translate-x-2 transition-transform">
                  Read Full Article <ArrowRight size={20} />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="py-24 bg-soft-ice">
        <div className="container mx-auto px-6">
          <div className="mb-24">
            <LeadMagnet 
              title="The 2024 Revenue Cycle Masterclass"
              description="Download our comprehensive 50-page guide on maximizing reimbursement and eliminating denials in the modern healthcare landscape."
              buttonText="Get The Masterclass"
              type="guide"
              image="https://images.unsplash.com/photo-1551076805-e18690c5e458?q=80&w=800&auto=format&fit=crop"
            />
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-12">
            {posts.slice(1).map((post, i) => (
              <motion.div
                key={post.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bento-card bg-white group"
              >
                <div className="aspect-video rounded-2xl overflow-hidden mb-8">
                  <img 
                    src={post.image} 
                    alt={post.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="space-y-4">
                  <div className="flex items-center gap-4 text-xs font-black text-teal-accent uppercase tracking-widest">
                    <span>{post.category}</span>
                    <span className="w-1 h-1 bg-gray-300 rounded-full" />
                    <span className="text-muted-text">{post.date}</span>
                  </div>
                  <h3 className="text-2xl font-bold text-primary-navy group-hover:text-teal-accent transition-colors leading-tight">
                    {post.title}
                  </h3>
                  <p className="text-muted-text text-sm leading-relaxed">
                    {post.excerpt}
                  </p>
                  <Link to={`/blog/${post.id}`} className="inline-flex items-center gap-2 text-primary-navy font-black uppercase tracking-widest text-xs hover:text-teal-accent transition-colors pt-4">
                    Read More <ArrowRight size={16} />
                  </Link>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Newsletter / Lead Magnet */}
      <section className="py-24 bg-white">
        <div className="container mx-auto px-6">
          <div className="bg-teal-accent rounded-[3rem] p-12 lg:p-20 text-white text-center relative overflow-hidden">
            <div className="relative z-10 max-w-3xl mx-auto space-y-8">
              <h2 className="text-5xl font-black leading-tight">Get the RCM <br />Intelligence Report.</h2>
              <p className="text-xl text-white/80">
                Join 2,500+ healthcare leaders who receive our weekly analysis of payer trends and revenue optimization strategies.
              </p>
              <form className="flex flex-col sm:flex-row gap-4 max-w-lg mx-auto">
                <input 
                  type="email" 
                  placeholder="Your work email"
                  className="flex-grow px-8 py-5 rounded-2xl bg-white text-primary-navy outline-none font-bold"
                />
                <button className="bg-primary-navy text-white px-10 py-5 rounded-2xl font-black uppercase tracking-widest text-sm hover:bg-white hover:text-primary-navy transition-all">
                  Subscribe
                </button>
              </form>
              <p className="text-xs font-bold text-white/60">No spam. Just high-value RCM intelligence.</p>
            </div>
            <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2" />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Blog;

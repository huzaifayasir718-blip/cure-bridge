import React from 'react';
import { Link } from 'react-router-dom';
import { Facebook, Twitter, Linkedin, Instagram, Mail, Phone, MapPin, ShieldCheck, MessageSquare, Share2 } from 'lucide-react';

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const footerLinks = [
    {
      title: 'Solutions',
      links: [
        { name: 'Medical Billing', path: '/solutions' },
        { name: 'Medical Coding', path: '/solutions' },
        { name: 'Credentialing', path: '/credentialing' },
        { name: 'Patient Help Desk', path: '/solutions' },
        { name: 'Telehealth Billing', path: '/solutions' },
      ],
    },
    {
      title: 'Specialties',
      links: [
        { name: 'OBGYN', path: '/specialties' },
        { name: 'Psychiatry', path: '/specialties' },
        { name: 'Mental Health', path: '/specialties' },
        { name: 'Dental', path: '/specialties' },
        { name: 'Family Medicine', path: '/specialties' },
      ],
    },
    {
      title: 'Company',
      links: [
        { name: 'About Us', path: '/about' },
        { name: 'Features', path: '/features' },
        { name: 'Why Cure Bridge', path: '/why-cure-bridge' },
        { name: 'Careers', path: '/careers' },
        { name: 'Contact Us', path: '/contact' },
      ],
    },
    {
      title: 'Resources',
      links: [
        { name: 'Blog', path: '/blog' },
        { name: 'FAQ', path: '/faq' },
        { name: 'Pricing', path: '/pricing' },
        { name: 'Support Center', path: '/support' },
      ],
    },
  ];

  return (
    <footer className="bg-primary-navy text-white pt-20 pb-10 px-6">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12 mb-16">
          <div className="lg:col-span-2 space-y-8">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center text-primary-navy font-bold text-xl">
                C
              </div>
              <span className="text-2xl font-display font-black tracking-tighter text-white">
                CURE BRIDGE<span className="text-teal-accent">RCM</span>
              </span>
            </Link>
            <p className="text-white/70 max-w-sm leading-relaxed">
              Cure Bridge RCM is a premium healthcare revenue cycle management partner dedicated to recovering lost revenue and optimizing workflows for private practices across the United States.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <a href="https://facebook.com/curebridgercm" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-teal-accent transition-colors" title="Facebook">
                <Facebook size={20} />
              </a>
              <a href="https://twitter.com/curebridgercm" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-teal-accent transition-colors" title="Twitter / X">
                <Twitter size={20} />
              </a>
              <a href="https://twitter.com/intent/tweet?url=https://curebridgercm.com&text=Check%20out%20Cure%20Bridge%20RCM!" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-teal-accent transition-colors" title="Share on Twitter">
                <Share2 size={20} />
              </a>
              <a href="https://www.linkedin.com/company/cure-bridge-rcm" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-teal-accent transition-colors" title="LinkedIn">
                <Linkedin size={20} />
              </a>
              <a href="https://instagram.com/curebridgercm" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-teal-accent transition-colors" title="Instagram">
                <Instagram size={20} />
              </a>
              <a href="https://discord.gg/curebridgercm" target="_blank" rel="noopener noreferrer" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-teal-accent transition-colors" title="Discord">
                <MessageSquare size={20} />
              </a>
            </div>
          </div>

          {footerLinks.map((section) => (
            <div key={section.title}>
              <h4 className="text-xl font-bold mb-6 text-white">{section.title}</h4>
              <ul className="space-y-4">
                {section.links.map((link) => (
                  <li key={link.name}>
                    <Link to={link.path} className="text-lg text-white/70 hover:text-teal-accent transition-colors">
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Programmatic SEO Section - Massive Search Coverage */}
        <div className="py-12 border-t border-white/5">
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8">
            <div>
              <h5 className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40 mb-4">Specialties</h5>
              <ul className="space-y-2 text-xs font-bold text-white/20">
                <li><Link to="/specialties/cardiology" className="hover:text-teal-accent transition-colors">Cardiology RCM</Link></li>
                <li><Link to="/specialties/obgyn" className="hover:text-teal-accent transition-colors">OB/GYN Billing</Link></li>
                <li><Link to="/specialties/mental-health" className="hover:text-teal-accent transition-colors">Mental Health RCM</Link></li>
                <li><Link to="/specialties/orthopedics" className="hover:text-teal-accent transition-colors">Orthopedic Billing</Link></li>
                <li><Link to="/specialties/pediatrics" className="hover:text-teal-accent transition-colors">Pediatric RCM</Link></li>
              </ul>
            </div>
            <div>
              <h5 className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40 mb-4">Regional Hubs</h5>
              <ul className="space-y-2 text-xs font-bold text-white/20">
                <li><Link to="/regions/texas" className="hover:text-teal-accent transition-colors">Texas Hub</Link></li>
                <li><Link to="/regions/florida" className="hover:text-teal-accent transition-colors">Florida Hub</Link></li>
                <li><Link to="/regions/california" className="hover:text-teal-accent transition-colors">California Hub</Link></li>
                <li><Link to="/campaigns/revenue-recovery-2024" className="hover:text-teal-accent transition-colors">2024 Recovery Campaign</Link></li>
                <li><Link to="/campaigns/texas-vs-florida" className="hover:text-teal-accent transition-colors">Texas vs. Florida Battle</Link></li>
                <li><Link to="/tools/gamification-hub" className="hover:text-teal-accent transition-colors text-teal-accent/80 font-black">Gamification Hub</Link></li>
                <li><Link to="/tools/gamification-hub" className="hover:text-teal-accent transition-colors">ROI Report Generator</Link></li>
              </ul>
            </div>
            <div>
              <h5 className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40 mb-4">Locations</h5>
              <ul className="space-y-2 text-xs font-bold text-white/20">
                <li><Link to="/locations/new-york" className="hover:text-teal-accent transition-colors">New York</Link></li>
                <li><Link to="/locations/miami" className="hover:text-teal-accent transition-colors">Miami</Link></li>
                <li><Link to="/locations/houston" className="hover:text-teal-accent transition-colors">Houston</Link></li>
                <li><Link to="/locations/los-angeles" className="hover:text-teal-accent transition-colors">Los Angeles</Link></li>
              </ul>
            </div>
            <div>
              <h5 className="text-[10px] font-black uppercase tracking-[0.2em] text-white/40 mb-4">RCM Guides</h5>
              <ul className="space-y-2 text-xs font-bold text-white/20">
                <li><Link to="/blog" className="hover:text-teal-accent transition-colors">Denial Management</Link></li>
                <li><Link to="/blog" className="hover:text-teal-accent transition-colors">Payer Rate Guide</Link></li>
                <li><Link to="/blog" className="hover:text-teal-accent transition-colors">Coding Compliance</Link></li>
                <li><Link to="/blog" className="hover:text-teal-accent transition-colors">Audit Checklist</Link></li>
                <li><Link to="/blog" className="hover:text-teal-accent transition-colors">Revenue Growth</Link></li>
              </ul>
            </div>
            <div className="lg:col-span-3 flex flex-col justify-center items-end">
              <div className="flex items-center gap-4 p-6 rounded-2xl bg-white/5 border border-white/10">
                <ShieldCheck className="text-teal-accent" size={32} />
                <div>
                  <p className="text-sm font-bold">HIPAA Compliant & SOC2 Certified</p>
                  <p className="text-xs text-white/40">Your practice data is protected by bank-grade security.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 pt-10 grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="flex flex-wrap gap-8 text-base text-white/60">
            <p>&copy; {currentYear} Cure Bridge RCM. All rights reserved.</p>
            <Link to="/privacy" className="hover:text-white transition-colors">Privacy Policy</Link>
            <Link to="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
          </div>
          <div className="flex flex-col md:flex-row gap-6 md:justify-end text-base text-white/80 font-medium">
            <div className="flex items-center gap-2">
              <Phone size={18} className="text-teal-accent" />
              <span>(888) 287-3726</span>
            </div>
            <div className="flex items-center gap-2">
              <Mail size={18} className="text-teal-accent" />
              <span>info@curebridgercm.com</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin size={18} className="text-teal-accent" />
              <span>Wilmington, DE</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

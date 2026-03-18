import React from 'react';
import { Phone, Mail, HelpCircle, Briefcase, Facebook, Twitter, Linkedin, Instagram } from 'lucide-react';

const Topbar = () => {
  return (
    <div className="bg-primary-navy text-white py-2 px-6 hidden md:block">
      <div className="container mx-auto flex justify-between items-center text-xs font-medium">
        <div className="flex items-center gap-6">
          <a href="tel:8882873726" className="flex items-center gap-2 hover:text-teal-accent transition-colors">
            <Phone size={14} /> (888) 287-3726
          </a>
          <a href="mailto:info@curebridgercm.com" className="flex items-center gap-2 hover:text-teal-accent transition-colors">
            <Mail size={14} /> info@curebridgercm.com
          </a>
        </div>
        <div className="flex items-center gap-6">
          <div className="flex items-center gap-4 border-r border-white/10 pr-6">
            <a href="/support" className="flex items-center gap-1.5 hover:text-teal-accent transition-colors">
              <HelpCircle size={14} /> Support Center
            </a>
            <a href="/careers" className="flex items-center gap-1.5 hover:text-teal-accent transition-colors">
              <Briefcase size={14} /> Careers
            </a>
          </div>
          <div className="flex items-center gap-3">
            <Facebook size={14} className="cursor-pointer hover:text-teal-accent" />
            <Twitter size={14} className="cursor-pointer hover:text-teal-accent" />
            <Linkedin size={14} className="cursor-pointer hover:text-teal-accent" />
            <Instagram size={14} className="cursor-pointer hover:text-teal-accent" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Topbar;

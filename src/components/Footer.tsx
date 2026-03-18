import { Link } from 'react-router-dom';
import { FOOTER_LINKS, CONTACT_INFO } from '../constants';
import { Phone, Mail, MapPin, Linkedin, Twitter, Facebook } from 'lucide-react';

export function Footer() {
  return (
    <footer className="bg-primary-navy text-white pt-20 pb-10">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div className="space-y-6">
            <Link to="/" className="flex items-center space-x-2">
              <div className="w-10 h-10 bg-white rounded-lg flex items-center justify-center">
                <div className="w-6 h-6 border-2 border-teal-accent rounded-sm rotate-45" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-bold text-white leading-none tracking-tight">CURE BRIDGE</span>
                <span className="text-[10px] font-bold text-teal-accent tracking-[0.2em] uppercase">Revenue Cycle Management</span>
              </div>
            </Link>
            <p className="text-muted-text text-sm leading-relaxed max-w-xs">
              Empowering U.S. healthcare practices with data-driven revenue cycle management and operational excellence.
            </p>
            <div className="flex space-x-4">
              <a href={CONTACT_INFO.linkedin} target="_blank" rel="noopener noreferrer" className="p-2 bg-white/5 rounded-lg hover:bg-teal-accent transition-colors"><Linkedin size={20} /></a>
              <a href={CONTACT_INFO.twitter} target="_blank" rel="noopener noreferrer" className="p-2 bg-white/5 rounded-lg hover:bg-teal-accent transition-colors"><Twitter size={20} /></a>
              <a href={CONTACT_INFO.facebook} target="_blank" rel="noopener noreferrer" className="p-2 bg-white/5 rounded-lg hover:bg-teal-accent transition-colors"><Facebook size={20} /></a>
            </div>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Solutions</h4>
            <ul className="space-y-4">
              {FOOTER_LINKS.solutions.map((link) => (
                <li key={link.name}>
                  <Link to={link.href} className="text-muted-text hover:text-teal-accent transition-colors text-sm">{link.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Company</h4>
            <ul className="space-y-4">
              {FOOTER_LINKS.company.map((link) => (
                <li key={link.name}>
                  <Link to={link.href} className="text-muted-text hover:text-teal-accent transition-colors text-sm">{link.name}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-bold mb-6">Contact Us</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-sm text-muted-text">
                <MapPin size={18} className="text-teal-accent shrink-0" />
                <span>{CONTACT_INFO.address}</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-muted-text">
                <Phone size={18} className="text-teal-accent shrink-0" />
                <span>{CONTACT_INFO.phone}</span>
              </li>
              <li className="flex items-center gap-3 text-sm text-muted-text">
                <Mail size={18} className="text-teal-accent shrink-0" />
                <span>{CONTACT_INFO.email}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-10 flex flex-col md:flex-row justify-between items-center gap-6">
          <p className="text-muted-text text-xs">
            © {new Date().getFullYear()} Cure Bridge RCM. All rights reserved.
          </p>
          <div className="flex space-x-8">
            {FOOTER_LINKS.legal.map((link) => (
              <Link key={link.name} to={link.href} className="text-muted-text hover:text-teal-accent transition-colors text-xs">{link.name}</Link>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

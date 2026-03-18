import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { NAVIGATION, CONTACT_INFO } from '../constants';
import { cn } from '../constants';
import { Phone, Mail, ArrowRight, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

export function Navbar() {
  const [isOpen, setIsOpen] = React.useState(false);
  const [scrolled, setScrolled] = React.useState(false);
  const location = useLocation();

  React.useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className="fixed top-0 left-0 right-0 z-50">
      {/* Topbar */}
      <div className="bg-primary-navy text-white text-xs py-2 hidden md:block">
        <div className="container mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center space-x-6">
            <span className="flex items-center gap-2 opacity-80">
              <Phone size={14} className="text-teal-accent" />
              {CONTACT_INFO.phone}
            </span>
            <span className="flex items-center gap-2 opacity-80">
              <Mail size={14} className="text-teal-accent" />
              {CONTACT_INFO.email}
            </span>
          </div>
          <div className="flex items-center space-x-4">
            <Link to="/support" className="hover:text-teal-accent transition-colors">Support</Link>
            <Link to="/careers" className="hover:text-teal-accent transition-colors">Careers</Link>
            <span className="bg-teal-accent/20 text-teal-accent px-2 py-0.5 rounded font-medium">
              HIPAA Compliant
            </span>
          </div>
        </div>
      </div>

      {/* Main Nav */}
      <nav className={cn(
        "transition-all duration-300 border-b",
        scrolled ? "bg-white/90 backdrop-blur-lg py-3 border-gray-200 shadow-sm" : "bg-white py-5 border-transparent"
      )}>
        <div className="container mx-auto px-6 flex justify-between items-center">
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-primary-navy rounded-lg flex items-center justify-center">
              <div className="w-6 h-6 border-2 border-teal-accent rounded-sm rotate-45" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-bold text-primary-navy leading-none tracking-tight">CURE BRIDGE</span>
              <span className="text-[10px] font-bold text-teal-accent tracking-[0.2em] uppercase">Revenue Cycle Management</span>
            </div>
          </Link>

          {/* Desktop Links */}
          <div className="hidden lg:flex items-center space-x-8">
            {NAVIGATION.map((item) => (
              <Link
                key={item.name}
                to={item.href}
                className={cn(
                  "text-sm font-medium transition-colors hover:text-teal-accent",
                  location.pathname === item.href ? "text-teal-accent" : "text-dark-text"
                )}
              >
                {item.name}
              </Link>
            ))}
          </div>

          <div className="hidden lg:flex items-center space-x-4">
            <Link to="/contact" className="text-sm font-semibold text-primary-navy hover:text-teal-accent transition-colors">
              Talk to Sales
            </Link>
            <Link 
              to="/contact" 
              className="bg-conversion-red hover:bg-red-600 text-white px-6 py-2.5 rounded-full text-sm font-bold transition-all shadow-lg shadow-red-500/20 flex items-center gap-2 group"
            >
              Free Revenue Audit
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          {/* Mobile Toggle */}
          <button className="lg:hidden text-primary-navy" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="lg:hidden absolute top-full left-0 right-0 bg-white border-b shadow-2xl p-6"
          >
            <div className="flex flex-col space-y-4">
              {NAVIGATION.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  onClick={() => setIsOpen(false)}
                  className="text-lg font-medium text-dark-text hover:text-teal-accent"
                >
                  {item.name}
                </Link>
              ))}
              <hr />
              <Link 
                to="/contact" 
                onClick={() => setIsOpen(false)}
                className="bg-conversion-red text-white text-center py-4 rounded-xl font-bold"
              >
                Free Revenue Audit
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

import React, { useState, useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, ArrowRight, Search } from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import ThemeToggle from '../ui/ThemeToggle';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const SEARCH_DATA = [
  { title: 'Home', path: '/', description: 'Recover Every Dollar Your Practice Has Earned.' },
  { title: 'Solutions', path: '/solutions', description: 'Full-Cycle Medical Billing, Certified Medical Coding, Forensic Denial Management.' },
  { title: 'Specialties', path: '/specialties', description: 'Internal Medicine, Mental Health, Cardiology, Orthopedics, Pediatrics, OB/GYN.' },
  { title: 'Why Cure Bridge', path: '/why-cure-bridge', description: 'The Authority Engine for Independent Practices.' },
  { title: 'About Us', path: '/about', description: 'Bridging the Gap Between Care & Capital.' },
  { title: 'Features', path: '/features', description: 'Advanced RCM Technology and Analytics.' },
  { title: 'Careers', path: '/careers', description: 'Join our team of RCM experts.' },
  { title: 'Blog', path: '/blog', description: 'Insights and updates on Revenue Cycle Management.' },
  { title: 'FAQ', path: '/faq', description: 'Frequently asked questions about our services.' },
  { title: 'Support', path: '/support', description: 'Get help with your account or services.' },
  { title: 'Pricing', path: '/pricing', description: 'Transparent pricing plans for your practice.' },
  { title: 'Contact', path: '/contact', description: 'Request a Free Revenue Audit.' },
];

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const searchRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (searchRef.current && !searchRef.current.contains(event.target as Node)) {
        setIsSearchFocused(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Close search and mobile menu on route change
  useEffect(() => {
    setSearchQuery('');
    setIsSearchFocused(false);
    setIsOpen(false);
  }, [location.pathname]);

  const filteredResults = SEARCH_DATA.filter(item => 
    item.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
    item.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const navLinks = [
    { name: 'Solutions', path: '/solutions' },
    { name: 'Specialties', path: '/specialties' },
    { name: 'Why Cure Bridge', path: '/why-cure-bridge' },
    { name: 'Blog', path: '/blog' },
    {
      name: 'Company',
      dropdown: [
        { name: 'About Us', path: '/about' },
        { name: 'Features', path: '/features' },
        { name: 'Careers', path: '/careers' },
      ],
    },
    {
      name: 'Resources',
      dropdown: [
        { name: 'FAQ', path: '/faq' },
        { name: 'Support', path: '/support' },
      ],
    },
  ];

  return (
    <nav
      className={cn(
        'sticky top-0 z-50 transition-all duration-300 px-6',
        scrolled ? 'bg-white dark:bg-gray-900 shadow-xl py-3 border-b border-gray-100 dark:border-gray-800' : 'bg-white/95 dark:bg-gray-900/95 backdrop-blur-md py-5'
      )}
    >
      <div className="container mx-auto flex justify-between items-center gap-4">
        <Link to="/" className="flex items-center gap-2 shrink-0">
          <div className="w-10 h-10 gradient-navy rounded-lg flex items-center justify-center text-white font-bold text-xl">
            C
          </div>
          <span className="text-2xl font-display font-black tracking-tighter text-primary-navy dark:text-white hidden sm:block">
            CURE BRIDGE<span className="text-teal-accent">RCM</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden xl:flex items-center gap-8">
          {navLinks.map((link) => (
            <div key={link.name} className="relative group">
              {link.dropdown ? (
                <button className="flex items-center gap-1 text-lg font-bold text-primary-navy dark:text-white hover:text-teal-accent dark:hover:text-teal-accent transition-colors">
                  {link.name} <ChevronDown size={18} />
                </button>
              ) : (
                <Link
                  to={link.path!}
                  className={cn(
                    'text-lg font-bold transition-colors',
                    location.pathname === link.path ? 'text-teal-accent' : 'text-primary-navy dark:text-white hover:text-teal-accent'
                  )}
                >
                  {link.name}
                </Link>
              )}

              {link.dropdown && (
                <div className="absolute top-full left-0 mt-2 w-56 bg-white dark:bg-gray-800 shadow-xl rounded-xl border border-gray-100 dark:border-gray-700 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform translate-y-2 group-hover:translate-y-0">
                  <div className="py-2">
                    {link.dropdown.map((item) => (
                      <Link
                        key={item.name}
                        to={item.path}
                        className="block px-5 py-3 text-base font-bold text-primary-navy dark:text-white hover:bg-soft-ice dark:hover:bg-gray-700 hover:text-teal-accent transition-colors"
                      >
                        {item.name}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="hidden lg:flex items-center gap-4 ml-auto">
          {/* Search Bar */}
          <div className="relative" ref={searchRef}>
            <div className="flex items-center bg-soft-ice dark:bg-gray-800 rounded-full px-4 py-2 border border-gray-200 dark:border-gray-700 focus-within:border-teal-accent transition-colors">
              <Search size={16} className="text-muted-text dark:text-gray-400" />
              <input
                type="text"
                placeholder="Search..."
                className="bg-transparent border-none outline-none text-sm ml-2 w-32 focus:w-48 transition-all text-primary-navy dark:text-white placeholder:text-muted-text dark:placeholder:text-gray-400"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                onFocus={() => setIsSearchFocused(true)}
              />
            </div>
            
            {/* Search Results Dropdown */}
            {isSearchFocused && searchQuery && (
              <div className="absolute top-full right-0 mt-2 w-80 bg-white dark:bg-gray-800 shadow-xl rounded-2xl border border-gray-100 dark:border-gray-700 overflow-hidden z-50">
                <div className="p-2 max-h-[400px] overflow-y-auto">
                  {filteredResults.length > 0 ? (
                    filteredResults.map((result, idx) => (
                      <Link
                        key={idx}
                        to={result.path}
                        className="block p-3 hover:bg-soft-ice dark:hover:bg-gray-700 rounded-xl transition-colors"
                      >
                        <p className="font-bold text-primary-navy dark:text-white text-sm">{result.title}</p>
                        <p className="text-xs text-muted-text dark:text-gray-400 truncate mt-0.5">{result.description}</p>
                      </Link>
                    ))
                  ) : (
                    <div className="p-4 text-center text-sm text-muted-text dark:text-gray-400">
                      No results found for "{searchQuery}"
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>

          <Link
            to="/pricing"
            className="text-lg font-bold text-primary-navy dark:text-white hover:text-teal-accent transition-colors shrink-0"
          >
            Get Pricing
          </Link>
          <Link
            to="/contact"
            className="bg-conversion-red text-white px-8 py-3 rounded-full text-lg font-bold hover:bg-red-600 transition-all shadow-lg shadow-red-500/20 flex items-center gap-2 pulse-red shrink-0"
          >
            Talk To Sales <ArrowRight size={20} />
          </Link>
          <ThemeToggle />
        </div>

        {/* Mobile Toggle */}
        <div className="lg:hidden flex items-center gap-4 ml-auto">
          <ThemeToggle />
          <button className="text-primary-navy dark:text-white" onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X size={28} /> : <Menu size={28} />}
          </button>
        </div>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="lg:hidden absolute top-full left-0 w-full bg-white dark:bg-gray-900 border-t border-gray-100 dark:border-gray-800 shadow-2xl animate-in slide-in-from-top duration-300 max-h-[calc(100vh-80px)] overflow-y-auto">
          <div className="p-6 space-y-6">
            {/* Mobile Search */}
            <div className="relative">
              <div className="flex items-center bg-soft-ice dark:bg-gray-800 rounded-xl px-4 py-3 border border-gray-200 dark:border-gray-700 focus-within:border-teal-accent transition-colors">
                <Search size={18} className="text-muted-text dark:text-gray-400" />
                <input
                  type="text"
                  placeholder="Search website..."
                  className="bg-transparent border-none outline-none text-base ml-3 w-full text-primary-navy dark:text-white placeholder:text-muted-text dark:placeholder:text-gray-400"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
              
              {/* Mobile Search Results */}
              {searchQuery && (
                <div className="mt-2 bg-white dark:bg-gray-800 border border-gray-100 dark:border-gray-700 rounded-xl overflow-hidden shadow-sm">
                  {filteredResults.length > 0 ? (
                    filteredResults.map((result, idx) => (
                      <Link
                        key={idx}
                        to={result.path}
                        className="block p-4 border-b border-gray-50 dark:border-gray-700 last:border-0 hover:bg-soft-ice dark:hover:bg-gray-700"
                      >
                        <p className="font-bold text-primary-navy dark:text-white">{result.title}</p>
                        <p className="text-xs text-muted-text dark:text-gray-400 line-clamp-1 mt-1">{result.description}</p>
                      </Link>
                    ))
                  ) : (
                    <div className="p-4 text-center text-sm text-muted-text dark:text-gray-400">
                      No results found for "{searchQuery}"
                    </div>
                  )}
                </div>
              )}
            </div>

            {!searchQuery && (
              <>
                <div className="space-y-4">
                  {navLinks.map((link) => (
                    <div key={link.name}>
                      {link.dropdown ? (
                        <div className="space-y-2">
                          <p className="font-bold text-muted-text dark:text-gray-400 uppercase text-xs tracking-widest">{link.name}</p>
                          {link.dropdown.map((item) => (
                            <Link
                              key={item.name}
                              to={item.path}
                              className="block text-lg font-bold text-primary-navy dark:text-white"
                            >
                              {item.name}
                            </Link>
                          ))}
                        </div>
                      ) : (
                        <Link
                          to={link.path!}
                          className="block text-lg font-bold text-primary-navy dark:text-white"
                        >
                          {link.name}
                        </Link>
                      )}
                    </div>
                  ))}
                </div>
                <div className="pt-4 space-y-4 border-t border-gray-100 dark:border-gray-800">
                  <Link
                    to="/pricing"
                    className="block w-full text-center py-3 font-bold text-primary-navy dark:text-white border border-primary-navy dark:border-white rounded-full"
                  >
                    Get Pricing
                  </Link>
                  <Link
                    to="/contact"
                    className="block w-full text-center py-3 font-bold bg-conversion-red text-white rounded-full shadow-lg"
                  >
                    Talk To Sales
                  </Link>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

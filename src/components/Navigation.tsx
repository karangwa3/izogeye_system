import React, { useState, useEffect } from 'react';
import { LOGO } from '../data/constants';

interface NavProps {
  activeSection: string;
  setActiveSection: (s: string) => void;
  onBookNow: () => void;
}

export default function Navigation({ activeSection, setActiveSection, onBookNow }: NavProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const links = ['Home', 'About', 'Services', 'Coffee Shop', 'Gallery', 'Reviews', 'Contact'];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNav = (link: string) => {
    setActiveSection(link);
    setMobileOpen(false);
    document.getElementById(link.toLowerCase().replace(' ', '-'))?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'bg-amber-950/98 shadow-xl' : 'bg-amber-950/80'}`}>
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => handleNav('Home')}>
          <img src={LOGO} alt="IZOGEYE" className="h-12 w-12 rounded-full bg-white p-1" />
          <span className="text-white font-bold text-xl hidden sm:block">IZOGEYE</span>
        </div>
        <div className="hidden lg:flex items-center gap-5">
          {links.map(link => (
            <button key={link} onClick={() => handleNav(link)}
              className={`text-sm font-medium transition-colors ${activeSection === link ? 'text-amber-400' : 'text-white hover:text-amber-300'}`}>
              {link}
            </button>
          ))}
          <button onClick={onBookNow} className="ml-2 px-5 py-2 bg-amber-600 hover:bg-amber-500 text-white font-semibold rounded-full transition-all text-sm">
            Book Now
          </button>
        </div>
        <button onClick={() => setMobileOpen(!mobileOpen)} className="lg:hidden text-white p-2">
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            {mobileOpen ? <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              : <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />}
          </svg>
        </button>
      </div>
      {mobileOpen && (
        <div className="lg:hidden bg-amber-900 px-4 pb-4">
          {links.map(link => (
            <button key={link} onClick={() => handleNav(link)}
              className={`block w-full text-left py-2 ${activeSection === link ? 'text-amber-400' : 'text-white'}`}>
              {link}
            </button>
          ))}
          <button onClick={() => { setMobileOpen(false); onBookNow(); }} className="w-full mt-2 py-2 bg-amber-600 text-white rounded-full font-semibold">
            Book Now
          </button>
        </div>
      )}
    </nav>
  );
}

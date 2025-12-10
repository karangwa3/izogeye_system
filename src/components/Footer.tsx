import React from 'react';
import { LOGO } from '../data/constants';

interface Props { setActiveSection: (s: string) => void; }

export default function Footer({ setActiveSection }: Props) {
  const handleNav = (section: string) => {
    setActiveSection(section);
    document.getElementById(section.toLowerCase().replace(' ', '-'))?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-amber-950 text-white py-16">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img src={LOGO} alt="IZOGEYE" className="h-12 w-12 rounded-full bg-white p-1" />
              <span className="font-bold text-xl">IZOGEYE</span>
            </div>
            <p className="text-amber-200 text-sm mb-4">Preserving Ethiopian culture through exceptional performances and hospitality services.</p>
            <p className="text-amber-400 italic">"Our Culture, Our Life"</p>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-4 text-amber-300">Quick Links</h4>
            <ul className="space-y-2">
              {['Home', 'About', 'Services', 'Gallery'].map(link => (
                <li key={link}><button onClick={() => handleNav(link)} className="text-amber-200 hover:text-white transition-colors">{link}</button></li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-4 text-amber-300">Services</h4>
            <ul className="space-y-2 text-amber-200">
              <li>Cultural Troupe</li>
              <li>Protocol Services</li>
              <li>Coffee Catering</li>
              <li>Event Support</li>
            </ul>
          </div>
          <div>
            <h4 className="font-bold text-lg mb-4 text-amber-300">Contact Info</h4>
            <ul className="space-y-2 text-amber-200 text-sm">
              <li>Bole Road, Addis Ababa</li>
              <li>+251 911 123 456</li>
              <li>info@izogeye.com</li>
              <li className="pt-2">
                <button onClick={() => handleNav('Booking')} className="px-4 py-2 bg-amber-600 hover:bg-amber-500 rounded-full text-white text-sm font-semibold transition-colors">
                  Book Now
                </button>
              </li>
            </ul>
          </div>
        </div>
        <div className="border-t border-amber-800 pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-amber-300 text-sm">&copy; 2025 IZOGEYE Cultural Troupe. All rights reserved.</p>
          <div className="flex gap-4">
            {['Privacy Policy', 'Terms of Service'].map(link => (
              <button key={link} className="text-amber-300 hover:text-white text-sm transition-colors">{link}</button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

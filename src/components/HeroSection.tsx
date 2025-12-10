import React, { useState, useEffect } from 'react';
import { HERO_IMAGES, LOGO } from '../data/constants';

interface HeroProps {
  onBookNow: () => void;
}

export default function HeroSection({ onBookNow }: HeroProps) {
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => setCurrentSlide(p => (p + 1) % HERO_IMAGES.length), 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {HERO_IMAGES.map((img, i) => (
        <div key={i} className={`absolute inset-0 transition-opacity duration-1000 ${i === currentSlide ? 'opacity-100' : 'opacity-0'}`}>
          <img src={img} alt="" className="w-full h-full object-cover" />
        </div>
      ))}
      <div className="absolute inset-0 bg-gradient-to-b from-amber-950/80 via-amber-900/60 to-amber-950/90" />
      <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
        <img src={LOGO} alt="IZOGEYE Cultural Troupe" className="w-32 h-32 mx-auto mb-6 bg-white rounded-full p-2 shadow-2xl" />
        <h1 className="text-5xl md:text-7xl font-bold text-white mb-4 tracking-tight">IZOGEYE</h1>
        <p className="text-2xl md:text-3xl text-amber-300 font-light mb-2">Cultural Troupe</p>
        <p className="text-xl md:text-2xl text-white/90 italic mb-8">"Our Culture, Our Life"</p>
        <p className="text-lg text-white/80 mb-10 max-w-2xl mx-auto">
          Experience the rich heritage of Ethiopian culture through captivating performances, 
          professional event services, and authentic coffee ceremonies.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <button onClick={onBookNow} className="px-8 py-4 bg-amber-600 hover:bg-amber-500 text-white font-semibold rounded-full transition-all transform hover:scale-105 shadow-lg">
            Book Now
          </button>
          <button onClick={() => document.getElementById('services')?.scrollIntoView({ behavior: 'smooth' })}
            className="px-8 py-4 border-2 border-white text-white hover:bg-white hover:text-amber-900 font-semibold rounded-full transition-all">
            Our Services
          </button>
        </div>
      </div>
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2">
        {HERO_IMAGES.map((_, i) => (
          <button key={i} onClick={() => setCurrentSlide(i)}
            className={`w-3 h-3 rounded-full transition-all ${i === currentSlide ? 'bg-amber-400 w-8' : 'bg-white/50'}`} />
        ))}
      </div>
    </section>
  );
}

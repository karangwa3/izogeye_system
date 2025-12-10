import React from 'react';
import { HERO_IMAGES, COFFEE_IMAGES, PROTOCOL_IMAGES } from '../data/constants';

const services = [
  { title: 'Cultural Troupe', desc: 'Authentic Ethiopian dance performances featuring traditional music, colorful costumes, and captivating choreography for weddings, corporate events, and festivals.', image: HERO_IMAGES[0], icon: 'M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3' },
  { title: 'Protocol Services', desc: 'Professional ushers and event coordinators ensuring seamless guest experiences with elegance, warmth, and impeccable attention to detail.', image: PROTOCOL_IMAGES[0], icon: 'M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z' },
  { title: 'Coffee Catering', desc: 'Traditional Ethiopian coffee ceremony bringing the authentic Buna experience to your events with aromatic roasting, brewing, and cultural storytelling.', image: COFFEE_IMAGES[0], icon: 'M8 9h8m-8 4h6m4-8a9 9 0 11-6 15.9M15 11a3 3 0 11-6 0 3 3 0 016 0z' },
];

interface Props { onBookNow: () => void; }

export default function ServicesPreview({ onBookNow }: Props) {
  return (
    <section id="services" className="py-20 bg-gradient-to-b from-amber-50 to-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-amber-900 mb-4">Our Services</h2>
          <p className="text-lg text-amber-700 max-w-2xl mx-auto">Bringing Ethiopian culture and hospitality to life through exceptional services</p>
        </div>
        <div className="grid md:grid-cols-3 gap-8">
          {services.map((s, i) => (
            <div key={i} className="group bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
              <div className="relative h-56 overflow-hidden">
                <img src={s.image} alt={s.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                <div className="absolute inset-0 bg-gradient-to-t from-amber-900/80 to-transparent" />
                <div className="absolute bottom-4 left-4 w-12 h-12 bg-amber-500 rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d={s.icon} />
                  </svg>
                </div>
              </div>
              <div className="p-6">
                <h3 className="text-xl font-bold text-amber-900 mb-3">{s.title}</h3>
                <p className="text-amber-700 mb-4 text-sm leading-relaxed">{s.desc}</p>
                <button onClick={onBookNow} className="text-amber-600 font-semibold hover:text-amber-800 flex items-center gap-2">
                  Book Service <span>→</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

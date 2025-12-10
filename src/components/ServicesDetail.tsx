import React from 'react';
import { HERO_IMAGES, COFFEE_IMAGES, PROTOCOL_IMAGES } from '../data/constants';

interface Props { onBookNow: () => void; }

export default function ServicesDetail({ onBookNow }: Props) {
  const services = [
    { title: 'Cultural Troupe', image: HERO_IMAGES[1], items: ['Traditional Ethiopian dances', 'Live music performances', 'Colorful authentic costumes', 'Wedding ceremonies', 'Corporate events', 'Festival celebrations'] },
    { title: 'Protocol Services', image: PROTOCOL_IMAGES[1], items: ['Professional ushers', 'Event coordination', 'Guest registration', 'VIP handling', 'Red carpet services', 'Corporate functions'] },
    { title: 'Coffee Catering', image: COFFEE_IMAGES[1], items: ['Traditional Jebena ceremony', 'On-site coffee roasting', 'Incense and popcorn', 'Cultural storytelling', 'Corporate events', 'Private gatherings'] },
  ];

  return (
    <section className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-amber-900 mb-4">Our Services in Detail</h2>
          <p className="text-lg text-amber-700">Comprehensive cultural and hospitality solutions</p>
        </div>
        <div className="space-y-16">
          {services.map((s, i) => (
            <div key={i} className={`grid lg:grid-cols-2 gap-8 items-center ${i % 2 === 1 ? 'lg:flex-row-reverse' : ''}`}>
              <div className={i % 2 === 1 ? 'lg:order-2' : ''}>
                <div className="relative rounded-2xl overflow-hidden shadow-xl">
                  <img src={s.image} alt={s.title} className="w-full h-80 object-cover" />
                  <div className="absolute inset-0 bg-gradient-to-t from-amber-900/60 to-transparent" />
                </div>
              </div>
              <div className={i % 2 === 1 ? 'lg:order-1' : ''}>
                <h3 className="text-3xl font-bold text-amber-900 mb-4">{s.title}</h3>
                <ul className="space-y-3 mb-6">
                  {s.items.map((item, j) => (
                    <li key={j} className="flex items-center gap-3">
                      <svg className="w-5 h-5 text-amber-600 flex-shrink-0" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                      <span className="text-amber-800">{item}</span>
                    </li>
                  ))}
                </ul>
                <button onClick={onBookNow} className="px-6 py-3 bg-amber-600 hover:bg-amber-700 text-white font-semibold rounded-full transition-colors">
                  Book {s.title}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

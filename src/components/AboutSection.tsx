import React from 'react';
import { FOUNDER_IMAGE, EVENT_IMAGES } from '../data/constants';

export default function AboutSection() {
  return (
    <section id="about" className="py-20 bg-amber-900 text-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold mb-6">About IZOGEYE</h2>
            <p className="text-amber-100 text-lg mb-6 leading-relaxed">
              IZOGEYE Cultural Troupe is dedicated to preserving and sharing the rich cultural heritage of Ethiopia. 
              Founded with a passion for traditional arts, we bring authentic performances and services to events across the nation.
            </p>
            <div className="grid sm:grid-cols-2 gap-6 mb-8">
              <div className="bg-amber-800/50 p-6 rounded-xl">
                <h3 className="font-bold text-amber-300 mb-2">Our Mission</h3>
                <p className="text-amber-100 text-sm">To celebrate and promote Ethiopian culture through exceptional performances and services that create lasting memories.</p>
              </div>
              <div className="bg-amber-800/50 p-6 rounded-xl">
                <h3 className="font-bold text-amber-300 mb-2">Our Vision</h3>
                <p className="text-amber-100 text-sm">To be the leading cultural entertainment and hospitality provider, recognized for authenticity and excellence.</p>
              </div>
            </div>
            <div className="flex items-center gap-4 bg-amber-800/30 p-4 rounded-xl">
              <img src={FOUNDER_IMAGE} alt="Founder" className="w-20 h-20 rounded-full object-cover border-4 border-amber-400" />
              <div>
                <h4 className="font-bold text-amber-300">Meet Our Founder</h4>
                <p className="text-amber-100 text-sm">A visionary leader passionate about Ethiopian heritage and cultural preservation.</p>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            {EVENT_IMAGES.slice(0, 4).map((img, i) => (
              <div key={i} className={`rounded-xl overflow-hidden ${i === 0 ? 'col-span-2' : ''}`}>
                <img src={img} alt="Event" className="w-full h-48 object-cover hover:scale-105 transition-transform duration-300" />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

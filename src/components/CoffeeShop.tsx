import React, { useState } from 'react';
import { COFFEE_IMAGES, COFFEE_CUPS } from '../data/constants';
import { coffeeMenu } from '../data/menuData';

export default function CoffeeShop() {
  const [filter, setFilter] = useState('all');
  const categories = ['all', 'traditional', 'modern', 'cold', 'tea'];
  const filtered = filter === 'all' ? coffeeMenu : coffeeMenu.filter(i => i.category === filter);

  return (
    <section id="coffee-shop" className="py-20 bg-gradient-to-b from-amber-100 to-amber-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-amber-900 mb-4">Coffee Shop</h2>
          <p className="text-lg text-amber-700">Experience authentic Ethiopian coffee culture</p>
        </div>
        <div className="grid lg:grid-cols-2 gap-12 mb-16">
          <div className="relative rounded-2xl overflow-hidden h-80">
            <img src={COFFEE_IMAGES[0]} alt="Coffee Ceremony" className="w-full h-full object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-amber-900/90 to-transparent flex items-end p-8">
              <div>
                <h3 className="text-2xl font-bold text-white mb-2">Traditional Coffee Ceremony</h3>
                <p className="text-amber-100">A sacred Ethiopian ritual of roasting, brewing, and serving coffee with incense and popcorn.</p>
              </div>
            </div>
          </div>
          <div className="bg-white rounded-2xl p-8 shadow-lg">
            <h3 className="text-2xl font-bold text-amber-900 mb-6">Visit Us</h3>
            <div className="space-y-4">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                </div>
                <div><p className="font-semibold text-amber-900">Working Hours</p><p className="text-amber-700">Mon-Sat: 7AM - 10PM | Sun: 8AM - 8PM</p></div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  </svg>
                </div>
                <div><p className="font-semibold text-amber-900">Location</p><p className="text-amber-700">Bole Road, Addis Ababa, Ethiopia</p></div>
              </div>
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 bg-amber-100 rounded-full flex items-center justify-center">
                  <svg className="w-6 h-6 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                  </svg>
                </div>
                <div><p className="font-semibold text-amber-900">Reservations</p><p className="text-amber-700">+251 911 123 456</p></div>
              </div>
            </div>
          </div>
        </div>
        <div className="flex flex-wrap justify-center gap-3 mb-8">
          {categories.map(c => (
            <button key={c} onClick={() => setFilter(c)} className={`px-6 py-2 rounded-full font-medium capitalize transition-all ${filter === c ? 'bg-amber-600 text-white' : 'bg-white text-amber-700 hover:bg-amber-200'}`}>{c}</button>
          ))}
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map(item => (
            <div key={item.id} className="bg-white rounded-xl p-6 shadow-md hover:shadow-lg transition-shadow flex items-center gap-4">
              <img src={COFFEE_CUPS[item.id % COFFEE_CUPS.length]} alt={item.name} className="w-16 h-16 rounded-full object-cover" />
              <div className="flex-1">
                <h4 className="font-bold text-amber-900">{item.name}</h4>
                <p className="text-amber-600 text-sm">{item.desc}</p>
              </div>
              <span className="text-lg font-bold text-amber-700">{item.price} ETB</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

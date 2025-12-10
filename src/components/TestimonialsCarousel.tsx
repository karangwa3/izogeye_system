import React, { useState, useEffect } from 'react';
import { reviews } from '../data/menuData';

export default function TestimonialsCarousel() {
  const [current, setCurrent] = useState(0);
  const featured = reviews.filter(r => r.rating === 5).slice(0, 4);

  useEffect(() => {
    const timer = setInterval(() => setCurrent(p => (p + 1) % featured.length), 5000);
    return () => clearInterval(timer);
  }, [featured.length]);

  return (
    <section className="py-16 bg-amber-100">
      <div className="max-w-4xl mx-auto px-4">
        <h3 className="text-2xl font-bold text-amber-900 text-center mb-8">What Our Clients Say</h3>
        <div className="relative overflow-hidden">
          <div className="flex transition-transform duration-500" style={{ transform: `translateX(-${current * 100}%)` }}>
            {featured.map((r, i) => (
              <div key={i} className="w-full flex-shrink-0 px-4">
                <div className="bg-white p-8 rounded-2xl shadow-lg text-center">
                  <div className="flex justify-center gap-1 mb-4">
                    {[...Array(5)].map((_, j) => (
                      <svg key={j} className="w-6 h-6 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  <p className="text-lg text-amber-800 italic mb-6">"{r.text}"</p>
                  <p className="font-bold text-amber-900">{r.name}</p>
                  <p className="text-sm text-amber-600">{r.service}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
        <div className="flex justify-center gap-2 mt-6">
          {featured.map((_, i) => (
            <button key={i} onClick={() => setCurrent(i)} className={`w-3 h-3 rounded-full transition-all ${i === current ? 'bg-amber-600 w-8' : 'bg-amber-300'}`} />
          ))}
        </div>
      </div>
    </section>
  );
}

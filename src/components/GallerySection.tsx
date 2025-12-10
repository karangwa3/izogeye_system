import React, { useState } from 'react';
import { HERO_IMAGES, COFFEE_IMAGES, PROTOCOL_IMAGES, EVENT_IMAGES, COFFEE_CUPS } from '../data/constants';

const allImages = [
  ...HERO_IMAGES.map(img => ({ src: img, cat: 'performances' })),
  ...COFFEE_IMAGES.map(img => ({ src: img, cat: 'coffee' })),
  ...PROTOCOL_IMAGES.map(img => ({ src: img, cat: 'events' })),
  ...EVENT_IMAGES.map(img => ({ src: img, cat: 'performances' })),
  ...COFFEE_CUPS.map(img => ({ src: img, cat: 'coffee' })),
];

export default function GallerySection() {
  const [filter, setFilter] = useState('all');
  const [lightbox, setLightbox] = useState<string | null>(null);
  const [lightboxIdx, setLightboxIdx] = useState(0);
  const categories = ['all', 'performances', 'events', 'coffee'];
  const filtered = filter === 'all' ? allImages : allImages.filter(i => i.cat === filter);

  const openLightbox = (src: string, idx: number) => {
    setLightbox(src);
    setLightboxIdx(idx);
  };

  const navigate = (dir: number) => {
    const newIdx = (lightboxIdx + dir + filtered.length) % filtered.length;
    setLightboxIdx(newIdx);
    setLightbox(filtered[newIdx].src);
  };

  return (
    <section id="gallery" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-amber-900 mb-4">Gallery</h2>
          <p className="text-lg text-amber-700">Moments captured from our performances and events</p>
        </div>
        <div className="flex flex-wrap justify-center gap-3 mb-10">
          {categories.map(c => (
            <button key={c} onClick={() => setFilter(c)} className={`px-6 py-2 rounded-full font-medium capitalize transition-all ${filter === c ? 'bg-amber-900 text-white' : 'bg-amber-100 text-amber-700 hover:bg-amber-200'}`}>{c}</button>
          ))}
        </div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
          {filtered.map((img, i) => (
            <div key={i} onClick={() => openLightbox(img.src, i)} className="relative group cursor-pointer overflow-hidden rounded-xl aspect-square">
              <img src={img.src} alt="Gallery" className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
              <div className="absolute inset-0 bg-amber-900/0 group-hover:bg-amber-900/50 transition-all flex items-center justify-center">
                <svg className="w-10 h-10 text-white opacity-0 group-hover:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7" />
                </svg>
              </div>
            </div>
          ))}
        </div>
      </div>
      {lightbox && (
        <div className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center" onClick={() => setLightbox(null)}>
          <button className="absolute top-4 right-4 text-white text-4xl hover:text-amber-400 z-10">&times;</button>
          <button onClick={(e) => { e.stopPropagation(); navigate(-1); }} className="absolute left-4 text-white text-4xl hover:text-amber-400 p-4">&larr;</button>
          <button onClick={(e) => { e.stopPropagation(); navigate(1); }} className="absolute right-4 text-white text-4xl hover:text-amber-400 p-4">&rarr;</button>
          <img src={lightbox} alt="Lightbox" className="max-w-full max-h-[85vh] rounded-lg" onClick={e => e.stopPropagation()} />
          <p className="absolute bottom-4 text-white">{lightboxIdx + 1} / {filtered.length}</p>
        </div>
      )}
    </section>
  );
}

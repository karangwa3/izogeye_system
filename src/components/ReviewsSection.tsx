import React, { useState } from 'react';
import { reviews } from '../data/menuData';

export default function ReviewsSection() {
  const [showForm, setShowForm] = useState(false);
  const [newReview, setNewReview] = useState({ name: '', rating: 5, text: '', service: 'Cultural Troupe' });
  const [allReviews, setAllReviews] = useState(reviews);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setAllReviews([{ id: allReviews.length + 1, ...newReview }, ...allReviews]);
    setNewReview({ name: '', rating: 5, text: '', service: 'Cultural Troupe' });
    setShowForm(false);
  };

  return (
    <section id="reviews" className="py-20 bg-amber-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="text-center mb-12">
          <h2 className="text-4xl md:text-5xl font-bold text-amber-900 mb-4">Customer Reviews</h2>
          <p className="text-lg text-amber-700 mb-6">What our clients say about us</p>
          <button onClick={() => setShowForm(!showForm)} className="px-6 py-3 bg-amber-600 text-white rounded-full font-semibold hover:bg-amber-700 transition-colors">
            {showForm ? 'Close Form' : 'Leave a Review'}
          </button>
        </div>
        {showForm && (
          <form onSubmit={handleSubmit} className="max-w-lg mx-auto bg-white p-6 rounded-2xl shadow-lg mb-12">
            <label className="block mb-4"><span className="text-amber-900 font-medium">Your Name</span>
              <input type="text" value={newReview.name} onChange={e => setNewReview({...newReview, name: e.target.value})} required className="w-full mt-1 p-3 border rounded-lg" />
            </label>
            <label className="block mb-4"><span className="text-amber-900 font-medium">Service Used</span>
              <select value={newReview.service} onChange={e => setNewReview({...newReview, service: e.target.value})} className="w-full mt-1 p-3 border rounded-lg">
                <option>Cultural Troupe</option><option>Protocol Services</option><option>Coffee Catering</option>
              </select>
            </label>
            <label className="block mb-4"><span className="text-amber-900 font-medium">Rating</span>
              <div className="flex gap-2 mt-2">{[1,2,3,4,5].map(r => (
                <button type="button" key={r} onClick={() => setNewReview({...newReview, rating: r})} className={`w-10 h-10 rounded-full ${newReview.rating >= r ? 'bg-amber-400' : 'bg-amber-100'}`}>
                  <svg className="w-6 h-6 mx-auto text-white" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                </button>
              ))}</div>
            </label>
            <label className="block mb-4"><span className="text-amber-900 font-medium">Your Review</span>
              <textarea value={newReview.text} onChange={e => setNewReview({...newReview, text: e.target.value})} required rows={3} className="w-full mt-1 p-3 border rounded-lg" />
            </label>
            <button type="submit" className="w-full py-3 bg-amber-600 text-white rounded-lg font-semibold hover:bg-amber-700">Submit Review</button>
          </form>
        )}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {allReviews.map(r => (
            <div key={r.id} className="bg-white p-6 rounded-2xl shadow-md">
              <div className="flex items-center gap-1 mb-3">{[...Array(5)].map((_, i) => (
                <svg key={i} className={`w-5 h-5 ${i < r.rating ? 'text-amber-400' : 'text-gray-200'}`} fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
              ))}</div>
              <p className="text-amber-800 mb-4 italic">"{r.text}"</p>
              <div className="flex justify-between items-center">
                <span className="font-semibold text-amber-900">{r.name}</span>
                <span className="text-xs bg-amber-100 text-amber-700 px-3 py-1 rounded-full">{r.service}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

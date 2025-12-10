import React, { useState } from 'react';
import { createBooking } from '../lib/bookingService';

interface Props { isOpen: boolean; onClose: () => void; }

export default function BookingForm({ isOpen, onClose }: Props) {
  const [step, setStep] = useState(1);
  const [form, setForm] = useState({ service: '', date: '', time: '', guests: '', location: '', name: '', phone: '', email: '', notes: '' });
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<{ success: boolean; reference?: string; error?: string } | null>(null);

  const services = ['Cultural Troupe Performance', 'Protocol/Usher Services', 'Coffee Ceremony Catering', 'Full Event Package'];

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    
    const { booking, error } = await createBooking({
      service_type: form.service,
      event_date: form.date,
      event_time: form.time,
      guest_count: parseInt(form.guests),
      location: form.location,
      customer_name: form.name,
      phone: form.phone,
      email: form.email,
      notes: form.notes || undefined,
    });

    setLoading(false);
    if (error) {
      setResult({ success: false, error });
    } else {
      setResult({ success: true, reference: booking?.reference_number });
    }
  };

  const handleClose = () => {
    setStep(1);
    setForm({ service: '', date: '', time: '', guests: '', location: '', name: '', phone: '', email: '', notes: '' });
    setResult(null);
    onClose();
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black/70 z-50 flex items-center justify-center p-4" onClick={handleClose}>
      <div className="bg-white rounded-2xl max-w-lg w-full max-h-[90vh] overflow-y-auto" onClick={e => e.stopPropagation()}>
        <div className="p-6 border-b bg-amber-900 text-white rounded-t-2xl">
          <div className="flex justify-between items-center">
            <h2 className="text-2xl font-bold">Book Our Services</h2>
            <button onClick={handleClose} className="text-white/80 hover:text-white text-2xl">&times;</button>
          </div>
          {!result && <div className="flex gap-2 mt-4">{[1, 2, 3].map(s => (
            <div key={s} className={`flex-1 h-2 rounded-full ${step >= s ? 'bg-amber-400' : 'bg-amber-700'}`} />
          ))}</div>}
        </div>
        {result ? (
          <div className="p-12 text-center">
            {result.success ? (<>
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-amber-900 mb-2">Booking Confirmed!</h3>
              <p className="text-amber-700 mb-4">Your reference number:</p>
              <p className="text-2xl font-mono font-bold text-amber-600 bg-amber-50 py-3 px-6 rounded-lg inline-block mb-4">{result.reference}</p>
              <p className="text-sm text-amber-600">We'll contact you via WhatsApp to confirm details.</p>
            </>) : (<>
              <div className="w-16 h-16 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <svg className="w-8 h-8 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </div>
              <h3 className="text-xl font-bold text-red-900 mb-2">Booking Failed</h3>
              <p className="text-red-700">{result.error}</p>
            </>)}
            <button onClick={handleClose} className="mt-6 px-6 py-2 bg-amber-600 text-white rounded-lg font-semibold hover:bg-amber-700">Close</button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="p-6 space-y-4">
            {step === 1 && (<>
              <label className="block"><span className="text-amber-900 font-medium">Select Service</span>
                <select value={form.service} onChange={e => setForm({...form, service: e.target.value})} required className="w-full mt-1 p-3 border rounded-lg">
                  <option value="">Choose a service...</option>
                  {services.map(s => <option key={s} value={s}>{s}</option>)}
                </select>
              </label>
              <div className="grid grid-cols-2 gap-4">
                <label className="block"><span className="text-amber-900 font-medium">Date</span>
                  <input type="date" value={form.date} onChange={e => setForm({...form, date: e.target.value})} required className="w-full mt-1 p-3 border rounded-lg" min={new Date().toISOString().split('T')[0]} />
                </label>
                <label className="block"><span className="text-amber-900 font-medium">Time</span>
                  <input type="time" value={form.time} onChange={e => setForm({...form, time: e.target.value})} required className="w-full mt-1 p-3 border rounded-lg" />
                </label>
              </div>
              <button type="button" onClick={() => setStep(2)} disabled={!form.service || !form.date || !form.time} className="w-full py-3 bg-amber-600 text-white rounded-lg font-semibold hover:bg-amber-700 disabled:opacity-50">Next</button>
            </>)}
            {step === 2 && (<>
              <label className="block"><span className="text-amber-900 font-medium">Number of Guests</span>
                <input type="number" value={form.guests} onChange={e => setForm({...form, guests: e.target.value})} required min="1" className="w-full mt-1 p-3 border rounded-lg" />
              </label>
              <label className="block"><span className="text-amber-900 font-medium">Event Location</span>
                <input type="text" value={form.location} onChange={e => setForm({...form, location: e.target.value})} required className="w-full mt-1 p-3 border rounded-lg" placeholder="Venue address" />
              </label>
              <label className="block"><span className="text-amber-900 font-medium">Special Notes (Optional)</span>
                <textarea value={form.notes} onChange={e => setForm({...form, notes: e.target.value})} rows={2} className="w-full mt-1 p-3 border rounded-lg" placeholder="Any special requests..." />
              </label>
              <div className="flex gap-4">
                <button type="button" onClick={() => setStep(1)} className="flex-1 py-3 border-2 border-amber-600 text-amber-600 rounded-lg font-semibold">Back</button>
                <button type="button" onClick={() => setStep(3)} disabled={!form.guests || !form.location} className="flex-1 py-3 bg-amber-600 text-white rounded-lg font-semibold hover:bg-amber-700 disabled:opacity-50">Next</button>
              </div>
            </>)}
            {step === 3 && (<>
              <label className="block"><span className="text-amber-900 font-medium">Your Name</span>
                <input type="text" value={form.name} onChange={e => setForm({...form, name: e.target.value})} required className="w-full mt-1 p-3 border rounded-lg" />
              </label>
              <label className="block"><span className="text-amber-900 font-medium">Phone/WhatsApp</span>
                <input type="tel" value={form.phone} onChange={e => setForm({...form, phone: e.target.value})} required className="w-full mt-1 p-3 border rounded-lg" placeholder="+251 9XX XXX XXX" />
              </label>
              <label className="block"><span className="text-amber-900 font-medium">Email</span>
                <input type="email" value={form.email} onChange={e => setForm({...form, email: e.target.value})} required className="w-full mt-1 p-3 border rounded-lg" />
              </label>
              <div className="flex gap-4">
                <button type="button" onClick={() => setStep(2)} className="flex-1 py-3 border-2 border-amber-600 text-amber-600 rounded-lg font-semibold">Back</button>
                <button type="submit" disabled={loading} className="flex-1 py-3 bg-amber-600 text-white rounded-lg font-semibold hover:bg-amber-700 disabled:opacity-50">
                  {loading ? 'Submitting...' : 'Submit Booking'}
                </button>
              </div>
            </>)}
          </form>
        )}
      </div>
    </div>
  );
}

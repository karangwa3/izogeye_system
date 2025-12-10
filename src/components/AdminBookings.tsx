import React, { useState, useEffect } from 'react';
import { getAllBookings, updateBookingStatus, Booking } from '../lib/bookingService';
import { Link } from 'react-router-dom';
import { HiOutlineCalendar, HiOutlineUserGroup, HiOutlineCog, HiOutlineHome } from 'react-icons/hi'; // Heroicons

interface Props { isOpen: boolean; onClose: () => void; }

export default function AdminDashboard({ isOpen, onClose }: Props) {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState('all');

  useEffect(() => {
    if (isOpen) loadBookings();
  }, [isOpen]);

  const loadBookings = async () => {
    setLoading(true);
    const { bookings: data } = await getAllBookings();
    setBookings(data);
    setLoading(false);
  };

  const handleStatusChange = async (id: string, status: string) => {
    await updateBookingStatus(id, status);
    loadBookings();
  };

  const filtered = filter === 'all' ? bookings : bookings.filter(b => b.status === filter);
  const statusColors: Record<string, string> = {
    pending: 'bg-yellow-100 text-yellow-800',
    confirmed: 'bg-green-100 text-green-800',
    completed: 'bg-blue-100 text-blue-800',
    cancelled: 'bg-red-100 text-red-800',
  };

  if (!isOpen) return null;

  return (
    <div className="flex">
      {/* Sidebar */}
      <div className="w-64 bg-amber-900 text-white p-6 sticky top-0 h-screen">
        {/* Logo */}
        <div className="flex justify-center mb-8">
          <img src="/image.png" alt="Logo" className="h-16 w-auto" />
        </div>

        {/* Navigation */}
        <nav>
          <ul>
            <li>
              <Link to="/home" className="block py-2 px-4 hover:bg-amber-600 rounded flex items-center gap-4">
                <HiOutlineHome className="w-5 h-5" /> Home
              </Link>
            </li>
            <li>
              <Link to="/bookings" className="block py-2 px-4 hover:bg-amber-600 rounded flex items-center gap-4">
                <HiOutlineCalendar className="w-5 h-5" /> Bookings
              </Link>
            </li>
            <li>
              <Link to="/dancers" className="block py-2 px-4 hover:bg-amber-600 rounded flex items-center gap-4">
                <HiOutlineUserGroup className="w-5 h-5" /> Dancers Management
              </Link>
            </li>
            <li>
              <Link to="/settings" className="block py-2 px-4 hover:bg-amber-600 rounded flex items-center gap-4">
                <HiOutlineCog className="w-5 h-5" /> Settings
              </Link>
            </li>
            <li>
              <Link to="/profile" className="block py-2 px-4 hover:bg-amber-600 rounded flex items-center gap-4">
                <HiOutlineUserGroup className="w-5 h-5" /> Profile
              </Link>
            </li>
          </ul>
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-6">
        <div className="p-6 border-b bg-amber-900 text-white flex justify-between items-center">
          <h2 className="text-2xl font-bold">Bookings Management</h2>
          <button onClick={onClose} className="text-white/80 hover:text-white text-2xl">&times;</button>
        </div>

        {/* Filters and Refresh Button */}
        <div className="p-4 border-b flex flex-wrap gap-2">
          {['all', 'pending', 'confirmed', 'completed', 'cancelled'].map(s => (
            <button key={s} onClick={() => setFilter(s)} className={`px-4 py-2 rounded-full text-sm font-medium capitalize ${filter === s ? 'bg-amber-600 text-white' : 'bg-amber-100 text-amber-700'}`}>
              {s} {s !== 'all' && `(${bookings.filter(b => b.status === s).length})`}
            </button>
          ))}
          <button onClick={loadBookings} className="ml-auto px-4 py-2 bg-amber-200 text-amber-800 rounded-full text-sm font-medium">Refresh</button>
        </div>

        {/* Bookings List */}
        <div className="flex-1 overflow-auto p-4">
          {loading ? (
            <div className="text-center py-12 text-amber-600">Loading bookings...</div>
          ) : filtered.length === 0 ? (
            <div className="text-center py-12 text-amber-600">No bookings found</div>
          ) : (
            <div className="space-y-4">
              {filtered.map(b => (
                <div key={b.id} className="border rounded-xl p-4 hover:shadow-md transition-shadow">
                  <div className="flex flex-wrap justify-between items-start gap-4 mb-3">
                    <div>
                      <span className="font-mono text-sm bg-amber-100 text-amber-800 px-2 py-1 rounded">{b.reference_number}</span>
                      <h3 className="font-bold text-amber-900 mt-2">{b.customer_name}</h3>
                      <p className="text-sm text-amber-600">{b.email} | {b.phone}</p>
                    </div>
                    <select value={b.status} onChange={e => handleStatusChange(b.id, e.target.value)} className={`px-3 py-1 rounded-full text-sm font-medium ${statusColors[b.status] || 'bg-gray-100'}`}>
                      <option value="pending">Pending</option>
                      <option value="confirmed">Confirmed</option>
                      <option value="completed">Completed</option>
                      <option value="cancelled">Cancelled</option>
                    </select>
                  </div>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-3 text-sm">
                    <div><span className="text-amber-500">Service:</span> <span className="text-amber-900">{b.service_type}</span></div>
                    <div><span className="text-amber-500">Date:</span> <span className="text-amber-900">{new Date(b.event_date).toLocaleDateString()}</span></div>
                    <div><span className="text-amber-500">Time:</span> <span className="text-amber-900">{b.event_time}</span></div>
                    <div><span className="text-amber-500">Guests:</span> <span className="text-amber-900">{b.guest_count}</span></div>
                  </div>
                  <div className="mt-2 text-sm"><span className="text-amber-500">Location:</span> <span className="text-amber-900">{b.location}</span></div>
                  {b.notes && <div className="mt-2 text-sm bg-amber-50 p-2 rounded"><span className="text-amber-500">Notes:</span> {b.notes}</div>}
                  <div className="mt-2 text-xs text-amber-400">Created: {new Date(b.created_at).toLocaleString()}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

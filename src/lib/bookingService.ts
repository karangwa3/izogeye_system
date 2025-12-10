import { supabase } from './supabase';

export interface BookingData {
  service_type: string;
  event_date: string;
  event_time: string;
  guest_count: number;
  location: string;
  customer_name: string;
  phone: string;
  email: string;
  notes?: string;
}

export interface Booking extends BookingData {
  id: string;
  reference_number: string;
  status: string;
  created_at: string;
  updated_at: string;
}

function generateReferenceNumber(): string {
  const prefix = 'IZO';
  const timestamp = Date.now().toString(36).toUpperCase();
  const random = Math.random().toString(36).substring(2, 6).toUpperCase();
  return `${prefix}-${timestamp}-${random}`;
}

export async function createBooking(data: BookingData): Promise<{ booking: Booking | null; error: string | null }> {
  const reference_number = generateReferenceNumber();
  
  const { data: booking, error } = await supabase
    .from('bookings')
    .insert([{ ...data, reference_number }])
    .select()
    .single();

  if (error) {
    console.error('Error creating booking:', error);
    return { booking: null, error: error.message };
  }

  return { booking, error: null };
}

export async function getAllBookings(): Promise<{ bookings: Booking[]; error: string | null }> {
  const { data: bookings, error } = await supabase
    .from('bookings')
    .select('*')
    .order('created_at', { ascending: false });

  if (error) {
    console.error('Error fetching bookings:', error);
    return { bookings: [], error: error.message };
  }

  return { bookings: bookings || [], error: null };
}

export async function updateBookingStatus(id: string, status: string): Promise<{ success: boolean; error: string | null }> {
  const { error } = await supabase
    .from('bookings')
    .update({ status, updated_at: new Date().toISOString() })
    .eq('id', id);

  if (error) {
    return { success: false, error: error.message };
  }

  return { success: true, error: null };
}

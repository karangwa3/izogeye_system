import React, { useState } from 'react';
import Navigation from './Navigation';
import HeroSection from './HeroSection';
import ServicesPreview from './ServicesPreview';
import StatsSection from './StatsSection';
import AboutSection from './AboutSection';
import ServicesDetail from './ServicesDetail';
import CoffeeShop from './CoffeeShop';
import GallerySection from './GallerySection';
import TestimonialsCarousel from './TestimonialsCarousel';
import CTASection from './CTASection';
import ReviewsSection from './ReviewsSection';
import ContactSection from './ContactSection';
import Footer from './Footer';
import BookingForm from './BookingForm';
import AdminBookings from './AdminBookings';

export default function AppLayout() {
  const [activeSection, setActiveSection] = useState('Home');
  const [bookingOpen, setBookingOpen] = useState(false);
  const [adminOpen, setAdminOpen] = useState(false);

  const openBooking = () => {
    setBookingOpen(true);
    setActiveSection('Booking');
  };

  // Secret admin access: press 'A' key 3 times quickly
  const [adminClicks, setAdminClicks] = useState(0);
  const handleAdminAccess = () => {
    setAdminClicks(prev => {
      const newCount = prev + 1;
      if (newCount >= 3) {
        setAdminOpen(true);
        return 0;
      }
      setTimeout(() => setAdminClicks(0), 1500);
      return newCount;
    });
  };

  return (
    <div className="min-h-screen bg-amber-50">
      <Navigation activeSection={activeSection} setActiveSection={setActiveSection} onBookNow={openBooking} />
      <HeroSection onBookNow={openBooking} />
      <ServicesPreview onBookNow={openBooking} />
      <StatsSection />
      <AboutSection />
      <ServicesDetail onBookNow={openBooking} />
      <CoffeeShop />
      <GallerySection />
      <TestimonialsCarousel />
      <CTASection onBookNow={openBooking} />
      <ReviewsSection />
      <ContactSection />
      <Footer setActiveSection={setActiveSection} />
      <BookingForm isOpen={bookingOpen} onClose={() => setBookingOpen(false)} />
      <AdminBookings isOpen={adminOpen} onClose={() => setAdminOpen(false)} />
      {/* Hidden admin button - click 3 times to access */}
      <button onClick={handleAdminAccess} className="fixed bottom-4 right-4 w-10 h-10 bg-amber-900/20 hover:bg-amber-900/40 rounded-full opacity-30 hover:opacity-100 transition-opacity" title="Admin Access">
        <svg className="w-5 h-5 mx-auto text-amber-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
        </svg>
      </button>
    </div>
  );
}

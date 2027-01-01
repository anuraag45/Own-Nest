import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import RoomsPricing from './components/RoomsPricing';
import Amenities from './components/Amenities';
import TransportSection from './components/TransportSection';
import AboutSection from './components/AboutSection';
import LocationSection from './components/LocationSection';
import Gallery from './components/Gallery';
import EnquiryForm from './components/EnquiryForm';
import Footer from './components/Footer';
import StickyMobileCTA from './components/StickyMobileCTA';

export default function App() {
  return (
    <div className="min-h-screen bg-[#F0F6FC] text-[#0F172A]">
      <Navbar />
      <main>
        <div className="bg-[#E0F2FE] border-b border-[#BAE6FD] px-4 py-2 text-center text-xs font-semibold text-[#0369A1]">Demo website — contact details and enquiry actions are non-functional.</div>
        <Hero />
        <RoomsPricing />
        <Amenities />
        <TransportSection />
        <AboutSection />
        <LocationSection />
        <Gallery />
        <EnquiryForm />
      </main>
      <Footer />
      <StickyMobileCTA />
    </div>
  );
}

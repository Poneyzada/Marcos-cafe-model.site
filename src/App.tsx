import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { BrandMarquee } from './components/BrandMarquee';
import { ModelSpecs } from './components/ModelSpecs';
import { GallerySection } from './components/GallerySection';
import { BookingSection } from './components/BookingSection';
import { Footer } from './components/Footer';
import { X } from 'lucide-react';

export function App() {
  const [isBookingModalOpen, setIsBookingModalOpen] = useState(false);

  const handleOpenBooking = () => {
    const contactSection = document.getElementById('contact');
    if (contactSection) {
      contactSection.scrollIntoView({ behavior: 'smooth' });
    } else {
      setIsBookingModalOpen(true);
    }
  };

  return (
    <div className="min-h-screen bg-[#070709] text-white selection:bg-red-600 selection:text-white font-outfit antialiased">
      {/* Sticky Navigation Header */}
      <Navbar onOpenBooking={handleOpenBooking} />

      <main>
        {/* Editorial High Fashion Hero Section */}
        <HeroSection onOpenBooking={handleOpenBooking} />

        {/* Kinetic Scrolling Brand Marquee */}
        <BrandMarquee />

        {/* Model Measurements & Specs Section */}
        <ModelSpecs />

        {/* Portfolio & Campaign Work Gallery */}
        <GallerySection />

        {/* Direct Booking & Inquiry Form */}
        <BookingSection />
      </main>

      {/* Footer */}
      <Footer />

      {/* Booking Quick Modal (If opened via Navbar button) */}
      {isBookingModalOpen && (
        <div className="fixed inset-0 z-50 bg-black/90 backdrop-blur-2xl flex items-center justify-center p-4">
          <div className="relative w-full max-w-3xl">
            <button
              onClick={() => setIsBookingModalOpen(false)}
              className="absolute -top-12 right-0 p-2.5 rounded-full bg-white/10 text-white hover:bg-brand-red transition-colors"
              aria-label="Fechar"
            >
              <X className="w-6 h-6" />
            </button>
            <BookingSection onCloseModal={() => setIsBookingModalOpen(false)} />
          </div>
        </div>
      )}
    </div>
  );
}

export default App;

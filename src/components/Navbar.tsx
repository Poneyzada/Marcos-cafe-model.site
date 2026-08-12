import React, { useState } from 'react';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { LiquidMetalButton } from './ui/liquid-metal-button';

interface NavbarProps {
  onOpenBooking: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenBooking }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#0D0D0E]/90 backdrop-blur-xl border-b border-white/10 py-4 transition-all select-none">
        <div className="max-w-7xl mx-auto px-6 sm:px-12 flex items-center justify-between">
          
          {/* Brand Logo OFF-WHITE style */}
          <a href="#" className="flex items-center gap-2 group">
            <span className="font-syne font-extrabold text-2xl sm:text-3xl tracking-tighter text-white group-hover:text-[#FF3300] transition-colors">
              "MARCOS CAFÉ"
            </span>
            <span className="hidden sm:inline-block px-2.5 py-0.5 text-[9px] font-mono tracking-widest font-bold bg-[#FF3300]/15 text-[#FF3300] border border-[#FF3300]/30 rounded-full uppercase">
              MODEL BOOK
            </span>
          </a>

          {/* Desktop Nav Links */}
          <nav className="hidden md:flex items-center gap-8 text-xs font-mono tracking-[0.2em] uppercase text-white/70">
            <a href="#hero" className="hover:text-[#FF3300] transition-colors py-1">"INÍCIO"</a>
            <a href="#specs" className="hover:text-[#FF3300] transition-colors py-1">"FICHA TÉCNICA"</a>
            <a href="#gallery" className="hover:text-[#FF3300] transition-colors py-1">"PORTFÓLIO"</a>
            <a href="#contact" className="hover:text-[#FF3300] transition-colors py-1">"CONTATO"</a>
          </nav>

          {/* Action Button: LiquidMetalButton */}
          <div className="hidden md:flex items-center gap-4">
            <LiquidMetalButton
              label="BOOKING DIRETO"
              width={160}
              onClick={onOpenBooking}
            />
          </div>

          {/* Mobile Hamburger Toggle */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="md:hidden p-2.5 rounded-xl bg-white/10 text-white hover:bg-white/20 transition-colors border border-white/10"
            aria-label="Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5 text-[#FF3300]" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-[#0D0D0E]/98 backdrop-blur-2xl md:hidden flex flex-col justify-between p-8 pt-28 animate-fadeIn select-none">
          <div className="space-y-6">
            <span className="text-[10px] font-mono tracking-widest text-[#FF3300] uppercase font-bold">"OFFICIAL PORTFOLIO"</span>
            <nav className="flex flex-col gap-6 font-syne font-extrabold text-3xl uppercase text-white">
              <a href="#hero" onClick={() => setMobileMenuOpen(false)} className="hover:text-[#FF3300] transition-colors">01. "HOME"</a>
              <a href="#specs" onClick={() => setMobileMenuOpen(false)} className="hover:text-[#FF3300] transition-colors">02. "FICHA TÉCNICA"</a>
              <a href="#gallery" onClick={() => setMobileMenuOpen(false)} className="hover:text-[#FF3300] transition-colors">03. "PORTFÓLIO"</a>
              <a href="#contact" onClick={() => setMobileMenuOpen(false)} className="hover:text-[#FF3300] transition-colors">04. "CONTATO"</a>
            </nav>
          </div>

          <div className="pt-6 border-t border-white/10">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenBooking();
              }}
              className="w-full py-4 rounded-full bg-[#FF3300] text-white font-syne font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 shadow-xl shadow-[#FF3300]/30"
            >
              <span>SOLICITAR BOOKING</span>
              <ArrowUpRight className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}
    </>
  );
};

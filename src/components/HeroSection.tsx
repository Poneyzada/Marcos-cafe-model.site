import React from 'react';
import { HeroScrub } from './ui/hero-scrub';
import { LiquidMetalButton } from './ui/liquid-metal-button';

interface HeroSectionProps {
  onOpenBooking: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenBooking }) => {
  // Marcos Café High Resolution Photo Array for GSAP Scrubbing
  const marcosPhotos = [
    '/photos/hero-marcos.png',
    '/photos/hero-full.png',
    '/photos/marcos-terno.jpg.jpeg',
    '/photos/HAVAIANAS+VINIJR_150.jpeg',
    '/photos/HAVAIANAS+VINIJR_148.jpeg',
    '/photos/HAVAIANAS+VINIJR_149.jpeg',
    '/photos/HAVAIANAS+VINIJR_151.jpeg',
    '/photos/HAVAIANAS+VINIJR_152.jpeg',
  ];

  const getFrameUrl = (index: number) => {
    return marcosPhotos[index % marcosPhotos.length];
  };

  return (
    <section id="hero" className="relative w-full bg-[#0D0D0E] text-white select-none">
      
      {/* Top Floating Info Bar - Positioned cleanly below Navbar */}
      <div className="absolute top-24 left-0 right-0 z-30 max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-2 text-[10px] sm:text-[11px] font-mono tracking-widest uppercase text-white/70 pointer-events-auto">
        <div>
          <a href="#specs" className="text-[#FF3300] underline font-bold hover:opacity-80 block mb-0.5">
            "FICHA TÉCNICA // PERFIL"
          </a>
          <span>MODELO DE ALTA MODA & PASSARELA INTERNACIONAL</span>
        </div>
        <div className="hidden md:block md:text-right">
          <a href="#contact" className="text-[#FF3300] underline font-bold hover:opacity-80 block mb-0.5">
            "SOLICITAR BOOKING DIRETO"
          </a>
          <span>DISPONIBILIDADE NACIONAL & INTERNACIONAL 2026</span>
        </div>
      </div>

      {/* GSAP CINEMATIC HERO SCRUB COMPONENT */}
      <HeroScrub
        frameCount={marcosPhotos.length}
        frameUrl={getFrameUrl}
        titleTop="MARCOS"
        titleBottom="CAFÉ"
        accentHex="#FF3300"
        defaultAspect={3 / 4}
      />

      {/* Bottom Action Bar & Stats Matrix Overlay - Clean position below title */}
      <div className="relative z-30 pt-4 pb-20 px-6 max-w-5xl mx-auto flex flex-col items-center justify-center text-center space-y-6">
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <LiquidMetalButton
            label="VER PORTFÓLIO & BOOKING"
            width={240}
            variant="red"
            onClick={onOpenBooking}
          />
          
          <a
            href="#specs"
            className="text-[11px] font-mono text-[#FF3300] underline font-bold hover:opacity-80 uppercase tracking-widest py-1"
          >
            "CONFERIR MEDIDAS & PERFIL"
          </a>
        </div>

        <div className="w-full max-w-4xl pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-[10px] sm:text-[11px] font-mono text-white/60 gap-2">
          <div>ALTURA 1.88M • MANEQUIM 40 • TÓRAX 98CM • CINTURA 78CM • CALÇADO 42 BR • <span className="text-white font-bold">DRT 0022307/RS</span></div>
          <div className="text-[#FF3300] font-bold">"MODELO BAIANO • DISPONIBILIDADE NACIONAL & INTERNACIONAL"</div>
        </div>
      </div>

    </section>
  );
};

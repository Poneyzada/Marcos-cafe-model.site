import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

interface HeroSectionProps {
  onOpenBooking: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenBooking }) => {
  return (
    <section id="hero" className="relative w-full min-h-[90vh] sm:min-h-screen bg-[#0D0D0E] text-white flex flex-col justify-between pt-24 sm:pt-32 pb-12 px-4 sm:px-12 overflow-hidden border-b border-white/10 select-none">
      
      {/* Background Watermark Text - Fixed size & width so it NEVER clips "ARCOS CA" */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden z-0">
        <span className="font-syne font-black text-5xl sm:text-8xl md:text-9xl uppercase text-white/[0.04] tracking-widest text-center whitespace-nowrap px-4">
          MARCOS CAFÉ
        </span>
      </div>

      {/* Background Ambient Glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[350px] sm:w-[500px] h-[350px] sm:h-[500px] bg-[#FF3300]/12 rounded-full blur-[140px] pointer-events-none" />

      {/* Top Editorial Text Headers */}
      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 md:grid-cols-2 gap-2 text-[10px] sm:text-[11px] font-mono tracking-widest uppercase text-white/60 z-10">
        <div>
          <a href="#specs" className="text-[#FF3300] underline hover:opacity-80 font-bold block mb-0.5">
            "FICHA TÉCNICA // PERFIL"
          </a>
          <span>MODELO DE ALTA MODA & PASSARELA INTERNACIONAL</span>
        </div>
        <div className="hidden md:block md:text-right">
          <a href="#contact" className="text-[#FF3300] underline hover:opacity-80 font-bold block mb-0.5">
            "SOLICITAR BOOKING DIRETO"
          </a>
          <span>DISPONIBILIDADE NACIONAL & INTERNACIONAL 2026</span>
        </div>
      </div>

      {/* Main Hero Section */}
      <div className="relative max-w-5xl w-full mx-auto my-auto py-6 sm:py-10 flex flex-col items-center justify-center text-center z-10">
        
        {/* Layer 1: Brand Title MARCOS CAFÉ */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative w-full select-none z-0"
        >
          <h1 className="font-serif-luxury font-bold text-5xl sm:text-7xl md:text-8xl lg:text-9xl leading-none tracking-tight text-[#FF3300] uppercase drop-shadow-[0_0_30px_rgba(255,51,0,0.25)]">
            MARCOS CAFÉ
          </h1>
        </motion.div>

        {/* Layer 2: Centered Model Cutout Photo */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="relative mt-4 sm:-mt-8 z-10 w-56 sm:w-72 md:w-80 aspect-[3/4] shadow-2xl rounded-3xl overflow-hidden border border-white/20 group"
        >
          <img
            src="/photos/hero-marcos.png"
            alt="Marcos Café Model Editorial"
            loading="eager"
            decoding="async"
            className="w-full h-full object-cover object-top filter contrast-[1.05] group-hover:scale-105 transition-transform duration-500"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
          <div className="absolute bottom-4 left-4 right-4 text-left text-white">
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#FF3300] font-bold block">"HIGH FASHION"</span>
            <span className="font-syne font-bold text-base sm:text-lg text-white uppercase">EDITORIAL DE MODA 2026</span>
          </div>
        </motion.div>

        {/* Layer 3: Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="relative z-20 mt-6 sm:mt-8 flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <button
            onClick={onOpenBooking}
            className="w-full sm:w-auto px-8 py-3.5 rounded-full bg-[#FF3300] hover:bg-[#E02E00] text-white font-syne font-bold text-xs uppercase tracking-widest shadow-xl shadow-[#FF3300]/30 flex items-center justify-center gap-2 transition-all transform hover:-translate-y-0.5"
          >
            <span>VER PORTFÓLIO & BOOKING</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
          
          <a
            href="#specs"
            className="text-[11px] font-mono text-[#FF3300] underline font-bold hover:opacity-80 uppercase tracking-widest py-1"
          >
            "CONFERIR MEDIDAS & PERFIL"
          </a>
        </motion.div>
      </div>

      {/* Bottom Footer Info Line */}
      <div className="max-w-7xl w-full mx-auto pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-[10px] sm:text-[11px] font-mono text-white/50 gap-2 z-10">
        <div>ALTURA 1.88M • MANEQUIM 40 • TÓRAX 98CM • CINTURA 78CM • CALÇADO 42 BR</div>
        <div className="text-[#FF3300] font-bold">"DISPONIBILIDADE NACIONAL & INTERNACIONAL"</div>
      </div>
    </section>
  );
};

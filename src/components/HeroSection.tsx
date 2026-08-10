import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

interface HeroSectionProps {
  onOpenBooking: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenBooking }) => {
  return (
    <section id="hero" className="relative w-full min-h-screen bg-[#0D0D0E] text-white flex flex-col justify-between pt-28 sm:pt-36 pb-16 px-6 sm:px-12 overflow-hidden border-b border-white/10 select-none">
      
      {/* Giant Background Watermark Text "MARCOS CAFÉ" */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden z-0">
        <span className="font-syne font-black text-[22vw] leading-none uppercase text-white/[0.04] tracking-tighter whitespace-nowrap">
          MARCOS CAFÉ
        </span>
      </div>

      {/* Background Ambient Glow */}
      <div className="absolute top-1/3 left-1/2 -translate-x-1/2 w-[500px] h-[500px] bg-[#FF3300]/15 rounded-full blur-[160px] pointer-events-none" />

      {/* Top Editorial Text Headers (Padding ajustado no mobile) */}
      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 md:grid-cols-2 gap-4 text-[11px] font-mono tracking-widest uppercase text-white/60 z-10">
        <div>
          <a href="#specs" className="text-[#FF3300] underline hover:opacity-80 font-bold block mb-1">
            "FICHA TÉCNICA // SMART ICP"
          </a>
          <span>MODELO DE ALTA MODA & PASSARELA INTERNACIONAL</span>
        </div>
        <div className="md:text-right">
          <a href="#contact" className="text-[#FF3300] underline hover:opacity-80 font-bold block mb-1">
            "SOLICITAR BOOKING DIRETO"
          </a>
          <span>DISPONIBILIDADE NACIONAL & INTERNACIONAL 2026</span>
        </div>
      </div>

      {/* Main Hero Section */}
      <div className="relative max-w-6xl w-full mx-auto my-auto py-8 sm:py-12 flex flex-col items-center justify-center text-center z-10">
        
        {/* Layer 1: Massive Brand Title MARCOS CAFÉ */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative w-full select-none z-0"
        >
          <h1 className="font-serif-luxury font-bold text-[14vw] sm:text-[13vw] lg:text-[11vw] leading-none tracking-tight text-[#FF3300] uppercase drop-shadow-[0_0_40px_rgba(255,51,0,0.3)]">
            MARCOS CAFÉ
          </h1>
        </motion.div>

        {/* Layer 2: Centered Model Cutout Photo Overlapping Title */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="absolute -top-4 sm:-top-8 lg:-top-12 z-10 w-64 sm:w-80 lg:w-96 aspect-[3/4] shadow-2xl rounded-3xl overflow-hidden border border-white/20 group"
        >
          <img
            src="/photos/hero-marcos.png"
            alt="Marcos Café Model Editorial"
            className="w-full h-full object-cover object-top filter contrast-[1.08] saturate-[1.05] group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
          <div className="absolute bottom-4 left-4 right-4 text-left text-white">
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#FF3300] font-bold block">"HIGH FASHION"</span>
            <span className="font-syne font-bold text-lg text-white uppercase">EDITORIAL DE MODA 2026</span>
          </div>
        </motion.div>

        {/* Layer 3: OFF-WHITE Style Safety Orange Action Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="relative z-20 mt-36 sm:mt-48 lg:mt-56 flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          <button
            onClick={onOpenBooking}
            className="px-10 py-4.5 rounded-full bg-[#FF3300] hover:bg-[#E02E00] text-white font-syne font-bold text-xs uppercase tracking-[0.25em] transition-all shadow-2xl shadow-[#FF3300]/40 flex items-center gap-2 transform hover:-translate-y-0.5"
          >
            <span>VER PORTFÓLIO & BOOKING</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
          
          <a
            href="#specs"
            className="text-[11px] font-mono text-[#FF3300] underline font-bold hover:opacity-80 uppercase tracking-widest"
          >
            "CONFERIR MEDIDAS & SMART ICP"
          </a>
        </motion.div>
      </div>

      {/* Bottom Footer Info Line */}
      <div className="max-w-7xl w-full mx-auto pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between text-[11px] font-mono text-white/50 gap-4 z-10">
        <div>ALTURA 1.88M • MANEQUIM 40 • TÓRAX 98CM • CINTURA 78CM • CALÇADO 42 BR</div>
        <div className="text-[#FF3300] font-bold">"DISPONIBILIDADE NACIONAL & INTERNACIONAL"</div>
      </div>
    </section>
  );
};

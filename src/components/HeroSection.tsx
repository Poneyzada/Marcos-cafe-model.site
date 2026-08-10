import React from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';

interface HeroSectionProps {
  onOpenBooking: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({ onOpenBooking }) => {
  return (
    <section id="hero" className="relative w-full min-h-screen bg-[#FFFFFF] text-[#1A1A1A] flex flex-col justify-between pt-28 sm:pt-36 pb-16 px-6 sm:px-12 overflow-hidden border-b border-black/5 select-none">
      
      {/* Giant Background Watermark Text "MARCOS" */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden z-0">
        <span className="font-serif-luxury font-bold text-[22vw] leading-none uppercase text-[#9E1B1E]/[0.05] tracking-tighter whitespace-nowrap">
          MARCOS
        </span>
      </div>

      {/* Top Editorial Text Headers (Padding ajustado no mobile) */}
      <div className="max-w-7xl w-full mx-auto grid grid-cols-1 md:grid-cols-2 gap-4 text-[11px] font-mono tracking-widest uppercase text-[#666666] z-10">
        <div>
          <a href="#specs" className="text-[#9E1B1E] underline hover:opacity-80 font-bold block mb-1">
            "FICHA TÉCNICA // MEDIDAS"
          </a>
          <span>MODELO DE ALTA MODA & PASSARELA INTERNACIONAL</span>
        </div>
        <div className="md:text-right">
          <a href="#contact" className="text-[#9E1B1E] underline hover:opacity-80 font-bold block mb-1">
            "SOLICITAR BOOKING DIRETO"
          </a>
          <span>DISPONIBILIDADE NACIONAL & INTERNACIONAL 2026</span>
        </div>
      </div>

      {/* Main Magazine Cover Hero Section */}
      <div className="relative max-w-6xl w-full mx-auto my-auto py-8 sm:py-12 flex flex-col items-center justify-center text-center z-10">
        
        {/* Layer 1: Massive Crimson Serif Brand Title (BEHIND MODEL CUTOUT) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative w-full select-none z-0"
        >
          <h1 className="font-serif-luxury font-bold text-[18vw] sm:text-[16vw] lg:text-[15vw] leading-none tracking-tight text-[#9E1B1E] uppercase">
            MARCOS
          </h1>
        </motion.div>

        {/* Layer 2: Centered Model Cutout Photo Overlapping Title */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="absolute -top-4 sm:-top-8 lg:-top-12 z-10 w-64 sm:w-80 lg:w-96 aspect-[3/4] shadow-2xl rounded-3xl overflow-hidden border border-black/10 group"
        >
          <img
            src="/photos/hero-marcos.png"
            alt="Marcos Model Editorial"
            className="w-full h-full object-cover object-top filter contrast-[1.05] group-hover:scale-105 transition-transform duration-700"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
          <div className="absolute bottom-4 left-4 right-4 text-left text-white">
            <span className="text-[10px] font-mono uppercase tracking-widest text-[#9E1B1E] font-bold block">"HIGH FASHION"</span>
            <span className="font-syne font-bold text-lg text-white uppercase">EDITORIAL DE MODA 2026</span>
          </div>
        </motion.div>

        {/* Layer 3: Rectangular Crimson Action Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="relative z-20 mt-36 sm:mt-48 lg:mt-56 flex flex-col sm:flex-row items-center justify-center gap-6"
        >
          <button
            onClick={onOpenBooking}
            className="px-10 py-4.5 rounded-full bg-[#9E1B1E] hover:bg-[#B81D24] text-white font-syne font-bold text-xs uppercase tracking-[0.25em] transition-all shadow-xl shadow-[#9E1B1E]/20 flex items-center gap-2 transform hover:-translate-y-0.5"
          >
            <span>VER PORTFÓLIO & BOOKING</span>
            <ArrowUpRight className="w-4 h-4" />
          </button>
          
          <a
            href="#specs"
            className="text-[11px] font-mono text-[#9E1B1E] underline font-bold hover:opacity-80 uppercase tracking-widest"
          >
            "CONFERIR MEDIDAS & SMART ICP"
          </a>
        </motion.div>
      </div>

      {/* Bottom Footer Info Line */}
      <div className="max-w-7xl w-full mx-auto pt-8 border-t border-black/10 flex flex-col sm:flex-row items-center justify-between text-[11px] font-mono text-[#666666] gap-4 z-10">
        <div>ALTURA 1.88M • TÓRAX 98CM • CINTURA 78CM • CALÇADO 42 BR</div>
        <div className="text-[#9E1B1E] font-bold">"DISPONIBILIDADE NACIONAL & INTERNACIONAL"</div>
      </div>
    </section>
  );
};

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { SlidersHorizontal } from 'lucide-react';
import { LiquidMetalButton } from './ui/liquid-metal-button';

interface ProfileCategory {
  id: string;
  name: string;
  tag: string;
  photo: string;
  recommendedFor: string;
  keySpecs: string;
}

export const ModelSpecs: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('suits');

  const categories: ProfileCategory[] = [
    {
      id: 'suits',
      name: 'TERNO & ALFAIATARIA',
      tag: '"TAILORED SUITS & LUXURY"',
      photo: '/photos/marcos-terno.jpg.jpeg',
      recommendedFor: 'Desfiles de alfaiataria fina, campanhas de trajes a rigor, marcas de luxo e menswear internacional.',
      keySpecs: 'Manequim: 40 BR | Altura: 1.88m | Calçado: 42 BR | Tórax: 98cm',
    },
    {
      id: 'runway',
      name: 'PASSARELA / RUNWAY',
      tag: '"HAVAIANAS RUNWAY SHOW"',
      photo: '/photos/HAVAIANAS+VINIJR_150.jpeg',
      recommendedFor: 'Desfiles internacionais, Fashion Week & grandes marcas. Presença cênica de impacto e marcha profissional.',
      keySpecs: 'Manequim: 40 BR | Altura: 1.88m | Calçado: 42 BR | Tórax: 98cm',
    },
    {
      id: 'editorial',
      name: 'EDITORIAL & CAPAS',
      tag: '"MAGAZINE COVER & LOOKBOOK"',
      photo: '/photos/hero-full.png',
      recommendedFor: 'Ensaios fotográficos de moda masculina, capas de revista, catálogos digitais e fashion film.',
      keySpecs: 'Manequim: 40 BR | Olhos: Castanhos | Cabelo: Castanho | Versátil',
    },
  ];

  const currentCategory = categories.find(c => c.id === selectedCategory) || categories[0];

  return (
    <section id="specs" className="py-20 sm:py-28 bg-[#0D0D0E] text-white border-b border-white/10 relative overflow-hidden select-none">
      
      {/* Background Watermark Text */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden z-0">
        <span className="font-syne font-black text-5xl sm:text-8xl md:text-9xl uppercase text-white/[0.03] tracking-widest text-center whitespace-nowrap px-4">
          MARCOS CAFÉ
        </span>
      </div>

      <div className="max-w-6xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4 pb-6 border-b border-white/10">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#FF3300]/15 border border-[#FF3300]/30 text-[#FF3300] text-xs font-mono font-bold tracking-widest uppercase mb-3">
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>"SELETOR DE PERFIL // CATEGORIAS"</span>
            </div>
            <h2 className="font-syne font-black text-3xl sm:text-5xl uppercase tracking-tight text-white">
              FICHA TÉCNICA<span className="text-[#FF3300]">.</span>
            </h2>
          </div>

          <div className="text-left md:text-right">
            <span className="text-xs font-mono text-white/50 tracking-widest uppercase block">"MARCOS CAFÉ OFFICIAL MEASUREMENTS"</span>
            <span className="text-xs font-mono text-[#FF3300] font-bold tracking-widest uppercase">DISPONIBILIDADE 2026</span>
          </div>
        </div>

        {/* CATEGORY SELECTOR TABS (SELECTED = RED SOLID, UNSELECTED = CLEAN DARK WITH BORDER) */}
        <div className="mb-10">
          <span className="text-xs font-mono text-white/40 uppercase tracking-widest block mb-4 text-left">
            "SELECIONE O TIPO DE PRODUÇÃO DESEJADA PARA CONSULTAR DESTAQUES:"
          </span>

          <div className="flex flex-wrap items-center gap-3 justify-start">
            {categories.map(cat => {
              const isSelected = selectedCategory === cat.id;
              return (
                <LiquidMetalButton
                  key={cat.id}
                  label={cat.name}
                  variant={isSelected ? "red" : "outline"}
                  onClick={() => setSelectedCategory(cat.id)}
                />
              );
            })}
          </div>
        </div>

        {/* Dynamic Showcase Card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentCategory.id}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3 }}
            className="mb-14 rounded-3xl p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center shadow-2xl relative overflow-hidden border border-white/10 group bg-[#121216]"
          >
            {/* Front Photo Card */}
            <div className="lg:col-span-5 relative z-10 aspect-[3/4] rounded-2xl overflow-hidden border border-white/20 shadow-xl max-w-sm mx-auto w-full">
              <img
                src={currentCategory.photo}
                alt={currentCategory.name}
                loading="lazy"
                decoding="async"
                className="w-full h-full object-cover object-top filter contrast-[1.05]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-left">
                <span className="text-[10px] font-mono text-[#FF3300] font-bold uppercase tracking-widest">{currentCategory.tag}</span>
                <h4 className="font-syne font-extrabold text-base text-white uppercase">{currentCategory.name}</h4>
              </div>
            </div>

            {/* Details Column */}
            <div className="lg:col-span-7 space-y-4 text-left relative z-10">
              <div>
                <span className="text-xs font-mono text-[#FF3300] font-bold tracking-widest uppercase block mb-1">
                  "PERFIL DE ATUAÇÃO"
                </span>
                <h3 className="font-syne font-black text-2xl sm:text-4xl text-white uppercase">
                  {currentCategory.name}
                </h3>
              </div>

              <p className="text-white/85 text-sm sm:text-base font-light leading-relaxed">
                {currentCategory.recommendedFor}
              </p>

              <div className="p-3.5 rounded-xl bg-white/10 border border-white/15 backdrop-blur-md text-xs font-mono text-[#FF3300] font-bold tracking-wider">
                💡 RESUMO: {currentCategory.keySpecs}
              </div>

              <div className="pt-2">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2"
                >
                  <LiquidMetalButton
                    label="SOLICITAR ORÇAMENTO DESTE PERFIL"
                    variant="red"
                  />
                </a>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* INDUSTRIAL STAT MATRIX CARDS */}
        <div className="space-y-4">
          <span className="text-xs font-mono text-white/40 uppercase tracking-widest block text-left">
            "MEDIDAS OFICIAIS // SPECIFICATION MATRIX"
          </span>

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3 sm:gap-4">
            <div className="p-4 sm:p-6 rounded-2xl bg-[#141418] border border-white/10 hover:border-[#FF3300]/50 transition-all text-left group">
              <span className="text-[10px] font-mono text-[#FF3300] font-bold uppercase tracking-widest block">"MANEQUIM"</span>
              <div className="font-syne font-black text-3xl sm:text-5xl text-white mt-1 group-hover:text-[#FF3300] transition-colors">
                40<span className="text-xs font-normal text-white/50 ml-1">BR</span>
              </div>
              <span className="text-[10px] font-mono text-white/40 mt-1 block">MEDIUM SIZE</span>
            </div>

            <div className="p-4 sm:p-6 rounded-2xl bg-[#141418] border border-white/10 hover:border-[#FF3300]/50 transition-all text-left group">
              <span className="text-[10px] font-mono text-[#FF3300] font-bold uppercase tracking-widest block">"ALTURA"</span>
              <div className="font-syne font-black text-3xl sm:text-5xl text-white mt-1 group-hover:text-[#FF3300] transition-colors">
                1.88<span className="text-xs font-normal text-white/50 ml-1">m</span>
              </div>
              <span className="text-[10px] font-mono text-white/40 mt-1 block">6'2" FEET</span>
            </div>

            <div className="p-4 sm:p-6 rounded-2xl bg-[#141418] border border-white/10 hover:border-[#FF3300]/50 transition-all text-left group">
              <span className="text-[10px] font-mono text-[#FF3300] font-bold uppercase tracking-widest block">"TÓRAX"</span>
              <div className="font-syne font-black text-3xl sm:text-5xl text-white mt-1 group-hover:text-[#FF3300] transition-colors">
                98<span className="text-xs font-normal text-white/50 ml-1">cm</span>
              </div>
              <span className="text-[10px] font-mono text-white/40 mt-1 block">38.5" INCHES</span>
            </div>

            <div className="p-4 sm:p-6 rounded-2xl bg-[#141418] border border-white/10 hover:border-[#FF3300]/50 transition-all text-left group">
              <span className="text-[10px] font-mono text-[#FF3300] font-bold uppercase tracking-widest block">"CINTURA"</span>
              <div className="font-syne font-black text-3xl sm:text-5xl text-white mt-1 group-hover:text-[#FF3300] transition-colors">
                78<span className="text-xs font-normal text-white/50 ml-1">cm</span>
              </div>
              <span className="text-[10px] font-mono text-white/40 mt-1 block">30.7" INCHES</span>
            </div>

            <div className="p-4 sm:p-6 rounded-2xl bg-[#141418] border border-white/10 hover:border-[#FF3300]/50 transition-all text-left group col-span-2 sm:col-span-1">
              <span className="text-[10px] font-mono text-[#FF3300] font-bold uppercase tracking-widest block">"CALÇADO"</span>
              <div className="font-syne font-black text-3xl sm:text-5xl text-white mt-1 group-hover:text-[#FF3300] transition-colors">
                42<span className="text-xs font-normal text-white/50 ml-1">BR</span>
              </div>
              <span className="text-[10px] font-mono text-white/40 mt-1 block">10 US SIZE</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowUpRight, Check, SlidersHorizontal } from 'lucide-react';

interface IcpCategory {
  id: string;
  name: string;
  tag: string;
  photo: string;
  recommendedFor: string;
  keySpecs: string;
}

export const ModelSpecs: React.FC = () => {
  const [selectedIcp, setSelectedIcp] = useState<string>('suits');

  const icpCategories: IcpCategory[] = [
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
      tag: '"HIGH FASHION PASSARELA"',
      photo: '/photos/hero-marcos.png',
      recommendedFor: 'Paris, Milão & São Paulo Fashion Week. Porte esbelto, presença cênica de impacto e marcha profissional.',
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

  const currentIcp = icpCategories.find(c => c.id === selectedIcp) || icpCategories[0];

  return (
    <section id="specs" className="py-28 bg-[#0D0D0E] text-white border-b border-white/10 relative overflow-hidden select-none">
      
      {/* Giant Background Watermark Text "MARCOS CAFÉ // SPECS" */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden z-0">
        <span className="font-syne font-black text-[20vw] leading-none uppercase text-white/[0.03] tracking-tighter whitespace-nowrap">
          MARCOS CAFÉ
        </span>
      </div>

      <div className="max-w-6xl mx-auto px-6 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6 pb-6 border-b border-white/10">
          <div>
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#FF3300]/15 border border-[#FF3300]/30 text-[#FF3300] text-xs font-mono font-bold tracking-widest uppercase mb-3">
              <SlidersHorizontal className="w-3.5 h-3.5" />
              <span>"SMART CASTING ICP // SELETOR DE PERFIL"</span>
            </div>
            <h2 className="font-syne font-black text-4xl sm:text-5xl lg:text-6xl uppercase tracking-tight text-white">
              FICHA TÉCNICA<span className="text-[#FF3300]">.</span>
            </h2>
          </div>

          <div className="text-right">
            <span className="text-xs font-mono text-white/50 tracking-widest uppercase block">"MARCOS CAFÉ OFFICIAL MEASUREMENTS"</span>
            <span className="text-xs font-mono text-[#FF3300] font-bold tracking-widest uppercase">DISPONIBILIDADE 2026</span>
          </div>
        </div>

        {/* SMART ICP CASTING SELECTOR */}
        <div className="mb-12">
          <span className="text-xs font-mono text-white/40 uppercase tracking-widest block mb-4 text-left">
            "SELECIONE O TIPO DE PRODUÇÃO DESEJADA PARA CONSULTA DE CASTING:"
          </span>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {icpCategories.map(cat => (
              <button
                key={cat.id}
                onClick={() => setSelectedIcp(cat.id)}
                className={`p-5 rounded-2xl text-left font-syne font-bold text-sm uppercase tracking-wider transition-all duration-300 flex items-center justify-between border ${
                  selectedIcp === cat.id
                    ? 'bg-[#FF3300] text-white border-[#FF3300] shadow-xl shadow-[#FF3300]/30 scale-[1.02]'
                    : 'bg-white/5 border-white/10 text-white/70 hover:bg-white/10 hover:text-white'
                }`}
              >
                <span>{cat.name}</span>
                {selectedIcp === cat.id && <Check className="w-5 h-5 text-white" />}
              </button>
            ))}
          </div>
        </div>

        {/* Dynamic Showcase Card with Depth Background Photo */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIcp.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="mb-16 rounded-3xl p-8 lg:p-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-center shadow-2xl relative overflow-hidden border border-white/10 group"
          >
            {/* Background Depth Photo Layer */}
            <div className="absolute inset-0 z-0">
              <img
                src={currentIcp.photo}
                alt={currentIcp.name}
                className="w-full h-full object-cover object-top filter contrast-[1.1] brightness-[0.35] blur-[2px] group-hover:scale-105 transition-transform duration-1000"
              />
              <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/80 to-black/60" />
            </div>

            {/* Front Photo Card */}
            <div className="lg:col-span-5 relative z-10 aspect-[3/4] rounded-2xl overflow-hidden border border-white/20 shadow-2xl">
              <img
                src={currentIcp.photo}
                alt={currentIcp.name}
                className="w-full h-full object-cover object-top filter contrast-[1.08]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 text-left">
                <span className="text-[10px] font-mono text-[#FF3300] font-bold uppercase tracking-widest">{currentIcp.tag}</span>
                <h4 className="font-syne font-extrabold text-lg text-white uppercase">{currentIcp.name}</h4>
              </div>
            </div>

            {/* Right ICP Details */}
            <div className="lg:col-span-7 space-y-6 text-left relative z-10">
              <div>
                <span className="text-xs font-mono text-[#FF3300] font-bold tracking-widest uppercase block mb-1">
                  "PERFIL RECOMENDADO DE CASTING"
                </span>
                <h3 className="font-syne font-black text-3xl sm:text-4xl text-white uppercase">
                  {currentIcp.name}
                </h3>
              </div>

              <p className="text-white/90 text-base font-light leading-relaxed">
                {currentIcp.recommendedFor}
              </p>

              <div className="p-4 rounded-xl bg-white/10 border border-white/20 backdrop-blur-md text-xs font-mono text-[#FF3300] font-bold tracking-wider">
                💡 RECOMENDAÇÃO: {currentIcp.keySpecs}
              </div>

              <div className="pt-2">
                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 px-8 py-4 rounded-full bg-[#FF3300] hover:bg-[#E02E00] text-white font-syne font-bold text-xs uppercase tracking-widest shadow-xl shadow-[#FF3300]/30 transition-all"
                >
                  <span>SOLICITAR ORÇAMENTO PARA ESTE PERFIL</span>
                  <ArrowUpRight className="w-4 h-4" />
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

          <div className="grid grid-cols-2 sm:grid-cols-5 gap-4">
            {/* Stat Card 1: Manequim */}
            <div className="p-6 rounded-3xl bg-[#141418] border border-white/10 hover:border-[#FF3300]/50 transition-all text-left group">
              <span className="text-[10px] font-mono text-[#FF3300] font-bold uppercase tracking-widest block">"MANEQUIM"</span>
              <div className="font-syne font-black text-4xl sm:text-5xl text-white mt-2 group-hover:text-[#FF3300] transition-colors">
                40<span className="text-base font-normal text-white/50 ml-1">BR</span>
              </div>
              <span className="text-xs font-mono text-white/40 mt-1 block">MEDIUM SIZE</span>
            </div>

            {/* Stat Card 2: Altura */}
            <div className="p-6 rounded-3xl bg-[#141418] border border-white/10 hover:border-[#FF3300]/50 transition-all text-left group">
              <span className="text-[10px] font-mono text-[#FF3300] font-bold uppercase tracking-widest block">"ALTURA"</span>
              <div className="font-syne font-black text-4xl sm:text-5xl text-white mt-2 group-hover:text-[#FF3300] transition-colors">
                1.88<span className="text-base font-normal text-white/50 ml-1">m</span>
              </div>
              <span className="text-xs font-mono text-white/40 mt-1 block">6'2" FEET</span>
            </div>

            {/* Stat Card 3: Tórax */}
            <div className="p-6 rounded-3xl bg-[#141418] border border-white/10 hover:border-[#FF3300]/50 transition-all text-left group">
              <span className="text-[10px] font-mono text-[#FF3300] font-bold uppercase tracking-widest block">"TÓRAX"</span>
              <div className="font-syne font-black text-4xl sm:text-5xl text-white mt-2 group-hover:text-[#FF3300] transition-colors">
                98<span className="text-base font-normal text-white/50 ml-1">cm</span>
              </div>
              <span className="text-xs font-mono text-white/40 mt-1 block">38.5" INCHES</span>
            </div>

            {/* Stat Card 4: Cintura */}
            <div className="p-6 rounded-3xl bg-[#141418] border border-white/10 hover:border-[#FF3300]/50 transition-all text-left group">
              <span className="text-[10px] font-mono text-[#FF3300] font-bold uppercase tracking-widest block">"CINTURA"</span>
              <div className="font-syne font-black text-4xl sm:text-5xl text-white mt-2 group-hover:text-[#FF3300] transition-colors">
                78<span className="text-base font-normal text-white/50 ml-1">cm</span>
              </div>
              <span className="text-xs font-mono text-white/40 mt-1 block">30.7" INCHES</span>
            </div>

            {/* Stat Card 5: Calçado */}
            <div className="p-6 rounded-3xl bg-[#141418] border border-white/10 hover:border-[#FF3300]/50 transition-all text-left group">
              <span className="text-[10px] font-mono text-[#FF3300] font-bold uppercase tracking-widest block">"CALÇADO"</span>
              <div className="font-syne font-black text-4xl sm:text-5xl text-white mt-2 group-hover:text-[#FF3300] transition-colors">
                42<span className="text-base font-normal text-white/50 ml-1">BR</span>
              </div>
              <span className="text-xs font-mono text-white/40 mt-1 block">10 US SIZE</span>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
};

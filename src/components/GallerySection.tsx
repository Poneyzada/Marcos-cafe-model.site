import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { LightboxModal } from './LightboxModal';

export interface GalleryItem {
  id: string;
  src: string;
  title: string;
  category: string;
  client: string;
  year: string;
}

export const galleryData: GalleryItem[] = [
  {
    id: '1',
    src: '/photos/HAVAIANAS+VINIJR_150.jpeg',
    title: 'Desfile Havaianas x Vini Jr — Passarela',
    category: 'PASSARELA / RUNWAY',
    client: 'Havaianas Official Runway',
    year: '2026',
  },
  {
    id: '2',
    src: '/photos/HAVAIANAS+VINIJR_149.jpeg',
    title: 'Desfile Havaianas — Fashion Show',
    category: 'PASSARELA / RUNWAY',
    client: 'Havaianas Official Runway',
    year: '2026',
  },
  {
    id: '3',
    src: '/photos/HAVAIANAS+VINIJR_221.jpeg',
    title: 'Desfile Havaianas — Highlight Shoot',
    category: 'PASSARELA / RUNWAY',
    client: 'Havaianas Official Runway',
    year: '2026',
  },
  {
    id: '4',
    src: '/photos/marcos-terno.jpg.jpeg',
    title: 'Alfaiataria Fina & Traje a Rigor',
    category: 'TERNO & ALFAIATARIA',
    client: 'Menswear Luxury',
    year: '2026',
  },
  {
    id: '5',
    src: '/photos/hero-marcos.png',
    title: 'High Fashion Editorial Cover',
    category: 'EDITORIAL',
    client: 'Official Book 2026',
    year: '2026',
  },
  {
    id: '6',
    src: '/photos/marcos-capacete1.jpeg',
    title: 'Concept Helmet & Streetwear Shoot 01',
    category: 'CONCEPT',
    client: 'Fashion Concept',
    year: '2026',
  },
  {
    id: '7',
    src: '/photos/HAVAIANAS+VINIJR_73.jpeg',
    title: 'Desfile Havaianas — Runway Moment',
    category: 'PASSARELA / RUNWAY',
    client: 'Havaianas Official Runway',
    year: '2026',
  },
  {
    id: '8',
    src: '/photos/HAVAIANAS+VINIJR_76.jpeg',
    title: 'Desfile Havaianas — Backstage & Catwalk',
    category: 'PASSARELA / RUNWAY',
    client: 'Havaianas Official Runway',
    year: '2026',
  },
  {
    id: '9',
    src: '/photos/marcos-capacete2.jpeg',
    title: 'Concept Helmet & Streetwear Shoot 02',
    category: 'CONCEPT',
    client: 'Fashion Concept',
    year: '2026',
  },
];

export const GallerySection: React.FC = () => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const handleNext = () => {
    if (selectedIndex !== null) {
      setSelectedIndex((selectedIndex + 1) % galleryData.length);
    }
  };

  const handlePrev = () => {
    if (selectedIndex !== null) {
      setSelectedIndex((selectedIndex - 1 + galleryData.length) % galleryData.length);
    }
  };

  return (
    <section id="gallery" className="py-24 bg-[#0D0D0E] text-white border-b border-white/10 select-none">
      <div className="max-w-5xl mx-auto px-6">
        
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-12 gap-4 pb-6 border-b border-white/10">
          <div>
            <span className="text-[10px] font-mono tracking-[0.25em] text-[#FF3300] uppercase font-bold block mb-1">
              "SELECTED WORKS"
            </span>
            <h2 className="font-syne font-extrabold text-4xl sm:text-5xl uppercase tracking-tight text-white">
              PORTFÓLIO & BOOK<span className="text-[#FF3300]">.</span>
            </h2>
          </div>

          <button
            onClick={() => setSelectedIndex(0)}
            className="text-xs font-mono text-[#FF3300] underline font-bold uppercase tracking-widest hover:opacity-80 cursor-pointer text-left sm:text-right"
          >
            "VER FOTOS EM TELA CHEIA"
          </button>
        </div>

        {/* Photo Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {galleryData.map((item, index) => (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.08 }}
              onClick={() => setSelectedIndex(index)}
              className="group cursor-pointer space-y-3 bg-white/5 p-4 rounded-3xl border border-white/10 hover:border-[#FF3300]/50 transition-all hover:shadow-2xl hover:shadow-[#FF3300]/10"
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-black">
                <img
                  src={item.src}
                  alt={item.title}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-top filter contrast-[1.05] group-hover:scale-105 transition-transform duration-500"
                />
              </div>

              <div className="space-y-1 text-left px-1">
                <span className="text-[10px] font-mono text-[#FF3300] uppercase font-bold tracking-widest block">
                  "{item.category}" • {item.year}
                </span>
                <h3 className="font-syne font-bold text-base uppercase text-white group-hover:text-[#FF3300] transition-colors leading-tight">
                  {item.title}
                </h3>
                <span className="text-xs font-mono text-white/50 block">{item.client}</span>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Lightbox Modal */}
        <LightboxModal
          item={selectedIndex !== null ? galleryData[selectedIndex] : null}
          onClose={() => setSelectedIndex(null)}
          onNext={handleNext}
          onPrev={handlePrev}
        />
      </div>
    </section>
  );
};

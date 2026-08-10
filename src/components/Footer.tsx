import React from 'react';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0A0A0B] text-white border-t border-white/10 py-10">
      <div className="max-w-5xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono">
        <div className="flex items-center gap-3">
          <span className="font-syne font-extrabold text-2xl text-white">"MARCOS CAFÉ"</span>
          <span className="text-white/50">© 2026 MALE MODEL OFFICIAL BOOK</span>
        </div>

        <button
          onClick={scrollToTop}
          className="text-[#FF3300] underline font-bold uppercase tracking-widest hover:opacity-80"
        >
          "VOLTAR AO TOPO"
        </button>
      </div>
    </footer>
  );
};

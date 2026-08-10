import React from 'react';

export const BrandMarquee: React.FC = () => {
  const items = [
    '"TAILORED SUITS & RUNWAY"',
    '"HIGH FASHION EDITORIAL"',
    '"PARIS RUNWAY 2026"',
    '"COMMERCIAL CAMPAIGNS"',
    '"BEACHWEAR & FITNESS"',
    '"INTERNATIONAL BOOK"',
  ];

  return (
    <div className="w-full bg-[#FF3300] py-4 overflow-hidden select-none border-y border-white/10 shadow-lg">
      <div className="flex w-max animate-marquee space-x-12 items-center">
        {[...items, ...items, ...items, ...items].map((text, i) => (
          <div key={i} className="flex items-center space-x-12 shrink-0">
            <span className="font-syne font-extrabold text-sm sm:text-base tracking-[0.2em] uppercase text-white">
              {text}
            </span>
            <span className="text-white/60 text-xs">★</span>
          </div>
        ))}
      </div>
    </div>
  );
};

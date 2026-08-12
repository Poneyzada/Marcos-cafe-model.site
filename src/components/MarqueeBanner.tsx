import React from 'react';

export const MarqueeBanner: React.FC = () => {
  const items = [
    '"TAILORED SUITS & RUNWAY"',
    '"HIGH FASHION EDITORIAL"',
    '"HAVAIANAS RUNWAY DESFILE"',
    '"COMMERCIAL CAMPAIGNS"',
    '"BEACHWEAR & FIT"',
    '"40 GRAUS MODELS RIO & BAHIA"',
  ];

  return (
    <div className="w-full bg-[#FF3300] text-black py-3 overflow-hidden select-none border-y border-[#FF3300]">
      <div className="flex whitespace-nowrap animate-marquee">
        {/* Loop Group 1 */}
        <div className="flex items-center gap-8 shrink-0">
          {items.map((item, idx) => (
            <React.Fragment key={`g1-${idx}`}>
              <span className="font-syne font-black text-xs sm:text-sm uppercase tracking-[0.2em]">
                {item}
              </span>
              <span className="text-black/60 font-bold font-mono text-sm">*</span>
            </React.Fragment>
          ))}
        </div>

        {/* Loop Group 2 for seamless infinite scroll */}
        <div className="flex items-center gap-8 shrink-0">
          {items.map((item, idx) => (
            <React.Fragment key={`g2-${idx}`}>
              <span className="font-syne font-black text-xs sm:text-sm uppercase tracking-[0.2em]">
                {item}
              </span>
              <span className="text-black/60 font-bold font-mono text-sm">*</span>
            </React.Fragment>
          ))}
        </div>

        {/* Loop Group 3 for extra wide screens */}
        <div className="flex items-center gap-8 shrink-0">
          {items.map((item, idx) => (
            <React.Fragment key={`g3-${idx}`}>
              <span className="font-syne font-black text-xs sm:text-sm uppercase tracking-[0.2em]">
                {item}
              </span>
              <span className="text-black/60 font-bold font-mono text-sm">*</span>
            </React.Fragment>
          ))}
        </div>
      </div>
    </div>
  );
};

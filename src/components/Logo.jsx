import React from 'react';

export default function Logo({ size = 'default', showSubtitle = true, isDarkBackground = false }) {
  const isLarge = size === 'large';
  const isSmall = size === 'small';

  const logoDimension = isLarge ? 'w-11 h-11' : isSmall ? 'w-8 h-8' : 'w-9 h-9';

  return (
    <div className="flex items-center gap-2.5 select-none">
      {/* Official Own Nest Logo Image */}
      <div className={`relative flex items-center justify-center ${logoDimension} rounded-xl overflow-hidden bg-white border border-[#D2E5F8] shadow-xs shrink-0 p-0.5`}>
        <img
          src="/logo.png"
          alt="Own Nest PG Official Logo"
          className="w-full h-full object-contain"
        />
      </div>

      {/* Wordmark with Outfit Font */}
      <div className="flex flex-col">
        <div className="flex items-center gap-1.5">
          <span
            className={`font-display font-extrabold tracking-tight ${
              isLarge ? 'text-2xl' : isSmall ? 'text-base' : 'text-xl'
            } ${isDarkBackground ? 'text-white' : 'text-[#0F172A]'}`}
          >
            Own Nest
          </span>
          <span className="px-1.5 py-0.5 text-[10px] font-sans font-bold bg-[#FF6B00]/15 text-[#FF6B00] border border-[#FF6B00]/30 rounded-md">
            PG
          </span>
        </div>
        {showSubtitle && (
          <span
            className={`text-[10px] font-sans font-semibold tracking-wide ${
              isDarkBackground ? 'text-slate-400' : 'text-[#64748B]'
            }`}
          >
            Shilaj, Ahmedabad
          </span>
        )}
      </div>
    </div>
  );
}

import React from 'react';

export default function Logo({ size = 'default', showSubtitle = true }) {
  const isLarge = size === 'large';
  const isSmall = size === 'small';

  const logoDimension = isLarge ? 'w-11 h-11' : isSmall ? 'w-8 h-8' : 'w-9 h-9';

  return (
    <div className="flex items-center gap-2.5 select-none">
      {/* Official Own Nest Logo Image */}
      <div className={`relative flex items-center justify-center ${logoDimension} rounded-xl overflow-hidden bg-white border border-[#D2E5F8] shadow-xs shrink-0 p-0.5`}>
        <img
          src="/logo.png"
          alt="Own Nest Official Logo"
          className="w-full h-full object-contain"
        />
      </div>

      {/* Wordmark Typography */}
      <div className="flex flex-col">
        <div className="flex items-center gap-1.5">
          <span className={`${isLarge ? 'text-xl' : isSmall ? 'text-sm' : 'text-base'} font-black tracking-tight text-[#0F172A] uppercase`}>
            Own<span className="text-[#FF6B00] ml-0.5">Nest</span>
          </span>
          <span className="px-1.5 py-0.2 text-[9px] font-bold bg-[#FF6B00]/15 text-[#FF6B00] border border-[#FF6B00]/30 rounded-md tracking-wider">
            PG
          </span>
        </div>
        {showSubtitle && (
          <span className="text-[9px] font-semibold text-[#64748B] tracking-widest uppercase -mt-0.5">
            App
          </span>
        )}
      </div>
    </div>
  );
}

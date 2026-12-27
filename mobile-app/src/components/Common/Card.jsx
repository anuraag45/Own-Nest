import React from 'react';

export default function Card({
  children,
  className = '',
  onClick,
  hoverable = false,
  highlight = false,
}) {
  return (
    <div
      onClick={onClick}
      className={`p-5 rounded-3xl bg-white border border-[#D2E5F8] shadow-card transition-all ${
        hoverable ? 'hover:shadow-elevated hover:border-[#B8D8F8] cursor-pointer' : ''
      } ${highlight ? 'border-[#0284C7] ring-2 ring-[#0284C7]/10' : ''} ${className}`}
    >
      {children}
    </div>
  );
}

import React from 'react';

const VARIANT_STYLES = {
  primary: 'bg-[#E0F2FE] text-[#0369A1] border-[#BAE6FD]',
  accent: 'bg-orange-50 text-[#FF6B00] border-orange-200',
  success: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  warning: 'bg-amber-50 text-amber-800 border-amber-200',
  danger: 'bg-rose-50 text-rose-700 border-rose-200',
  neutral: 'bg-slate-100 text-slate-700 border-slate-200',
};

export default function Badge({ children, variant = 'primary', className = '', icon: Icon }) {
  return (
    <span
      className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider border ${
        VARIANT_STYLES[variant] || VARIANT_STYLES.primary
      } ${className}`}
    >
      {Icon && <Icon className="w-3 h-3" />}
      {children}
    </span>
  );
}

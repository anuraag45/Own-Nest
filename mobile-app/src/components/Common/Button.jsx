import React from 'react';
import { Loader2 } from 'lucide-react';

const VARIANTS = {
  primary: 'bg-[#FF6B00] hover:bg-[#EA580C] text-white shadow-md hover:shadow-lg',
  secondary: 'bg-[#0284C7] hover:bg-[#0369A1] text-white shadow-xs',
  outline: 'bg-white hover:bg-[#F0F6FC] text-[#0F172A] border border-[#D2E5F8]',
  ghost: 'bg-transparent hover:bg-[#E0F2FE] text-[#0284C7]',
  danger: 'bg-rose-600 hover:bg-rose-700 text-white shadow-xs',
  success: 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-xs',
};

const SIZES = {
  sm: 'px-3 py-1.5 text-xs rounded-xl',
  md: 'px-4 py-2.5 text-xs rounded-2xl',
  lg: 'px-5 py-3.5 text-xs uppercase tracking-wider rounded-full font-extrabold',
};

export default function Button({
  children,
  variant = 'primary',
  size = 'md',
  loading = false,
  disabled = false,
  icon: Icon,
  className = '',
  onClick,
  type = 'button',
  fullWidth = false,
}) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || loading}
      className={`font-bold transition-all active:scale-95 flex items-center justify-center gap-2 disabled:opacity-50 disabled:pointer-events-none ${
        VARIANTS[variant] || VARIANTS.primary
      } ${SIZES[size] || SIZES.md} ${fullWidth ? 'w-full' : ''} ${className}`}
    >
      {loading ? (
        <Loader2 className="w-4 h-4 animate-spin" />
      ) : (
        Icon && <Icon className="w-4 h-4" />
      )}
      <span>{children}</span>
    </button>
  );
}

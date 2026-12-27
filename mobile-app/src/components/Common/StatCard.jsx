import React from 'react';

export default function StatCard({
  title,
  value,
  subtitle,
  icon: Icon,
  trend,
  trendPositive = true,
  variant = 'default', // 'default' | 'accent' | 'primary' | 'success'
  className = '',
}) {
  const ICON_COLORS = {
    default: 'bg-[#F0F6FC] text-[#0F172A] border-[#D2E5F8]',
    accent: 'bg-orange-50 text-[#FF6B00] border-orange-200',
    primary: 'bg-[#E0F2FE] text-[#0284C7] border-[#BAE6FD]',
    success: 'bg-emerald-50 text-emerald-700 border-emerald-200',
  };

  return (
    <div
      className={`p-4 rounded-3xl bg-white border border-[#D2E5F8] shadow-card flex flex-col justify-between ${className}`}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="text-[11px] font-bold text-[#64748B] uppercase tracking-wider truncate">
          {title}
        </span>
        {Icon && (
          <div
            className={`w-8 h-8 rounded-xl border flex items-center justify-center shrink-0 ${
              ICON_COLORS[variant] || ICON_COLORS.default
            }`}
          >
            <Icon className="w-4 h-4" />
          </div>
        )}
      </div>

      <div className="mt-2">
        <span className="font-display text-2xl sm:text-3xl font-black text-[#0F172A] tracking-tight block">
          {value}
        </span>

        {(subtitle || trend) && (
          <div className="flex items-center gap-1.5 mt-1 text-[11px] font-semibold text-[#475569]">
            {trend && (
              <span className={trendPositive ? 'text-emerald-700' : 'text-rose-600'}>
                {trend}
              </span>
            )}
            {subtitle && <span className="truncate">{subtitle}</span>}
          </div>
        )}
      </div>
    </div>
  );
}

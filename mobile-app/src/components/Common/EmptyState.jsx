import React from 'react';
import { PackageOpen } from 'lucide-react';
import Button from './Button';

export default function EmptyState({
  title = 'No items found',
  description = 'There are no records to display at this moment.',
  icon: Icon = PackageOpen,
  actionLabel,
  onAction,
  className = '',
}) {
  return (
    <div
      className={`p-8 text-center rounded-3xl bg-white border border-[#D2E5F8] shadow-card flex flex-col items-center justify-center space-y-3 ${className}`}
    >
      <div className="w-12 h-12 rounded-2xl bg-[#F0F6FC] border border-[#D2E5F8] flex items-center justify-center text-[#64748B]">
        <Icon className="w-6 h-6 text-[#0284C7]" />
      </div>

      <div className="max-w-xs space-y-1">
        <h4 className="font-display text-sm font-bold text-[#0F172A]">{title}</h4>
        <p className="font-sans text-xs text-[#64748B] leading-relaxed">{description}</p>
      </div>

      {actionLabel && onAction && (
        <Button variant="primary" size="sm" onClick={onAction} className="mt-2">
          {actionLabel}
        </Button>
      )}
    </div>
  );
}

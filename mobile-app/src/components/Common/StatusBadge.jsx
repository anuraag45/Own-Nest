import React from 'react';

export default function StatusBadge({ status, size = 'default' }) {
  if (!status) return null;

  const normalized = status.toUpperCase();

  const getStyle = () => {
    switch (normalized) {
      case 'PAID':
      case 'RESOLVED':
      case 'ACTIVE':
      case 'SUCCESS':
      case 'CONVERTED':
        return {
          bg: 'bg-emerald-500/15',
          text: 'text-emerald-400',
          border: 'border-emerald-500/30',
          dot: 'bg-emerald-400',
        };
      case 'PARTIALLY_PAID':
      case 'IN_PROGRESS':
      case 'PENDING':
      case 'CONTACTED':
      case 'NOTICE':
        return {
          bg: 'bg-amber-500/15',
          text: 'text-amber-400',
          border: 'border-amber-500/30',
          dot: 'bg-amber-400',
        };
      case 'UNPAID':
      case 'OPEN':
      case 'OVERDUE':
      case 'FAILED':
      case 'MOVED_OUT':
        return {
          bg: 'bg-red-500/15',
          text: 'text-red-400',
          border: 'border-red-500/30',
          dot: 'bg-red-400',
        };
      case 'NEW':
      case 'REFUNDED':
        return {
          bg: 'bg-sky-500/15',
          text: 'text-sky-400',
          border: 'border-sky-500/30',
          dot: 'bg-sky-400',
        };
      default:
        return {
          bg: 'bg-background-surface3',
          text: 'text-text-secondary',
          border: 'border-border',
          dot: 'bg-text-muted',
        };
    }
  };

  const style = getStyle();
  const isSmall = size === 'small';

  const formatText = (text) => {
    return text.replace(/_/g, ' ');
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 font-bold uppercase tracking-wider rounded-lg border ${
        style.bg
      } ${style.text} ${style.border} ${
        isSmall ? 'px-2 py-0.5 text-[9px]' : 'px-2.5 py-1 text-[10px]'
      }`}
    >
      <span className={`w-1.5 h-1.5 rounded-full ${style.dot}`} />
      <span>{formatText(normalized)}</span>
    </span>
  );
}

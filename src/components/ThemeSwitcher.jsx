import React from 'react';
import { Palette, Check } from 'lucide-react';

export const THEMES = [
  {
    id: 'navy',
    name: '1. Navy, White & Orange',
    badge: 'Active Default',
    primary: '#0F2A4A',
    secondary: '#FFFFFF',
    accent: '#EA580C',
    previewColors: ['#0F2A4A', '#FFFFFF', '#EA580C'],
    description: 'Collegiate, energetic & modern',
  },
  {
    id: 'forest',
    name: '2. Forest, White & Amber',
    badge: 'Oxford Collegiate',
    primary: '#0F382A',
    secondary: '#FFFFFF',
    accent: '#D97706',
    previewColors: ['#0F382A', '#FFFFFF', '#D97706'],
    description: 'Natural, prestigious & calm',
  },
  {
    id: 'crimson',
    name: '3. Crimson, White & Slate',
    badge: 'Heritage Campus',
    primary: '#881337',
    secondary: '#FFFFFF',
    accent: '#9A202A',
    previewColors: ['#881337', '#FFFFFF', '#0F172A'],
    description: 'Authoritative, bold & traditional',
  },
  {
    id: 'teal',
    name: '4. Slate Teal, White & Copper',
    badge: 'Atlantic Coastal',
    primary: '#0E3A47',
    secondary: '#FFFFFF',
    accent: '#C2410C',
    previewColors: ['#0E3A47', '#FFFFFF', '#C2410C'],
    description: 'Cool, architectural & refined',
  },
];

export default function ThemeSwitcher({ currentTheme, onSelectTheme }) {
  const [isOpen, setIsOpen] = React.useState(false);

  return (
    <div className="fixed bottom-20 md:bottom-6 right-6 z-50">
      {/* Popover Menu */}
      {isOpen && (
        <div className="mb-3 w-80 bg-white rounded-card border border-border shadow-elevated p-4 animate-in fade-in slide-in-from-bottom-2 duration-150">
          <div className="flex items-center justify-between pb-3 border-b border-border mb-3">
            <div className="flex items-center gap-2">
              <Palette className="w-4 h-4 text-brand-orange" />
              <h4 className="font-serif text-sm font-bold text-brand-navy">Live Palette Switcher</h4>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-xs text-text-muted hover:text-text-primary px-1.5 py-0.5 rounded hover:bg-slate-100"
            >
              ✕
            </button>
          </div>

          <p className="text-[11px] text-text-secondary mb-3">
            Click any palette below to instantly preview the live website styling:
          </p>

          <div className="space-y-2">
            {THEMES.map((theme) => {
              const isSelected = currentTheme === theme.id;

              return (
                <button
                  key={theme.id}
                  onClick={() => onSelectTheme(theme.id)}
                  className={`w-full p-2.5 rounded-btn text-left border transition-all flex items-center justify-between ${
                    isSelected
                      ? 'bg-slate-50 border-brand-orange ring-1 ring-brand-orange/30 shadow-sm'
                      : 'bg-white border-border hover:border-slate-300 hover:bg-slate-50/60'
                  }`}
                >
                  <div className="flex items-center gap-2.5">
                    {/* Swatch dots */}
                    <div className="flex -space-x-1 shrink-0">
                      <span
                        className="w-4 h-4 rounded-full border border-white shadow-xs"
                        style={{ backgroundColor: theme.previewColors[0] }}
                      />
                      <span
                        className="w-4 h-4 rounded-full border border-slate-300 shadow-xs"
                        style={{ backgroundColor: theme.previewColors[1] }}
                      />
                      <span
                        className="w-4 h-4 rounded-full border border-white shadow-xs"
                        style={{ backgroundColor: theme.previewColors[2] }}
                      />
                    </div>
                    <div>
                      <span className="block text-xs font-bold text-brand-navy font-serif">
                        {theme.name}
                      </span>
                      <span className="text-[10px] text-text-muted font-sans block">
                        {theme.description}
                      </span>
                    </div>
                  </div>

                  {isSelected && (
                    <span className="w-5 h-5 rounded-full bg-brand-orange text-white flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3" />
                    </span>
                  )}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {/* Floating Toggle Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="flex items-center gap-2 px-4 py-2.5 rounded-full bg-brand-navy text-white hover:bg-brand-navy-dark shadow-elevated border border-white/20 text-xs font-bold transition-transform hover:scale-105 active:scale-95"
      >
        <Palette className="w-4 h-4 text-brand-orange animate-spin-slow" />
        <span>Try Palettes</span>
      </button>
    </div>
  );
}

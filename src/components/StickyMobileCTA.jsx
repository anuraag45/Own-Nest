import React from 'react';
import { Phone, MessageSquare } from 'lucide-react';
import { PG_INFO } from '../data/content';

export default function StickyMobileCTA() {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t border-[#D2E5F8] p-3 shadow-elevated">
      <div className="grid grid-cols-2 gap-2.5 max-w-md mx-auto">
        <a
          href={`tel:${PG_INFO.phone.replace(/\s+/g, '')}`}
          className="flex items-center justify-center gap-2 py-3 rounded-full bg-[#F0F6FC] hover:bg-[#E4F0FB] border border-[#D2E5F8] text-xs font-bold uppercase tracking-wider text-[#0F172A] active:scale-90 transition-all shadow-xs"
        >
          <Phone className="w-4 h-4 text-[#0284C7]" />
          <span>Call Manager</span>
        </a>

        <a
          href={`https://wa.me/${PG_INFO.whatsapp}?text=Hi!%20I%20am%20interested%20in%20Own%20Nest%20PG%20Shilaj.%20Are%20beds%20available?`}
          target="_blank"
          rel="noopener noreferrer"
          className="relative group overflow-hidden flex items-center justify-center gap-2 py-3 rounded-full bg-[#FF6B00] hover:bg-[#EA580C] text-white text-xs font-bold uppercase tracking-wider shadow-md hover:shadow-lg active:scale-90 transition-all"
        >
          <span className="absolute inset-0 w-full h-full bg-white/20 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
          <MessageSquare className="w-4 h-4 text-white relative z-10 animate-pulse" />
          <span className="relative z-10">WhatsApp 👋</span>
        </a>
      </div>
    </div>
  );
}

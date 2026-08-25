import React from 'react';
import { MapPin, Navigation, ExternalLink, MessageSquare, ArrowUpRight } from 'lucide-react';
import { PG_INFO } from '../data/content';

export default function LocationSection() {
  return (
    <section id="location" className="py-10 md:py-14 bg-[#F0F6FC] border-b border-[#D2E5F8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Compact Single Container */}
        <div className="p-6 sm:p-7 rounded-3xl bg-white border border-[#D2E5F8] shadow-elevated">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
            
            {/* Left Column: Address & Quick Highlights */}
            <div className="lg:col-span-5 space-y-4">
              <div>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-[#E0F2FE] text-[#0369A1] rounded-full text-[11px] font-bold mb-2 border border-[#BAE6FD]">
                  <MapPin className="w-3 h-3 text-[#0284C7]" />
                  <span>Exact PG Location</span>
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[#0F172A] tracking-tight">
                  Opposite Shilaj Lake, Ahmedabad
                </h3>
                <p className="font-sans text-xs text-[#475569] mt-1 leading-relaxed">
                  {PG_INFO.address}, {PG_INFO.city}, {PG_INFO.state} - {PG_INFO.pincode}
                </p>
              </div>

              {/* Proximity Pills */}
              <div className="flex flex-wrap gap-2 text-[11px] font-bold text-[#0F172A]">
                <span className="px-2.5 py-1 rounded-full bg-[#F0F6FC] border border-[#D2E5F8]">
                  🌊 Opp. Shilaj Lake (50 m)
                </span>
                <span className="px-2.5 py-1 rounded-full bg-[#F0F6FC] border border-[#D2E5F8]">
                  💼 5 mins to SBR Tech Parks
                </span>
                <span className="px-2.5 py-1 rounded-full bg-[#F0F6FC] border border-[#D2E5F8]">
                  🚇 8 mins to Thaltej Metro
                </span>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
                <a
                  href={PG_INFO.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-5 py-2.5 rounded-full bg-[#0284C7] hover:bg-[#0369A1] text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-md transition-all active:scale-95"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  <span>Open in Google Maps</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>

                <a
                  href={`https://wa.me/${PG_INFO.whatsapp}?text=Hi!%20Please%20share%20the%20Google%20Map%20location%20and%20directions%20for%20Own%20Nest%20PG%20Shilaj.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-4 py-2.5 rounded-full bg-[#F0F6FC] hover:bg-[#E4F0FB] text-[#0F172A] border border-[#D2E5F8] text-xs font-bold flex items-center justify-center gap-1.5 transition-all active:scale-95"
                >
                  <MessageSquare className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Send Location on WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Right Column: Compact Map Window */}
            <div className="lg:col-span-7">
              <div className="relative w-full h-[220px] sm:h-[260px] rounded-2xl overflow-hidden border border-[#D2E5F8] bg-slate-100 shadow-card group">
                <iframe
                  title="Own Nest PG Exact Location Map"
                  src={PG_INFO.mapEmbedUrl}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen=""
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full"
                />

                {/* Floating Direct Tap Overlay */}
                <a
                  href={PG_INFO.mapUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="absolute bottom-3 right-3 px-3.5 py-1.5 bg-white/95 backdrop-blur-sm rounded-full border border-slate-200 text-xs font-bold text-[#0F172A] shadow-md hover:bg-white flex items-center gap-1.5 transition-all hover:scale-105 active:scale-95"
                >
                  <Navigation className="w-3.5 h-3.5 text-[#0284C7]" />
                  <span>Open Exact Map ↗</span>
                </a>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}

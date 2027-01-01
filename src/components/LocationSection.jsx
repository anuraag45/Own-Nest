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
                  <span>Demo Location</span>
                </div>
                <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[#0F172A] tracking-tight">
                  Shilaj, Ahmedabad
                </h3>
                <p className="font-sans text-xs text-[#475569] mt-1 leading-relaxed">
                  {PG_INFO.address}, {PG_INFO.city}, {PG_INFO.state}
                </p>
              </div>
              <p className="text-xs text-[#475569]">Exact address and directions are withheld in this demo.</p>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-2.5 pt-1">
                <a
                  href="#demo-contact"
                  className="px-5 py-2.5 rounded-full bg-[#0284C7] hover:bg-[#0369A1] text-white text-xs font-bold flex items-center justify-center gap-1.5 shadow-md transition-all active:scale-95"
                >
                  <Navigation className="w-3.5 h-3.5" />
                  <span>Map (Demo)</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </a>

                <a
                  href="#demo-contact"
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
                <div className="w-full h-full flex flex-col items-center justify-center gap-2 text-[#475569] text-center p-6">
                  <MapPin className="w-8 h-8 text-[#0284C7]" />
                  <span className="font-bold">Demo map</span>
                  <span className="text-xs">No real property location is displayed.</span>
                </div>

                {/* Floating Direct Tap Overlay */}
                <a
                  href="#demo-contact"
                  className="absolute bottom-3 right-3 px-3.5 py-1.5 bg-white/95 backdrop-blur-sm rounded-full border border-slate-200 text-xs font-bold text-[#0F172A] shadow-md hover:bg-white flex items-center gap-1.5 transition-all hover:scale-105 active:scale-95"
                >
                  <Navigation className="w-3.5 h-3.5 text-[#0284C7]" />
                  <span>View demo contact</span>
                </a>
              </div>
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}

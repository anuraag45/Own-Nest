import React from 'react';
import { Bus, MapPin, Sparkles, ArrowRight, ShieldCheck, Clock, MessageSquare, GraduationCap, Navigation, Train } from 'lucide-react';
import { TRANSPORT_ITEMS, NEAREST_COLLEGES, PG_INFO } from '../data/content';

export default function TransportSection() {
  return (
    <section id="transport" className="py-16 md:py-24 bg-[#F0F6FC] border-b border-[#D2E5F8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-8">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#E0F2FE] text-[#0369A1] rounded-full text-xs font-bold mb-3 border border-[#BAE6FD]">
            <Sparkles className="w-3.5 h-3.5 text-[#0284C7]" />
            <span>Dedicated PG Van & Local Commute</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#0F172A] tracking-tight mb-2.5">
            Transport & Local Commute. 🚐
          </h2>
          <p className="font-sans text-[#475569] text-sm sm:text-base leading-relaxed">
            Own Nest provides its own in-house van transport service for residents, alongside convenient local rickshaws, AMTS city bus stops, and Thaltej Gam Metro station.
          </p>
        </div>

        {/* Nearest Colleges Highlight Strip */}
        <div className="mb-10 p-5 sm:p-6 rounded-3xl bg-[#0F172A] text-white shadow-xl flex flex-col md:flex-row items-center justify-between gap-5 border border-slate-800">
          <div className="space-y-1">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-400 text-[11px] font-bold border border-emerald-500/30">
              <GraduationCap className="w-3.5 h-3.5" />
              <span>Prime College Location</span>
            </div>
            <h3 className="font-display text-lg sm:text-xl font-bold text-white">
              Nearest to Indus, SAL & LJ Institutes
            </h3>
            <p className="text-xs text-slate-300">
              Daily scheduled PG van drops & pickups timed for lectures and lab batches.
            </p>
          </div>

          {/* 3 College Badges */}
          <div className="flex flex-wrap items-center gap-2.5 w-full md:w-auto">
            {NEAREST_COLLEGES.map((col, idx) => (
              <div
                key={idx}
                className="px-4 py-2 rounded-2xl bg-white/10 border border-white/15 backdrop-blur-sm flex items-center gap-2 text-xs font-bold text-white shadow-xs"
              >
                <span>{col.emoji}</span>
                <span>{col.name}</span>
              </div>
            ))}
          </div>
        </div>

        {/* 5 Exact Transport Cards Grid with Photos */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-10">
          {TRANSPORT_ITEMS.map((item, idx) => {
            const isPgVan = item.id === 'pg-van';

            return (
              <div
                key={item.id}
                className={`rounded-3xl bg-white border overflow-hidden shadow-card hover:shadow-elevated transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between ${
                  isPgVan
                    ? 'border-[#0284C7] ring-2 ring-[#0284C7]/20 md:col-span-2 lg:col-span-1 shadow-elevated'
                    : 'border-[#D2E5F8]'
                }`}
              >
                <div>
                  {/* Photo with Badge & Distance Overlay */}
                  <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover transition-transform duration-500 hover:scale-105"
                    />
                    <div className="absolute top-3 left-3 px-2.5 py-1 bg-white/95 backdrop-blur-sm rounded-full text-[10px] font-bold text-[#0F172A] shadow-md border border-slate-100">
                      {item.tag}
                    </div>
                    <div className="absolute bottom-3 right-3 px-3 py-1 bg-[#0284C7] text-white rounded-full text-xs font-extrabold shadow-md flex items-center gap-1">
                      <span>⚡ {item.time}</span>
                    </div>
                  </div>

                  {/* Details */}
                  <div className="p-5 space-y-2.5">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <h4 className="font-display text-base font-bold text-[#0F172A] leading-snug">
                          {item.title}
                        </h4>
                        <p className="text-[11px] text-[#475569] font-medium">
                          {item.subtitle}
                        </p>
                      </div>
                      <span className="text-[11px] font-bold text-[#64748B] bg-[#F0F6FC] px-2 py-0.5 rounded-md shrink-0 border border-[#D2E5F8]">
                        {item.distance}
                      </span>
                    </div>

                    <p className="text-xs text-[#475569] pt-2 border-t border-[#D2E5F8] leading-relaxed">
                      {item.perk}
                    </p>
                  </div>
                </div>

                {/* Card Action Link */}
                <div className="p-4 pt-0">
                  <a
                    href={`https://wa.me/${PG_INFO.whatsapp}?text=Hi!%20I%20want%20to%20know%20more%20about%20the%20${encodeURIComponent(item.title)}%20at%20Own%20Nest%20PG.`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full py-2.5 rounded-xl bg-[#F0F6FC] hover:bg-[#E4F0FB] text-[#0284C7] text-xs font-bold flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <MessageSquare className="w-3.5 h-3.5" />
                    <span>Inquire Details on WhatsApp</span>
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Direct Route Inquiry Banner */}
        <div className="p-6 rounded-3xl bg-[#E0F2FE]/70 border border-[#BAE6FD] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-white border border-[#BAE6FD] flex items-center justify-center text-[#0284C7] shrink-0 shadow-xs">
              <Bus className="w-5 h-5 text-[#0284C7]" />
            </div>
            <div>
              <h4 className="font-display text-sm font-bold text-[#0F172A]">
                Need to confirm van timings or route coverage for your college?
              </h4>
              <p className="text-xs text-[#475569]">
                Chat directly with our on-site manager on WhatsApp for daily schedule coordination.
              </p>
            </div>
          </div>

          <a
            href={`https://wa.me/${PG_INFO.whatsapp}?text=Hi!%20I%20want%20to%20confirm%20the%20Own%20Nest%20PG%20van%20timings%20for%20my%20college.`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-6 py-3 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-md transition-all active:scale-95 shrink-0"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Chat on WhatsApp ({PG_INFO.phone})</span>
          </a>
        </div>

      </div>
    </section>
  );
}

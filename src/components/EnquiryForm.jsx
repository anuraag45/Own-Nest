import React from 'react';
import { MessageSquare, Phone, MapPin, Clock, Sparkles, ShieldCheck, Coffee, Check, ArrowUpRight } from 'lucide-react';
import { PG_INFO } from '../data/content';

export default function EnquiryForm() {
  return (
    <section id="enquire" className="py-16 md:py-24 bg-[#F0F6FC] border-b border-[#D2E5F8] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#E0F2FE] text-[#0369A1] rounded-full text-xs font-bold border border-[#BAE6FD]">
            <Sparkles className="w-3.5 h-3.5 text-[#0284C7]" />
            <span>Demo Enquiry • No Real Contact</span>
          </div>

          <h2 className="font-display text-3xl sm:text-4xl font-extrabold text-[#0F172A] tracking-tight">
            Schedule a Visit or Book Your Bed
          </h2>

          <p className="font-sans text-xs sm:text-sm text-[#475569] leading-relaxed">
            Explore the sample enquiry options below. This is a demo; no calls, messages, visits or bookings are processed.
          </p>
        </div>

        <div id="demo-contact" role="note" className="scroll-mt-28 max-w-5xl mx-auto mb-6 p-4 rounded-2xl border border-[#BAE6FD] bg-[#E0F2FE] text-[#0F172A] text-center text-sm">
          <strong>Demo contact: {PG_INFO.phone}</strong><p className="mt-1">Phone, WhatsApp, email, social and map actions are illustrative only. No real contact is made.</p>
        </div>

        {/* 3 Main Direct Contact Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          
          {/* Card 1: WhatsApp (Primary) */}
          <div className="p-6 sm:p-7 rounded-3xl bg-white border-2 border-emerald-500/40 hover:border-emerald-500 shadow-elevated hover:shadow-2xl transition-all flex flex-col justify-between group">
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-600 group-hover:scale-110 transition-transform">
                <MessageSquare className="w-6 h-6" />
              </div>
              <span className="px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-700 font-bold text-[10px] uppercase tracking-wider inline-block">
                ⚡ Fastest Response (5 Mins)
              </span>
              <h3 className="font-display text-lg font-bold text-[#0F172A]">
                Instant WhatsApp Chat
              </h3>
              <p className="text-xs text-[#475569] leading-relaxed">
                Chat directly with our manager to get live property photos, video walkthrough, today's food menu & directions.
              </p>
            </div>

            <div className="pt-6">
              <a
                href="#demo-contact"
                className="w-full py-3.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-md transition-all active:scale-95"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Chat on WhatsApp</span>
                <ArrowUpRight className="w-3.5 h-3.5" />
              </a>
            </div>
          </div>

          {/* Card 2: Phone Call */}
          <div className="p-6 sm:p-7 rounded-3xl bg-white border border-[#D2E5F8] hover:border-[#0284C7]/60 shadow-elevated hover:shadow-2xl transition-all flex flex-col justify-between group">
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-[#E0F2FE] border border-[#BAE6FD] flex items-center justify-center text-[#0284C7] group-hover:scale-110 transition-transform">
                <Phone className="w-6 h-6" />
              </div>
              <span className="px-2.5 py-0.5 rounded-full bg-[#E0F2FE] text-[#0369A1] font-bold text-[10px] uppercase tracking-wider inline-block">
                📞 Direct Phone Line
              </span>
              <h3 className="font-display text-lg font-bold text-[#0F172A]">
                Call On-Site Manager
              </h3>
              <p className="text-xs text-[#475569] leading-relaxed">
                Speak directly with the property manager for immediate queries, transport timings, or same-day check-in assistance.
              </p>
            </div>

            <div className="pt-6">
              <a
                href="#demo-contact"
                className="w-full py-3.5 rounded-full bg-[#0F172A] hover:bg-[#1E293B] text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-md transition-all active:scale-95"
              >
                <Phone className="w-4 h-4 text-[#0284C7]" />
                <span>Call {PG_INFO.phone}</span>
              </a>
            </div>
          </div>

          {/* Card 3: Walk-In Tour */}
          <div className="p-6 sm:p-7 rounded-3xl bg-white border border-[#D2E5F8] hover:border-[#0284C7]/60 shadow-elevated hover:shadow-2xl transition-all flex flex-col justify-between group">
            <div className="space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-600 group-hover:scale-110 transition-transform">
                <Coffee className="w-6 h-6" />
              </div>
              <span className="px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-800 font-bold text-[10px] uppercase tracking-wider inline-block">
                🚪 Open Daily
              </span>
              <h3 className="font-display text-lg font-bold text-[#0F172A]">
                Walk-In Room Tour
              </h3>
              <p className="text-xs text-[#475569] leading-relaxed">
                Open 7 days from <strong>8:00 AM – 9:30 PM</strong>. Inspect vacant bed slots, check hygiene standards, and meet current residents.
              </p>
            </div>

            <div className="pt-6">
              <a
                href="#demo-contact"
                className="w-full py-3.5 rounded-full bg-[#F0F6FC] hover:bg-[#E4F0FB] text-[#0F172A] border border-[#D2E5F8] font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 transition-all active:scale-95"
              >
                <MapPin className="w-4 h-4 text-[#0284C7]" />
                <span>Map (Demo)</span>
              </a>
            </div>
          </div>

        </div>

        {/* Quick Room Choice Direct WhatsApp Links Strip */}
        <div className="mt-8 p-5 rounded-3xl bg-white border border-[#D2E5F8] shadow-card max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-xs text-[#0F172A]">
            <div className="w-9 h-9 rounded-xl bg-[#E0F2FE] text-[#0284C7] flex items-center justify-center shrink-0">
              <ShieldCheck className="w-4 h-4" />
            </div>
            <div>
              <span className="font-bold block">Reserve Bed Slot with ₹1,000 Token</span>
              <span className="text-[#475569] text-[11px]">Adjusted into first month's rent • Fully refundable if plans change before onboarding</span>
            </div>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <a
              href="#demo-contact"
              className="flex-1 sm:flex-none px-4 py-2.5 rounded-full bg-[#F0F6FC] hover:bg-[#E4F0FB] text-[#0F172A] border border-[#D2E5F8] text-xs font-bold text-center transition-all"
            >
              4-Bed AC (₹11k) →
            </a>
            <a
              href="#demo-contact"
              className="flex-1 sm:flex-none px-4 py-2.5 rounded-full bg-[#F0F6FC] hover:bg-[#E4F0FB] text-[#0F172A] border border-[#D2E5F8] text-xs font-bold text-center transition-all"
            >
              5-Bed Balcony (₹11k) →
            </a>
          </div>
        </div>

      </div>
    </section>
  );
}

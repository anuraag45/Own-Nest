import React from 'react';
import { CheckCircle2, Sparkles } from 'lucide-react';

const STEPS = [
  {
    step: "01",
    emoji: "☕",
    title: "Visit & Have Chai with Us",
    desc: "Tour our property near Shilaj Circle. Check room beds, test Wi-Fi speed & taste our kitchen food.",
  },
  {
    step: "02",
    emoji: "🛏️",
    title: "Pick Your Favorite Bed",
    desc: "Submit your basic ID proof and lock in your bed slot directly with the owner — zero middleman fees.",
  },
  {
    step: "03",
    emoji: "🎒",
    title: "Move In & Feel at Home",
    desc: "Arrive on your move-in date to a clean, fresh AC room with 3-time meals and Wi-Fi ready from day one.",
  },
];

export default function ProcessSection() {
  return (
    <section id="process" className="py-16 md:py-20 bg-[#F0F6FC] border-b border-[#D2E5F8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="max-w-3xl mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#E0F2FE] text-[#0369A1] rounded-full text-xs font-bold mb-3 border border-[#BAE6FD]">
            <Sparkles className="w-3.5 h-3.5 text-[#0284C7]" />
            <span>Super Easy Move-In</span>
          </div>
          <h2 className="font-display text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#0F172A] tracking-tight">
            How To Move In (in 3 Simple Steps).
          </h2>
        </div>

        {/* 3 Step Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {STEPS.map((s, idx) => (
            <div
              key={idx}
              className="p-6 rounded-3xl bg-white border border-[#D2E5F8] shadow-card flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between pb-3 mb-3 border-b border-[#D2E5F8]">
                  <span className="text-2xl">{s.emoji}</span>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-[#0284C7] bg-[#E0F2FE] px-2.5 py-0.5 rounded-full">
                    Step 0{idx + 1}
                  </span>
                </div>
                <h3 className="font-display text-lg font-bold text-[#0F172A] mb-1.5">
                  {s.title}
                </h3>
                <p className="font-sans text-xs sm:text-sm text-[#475569] leading-relaxed">
                  {s.desc}
                </p>
              </div>

              <div className="mt-5 pt-3 border-t border-[#D2E5F8] flex items-center gap-1.5 text-xs text-emerald-700 font-semibold">
                <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                <span>Zero Brokerage</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

import React from 'react';
import { Heart, ShieldCheck, CheckCircle2, Award, Sparkles, Scale } from 'lucide-react';
import { OWNER_MESSAGE, PROPERTY_RULES, PG_INFO } from '../data/content';

export default function AboutSection() {
  return (
    <section id="about" className="py-16 md:py-24 bg-[#F0F6FC] border-b border-[#D2E5F8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#E0F2FE] text-[#0369A1] rounded-full text-xs font-bold mb-3 border border-[#BAE6FD]">
            <Sparkles className="w-3.5 h-3.5 text-[#0284C7]" />
            <span>Community & House Culture</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#0F172A] tracking-tight mb-2.5">
            A Friendly Host, A Disciplined Home.
          </h2>
          <p className="font-sans text-[#475569] text-sm sm:text-base">
            Managed directly by resident owners with over 500+ satisfied students and working professionals hosted.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Owner's Personal Welcome Note */}
          <div className="lg:col-span-6 p-7 sm:p-8 rounded-3xl bg-white border border-[#D2E5F8] shadow-card flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between pb-4 mb-4 border-b border-[#D2E5F8]">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-[#FF6B00] to-[#EA580C] text-white flex items-center justify-center font-bold text-base shadow-md">
                    SV
                  </div>
                  <div>
                    <h3 className="font-display text-lg font-bold text-[#0F172A]">
                      Sunil Varmora
                    </h3>
                    <p className="text-xs text-[#0284C7] font-bold">
                      {OWNER_MESSAGE.ownerRole}
                    </p>
                  </div>
                </div>
                <span className="px-3 py-1 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-full text-xs font-bold">
                  {OWNER_MESSAGE.hostedCount}
                </span>
              </div>

              <p className="font-sans text-xs sm:text-sm text-[#334155] leading-relaxed mb-4 italic">
                "{OWNER_MESSAGE.message}"
              </p>

              <div className="flex items-center gap-2 text-xs font-bold text-[#0F172A]">
                <span className="w-6 h-0.5 bg-[#FF6B00]" />
                <span>Sunil Varmora</span>
                <span className="text-[#64748B] font-normal">• Resident Owner</span>
              </div>
            </div>

            <div className="pt-4 border-t border-[#D2E5F8] flex items-center justify-between flex-wrap gap-2 text-xs">
              <span className="text-[#64748B]">Have questions for Sunil Varmora?</span>
              <a
                href={`tel:${PG_INFO.phone.replace(/\s+/g, '')}`}
                className="font-bold text-[#0284C7] hover:underline"
              >
                Call {PG_INFO.phone}
              </a>
            </div>
          </div>

          {/* Right Column: Clear House Rules for Peaceful Living */}
          <div className="lg:col-span-6 p-7 sm:p-8 rounded-3xl bg-white border border-[#D2E5F8] shadow-card flex flex-col justify-between">
            <div>
              <div className="flex items-center gap-2 pb-4 mb-4 border-b border-[#D2E5F8]">
                <Scale className="w-5 h-5 text-[#0284C7]" />
                <h3 className="font-display text-lg font-bold text-[#0F172A]">
                  House Standards & Decorum
                </h3>
              </div>

              <div className="space-y-3">
                {PROPERTY_RULES.map((item, idx) => (
                  <div key={idx} className="flex items-start gap-2.5 text-xs text-[#334155]">
                    <div className="w-4 h-4 rounded-full bg-[#E0F2FE] text-[#0284C7] flex items-center justify-center shrink-0 mt-0.5">
                      <CheckCircle2 className="w-3 h-3" />
                    </div>
                    <span className="leading-relaxed">{item.rule}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="mt-6 p-3.5 rounded-2xl bg-[#E0F2FE]/60 border border-[#BAE6FD] flex items-center gap-2.5 text-xs text-[#0369A1]">
              <ShieldCheck className="w-4 h-4 text-[#0284C7] shrink-0" />
              <span>Smart Tenant App provided for instant digital rent payment & 1-tap issue tracking.</span>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

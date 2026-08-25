import React from 'react';
import { Sparkles, Utensils, Droplets, HeartPulse, Clock, Coffee, MessageSquare, Check, ShieldCheck } from 'lucide-react';
import { MEAL_SCHEDULE, KITCHEN_FACILITIES, PG_INFO } from '../data/content';

const FACILITY_ICONS = {
  Droplets: Droplets,
  Sparkles: Sparkles,
  Utensils: Utensils,
  HeartPulse: HeartPulse,
};

export default function Amenities() {
  return (
    <section id="amenities" className="py-16 md:py-24 bg-[#F0F6FC] border-b border-[#D2E5F8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#E0F2FE] text-[#0369A1] rounded-full text-xs font-bold mb-3 border border-[#BAE6FD]">
            <Sparkles className="w-3.5 h-3.5 text-[#0284C7]" />
            <span>3 Meals + Evening Tea Daily (Included in Rent)</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#0F172A] tracking-tight mb-3">
            Homely Mess & Sanitized Kitchen. 🍲
          </h2>
          <p className="font-sans text-[#475569] text-sm sm:text-base leading-relaxed">
            Prepared fresh daily with pure RO purified water and fresh farm ingredients. Enjoy wholesome <strong>Breakfast, hearty Lunch, evening Ginger Tea & comforting Dinner</strong> served fresh in our clean dining hall.
          </p>
        </div>

        {/* 4 Meal Cards Grid: Breakfast, Lunch, Evening Tea, Dinner */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          {MEAL_SCHEDULE.map((meal) => (
            <div
              key={meal.id}
              className="group rounded-3xl overflow-hidden bg-white border border-[#D2E5F8] hover:border-[#0284C7]/60 shadow-card hover:shadow-elevated transition-all duration-300 hover:-translate-y-1 flex flex-col justify-between"
            >
              <div>
                {/* Meal Photo with Timing Pill */}
                <div className="relative aspect-[16/10] overflow-hidden bg-slate-100">
                  <img
                    src={meal.image}
                    alt={meal.meal}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 bg-white/95 backdrop-blur-sm border border-slate-100 rounded-full text-[10px] font-bold text-[#0F172A] shadow-md flex items-center gap-1">
                    <span>{meal.emoji}</span>
                    <span>{meal.tag}</span>
                  </span>
                  <div className="absolute bottom-3 right-3 px-2.5 py-1 bg-[#0F172A]/90 backdrop-blur-sm text-white rounded-full text-[10px] font-bold shadow-md flex items-center gap-1">
                    <Clock className="w-3 h-3 text-amber-400" />
                    <span>{meal.timing}</span>
                  </div>
                </div>

                {/* Meal Details */}
                <div className="p-5 space-y-2">
                  <h3 className="font-display text-base font-bold text-[#0F172A] group-hover:text-[#0284C7] transition-colors leading-snug">
                    {meal.meal}
                  </h3>
                  <p className="font-sans text-xs text-[#475569] leading-relaxed pt-1 border-t border-[#D2E5F8]">
                    {meal.menu}
                  </p>
                </div>
              </div>

              {/* Bottom Tag */}
              <div className="p-4 pt-0">
                <div className="py-2 px-3 rounded-xl bg-[#F0F6FC] border border-[#D2E5F8] text-[11px] font-bold text-[#0369A1] flex items-center justify-between">
                  <span>Included with ₹11k Rent</span>
                  <Check className="w-3.5 h-3.5 text-emerald-600" />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* 4 Kitchen & Hygiene Facilities Bento Cards */}
        <div className="p-6 sm:p-8 rounded-3xl bg-white border border-[#D2E5F8] shadow-elevated mb-10">
          <div className="mb-6">
            <span className="text-[11px] font-bold uppercase tracking-wider text-[#0284C7] block">
              Kitchen Hygiene & Water Quality
            </span>
            <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[#0F172A]">
              Prepared with Strict Cleanliness Standards
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {KITCHEN_FACILITIES.map((fac, idx) => {
              const Icon = FACILITY_ICONS[fac.icon] || Utensils;
              return (
                <div
                  key={idx}
                  className="p-5 rounded-2xl bg-[#F0F6FC] border border-[#D2E5F8] space-y-2 hover:border-[#0284C7]/50 transition-colors"
                >
                  <div className="w-10 h-10 rounded-xl bg-[#E0F2FE] border border-[#BAE6FD] flex items-center justify-center text-[#0284C7] shadow-xs">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h4 className="font-display text-sm font-bold text-[#0F172A]">
                    {fac.title}
                  </h4>
                  <p className="text-xs text-[#475569] leading-relaxed">
                    {fac.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {/* Food Tasting & Chai Invitation Banner */}
        <div className="p-6 sm:p-7 rounded-3xl bg-[#E0F2FE]/70 border border-[#BAE6FD] flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-11 h-11 rounded-2xl bg-white border border-[#BAE6FD] flex items-center justify-center text-[#0284C7] shrink-0 shadow-xs">
              <Coffee className="w-5 h-5 text-amber-600" />
            </div>
            <div>
              <h4 className="font-display text-sm font-bold text-[#0F172A]">
                Want to taste our food before booking? Free Meal Tasting for prospective tenants! 🍲
              </h4>
              <p className="text-xs text-[#475569]">
                Experience the authentic home-style flavors, clean kitchen prep, and evening ginger tea during your visit.
              </p>
            </div>
          </div>

          <a
            href={`https://wa.me/${PG_INFO.whatsapp}?text=Hi!%20I%20would%20like%20to%20visit%20Own%20Nest%20PG%20and%20taste%20the%20mess%20food.`}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto px-6 py-3 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 shadow-md transition-all active:scale-95 shrink-0"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Taste Kitchen Food on Tour 👋</span>
          </a>
        </div>

      </div>
    </section>
  );
}

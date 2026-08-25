import React, { useState } from 'react';
import { MessageSquare, Phone, Check, Star, MapPin, Sparkles, ShieldCheck, Bus, Utensils, Wifi, Wind } from 'lucide-react';
import { PG_INFO } from '../data/content';

const HERO_GALLERY = [
  {
    title: "Air-Conditioned Cozy Bedroom",
    subtitle: "Comfy box beds, personal study desk & wardrobe",
    image: "https://images.unsplash.com/photo-1595526114035-0d45ed16cfbf?auto=format&fit=crop&w=1200&q=80",
    tag: "🛏️ 15 AC Rooms",
  },
  {
    title: "3x Homely Food Mess",
    subtitle: "Delicious hot meals cooked with love & RO water",
    image: "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1200&q=80",
    tag: "🍲 Homely Food",
  },
  {
    title: "Chill Student Lounge & Study",
    subtitle: "Superfast 300 Mbps Wi-Fi for study & leisure",
    image: "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=1200&q=80",
    tag: "🚀 300 Mbps Wi-Fi",
  },
  {
    title: "Attached Clean Bathroom",
    subtitle: "Instant hot water geyser, cleaned daily",
    image: "https://images.unsplash.com/photo-1584622650111-993a426fbf0a?auto=format&fit=crop&w=1200&q=80",
    tag: "✨ Sanitized Daily",
  },
];

export default function Hero() {
  const [activePhoto, setActivePhoto] = useState(0);

  return (
    <section id="hero" className="relative pt-24 pb-16 md:pt-32 md:pb-20 bg-[#F0F6FC] border-b border-[#D2E5F8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top Trust Pill */}
        <div className="flex items-center justify-between flex-wrap gap-3 pb-5 mb-8 border-b border-[#D2E5F8] text-xs">
          <div className="flex items-center gap-2.5">
            <div className="flex items-center text-amber-500">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-4 h-4 fill-current transition-transform hover:scale-125" />
              ))}
            </div>
            <span className="font-bold text-[#0F172A]">
              {PG_INFO.rating} / 5.0 Rating • 500+ Happy Residents Hosted
            </span>
          </div>

          <div className="flex items-center gap-3 text-[#475569] font-medium">
            <span className="flex items-center gap-1 text-[#0F172A] font-semibold">
              <MapPin className="w-3.5 h-3.5 text-[#0284C7]" />
              Opp. Shilaj Lake, Ahmedabad
            </span>
          </div>
        </div>

        {/* Hero Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
          
          {/* Left Column: Visual Photo Gallery (7 cols) */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            
            {/* Cheerful Headline */}
            <div className="mb-6">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#E0F2FE] text-[#0369A1] rounded-full text-xs font-bold mb-3 border border-[#BAE6FD] hover:scale-105 transition-transform">
                <Sparkles className="w-3.5 h-3.5 text-[#0284C7]" />
                <span>Zero Brokerage • Premium Men’s Accommodation</span>
              </div>
              <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold text-[#0F172A] tracking-tight leading-[1.15] mb-3">
                Feels Like Home. <br />
                <span className="text-[#0284C7]">Comfortable AC PG</span> in Shilaj.
              </h1>
              <p className="font-sans text-sm sm:text-base text-[#475569] leading-relaxed">
                A warm, peaceful student and working men's residence offering wholesome home-cooked food, daily campus van shuttle, 300 Mbps Wi-Fi, and resident owner care.
              </p>
            </div>

            {/* Main Photo Card */}
            <div className="relative aspect-[16/10] sm:aspect-[16/9] rounded-3xl overflow-hidden border border-[#D2E5F8] bg-white shadow-card group">
              <img
                src={HERO_GALLERY[activePhoto].image}
                alt={HERO_GALLERY[activePhoto].title}
                className="w-full h-full object-cover transition-all duration-500 group-hover:scale-105"
              />

              {/* Tag Pill */}
              <div className="absolute top-3.5 left-3.5 px-3 py-1 bg-white/95 backdrop-blur-sm border border-slate-100 rounded-full text-xs font-bold text-[#0F172A] shadow-md">
                <span>{HERO_GALLERY[activePhoto].tag}</span>
              </div>

              {/* Caption Overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/80 via-black/40 to-transparent text-white flex items-end justify-between">
                <div>
                  <h3 className="font-display text-base font-bold text-white">
                    {HERO_GALLERY[activePhoto].title}
                  </h3>
                  <p className="text-xs text-slate-200">
                    {HERO_GALLERY[activePhoto].subtitle}
                  </p>
                </div>
                <span className="text-xs font-mono font-bold text-amber-300 bg-black/40 px-2 py-0.5 rounded-md">
                  0{activePhoto + 1} / 0{HERO_GALLERY.length}
                </span>
              </div>
            </div>

            {/* Thumbnail Strip */}
            <div className="grid grid-cols-4 gap-2.5 mt-3">
              {HERO_GALLERY.map((item, idx) => (
                <button
                  key={idx}
                  onClick={() => setActivePhoto(idx)}
                  className={`relative aspect-[4/3] rounded-2xl overflow-hidden border transition-all duration-200 active:scale-90 ${
                    activePhoto === idx
                      ? 'border-[#0284C7] ring-2 ring-[#0284C7]/40 shadow-md scale-[1.03]'
                      : 'border-[#D2E5F8] opacity-70 hover:opacity-100 hover:scale-[1.01]'
                  }`}
                >
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover" />
                  <span className="absolute bottom-1 left-1 right-1 text-[9px] font-bold text-white bg-black/75 px-1 py-0.5 rounded truncate text-center block">
                    {item.tag}
                  </span>
                </button>
              ))}
            </div>

          </div>

          {/* Right Column: Direct Contact & Pricing Highlight Card (5 cols) */}
          <div className="lg:col-span-5">
            <div className="p-6 sm:p-7 rounded-3xl bg-white border border-[#D2E5F8] shadow-elevated transition-all hover:shadow-2xl space-y-5">
              
              {/* Pricing Highlight Header */}
              <div className="p-4 rounded-2xl bg-[#E0F2FE]/60 border border-[#BAE6FD] flex items-center justify-between">
                <div>
                  <span className="text-[10px] uppercase font-bold text-[#0369A1] block">All-Inclusive Rent</span>
                  <span className="font-display text-2xl font-extrabold text-[#0F172A]">₹11,000</span>
                  <span className="text-xs text-[#475569] ml-1">/ month</span>
                </div>
                <div className="text-right">
                  <span className="px-2.5 py-1 bg-[#0284C7] text-white text-[10px] font-bold rounded-full uppercase tracking-wider block mb-1">
                    Food & Van Inc.
                  </span>
                  <span className="text-[11px] font-bold text-emerald-600">Zero Brokerage</span>
                </div>
              </div>

              {/* Pitch Title */}
              <div>
                <h3 className="font-display text-xl font-bold text-[#0F172A] mb-1">
                  Schedule a Walk-In Tour 🏡
                </h3>
                <p className="text-xs text-[#475569] leading-relaxed">
                  Visit anytime between <strong>8:00 AM – 9:30 PM</strong> (All 7 days). Inspect our AC rooms, meet the owner Sunil Varmora, and experience the peaceful campus vibe.
                </p>
              </div>

              {/* What's Included Quick List */}
              <div className="space-y-2.5 py-2 border-y border-[#D2E5F8] text-xs text-[#0F172A]">
                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded-md bg-[#E0F2FE] text-[#0284C7] flex items-center justify-center shrink-0">
                    <Utensils className="w-3 h-3" />
                  </div>
                  <span><strong>3 Hot Homely Meals + Evening Chai</strong> daily</span>
                </div>

                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded-md bg-[#E0F2FE] text-[#0284C7] flex items-center justify-center shrink-0">
                    <Bus className="w-3 h-3" />
                  </div>
                  <span><strong>In-House PG Van</strong> (Direct to Indus, SAL, LJ)</span>
                </div>

                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded-md bg-[#E0F2FE] text-[#0284C7] flex items-center justify-center shrink-0">
                    <Wifi className="w-3 h-3" />
                  </div>
                  <span><strong>300 Mbps Mesh Wi-Fi</strong> + Inverter Power Backup</span>
                </div>

                <div className="flex items-center gap-2">
                  <div className="w-5 h-5 rounded-md bg-[#E0F2FE] text-[#0284C7] flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" />
                  </div>
                  <span><strong>Reserve Bed Slot</strong> with ₹1,000 Token</span>
                </div>
              </div>

              {/* Direct Instant Action Buttons */}
              <div className="space-y-3 pt-1">
                <a
                  href={`https://wa.me/${PG_INFO.whatsapp}?text=Hi!%20I%20would%20like%20to%20schedule%20a%20visit%20to%20Own%20Nest%20PG%20Shilaj.`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative group overflow-hidden w-full py-4 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-md hover:shadow-lg transition-all active:scale-95"
                >
                  <MessageSquare className="w-4 h-4" />
                  <span>Chat on WhatsApp ({PG_INFO.phone})</span>
                </a>

                <a
                  href={`tel:${PG_INFO.phone.replace(/\s+/g, '')}`}
                  className="w-full py-3.5 rounded-full bg-[#F0F6FC] hover:bg-[#E4F0FB] text-[#0F172A] border border-[#D2E5F8] text-xs font-bold flex items-center justify-center gap-2 transition-all active:scale-95 shadow-2xs"
                >
                  <Phone className="w-4 h-4 text-[#0284C7]" />
                  <span>Call Manager ({PG_INFO.phone})</span>
                </a>
              </div>

              {/* Trust badges */}
              <div className="grid grid-cols-2 gap-2 pt-2 border-t border-[#D2E5F8] text-[11px] text-[#475569]">
                <div className="flex items-center gap-1.5">
                  <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span>Zero Brokerage</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                  <span>500+ Residents Hosted</span>
                </div>
              </div>

            </div>
          </div>

        </div>

      </div>
    </section>
  );
}

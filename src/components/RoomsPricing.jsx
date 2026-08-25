import React, { useState } from 'react';
import { Check, ArrowRight, Zap, MessageSquare, ChevronLeft, ChevronRight, Sparkles, ShieldCheck, Bed, BookOpen, Lock, Wind, ShowerHead, Sun } from 'lucide-react';
import { ROOM_TYPES, ROOM_INVENTORY, PG_INFO } from '../data/content';

export default function RoomsPricing() {
  const [activeImageIndexes, setActiveImageIndexes] = useState({
    '4-sharing': 0,
    '5-sharing': 0,
  });

  const handleNextPhoto = (roomId, totalImages, e) => {
    e.stopPropagation();
    setActiveImageIndexes((prev) => ({
      ...prev,
      [roomId]: (prev[roomId] + 1) % totalImages,
    }));
  };

  const handlePrevPhoto = (roomId, totalImages, e) => {
    e.stopPropagation();
    setActiveImageIndexes((prev) => ({
      ...prev,
      [roomId]: (prev[roomId] - 1 + totalImages) % totalImages,
    }));
  };

  return (
    <section id="pricing" className="py-16 md:py-24 bg-[#F0F6FC] border-b border-[#D2E5F8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-3xl mb-12">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#E0F2FE] text-[#0369A1] rounded-full text-xs font-bold mb-3 border border-[#BAE6FD]">
            <Sparkles className="w-3.5 h-3.5 text-[#0284C7]" />
            <span>15 Modern AC Rooms</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#0F172A] tracking-tight mb-2.5">
            Transparent Monthly Rent Plans
          </h2>
          <p className="font-sans text-[#475569] text-sm sm:text-base leading-relaxed">
            Choose between our focused 4-Sharing Executive or breezy 5-Sharing Balcony rooms. Flat ₹11,000/month all-inclusive with personal bed inventory, 3 meals, and campus shuttle.
          </p>
        </div>

        {/* 2 Monthly Room Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto mb-16">
          {ROOM_TYPES.map((room) => {
            const currentImgIdx = activeImageIndexes[room.id] || 0;
            const isFeatured = room.id === '4-sharing';

            return (
              <div
                key={room.id}
                className={`rounded-3xl overflow-hidden bg-white border flex flex-col justify-between shadow-card hover:shadow-2xl transition-all duration-300 ${
                  isFeatured
                    ? 'border-[#0284C7] ring-2 ring-[#0284C7]/20'
                    : 'border-[#D2E5F8]'
                }`}
              >
                {/* Photo Carousel Area */}
                <div className="relative aspect-[16/11] bg-slate-100 overflow-hidden group">
                  <img
                    src={room.images[currentImgIdx]}
                    alt={room.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />

                  {/* Badge */}
                  <div className="absolute top-3.5 left-3.5 px-3 py-1 bg-[#0284C7] text-white text-[11px] font-bold uppercase tracking-wider rounded-full shadow-md">
                    {room.badge}
                  </div>

                  {/* Carousel Controls */}
                  {room.images.length > 1 && (
                    <>
                      <button
                        onClick={(e) => handlePrevPhoto(room.id, room.images.length, e)}
                        className="absolute left-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/90 hover:bg-white text-[#0F172A] flex items-center justify-center shadow-md active:scale-75 transition-all opacity-90 group-hover:opacity-100"
                        aria-label="Previous image"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        onClick={(e) => handleNextPhoto(room.id, room.images.length, e)}
                        className="absolute right-2.5 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-white/90 hover:bg-white text-[#0F172A] flex items-center justify-center shadow-md active:scale-75 transition-all opacity-90 group-hover:opacity-100"
                        aria-label="Next image"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>

                      {/* Dots */}
                      <div className="absolute bottom-2.5 left-0 right-0 flex items-center justify-center gap-1.5">
                        {room.images.map((_, dotIdx) => (
                          <button
                            key={dotIdx}
                            onClick={(e) => {
                              e.stopPropagation();
                              setActiveImageIndexes((prev) => ({ ...prev, [room.id]: dotIdx }));
                            }}
                            className={`h-1.5 rounded-full transition-all duration-300 ${
                              currentImgIdx === dotIdx ? 'bg-white w-5' : 'bg-white/60 w-1.5 hover:bg-white'
                            }`}
                            aria-label={`Jump to slide ${dotIdx + 1}`}
                          />
                        ))}
                      </div>
                    </>
                  )}
                </div>

                {/* Card Body */}
                <div className="p-7 flex-1 flex flex-col justify-between">
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-display text-2xl font-bold text-[#0F172A]">
                        {room.title}
                      </h3>
                    </div>

                    {/* Token Pill */}
                    <div className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-700 bg-amber-50 border border-amber-200 px-2.5 py-0.5 rounded-full mb-3">
                      <ShieldCheck className="w-3.5 h-3.5 text-amber-600" />
                      <span>{room.token}</span>
                    </div>

                    {/* Price Tag */}
                    <div className="flex items-baseline gap-1.5 pb-4 mb-5 border-b border-[#D2E5F8]">
                      <span className="font-display text-4xl font-extrabold text-[#0F172A]">
                        {room.price}
                      </span>
                      <span className="text-xs font-semibold text-[#475569]">
                        {room.period}
                      </span>
                      <span className="ml-auto text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                        {room.deposit}
                      </span>
                    </div>

                    {/* Features */}
                    <div className="space-y-3 mb-6">
                      {room.features.map((feature, fIdx) => (
                        <div key={fIdx} className="flex items-center gap-2.5 text-xs sm:text-sm text-[#334155]">
                          <div className="w-4 h-4 rounded-full bg-emerald-100 text-emerald-600 flex items-center justify-center shrink-0">
                            <Check className="w-2.5 h-2.5" />
                          </div>
                          <span>{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Actions */}
                  <div className="space-y-2.5 pt-2">
                    <a
                      href={`https://wa.me/${PG_INFO.whatsapp}?text=Hi!%20I%20want%20to%20reserve%20a%20bed%20in%20the%20${encodeURIComponent(room.title)}%20(₹11,000/mo)%20with%20₹1,000%20token.`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="relative group overflow-hidden w-full py-3.5 rounded-full bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-md transition-all active:scale-95"
                    >
                      <MessageSquare className="w-4 h-4" />
                      <span>Reserve on WhatsApp (₹1k Token)</span>
                    </a>

                    <a
                      href="#enquire"
                      className="w-full py-2.5 rounded-full bg-[#F0F6FC] hover:bg-[#E4F0FB] text-[#475569] hover:text-[#0F172A] border border-[#D2E5F8] text-xs font-bold flex items-center justify-center gap-1.5 active:scale-95 transition-all"
                    >
                      <span>Schedule a Free Visit Tour 👋</span>
                    </a>
                  </div>

                </div>
              </div>
            );
          })}
        </div>

        {/* "What's Inside Your Room" Visual Inventory Section */}
        <div className="p-7 sm:p-9 rounded-3xl bg-white border border-[#D2E5F8] shadow-elevated mb-12">
          <div className="max-w-3xl mb-8">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#E0F2FE] text-[#0369A1] rounded-full text-xs font-bold mb-2 border border-[#BAE6FD]">
              <Sparkles className="w-3.5 h-3.5 text-[#0284C7]" />
              <span>Fully Furnished Inventory</span>
            </div>
            <h3 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0F172A] tracking-tight">
              What’s Inside Every Room & Bed Slot 🛋️
            </h3>
            <p className="font-sans text-xs sm:text-sm text-[#475569] mt-1 leading-relaxed">
              Every resident gets their own dedicated personal furniture and amenities — just bring your clothes and laptop!
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {ROOM_INVENTORY.map((item, idx) => (
              <div
                key={idx}
                className="group rounded-3xl bg-[#F0F6FC] border border-[#D2E5F8] overflow-hidden hover:bg-white hover:border-[#0284C7]/60 hover:shadow-card transition-all duration-300 flex flex-col justify-between"
              >
                <div>
                  <div className="relative aspect-[16/10] overflow-hidden bg-slate-200">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <span className="absolute top-3 left-3 px-2.5 py-1 bg-white/95 backdrop-blur-sm rounded-full text-[10px] font-bold text-[#0F172A] shadow-md">
                      {item.emoji} {item.tag}
                    </span>
                  </div>

                  <div className="p-5 space-y-1.5">
                    <h4 className="font-display text-base font-bold text-[#0F172A] group-hover:text-[#0284C7] transition-colors">
                      {item.title}
                    </h4>
                    <p className="text-xs text-[#475569] leading-relaxed">
                      {item.subtitle}
                    </p>
                  </div>
                </div>

                <div className="p-4 pt-0">
                  <div className="py-1.5 px-3 rounded-xl bg-white border border-[#D2E5F8] text-[10px] font-bold text-[#0284C7] flex items-center justify-between">
                    <span>100% Personal & Dedicated</span>
                    <Check className="w-3 h-3 text-emerald-600" />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* AC Billing Box */}
        <div className="max-w-5xl mx-auto p-6 sm:p-7 rounded-3xl bg-[#E0F2FE]/70 border border-[#BAE6FD] flex items-start gap-4 shadow-sm">
          <div className="w-10 h-10 rounded-2xl bg-white border border-[#BAE6FD] flex items-center justify-center text-[#0284C7] shrink-0 shadow-xs">
            <Zap className="w-5 h-5" />
          </div>
          <div>
            <h4 className="font-display text-base font-bold text-[#0F172A] mb-1">
              Fair & Transparent AC Sub-Meter Split ❄️
            </h4>
            <p className="font-sans text-xs sm:text-sm text-[#334155] leading-relaxed">
              Every room has its own dedicated sub-meter for the Split AC. The monthly electricity bill (units consumed × ₹10/unit) is divided <strong>equally only among active monthly occupants in that room</strong>.
            </p>
          </div>
        </div>

      </div>
    </section>
  );
}

import React, { useState } from 'react';
import { X, Maximize2, Sparkles } from 'lucide-react';
import { GALLERY_ITEMS } from '../data/content';

export default function Gallery() {
  const [filter, setFilter] = useState('All');
  const [selectedImage, setSelectedImage] = useState(null);

  const categories = ['All', 'Rooms', 'Dining', 'Lounge', 'Washroom', 'Exterior'];

  const filteredItems = filter === 'All'
    ? GALLERY_ITEMS
    : GALLERY_ITEMS.filter((item) => item.category.toLowerCase() === filter.toLowerCase());

  return (
    <section id="gallery" className="py-16 md:py-24 bg-[#F0F6FC] border-b border-[#D2E5F8]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="max-w-3xl mb-10">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#E0F2FE] text-[#0369A1] rounded-full text-xs font-bold mb-3 border border-[#BAE6FD]">
            <Sparkles className="w-3.5 h-3.5 text-[#0284C7]" />
            <span>100% Real Unedited Photos</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-extrabold text-[#0F172A] tracking-tight mb-2.5">
            Take a Peek Inside Our Home.
          </h2>
          <p className="font-sans text-[#475569] text-sm sm:text-base">
            No stock renders. Genuine photos of our bedrooms, dining mess, study zones, and bathrooms.
          </p>
        </div>

        {/* Filter Pills with Dynamic Scale & Active Feedback */}
        <div className="flex items-center gap-2 flex-wrap mb-8 pb-3 border-b border-[#D2E5F8]">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setFilter(cat)}
              className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider transition-all duration-200 active:scale-95 ${
                filter === cat
                  ? 'bg-[#0284C7] text-white shadow-md scale-105 ring-2 ring-[#0284C7]/30'
                  : 'bg-white text-[#475569] hover:text-[#0F172A] border border-[#D2E5F8] hover:bg-[#F0F6FC]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* 6-Image Photo Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item) => (
            <div
              key={item.id}
              onClick={() => setSelectedImage(item)}
              className="group relative rounded-3xl overflow-hidden bg-white border border-[#D2E5F8] shadow-card hover:shadow-2xl cursor-pointer aspect-[4/3] transition-all duration-300 hover:-translate-y-1"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-70 group-hover:opacity-90 transition-opacity" />

              <div className="absolute bottom-0 left-0 right-0 p-4 flex items-end justify-between text-white">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-sky-300 block">
                    {item.category}
                  </span>
                  <h3 className="font-display text-sm font-bold text-white">
                    {item.title}
                  </h3>
                </div>
                <div className="w-8 h-8 rounded-full bg-white/20 backdrop-blur-sm flex items-center justify-center text-white group-hover:bg-[#FF6B00] transition-colors shadow-xs">
                  <Maximize2 className="w-3.5 h-3.5 text-white" />
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div
          className="fixed inset-0 z-50 bg-black/90 flex items-center justify-center p-4 backdrop-blur-sm animate-in fade-in duration-200"
          onClick={() => setSelectedImage(null)}
        >
          <div
            className="relative max-w-4xl w-full bg-white border border-[#D2E5F8] rounded-3xl overflow-hidden shadow-elevated p-3"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedImage(null)}
              className="absolute top-5 right-5 z-10 p-2 rounded-full bg-black/70 text-white hover:bg-[#FF6B00] active:scale-90 transition-all shadow-md"
            >
              <X className="w-5 h-5" />
            </button>

            <img
              src={selectedImage.image}
              alt={selectedImage.title}
              className="w-full max-h-[70vh] object-cover rounded-2xl"
            />

            <div className="p-4 flex items-center justify-between border-t border-[#D2E5F8] mt-3">
              <div>
                <span className="text-[10px] font-bold text-[#0284C7] uppercase tracking-wider">
                  {selectedImage.category}
                </span>
                <h3 className="font-display text-base font-bold text-[#0F172A]">
                  {selectedImage.title}
                </h3>
              </div>
              <a
                href="#enquire"
                onClick={() => setSelectedImage(null)}
                className="px-5 py-2.5 text-xs font-bold uppercase tracking-wider bg-[#FF6B00] hover:bg-[#EA580C] text-white rounded-full shadow-md active:scale-95 transition-all"
              >
                Inquire on Bed 👋
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

import React from 'react';
import { MapPin, Phone, Mail, MessageSquare, ArrowUp, Shield, Instagram } from 'lucide-react';
import Logo from './Logo';
import { PG_INFO } from '../data/content';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#0F172A] text-slate-300 pt-16 pb-24 md:pb-16 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 pb-12 border-b border-slate-800">
          
          {/* Col 1 & 2: Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <Logo isDarkBackground={true} />
            
            <p className="font-sans text-xs text-slate-400 leading-relaxed max-w-sm">
              Own Nest PG is a premium men’s student and executive residence in Shilaj, Ahmedabad, managed directly with care by resident owner Sunil Varmora.
            </p>

            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-800/80 border border-slate-700 text-xs text-slate-300">
              <Shield className="w-3.5 h-3.5 text-emerald-400" />
              <span>Only Boys • Peaceful Lake-Side Living</span>
            </div>
          </div>

          {/* Col 3: Quick Navigation */}
          <div>
            <h4 className="font-display text-sm font-bold text-white mb-4 uppercase tracking-wider">
              Explore
            </h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#pricing" className="hover:text-white transition-colors">4 & 5 Sharing Rooms</a>
              </li>
              <li>
                <a href="#amenities" className="hover:text-white transition-colors">Homely Food & Kitchen 🍲</a>
              </li>
              <li>
                <a href="#transport" className="hover:text-white transition-colors">Dedicated PG Transport 🚐</a>
              </li>
              <li>
                <a href="#about" className="hover:text-white transition-colors">Owner's Note & House Rules</a>
              </li>
              <li>
                <a href="#gallery" className="hover:text-white transition-colors">Real Property Photos</a>
              </li>
            </ul>
          </div>

          {/* Col 4: Property Location */}
          <div>
            <h4 className="font-display text-sm font-bold text-white mb-4 uppercase tracking-wider">
              Location
            </h4>
            <a
              href={PG_INFO.mapUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-start gap-2.5 text-xs text-slate-400 hover:text-white transition-colors mb-3 group"
            >
              <MapPin className="w-4 h-4 text-[#0284C7] shrink-0 mt-0.5 group-hover:scale-110 transition-transform" />
              <p className="leading-relaxed">
                {PG_INFO.address},<br />
                {PG_INFO.city}, {PG_INFO.state} - {PG_INFO.pincode}
              </p>
            </a>
            <p className="text-[11px] text-slate-500">
              Opposite Shilaj Lake • 5 mins from Sindhu Bhavan Road
            </p>
          </div>

          {/* Col 5: Direct Contact */}
          <div>
            <h4 className="font-display text-sm font-bold text-white mb-4 uppercase tracking-wider">
              Contact Us
            </h4>
            <div className="space-y-2.5 text-xs">
              <a
                href={`tel:${PG_INFO.phone.replace(/\s+/g, '')}`}
                className="flex items-center gap-2 text-slate-300 hover:text-white transition-colors"
              >
                <Phone className="w-3.5 h-3.5 text-[#0284C7]" />
                <span>{PG_INFO.phone}</span>
              </a>

              <a
                href={`https://wa.me/${PG_INFO.whatsapp}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-emerald-400 hover:underline"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>Chat on WhatsApp</span>
              </a>

              <a
                href={PG_INFO.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-slate-300 hover:text-pink-400 transition-colors"
              >
                <Instagram className="w-3.5 h-3.5 text-pink-400" />
                <span>Follow @ownnestpg</span>
              </a>

              <a
                href={`mailto:${PG_INFO.email}`}
                className="flex items-center gap-2 text-slate-300 hover:text-white transition-colors"
              >
                <Mail className="w-3.5 h-3.5 text-[#0284C7]" />
                <span>{PG_INFO.email}</span>
              </a>
            </div>
          </div>

        </div>

        {/* Bottom Strip */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} {PG_INFO.name}. All rights reserved. Zero Brokerage Guarantee.</p>

          <button
            onClick={scrollToTop}
            className="flex items-center gap-1 text-slate-400 hover:text-white transition-colors"
          >
            <span>Back to top</span>
            <ArrowUp className="w-3.5 h-3.5" />
          </button>
        </div>

      </div>
    </footer>
  );
}

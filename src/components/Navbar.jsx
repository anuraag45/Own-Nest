import React, { useState, useEffect } from 'react';
import { Phone, Menu, X, Sparkles, ChevronRight } from 'lucide-react';
import Logo from './Logo';
import { PG_INFO } from '../data/content';

const NAV_ITEMS = [
  { name: 'Rooms & Rent', href: '#pricing', id: 'pricing' },
  { name: 'Food & Kitchen 🍲', href: '#amenities', id: 'amenities' },
  { name: 'PG Transport 🚐', href: '#transport', id: 'transport' },
  { name: 'About & Rules', href: '#about', id: 'about' },
  { name: 'Location', href: '#location', id: 'location' },
  { name: 'Photos', href: '#gallery', id: 'gallery' },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    // 1. Scroll Progress & Header Shadow
    const handleScroll = () => {
      const totalHeight = document.documentElement.scrollHeight - window.innerHeight;
      const progress = totalHeight > 0 ? (window.scrollY / totalHeight) * 100 : 0;
      setScrollProgress(progress);
      setIsScrolled(window.scrollY > 20);

      // 2. Active Section Detection with offset
      const scrollPosition = window.scrollY + 160;
      let current = '';

      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            current = item.id;
            break;
          }
        }
      }

      // If at very top, no active section or hero
      if (window.scrollY < 200) {
        current = '';
      }

      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // initialize

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleNavClick = (e, href) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      const headerOffset = 75;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth',
      });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md border-b border-[#D2E5F8] py-2.5 shadow-card'
            : 'bg-[#F0F6FC]/90 backdrop-blur-sm py-3.5'
        }`}
      >
        {/* Sleek Top Reading Scroll Progress Bar */}
        <div
          className="absolute top-0 left-0 h-[2.5px] bg-gradient-to-r from-[#0284C7] via-[#0EA5E9] to-[#FF6B00] transition-all duration-150"
          style={{ width: `${scrollProgress}%` }}
        />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          {/* Logo */}
          <a
            href="#"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="hover:opacity-90 active:scale-95 transition-transform"
          >
            <Logo />
          </a>

          {/* Desktop Dynamic ScrollSpy Navigation */}
          <nav className="hidden lg:flex items-center gap-1 p-1 bg-white/70 border border-[#D2E5F8] rounded-full shadow-xs backdrop-blur-sm">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;

              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`relative px-3.5 py-1.5 rounded-full text-xs font-bold transition-all duration-200 flex items-center gap-1 ${
                    isActive
                      ? 'bg-[#0284C7] text-white shadow-sm scale-105'
                      : 'text-[#475569] hover:text-[#0F172A] hover:bg-[#F0F6FC]'
                  }`}
                >
                  <span>{item.name}</span>
                  {isActive && (
                    <span className="w-1.5 h-1.5 rounded-full bg-white animate-pulse" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Action Buttons */}
          <div className="hidden md:flex items-center gap-2.5">
            <a
              href={`tel:${PG_INFO.phone.replace(/\s+/g, '')}`}
              className="group flex items-center gap-1.5 px-3.5 py-2 text-xs font-bold text-[#0F172A] bg-white hover:bg-[#E4F0FB] border border-[#D2E5F8] hover:border-[#0284C7]/40 rounded-full transition-all active:scale-95 shadow-xs"
            >
              <Phone className="w-3.5 h-3.5 text-[#0284C7] group-hover:rotate-12 transition-transform" />
              <span>{PG_INFO.phone}</span>
            </a>

            <a
              href="#enquire"
              onClick={(e) => handleNavClick(e, '#enquire')}
              className="relative group overflow-hidden flex items-center gap-1.5 px-5 py-2.5 text-xs font-bold text-white bg-[#FF6B00] hover:bg-[#EA580C] rounded-full shadow-md hover:shadow-lg hover:shadow-[#FF6B00]/25 transition-all hover:scale-105 active:scale-95"
            >
              <span className="absolute inset-0 w-full h-full bg-white/20 transform -skew-x-12 -translate-x-full group-hover:translate-x-full transition-transform duration-700" />
              <Sparkles className="w-3.5 h-3.5 relative z-10" />
              <span className="relative z-10">Book a Visit 👋</span>
            </a>
          </div>

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 rounded-2xl bg-white border border-[#D2E5F8] text-[#0F172A] hover:text-[#0284C7] active:scale-90 transition-all shadow-xs"
            aria-label="Toggle Navigation Menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>

        {/* Dynamic Mobile Menu Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white/98 backdrop-blur-xl border-b border-[#D2E5F8] px-4 pt-3 pb-6 space-y-3 shadow-elevated animate-in slide-in-from-top duration-200">
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => {
                const isActive = activeSection === item.id;

                return (
                  <a
                    key={item.id}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    className={`px-3.5 py-2.5 text-xs font-bold rounded-xl flex items-center justify-between transition-all ${
                      isActive
                        ? 'bg-[#0284C7] text-white shadow-sm'
                        : 'text-[#0F172A] hover:bg-[#F0F6FC]'
                    }`}
                  >
                    <span>{item.name}</span>
                    <ChevronRight className={`w-4 h-4 ${isActive ? 'text-white' : 'text-slate-400'}`} />
                  </a>
                );
              })}
            </div>

            <div className="pt-3 border-t border-[#D2E5F8] flex flex-col gap-2">
              <a
                href={`tel:${PG_INFO.phone.replace(/\s+/g, '')}`}
                className="flex items-center justify-center gap-2 py-3 text-xs font-bold text-[#0F172A] bg-[#F0F6FC] hover:bg-[#E4F0FB] border border-[#D2E5F8] rounded-full active:scale-95 transition-all"
              >
                <Phone className="w-4 h-4 text-[#0284C7]" />
                <span>Call Manager ({PG_INFO.phone})</span>
              </a>

              <a
                href="#enquire"
                onClick={(e) => handleNavClick(e, '#enquire')}
                className="flex items-center justify-center gap-2 py-3 text-xs font-bold text-white bg-[#FF6B00] hover:bg-[#EA580C] rounded-full shadow-md active:scale-95 transition-all"
              >
                <Sparkles className="w-4 h-4" />
                <span>Schedule a Free Visit 👋</span>
              </a>
            </div>
          </div>
        )}
      </header>
    </>
  );
}

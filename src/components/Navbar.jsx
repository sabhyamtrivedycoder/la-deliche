import { useState } from 'react';
import {
  CalendarCheck2,
  Camera,
  MapPin,
  Menu,
  ShieldCheck,
  Sparkles,
  X,
} from 'lucide-react';
import { CHAPTERS } from '../data/laDelicheData';

export default function Navbar({
  activeChapter,
  scrollDirection,
  activeView,
  onNavigate,
  onOpenReserve,
  onOpenGallery,
  onOpenPrivacy,
}) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const isCompact = scrollDirection === 'down';

  const handleNavClick = (id) => {
    setMobileOpen(false);
    onNavigate(id);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-all duration-300 ${
        isCompact ? 'py-2.5' : 'py-4'
      }`}
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-8">
        <nav
          className={`glass-panel flex items-center justify-between rounded-full px-4 sm:px-5 py-2.5 transition-all duration-300 ${
            isCompact ? 'shadow-[0_14px_36px_rgba(29,26,24,0.1)]' : ''
          }`}
        >
          <button
            type="button"
            onClick={() => handleNavClick('arrival')}
            className="flex items-center gap-2.5 sm:gap-3 text-left group cursor-pointer"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-[#FF6B2B] to-[#38C172] text-white transition-transform duration-500 group-hover:rotate-45 shadow-sm">
              <Sparkles className="h-4 w-4" />
            </span>
            <div>
              <span className="font-display text-xl sm:text-2xl font-semibold tracking-wide text-[#1D1A18] block leading-none">
                Lá Deliché
              </span>
              <span className="font-mono-tech text-[10px] uppercase tracking-[0.2em] text-[#524A44] flex items-center gap-1 mt-0.5">
                <MapPin className="h-2.5 w-2.5 text-[#FF6B2B]" />
                Ghaziabad
              </span>
            </div>
          </button>

          {/* Desktop & tablet navigation */}
          <div className="hidden md:flex items-center gap-1">
            {CHAPTERS.map((ch) => {
              const active = activeView === 'home' && activeChapter === ch.id;
              return (
                <button
                  key={ch.id}
                  type="button"
                  onClick={() => handleNavClick(ch.id)}
                  className={`cursor-pointer rounded-full px-3.5 py-1.5 text-xs font-semibold tracking-wider uppercase transition-all duration-200 ${
                    active
                      ? 'bg-[#C2410C] text-white shadow-sm'
                      : 'text-[#463E38] hover:text-[#1D1A18] hover:bg-[#C2410C]/10'
                  }`}
                >
                  {ch.label}
                </button>
              );
            })}

            <button
              type="button"
              onClick={() => {
                setMobileOpen(false);
                onOpenGallery();
              }}
              className={`cursor-pointer inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold tracking-wider uppercase transition-all duration-200 ${
                activeView === 'gallery'
                  ? 'bg-[#19874B] text-white shadow-sm'
                  : 'text-[#145E35] bg-[#DCFCE7] hover:bg-[#19874B] hover:text-white'
              }`}
            >
              <Camera className="h-3.5 w-3.5" />
              <span>Gallery & Reels</span>
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onOpenReserve}
              className="cursor-pointer inline-flex items-center gap-1.5 rounded-full bg-[#C2410C] px-4 sm:px-5 py-2 text-xs font-semibold uppercase tracking-wider text-white transition-all duration-200 hover:bg-[#1D1A18]"
            >
              <CalendarCheck2 className="h-3.5 w-3.5" />
              <span>Reserve</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="md:hidden cursor-pointer flex h-9 w-9 items-center justify-center rounded-full border border-[#FF6B2B]/25 bg-white text-[#1D1A18] transition hover:border-[#FF6B2B]"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </nav>

        {/* Mobile slide-down drawer */}
        {mobileOpen && (
          <div className="md:hidden mt-2 glass-panel-warm rounded-3xl p-4 space-y-2 shadow-[0_20px_50px_rgba(29,26,24,0.14)]">
            <div className="grid grid-cols-1 gap-1">
              {CHAPTERS.map((ch) => {
                const active = activeView === 'home' && activeChapter === ch.id;
                return (
                  <button
                    key={ch.id}
                    type="button"
                    onClick={() => handleNavClick(ch.id)}
                    className={`cursor-pointer flex items-center justify-between rounded-2xl px-4 py-2.5 text-left text-xs font-semibold uppercase tracking-wider transition ${
                      active
                        ? 'bg-[#FF6B2B] text-white'
                        : 'text-[#1D1A18] hover:bg-[#FF6B2B]/10'
                    }`}
                  >
                    <span>{ch.label}</span>
                    <span className="font-mono-tech text-[10px] opacity-75">{ch.code}</span>
                  </button>
                );
              })}

              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenGallery();
                }}
                className={`cursor-pointer flex items-center justify-between rounded-2xl px-4 py-2.5 text-left text-xs font-semibold uppercase tracking-wider transition ${
                  activeView === 'gallery'
                    ? 'bg-[#38C172] text-white'
                    : 'bg-[#DCFCE7] text-[#1B7A43]'
                }`}
              >
                <span>Gallery & Reels</span>
                <Camera className="h-3.5 w-3.5" />
              </button>
            </div>

            <div className="pt-2 border-t border-[#1D1A18]/10 flex items-center justify-between gap-2">
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenPrivacy();
                }}
                className="cursor-pointer inline-flex items-center gap-1.5 rounded-full px-3 py-2 text-xs font-medium text-[#524A44] hover:text-[#FF6B2B]"
              >
                <ShieldCheck className="h-3.5 w-3.5 text-[#38C172]" />
                <span>Privacy & Security</span>
              </button>
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenReserve();
                }}
                className="cursor-pointer rounded-full bg-[#FF6B2B] px-4 py-2 text-xs font-semibold uppercase tracking-wider text-white"
              >
                Book Now
              </button>
            </div>
          </div>
        )}
      </div>
    </header>
  );
}

import { Suspense, lazy, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowUpRight,
  Camera,
  Clock,
  Flame,
  MapPin,
  ShieldCheck,
  Sparkles,
  Star,
  TrainFront,
  UtensilsCrossed,
} from 'lucide-react';
import Navbar from './components/Navbar';
import CulinaryVisual from './components/CulinaryVisual';
import {
  CHAPTERS,
  LOUNGE_HIGHLIGHTS,
  MENU_CATEGORIES,
  MENU_ITEMS,
  RESTAURANT_INFO,
  SIGNATURE_TRIAD,
} from './data/laDelicheData';

// Code-split heavy WebGL, modals, and secondary pages so initial FCP/LCP paints in milliseconds
const Scene3D = lazy(() => import('./components/Scene3D'));
const ReservationModal = lazy(() => import('./components/ReservationModal'));
const PrivacyPolicyPage = lazy(() => import('./components/PrivacyPolicyPage'));
const GalleryMediaPage = lazy(() => import('./components/GalleryMediaPage'));

function getInitialView() {
  if (window.location.hash === '#/privacy' || window.location.pathname.endsWith('/privacy')) {
    return 'privacy';
  }
  if (window.location.hash === '#/gallery' || window.location.pathname.endsWith('/gallery')) {
    return 'gallery';
  }
  return 'home';
}

export default function App() {
  const scrollStateRef = useRef({ progress: 0, velocity: 0 });
  const lenisRef = useRef(null);
  const marqueeTrackRef = useRef(null);
  const marqueeReverseTrackRef = useRef(null);
  const mapContainerRef = useRef(null);

  const [stageReady, setStageReady] = useState(false);
  const [webglPainted, setWebglPainted] = useState(false);
  const [mapVisible, setMapVisible] = useState(false);
  const [scrollDirection, setScrollDirection] = useState('idle');
  const [activeChapter, setActiveChapter] = useState('arrival');
  const [activeCategory, setActiveCategory] = useState('All');
  const [activeView, setActiveView] = useState(getInitialView);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState('table');

  const filteredMenu = useMemo(() => {
    if (activeCategory === 'All') return MENU_ITEMS;
    return MENU_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  // Mount the WebGL 3D stage immediately on first user interaction or after initial load settles
  useEffect(() => {
    let mounted = false;
    const activate = () => {
      if (mounted) return;
      mounted = true;
      setStageReady(true);
    };

    const timer = window.setTimeout(activate, 1200);
    window.addEventListener('pointerdown', activate, { once: true, passive: true });
    window.addEventListener('pointermove', activate, { once: true, passive: true });
    window.addEventListener('wheel', activate, { once: true, passive: true });
    window.addEventListener('touchstart', activate, { once: true, passive: true });
    window.addEventListener('scroll', activate, { once: true, passive: true });
    window.addEventListener('keydown', activate, { once: true, passive: true });

    return () => {
      window.clearTimeout(timer);
      window.removeEventListener('pointerdown', activate);
      window.removeEventListener('pointermove', activate);
      window.removeEventListener('wheel', activate);
      window.removeEventListener('touchstart', activate);
      window.removeEventListener('scroll', activate);
      window.removeEventListener('keydown', activate);
    };
  }, []);

  // Lazy-mount the map iframe only when scrolled near #visit
  useEffect(() => {
    if (activeView !== 'home' || mapVisible) return undefined;
    const target = mapContainerRef.current;
    if (!target || !('IntersectionObserver' in window)) {
      setMapVisible(true);
      return undefined;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setMapVisible(true);
          observer.disconnect();
        }
      },
      { rootMargin: '350px' }
    );
    observer.observe(target);
    return () => observer.disconnect();
  }, [activeView, mapVisible]);

  const openReservation = (mode = 'table') => {
    setModalMode(mode);
    setModalOpen(true);
  };

  const openPage = (viewName, hashPath) => {
    if (window.location.hash !== hashPath) {
      window.history.pushState({ view: viewName }, '', hashPath);
    }
    setActiveView(viewName);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const returnHome = (targetChapter = null) => {
    if (window.location.hash) {
      window.history.pushState({ view: 'home' }, '', '#');
    }
    if (!targetChapter) {
      scrollStateRef.current.progress = 0;
      scrollStateRef.current.velocity = 0;
    }
    setActiveView('home');
    if (targetChapter) {
      setTimeout(() => {
        const el = document.getElementById(targetChapter);
        if (el) {
          if (lenisRef.current) {
            lenisRef.current.scrollTo(el, { offset: -64, duration: 1.1 });
          } else {
            el.scrollIntoView({ behavior: 'smooth' });
          }
        }
      }, 80);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const navigateToChapter = (id) => {
    if (activeView !== 'home') {
      returnHome(id);
      return;
    }
    const el = document.getElementById(id);
    if (!el) return;
    if (lenisRef.current) {
      window.dispatchEvent(new Event('wheel'));
      lenisRef.current.scrollTo(el, { offset: -64, duration: 1.15 });
    } else {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    const onPopState = () => setActiveView(getInitialView());
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  // Bidirectional lightweight IntersectionObserver activated on first scroll/wheel
  useEffect(() => {
    if (activeView !== 'home') return undefined;
    let io = null;
    const attachObserver = () => {
      if (io || !('IntersectionObserver' in window)) return;
      const targets = document.querySelectorAll('[data-bi-heading], [data-bi-card], [data-menu-row]');
      io = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            entry.target.setAttribute('data-visible', entry.isIntersecting ? 'true' : 'false');
          });
        },
        { threshold: 0.08, rootMargin: '0px 0px -4% 0px' }
      );
      targets.forEach((el) => io.observe(el));
    };

    window.addEventListener('scroll', attachObserver, { once: true, passive: true });
    window.addEventListener('wheel', attachObserver, { once: true, passive: true });
    window.addEventListener('touchstart', attachObserver, { once: true, passive: true });

    return () => {
      window.removeEventListener('scroll', attachObserver);
      window.removeEventListener('wheel', attachObserver);
      window.removeEventListener('touchstart', attachObserver);
      if (io) io.disconnect();
    };
  }, [activeView, activeCategory]);

  // Dynamically load Lenis + GSAP ScrollTrigger on first interaction or after idle
  useEffect(() => {
    if (activeView !== 'home') return undefined;

    let cancelled = false;
    let started = false;
    let cleanupFn = null;

    const bootMotion = async () => {
      if (started || cancelled) return;
      started = true;

      const [{ default: Lenis }, { default: gsap }, { ScrollTrigger }] = await Promise.all([
        import('lenis'),
        import('gsap'),
        import('gsap/ScrollTrigger'),
      ]);
      if (cancelled) return;

      gsap.registerPlugin(ScrollTrigger);

      const lenis = new Lenis({
        lerp: 0.09,
        smoothWheel: true,
        wheelMultiplier: 0.95,
        touchMultiplier: 1.35,
      });
      lenisRef.current = lenis;

      let idleTimer = null;
      let lenisRafId = 0;
      let lenisLoopActive = false;

      const stopLenisRaf = () => {
        if (lenisRafId) {
          cancelAnimationFrame(lenisRafId);
          lenisRafId = 0;
        }
        lenisLoopActive = false;
      };

      const stepLenis = (now) => {
        lenis.raf(now);
        if (lenis.isScrolling || Math.abs(lenis.velocity) > 0.02) {
          lenisRafId = requestAnimationFrame(stepLenis);
        } else {
          lenisLoopActive = false;
          lenisRafId = 0;
        }
      };

      const wakeLenis = () => {
        if (lenisLoopActive) return;
        lenisLoopActive = true;
        lenisRafId = requestAnimationFrame(stepLenis);
      };

      window.addEventListener('wheel', wakeLenis, { passive: true });
      window.addEventListener('touchmove', wakeLenis, { passive: true });
      window.addEventListener('scroll', wakeLenis, { passive: true });

      lenis.on('scroll', (e) => {
        ScrollTrigger.update();

        const maxScroll = Math.max(
          1,
          document.documentElement.scrollHeight - window.innerHeight
        );
        const norm = Math.max(0, Math.min(1, window.scrollY / maxScroll));
        const vel = e.velocity || 0;

        scrollStateRef.current.progress = norm;
        scrollStateRef.current.velocity = vel;

        if (Math.abs(vel) > 0.16) {
          const nextDir = vel > 0 ? 'down' : 'up';
          if (marqueeTrackRef.current) {
            marqueeTrackRef.current.style.animationDirection =
              vel > 0 ? 'normal' : 'reverse';
          }
          if (marqueeReverseTrackRef.current) {
            marqueeReverseTrackRef.current.style.animationDirection =
              vel > 0 ? 'reverse' : 'normal';
          }
          setScrollDirection((prev) => (prev === nextDir ? prev : nextDir));
          if (idleTimer) clearTimeout(idleTimer);
          idleTimer = setTimeout(() => {
            setScrollDirection('idle');
          }, 240);
        }
      });

      const chapterTriggers = CHAPTERS.map((ch, idx) =>
        ScrollTrigger.create({
          trigger: `#${ch.id}`,
          start: 'top 52%',
          end: idx === CHAPTERS.length - 1 ? 'max' : 'bottom 48%',
          onEnter: () => setActiveChapter(ch.id),
          onEnterBack: () => setActiveChapter(ch.id),
        })
      );

      const ctx = gsap.context(() => {
        gsap.fromTo(
          '[data-hero-stage]',
          { y: 0, scale: 1 },
          {
            y: -50,
            scale: 0.96,
            ease: 'none',
            scrollTrigger: {
              trigger: '#arrival',
              start: 'top top',
              end: 'bottom top',
              scrub: true,
            },
          }
        );

        gsap.utils.toArray('[data-signature-card]').forEach((card, index) => {
          const tiltOffset = index === 0 ? -5 : index === 2 ? 5 : 0;
          gsap.fromTo(
            card,
            { y: 50, rotateX: 9, rotateY: tiltOffset, scale: 0.95 },
            {
              y: -8,
              rotateX: -4,
              rotateY: -tiltOffset * 0.5,
              scale: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: card,
                start: 'top 95%',
                end: 'bottom 14%',
                scrub: 0.7,
              },
            }
          );
        });

        gsap.fromTo(
          '[data-lounge-frame]',
          { scale: 0.92, rotateX: 8, y: 36, borderRadius: '40px' },
          {
            scale: 1,
            rotateX: 0,
            y: 0,
            borderRadius: '24px',
            ease: 'none',
            scrollTrigger: {
              trigger: '[data-lounge-frame]',
              start: 'top 90%',
              end: 'center 52%',
              scrub: 0.75,
            },
          }
        );
      });

      cleanupFn = () => {
        if (idleTimer) clearTimeout(idleTimer);
        stopLenisRaf();
        window.removeEventListener('wheel', wakeLenis);
        window.removeEventListener('touchmove', wakeLenis);
        window.removeEventListener('scroll', wakeLenis);
        chapterTriggers.forEach((t) => t.kill());
        ctx.revert();
        lenis.destroy();
        lenisRef.current = null;
      };
    };

    window.addEventListener('wheel', bootMotion, { once: true, passive: true });
    window.addEventListener('touchstart', bootMotion, { once: true, passive: true });
    window.addEventListener('scroll', bootMotion, { once: true, passive: true });
    window.addEventListener('keydown', bootMotion, { once: true, passive: true });

    return () => {
      cancelled = true;
      window.removeEventListener('wheel', bootMotion);
      window.removeEventListener('touchstart', bootMotion);
      window.removeEventListener('scroll', bootMotion);
      window.removeEventListener('keydown', bootMotion);
      if (cleanupFn) cleanupFn();
    };
  }, [activeView]);

  const handleCardPointerMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const rx = ((e.clientY - rect.top) / rect.height - 0.5) * -8;
    const ry = ((e.clientX - rect.left) / rect.width - 0.5) * 8;
    card.style.setProperty('--hover-rx', `${rx.toFixed(2)}deg`);
    card.style.setProperty('--hover-ry', `${ry.toFixed(2)}deg`);
  };

  const handleCardPointerLeave = (e) => {
    const card = e.currentTarget;
    card.style.setProperty('--hover-rx', '0deg');
    card.style.setProperty('--hover-ry', '0deg');
  };

  const marqueePhrase =
    'LÁ DELICHÉ • RAJENDAR NAGAR • FIRE POT BURGER • ARTISANAL CHEESE FONDUE • CHOCOLATE FOUNTAIN BURGER • GHAZIABAD • ';

  return (
    <div className="relative min-h-screen bg-[#FFFBF5] text-[#1D1A18] overflow-x-clip">
      {/* Deferred WebGL 3D Culinary Stage (zero blocking during initial FCP/LCP) */}
      {stageReady && (
        <Suspense fallback={null}>
          <Scene3D scrollStateRef={scrollStateRef} onReady={() => setWebglPainted(true)} />
        </Suspense>
      )}

      {/* Lightweight vector cloche preview shown instantaneously before WebGL paints */}
      {activeView === 'home' && !webglPainted && (
        <div
          aria-hidden="true"
          className="fixed inset-0 z-0 pointer-events-none flex items-start lg:items-center justify-center lg:justify-end pt-16 lg:pt-0 lg:pr-14"
        >
          <svg
            viewBox="0 0 420 320"
            className="w-[260px] sm:w-[320px] lg:w-[440px] opacity-95"
          >
            <defs>
              <radialGradient id="previewSilver" cx="38%" cy="32%" r="65%">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="45%" stopColor="#EDE6DD" />
                <stop offset="100%" stopColor="#CBBFB1" />
              </radialGradient>
              <linearGradient id="previewGold" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#C7903E" />
                <stop offset="50%" stopColor="#F5D38E" />
                <stop offset="100%" stopColor="#C7903E" />
              </linearGradient>
            </defs>
            {/* Porcelain plate */}
            <ellipse cx="205" cy="236" rx="158" ry="44" fill="#FFFDF9" stroke="#E8DFD3" strokeWidth="2" />
            <ellipse cx="205" cy="236" rx="146" ry="38" fill="none" stroke="#DDA958" strokeWidth="1.5" />
            <ellipse cx="205" cy="236" rx="110" ry="26" fill="none" stroke="#DDA958" strokeWidth="1" opacity="0.7" />
            {/* Folded mint napkin & fork */}
            <polygon points="315,244 378,225 406,248 342,272" fill="#A7E3B8" opacity="0.9" />
            <line x1="336" y1="254" x2="388" y2="236" stroke="#E5E7EB" strokeWidth="5" strokeLinecap="round" />
            {/* Champagne silver cloche */}
            <path d="M90 226 C90 120 142 74 205 74 C268 74 320 120 320 226 Z" fill="url(#previewSilver)" />
            <ellipse cx="205" cy="226" rx="116" ry="18" fill="none" stroke="url(#previewGold)" strokeWidth="6" />
            <circle cx="205" cy="60" r="11" fill="url(#previewGold)" />
          </svg>
        </div>
      )}

      <Navbar
        activeChapter={activeChapter}
        scrollDirection={scrollDirection}
        activeView={activeView}
        onNavigate={navigateToChapter}
        onOpenReserve={() => openReservation('table')}
        onOpenGallery={() => openPage('gallery', '#/gallery')}
        onOpenPrivacy={() => openPage('privacy', '#/privacy')}
      />

      {activeView === 'privacy' && (
        <Suspense fallback={<div className="min-h-screen pt-32 text-center text-sm">Loading...</div>}>
          <PrivacyPolicyPage onBack={() => returnHome()} />
        </Suspense>
      )}

      {activeView === 'gallery' && (
        <Suspense fallback={<div className="min-h-screen pt-32 text-center text-sm">Loading...</div>}>
          <GalleryMediaPage
            onBack={() => returnHome()}
            onOpenReserve={() => openReservation('table')}
          />
        </Suspense>
      )}

      {activeView === 'home' && (
        <main className="relative z-10">
          {/* CHAPTER 01: ARRIVAL HERO */}
          <section
            id="arrival"
            className="perspective-stage relative min-h-[106svh] flex items-end lg:items-center pt-60 sm:pt-68 lg:pt-28 pb-24 px-4 sm:px-8"
          >
            <div
              data-hero-stage
              className="mx-auto w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 gap-10 items-center"
            >
              <div className="lg:col-span-7 space-y-6 rounded-3xl bg-white/94 p-6 sm:p-8 border border-[#FF6B2B]/15 shadow-[0_24px_60px_rgba(29,26,24,0.07)]">
                <div className="inline-flex items-center gap-2.5 rounded-full bg-[#DCFCE7] border border-[#38C172]/35 px-4 py-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#19874B] animate-pulse" />
                  <span className="font-mono-tech text-[11px] uppercase tracking-[0.2em] text-[#145E35] font-semibold">
                    Rajendar Nagar • Sahibabad • Ghaziabad
                  </span>
                </div>

                <h1 className="font-display text-4xl sm:text-6xl lg:text-[4.65rem] font-semibold leading-[0.98] tracking-tight text-[#1D1A18]">
                  Fresh Flavours,{' '}
                  <span className="italic font-normal text-vibrant-gradient">
                    Served with Joy.
                  </span>
                </h1>

                <p className="max-w-xl text-sm sm:text-base leading-relaxed text-[#463E38]">
                  Welcome to <strong className="text-[#1D1A18] font-semibold">Lá Deliché</strong> —
                  Rajendar Nagar&apos;s lively multi-cuisine cafe and dining lounge. Enjoy
                  tableside Fire Pot Burgers, bubbling cheese fondue, wood-fired pizzas, and
                  Belgian chocolate indulgences in a sunlit setting.
                </p>

                <div className="flex flex-wrap items-center gap-3.5 pt-1">
                  <button
                    type="button"
                    onClick={() => navigateToChapter('signatures')}
                    className="cursor-pointer inline-flex items-center gap-2 rounded-full bg-[#C2410C] px-6 sm:px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-white transition-all duration-200 hover:bg-[#1D1A18] hover:shadow-[0_12px_28px_rgba(216,75,16,0.3)]"
                  >
                    <span>Explore Signatures</span>
                    <ArrowDown className="h-4 w-4" />
                  </button>

                  <button
                    type="button"
                    onClick={() => openReservation('table')}
                    className="cursor-pointer inline-flex items-center gap-2 rounded-full border border-[#19874B]/40 bg-[#DCFCE7] px-6 sm:px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#145E35] transition-all duration-200 hover:bg-[#19874B] hover:text-white"
                  >
                    <span>Book a Table</span>
                  </button>
                </div>

                <div className="grid grid-cols-3 gap-3 sm:gap-4 max-w-lg pt-4 border-t border-[#1D1A18]/10">
                  <div>
                    <p className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#463E38]">
                      Daily Hours
                    </p>
                    <p className="text-xs sm:text-sm font-semibold text-[#1D1A18] mt-1">
                      11 AM - 11 PM
                    </p>
                  </div>
                  <div>
                    <p className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#463E38]">
                      Guest Rating
                    </p>
                    <p className="text-xs sm:text-sm font-semibold text-[#C9430C] mt-1 flex items-center gap-1">
                      <Star className="h-3.5 w-3.5 fill-[#D84B10] text-[#D84B10]" /> 4.4 / 5
                    </p>
                  </div>
                  <div>
                    <p className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#463E38]">
                      Avg for Two
                    </p>
                    <p className="text-xs sm:text-sm font-semibold text-[#145E35] mt-1">
                      INR 1,250
                    </p>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 hidden lg:block min-h-[420px]" />
            </div>
          </section>

          {/* BIDIRECTIONAL VELOCITY MARQUEE */}
          <section
            aria-label="Culinary Highlights Ticker"
            className="relative py-4 border-y border-[#D84B10]/20 bg-gradient-to-r from-[#D84B10] via-[#EA580C] to-[#19874B] text-white overflow-hidden"
          >
            <div className="flex whitespace-nowrap animate-marquee" ref={marqueeTrackRef}>
              <span className="font-display text-2xl sm:text-3xl tracking-wider text-white pr-4">
                {marqueePhrase}
                {marqueePhrase}
              </span>
            </div>
            <div
              className="flex whitespace-nowrap mt-1 animate-marquee-reverse"
              ref={marqueeReverseTrackRef}
            >
              <span className="font-mono-tech text-[11px] uppercase tracking-[0.32em] text-white/95 pr-4">
                NORTH INDIAN • ORIENTAL BOWLS • ARTISAN PASTA • WOOD-FIRED PIZZA • THICK SHAKES • PRIVATE SOIREES •{' '}
                NORTH INDIAN • ORIENTAL BOWLS • ARTISAN PASTA • WOOD-FIRED PIZZA • THICK SHAKES • PRIVATE SOIREES •{' '}
              </span>
            </div>
          </section>

          {/* CHAPTER 02: SIGNATURE TRIAD */}
          <section
            id="signatures"
            className="perspective-stage relative py-20 sm:py-28 px-4 sm:px-8"
          >
            <div className="mx-auto max-w-6xl">
              <div
                data-bi-heading
                className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 rounded-3xl bg-white/95 p-6 border border-[#FF6B2B]/15"
              >
                <div className="max-w-2xl">
                  <div className="flex items-center gap-2 font-mono-tech text-xs uppercase tracking-[0.22em] text-[#C9430C] font-semibold">
                    <Flame className="h-3.5 w-3.5" />
                    <span>House Signatures</span>
                  </div>
                  <h2 className="font-display text-4xl sm:text-5xl font-semibold text-[#1D1A18] mt-2 leading-[1.04]">
                    Three Rituals That Define{' '}
                    <span className="italic font-normal text-vibrant-gradient">Lá Deliché</span>
                  </h2>
                  <p className="mt-2.5 text-sm sm:text-base text-[#463E38] leading-relaxed">
                    Crafted for unforgettable tableside moments across Rajendar Nagar.
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => openPage('gallery', '#/gallery')}
                  className="cursor-pointer self-start md:self-auto inline-flex items-center gap-2 rounded-full bg-[#DCFCE7] border border-[#19874B]/30 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#145E35] transition hover:bg-[#19874B] hover:text-white"
                >
                  <Camera className="h-3.5 w-3.5" />
                  <span>Photos & Reels</span>
                </button>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-7 perspective-stage">
                {SIGNATURE_TRIAD.map((dish) => (
                  <article
                    key={dish.id}
                    data-signature-card
                    onPointerMove={handleCardPointerMove}
                    onPointerLeave={handleCardPointerLeave}
                    style={{
                      transform:
                        'perspective(1100px) rotateX(var(--hover-rx, 0deg)) rotateY(var(--hover-ry, 0deg))',
                    }}
                    className="group glass-panel-warm rounded-3xl overflow-hidden flex flex-col transition-shadow duration-300 hover:shadow-[0_24px_60px_rgba(216,75,16,0.14)]"
                  >
                    <div className="relative h-64 sm:h-72 w-full overflow-hidden">
                      <CulinaryVisual image={dish.image} title={dish.title} />
                      <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                        <span className="rounded-full bg-[#DCFCE7] px-3 py-1 font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#145E35] font-semibold shadow-sm">
                          {dish.tag}
                        </span>
                        <span className="rounded-full bg-[#C2410C] px-3 py-1 font-mono-tech text-[11px] font-semibold text-white shadow-sm">
                          {dish.price}
                        </span>
                      </div>
                    </div>

                    <div className="p-6 sm:p-7 flex-1 flex flex-col justify-between space-y-5">
                      <div>
                        <h3 className="font-display text-3xl font-semibold text-[#1D1A18]">
                          {dish.title}
                        </h3>
                        <p className="mt-1.5 text-sm text-[#463E38]">{dish.subtitle}</p>

                        <ul className="mt-5 space-y-2 border-t border-[#1D1A18]/10 pt-4">
                          {dish.notes.map((note) => (
                            <li
                              key={note}
                              className="flex items-start gap-2.5 text-xs text-[#463E38] leading-relaxed"
                            >
                              <Sparkles className="h-3.5 w-3.5 text-[#19874B] shrink-0 mt-0.5" />
                              <span>{note}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          setActiveCategory(dish.category);
                          navigateToChapter('menu');
                        }}
                        className="cursor-pointer inline-flex items-center justify-between rounded-full border border-[#D84B10]/30 bg-white px-4 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#1D1A18] transition group-hover:border-[#D84B10] group-hover:bg-[#C2410C] group-hover:text-white"
                      >
                        <span>Explore in {dish.category}</span>
                        <ArrowUpRight className="h-4 w-4" />
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            </div>
          </section>

          {/* CHAPTER 03: ATELIER MENU */}
          <section id="menu" className="relative py-20 sm:py-28 px-4 sm:px-8">
            <div className="mx-auto max-w-6xl">
              <div
                data-bi-heading
                className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 rounded-3xl bg-white/95 p-6 border border-[#38C172]/20"
              >
                <div className="max-w-xl">
                  <div className="flex items-center gap-2 font-mono-tech text-xs uppercase tracking-[0.22em] text-[#145E35] font-semibold">
                    <UtensilsCrossed className="h-3.5 w-3.5" />
                    <span>Curated Menu</span>
                  </div>
                  <h2 className="font-display text-4xl sm:text-5xl font-semibold text-[#1D1A18] mt-2 leading-[1.04]">
                    From Cafe Craft to{' '}
                    <span className="italic font-normal text-vibrant-gradient">
                      Evening Feasts
                    </span>
                  </h2>
                </div>

                <div className="flex flex-wrap gap-2">
                  {MENU_CATEGORIES.map((category) => {
                    const active = activeCategory === category;
                    return (
                      <button
                        key={category}
                        type="button"
                        onClick={() => setActiveCategory(category)}
                        className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wider transition-all duration-200 ${
                          active
                            ? 'bg-[#C2410C] text-white shadow-md'
                            : 'border border-[#1D1A18]/12 bg-white text-[#463E38] hover:text-[#1D1A18] hover:border-[#D84B10]/40'
                        }`}
                      >
                        {category}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
                {filteredMenu.map((item, idx) => (
                  <div
                    key={item.id}
                    data-menu-row
                    className="glass-panel rounded-2xl p-5 sm:p-6 flex flex-col justify-between gap-4 transition-all duration-200 hover:border-[#38C172]/50 hover:-translate-y-0.5"
                  >
                    <div className="flex items-start justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-2 flex-wrap">
                          <span className="font-mono-tech text-[10px] text-[#463E38]">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                          <span className="rounded-full bg-[#DCFCE7] px-2.5 py-0.5 font-mono-tech text-[10px] uppercase tracking-wider text-[#145E35] font-semibold">
                            {item.badge}
                          </span>
                          <span className="font-mono-tech text-[10px] uppercase tracking-wider text-[#463E38]">
                            {item.category}
                          </span>
                        </div>
                        <h3 className="font-display text-2xl sm:text-3xl font-semibold text-[#1D1A18] mt-2">
                          {item.name}
                        </h3>
                      </div>

                      <span className="font-mono-tech text-sm font-semibold text-[#C9430C] shrink-0 pt-1">
                        {item.price}
                      </span>
                    </div>

                    <p className="text-xs sm:text-sm text-[#463E38] leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* CHAPTER 04: THE LOUNGE & PRIVATE SOIREES */}
          <section
            id="lounge"
            className="perspective-stage relative py-20 sm:py-28 px-4 sm:px-8"
          >
            <div className="mx-auto max-w-6xl">
              <div
                data-lounge-frame
                className="glass-panel-warm overflow-hidden"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12">
                  <div className="lg:col-span-6 relative min-h-[320px] sm:min-h-[460px]">
                    <CulinaryVisual
                      image="./images/lounge-interior.jpg"
                      title="Lá Deliché Sunlit Lounge Interior"
                    />
                    <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                      <div className="glass-panel rounded-2xl px-4 py-3">
                        <p className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#C9430C] font-semibold">
                          Private Venue • Sahibabad
                        </p>
                        <p className="font-display text-2xl text-[#1D1A18] font-semibold">
                          Curated for 20 to 70 Guests
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="lg:col-span-6 p-6 sm:p-11 flex flex-col justify-between space-y-7">
                    <div data-bi-heading>
                      <p className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[#145E35] font-semibold">
                        Ambiance & Celebrations
                      </p>
                      <h2 className="font-display text-3xl sm:text-5xl font-semibold text-[#1D1A18] mt-2 leading-[1.06]">
                        Sunlit Cafe Charm by Day,{' '}
                        <span className="italic font-normal text-vibrant-gradient">
                          Vibrant Lounge by Night
                        </span>
                      </h2>
                      <p className="mt-3 text-sm sm:text-base text-[#463E38] leading-relaxed">
                        Designed around plush booths, greenery, warm pendant lighting, and
                        attentive hospitality. Ideal for fondue dates, birthdays, and kitty
                        gatherings in Rajendar Nagar.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
                      {LOUNGE_HIGHLIGHTS.map((hl) => (
                        <div
                          key={hl.label}
                          data-bi-card
                          className="rounded-2xl border border-[#38C172]/25 bg-white/95 p-4"
                        >
                          <p className="font-display text-2xl font-semibold text-[#C9430C]">
                            {hl.metric}
                          </p>
                          <p className="text-xs font-semibold text-[#1D1A18] mt-1">{hl.label}</p>
                          <p className="text-[11px] text-[#463E38] mt-1.5 leading-relaxed">
                            {hl.detail}
                          </p>
                        </div>
                      ))}
                    </div>

                    <div className="flex flex-wrap gap-3">
                      <button
                        type="button"
                        onClick={() => openReservation('event')}
                        className="cursor-pointer rounded-full bg-[#C2410C] px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-[#1D1A18]"
                      >
                        Inquire for Private Event
                      </button>
                      <button
                        type="button"
                        onClick={() => openPage('gallery', '#/gallery')}
                        className="cursor-pointer inline-flex items-center gap-2 rounded-full bg-[#DCFCE7] border border-[#19874B]/30 px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#145E35] transition hover:bg-[#19874B] hover:text-white"
                      >
                        <Camera className="h-3.5 w-3.5" />
                        <span>View Photos & Reels</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* CHAPTER 05: SEPARATE LOCATION & INTERACTIVE MAP */}
          <section id="visit" className="relative pt-16 pb-24 px-4 sm:px-8">
            <div className="mx-auto max-w-6xl space-y-8">
              <div
                data-bi-heading
                className="flex flex-col md:flex-row md:items-end justify-between gap-6 rounded-3xl bg-white/95 p-6 border border-[#FF6B2B]/15"
              >
                <div className="max-w-2xl">
                  <p className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[#C9430C] font-semibold">
                    Visit Us
                  </p>
                  <h2 className="font-display text-4xl sm:text-5xl font-semibold text-[#1D1A18] mt-2 leading-[1.04]">
                    Find Lá Deliché in{' '}
                    <span className="italic font-normal text-vibrant-gradient">
                      Rajendar Nagar
                    </span>
                  </h2>
                </div>

                <a
                  href={RESTAURANT_INFO.mapsExternalUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="self-start md:self-auto inline-flex items-center gap-2 rounded-full bg-[#C2410C] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-[#1D1A18]"
                >
                  <span>Open in Google Maps</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-7">
                {/* Separate Address & Hours Card */}
                <div
                  data-bi-card
                  className="lg:col-span-5 glass-panel-warm rounded-3xl p-6 sm:p-8 flex flex-col justify-between space-y-6"
                >
                  <div className="space-y-5">
                    <div className="flex items-start gap-3.5">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FFF3E6] text-[#C9430C]">
                        <MapPin className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#463E38]">
                          Restaurant Address
                        </p>
                        <p className="text-sm sm:text-base text-[#1D1A18] font-medium mt-1 leading-relaxed">
                          {RESTAURANT_INFO.address}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#DCFCE7] text-[#145E35]">
                        <TrainFront className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#463E38]">
                          Nearest Metro
                        </p>
                        <p className="text-sm sm:text-base text-[#1D1A18] mt-1">
                          {RESTAURANT_INFO.landmark}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-3.5">
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#FFF3E6] text-[#C9430C]">
                        <Clock className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#463E38]">
                          Hours & Cost
                        </p>
                        <p className="text-sm sm:text-base text-[#1D1A18] mt-1">
                          {RESTAURANT_INFO.hours} ({RESTAURANT_INFO.days}) •{' '}
                          {RESTAURANT_INFO.avgCost}
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-3 pt-4 border-t border-[#1D1A18]/10">
                    <button
                      type="button"
                      onClick={() => openReservation('table')}
                      className="cursor-pointer rounded-full bg-[#C2410C] px-6 py-3 text-xs font-semibold uppercase tracking-[0.18em] text-white transition hover:bg-[#1D1A18]"
                    >
                      Reserve Table
                    </button>
                    <button
                      type="button"
                      onClick={() => openPage('gallery', '#/gallery')}
                      className="cursor-pointer inline-flex items-center gap-1.5 rounded-full bg-[#DCFCE7] px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#145E35] transition hover:bg-[#19874B] hover:text-white"
                    >
                      <Camera className="h-3.5 w-3.5" />
                      <span>Gallery & Reels</span>
                    </button>
                  </div>
                </div>

                {/* Separate Interactive Map Card (loads iframe lazily when scrolled nearby) */}
                <div
                  ref={mapContainerRef}
                  data-bi-card
                  className="lg:col-span-7 glass-panel rounded-3xl overflow-hidden flex flex-col min-h-[380px]"
                >
                  <div className="px-6 py-4 border-b border-[#1D1A18]/10 flex items-center justify-between bg-white/85">
                    <div>
                      <p className="font-mono-tech text-[10px] uppercase tracking-[0.18em] text-[#145E35] font-semibold">
                        Interactive Map
                      </p>
                      <p className="text-sm font-semibold text-[#1D1A18]">
                        Naveen Park, Rajendar Nagar, Sahibabad
                      </p>
                    </div>
                    <a
                      href={RESTAURANT_INFO.mapsExternalUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#C9430C] hover:underline"
                    >
                      <span>Directions</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                  <div className="flex-1 min-h-[320px] bg-[#FFF3E6]">
                    {mapVisible ? (
                      <iframe
                        title="Lá Deliché Rajendar Nagar Ghaziabad Map"
                        src={RESTAURANT_INFO.mapsEmbedUrl}
                        className="w-full h-full min-h-[320px] border-0"
                        loading="lazy"
                        referrerPolicy="no-referrer-when-downgrade"
                        allowFullScreen
                      />
                    ) : (
                      <div className="w-full h-full min-h-[320px] flex items-center justify-center text-xs text-[#463E38]">
                        Loading interactive map...
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>
      )}

      <footer className="relative z-10 border-t border-[#FF6B2B]/15 bg-white/90 py-8 px-4 sm:px-8">
        <div className="mx-auto max-w-6xl flex flex-col md:flex-row items-center justify-between gap-4 text-xs text-[#463E38]">
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <span className="font-display text-xl font-semibold text-[#1D1A18]">
              Lá Deliché
            </span>
            <span>•</span>
            <span>Rajendar Nagar, Sahibabad, Ghaziabad</span>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => openPage('gallery', '#/gallery')}
              className="cursor-pointer inline-flex items-center gap-1.5 font-medium text-[#145E35] hover:text-[#C9430C] transition"
            >
              <Camera className="h-3.5 w-3.5" />
              <span>Gallery & Reels</span>
            </button>
            <span>•</span>
            <button
              type="button"
              onClick={() => openPage('privacy', '#/privacy')}
              className="cursor-pointer inline-flex items-center gap-1.5 font-medium text-[#1D1A18] hover:text-[#C9430C] transition"
            >
              <ShieldCheck className="h-3.5 w-3.5 text-[#19874B]" />
              <span>Privacy Policy & Security</span>
            </button>
            <span>•</span>
            <button
              type="button"
              onClick={() => openReservation('table')}
              className="cursor-pointer font-semibold text-[#C9430C] hover:underline"
            >
              Reservations
            </button>
          </div>
        </div>
      </footer>

      {modalOpen && (
        <Suspense fallback={null}>
          <ReservationModal
            key={`${modalMode}-${modalOpen ? 'open' : 'closed'}`}
            isOpen={modalOpen}
            onClose={() => setModalOpen(false)}
            initialMode={modalMode}
            onOpenPrivacy={() => openPage('privacy', '#/privacy')}
          />
        </Suspense>
      )}
    </div>
  );
}

import { useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  Camera,
  ExternalLink,
  Film,
  Play,
  X,
} from 'lucide-react';
import {
  GALLERY_PHOTOS,
  PUBLIC_MEDIA_LINKS,
  VIDEO_REELS,
} from '../data/laDelicheData';

/**
 * Separate dedicated Gallery, Photos & Videos/Reels page.
 * Combines high-res dish/lounge photography (with lightbox) and the verified
 * public photo & video reel index from the Lá Deliché media directory.
 */
export default function GalleryMediaPage({ onBack, onOpenReserve }) {
  const [filter, setFilter] = useState('All');
  const [lightboxPhoto, setLightboxPhoto] = useState(null);

  const visiblePhotos =
    filter === 'All'
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((p) => p.category === filter);

  return (
    <section className="relative z-10 min-h-screen pt-28 pb-20 px-4 sm:px-8">
      <div className="mx-auto max-w-6xl space-y-12">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBack}
            className="cursor-pointer inline-flex items-center gap-2 rounded-full border border-[#FF6B2B]/25 bg-white/90 px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-[#1D1A18] transition hover:border-[#FF6B2B] hover:text-[#FF6B2B]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Home</span>
          </button>

          <button
            type="button"
            onClick={onOpenReserve}
            className="cursor-pointer rounded-full bg-[#C2410C] px-5 py-2.5 text-xs font-semibold uppercase tracking-wider text-white transition hover:bg-[#e4571c]"
          >
            Book a Table
          </button>
        </div>

        <div className="glass-panel-warm rounded-3xl p-7 sm:p-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
            <div>
              <div className="inline-flex items-center gap-2 font-mono-tech text-xs uppercase tracking-[0.22em] text-[#22B567] font-semibold">
                <Camera className="h-4 w-4" />
                <span>Media Showcase</span>
              </div>
              <h1 className="font-display text-4xl sm:text-6xl font-semibold text-[#1D1A18] mt-2">
                Photos, Plating &{' '}
                <span className="italic font-normal text-vibrant-gradient">Video Reels</span>
              </h1>
              <p className="text-sm sm:text-base text-[#524A44] mt-2 max-w-2xl">
                Explore signature dishes, cafe ambiance, and verified community photo galleries
                and reels from Lá Deliché in Rajendar Nagar, Sahibabad.
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {['All', 'Dishes', 'Ambiance'].map((tab) => (
                <button
                  key={tab}
                  type="button"
                  onClick={() => setFilter(tab)}
                  className={`cursor-pointer rounded-full px-4 py-2 text-xs font-semibold uppercase tracking-wider transition ${
                    filter === tab
                      ? 'bg-[#C2410C] text-white shadow-sm'
                      : 'border border-[#1D1A18]/12 bg-white text-[#524A44] hover:text-[#1D1A18]'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {/* Photo Grid */}
          <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
            {visiblePhotos.map((photo) => (
              <button
                key={photo.id}
                type="button"
                onClick={() => setLightboxPhoto(photo)}
                className="group cursor-pointer text-left rounded-3xl overflow-hidden border border-[#1D1A18]/10 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(255,107,43,0.14)]"
              >
                <div className="relative h-64 sm:h-72 overflow-hidden bg-[#FFF3E6]">
                  <img
                    src={photo.src}
                    alt={photo.title}
                    width={960}
                    height={720}
                    decoding="async"
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <span className="absolute top-4 left-4 rounded-full bg-white/92 px-3 py-1 font-mono-tech text-[10px] uppercase tracking-wider text-[#FF6B2B] font-semibold">
                    {photo.category}
                  </span>
                </div>
                <div className="p-5">
                  <h2 className="font-display text-2xl font-semibold text-[#1D1A18]">
                    {photo.title}
                  </h2>
                  <p className="text-xs sm:text-sm text-[#524A44] mt-1">{photo.caption}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Videos & Reels Section */}
        <div className="glass-panel rounded-3xl p-7 sm:p-10 space-y-6">
          <div className="flex items-center gap-2 font-mono-tech text-xs uppercase tracking-[0.22em] text-[#FF6B2B] font-semibold">
            <Film className="h-4 w-4" />
            <span>Videos & Social Reels</span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#1D1A18]">
            Watch Lá Deliché in Motion
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {VIDEO_REELS.map((reel) => (
              <a
                key={reel.id}
                href={reel.url}
                target="_blank"
                rel="noreferrer"
                className="group rounded-2xl border border-[#38C172]/25 bg-gradient-to-br from-white to-[#F0FDF4] p-6 flex flex-col justify-between gap-5 transition hover:-translate-y-1 hover:border-[#FF6B2B]/50 hover:shadow-md"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-[#C2410C] text-white shadow-sm transition-transform group-hover:scale-110">
                    <Play className="h-4 w-4 fill-white ml-0.5" />
                  </span>
                  <span className="rounded-full bg-[#DCFCE7] px-3 py-1 font-mono-tech text-[10px] uppercase tracking-wider text-[#1B7A43] font-semibold">
                    {reel.platform}
                  </span>
                </div>

                <div>
                  <p className="font-mono-tech text-[11px] text-[#FF6B2B] font-medium">
                    {reel.creator}
                  </p>
                  <h3 className="font-display text-2xl font-semibold text-[#1D1A18] mt-1">
                    {reel.title}
                  </h3>
                  <p className="text-xs text-[#524A44] mt-2 leading-relaxed">
                    {reel.description}
                  </p>
                </div>

                <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#1D1A18] group-hover:text-[#FF6B2B]">
                  <span>Watch Reel</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* External Verified Photo Galleries */}
        <div className="glass-panel rounded-3xl p-7 sm:p-10 space-y-6">
          <div>
            <p className="font-mono-tech text-xs uppercase tracking-[0.22em] text-[#22B567] font-semibold">
              Public Photo Archives
            </p>
            <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#1D1A18] mt-1">
              Customer Galleries & Menu Albums
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {PUBLIC_MEDIA_LINKS.map((item) => (
              <a
                key={item.platform}
                href={item.url}
                target="_blank"
                rel="noreferrer"
                className="group rounded-2xl border border-[#1D1A18]/10 bg-white p-5 flex flex-col justify-between gap-4 transition hover:-translate-y-1 hover:border-[#FF6B2B]/50"
              >
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-[#FFF3E6] px-2.5 py-1 font-mono-tech text-[10px] font-semibold text-[#FF6B2B]">
                    {item.count}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-[#524A44] group-hover:text-[#FF6B2B]" />
                </div>
                <div>
                  <h3 className="font-display text-2xl font-semibold text-[#1D1A18]">
                    {item.platform}
                  </h3>
                  <p className="text-xs text-[#524A44] mt-1">{item.note}</p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#1D1A18]/75 backdrop-blur-md p-4"
          onClick={() => setLightboxPhoto(null)}
        >
          <div
            className="relative max-w-3xl w-full rounded-3xl bg-white overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setLightboxPhoto(null)}
              aria-label="Close image preview"
              className="cursor-pointer absolute right-4 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-white/90 text-[#1D1A18] shadow hover:bg-[#C2410C] hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
            <img
              src={lightboxPhoto.src}
              alt={lightboxPhoto.title}
              className="w-full max-h-[70vh] object-cover"
            />
            <div className="p-6">
              <h3 className="font-display text-3xl font-semibold text-[#1D1A18]">
                {lightboxPhoto.title}
              </h3>
              <p className="text-sm text-[#524A44] mt-1">{lightboxPhoto.caption}</p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

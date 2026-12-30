import React, { useEffect, useState } from 'react';
import { X, ChevronLeft, ChevronRight, Expand } from 'lucide-react';
import { GALLERY_ITEMS, GalleryItem, RESTAURANT } from '../data/restaurant';
import { OwnerPhotoFrame } from '../components/StarRating';

interface GalleryOwnerPageProps {
  ownerPhoto: string | null;
  onUploadOwnerPhoto: (dataUrl: string) => void;
  onClearOwnerPhoto: () => void;
}

type GalleryFilter = 'All' | GalleryItem['category'];

const GALLERY_FILTERS: GalleryFilter[] = ['All', 'Breakfast', 'Thalis & Mains', 'Coffee & Snacks'];

export function GalleryOwnerPage({
  ownerPhoto,
  onUploadOwnerPhoto,
  onClearOwnerPhoto,
}: GalleryOwnerPageProps) {
  const [filter, setFilter] = useState<GalleryFilter>('All');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const visibleItems =
    filter === 'All'
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter((item) => item.category === filter);

  const closeLightbox = () => setLightboxIndex(null);

  const goPrev = () => {
    setLightboxIndex((curr) => {
      if (curr === null) return null;
      return (curr - 1 + visibleItems.length) % visibleItems.length;
    });
  };

  const goNext = () => {
    setLightboxIndex((curr) => {
      if (curr === null) return null;
      return (curr + 1) % visibleItems.length;
    });
  };

  useEffect(() => {
    if (lightboxIndex === null) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeLightbox();
      if (e.key === 'ArrowLeft') goPrev();
      if (e.key === 'ArrowRight') goNext();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [lightboxIndex, visibleItems.length]);

  const activePhoto = lightboxIndex !== null ? visibleItems[lightboxIndex] : null;

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      {/* Page Title */}
      <div>
        <p className="text-xs font-semibold text-[#8F6008] dark:text-[#E8AF38]">
          People &amp; Plates
        </p>
        <h1 className="mt-1.5 font-display text-4xl font-semibold tracking-tight text-[#1D231E] sm:text-5xl dark:text-[#F4EFE6]">
          Gallery &amp; Owner
        </h1>
        <p className="mt-3 max-w-2xl text-base text-[#545E55] dark:text-[#B2BBB3]">
          A closer look at the kitchen, daily plates, and the hospitality behind Mohini Udupi Pure
          Veg Restaurant in Verna, Goa.
        </p>
      </div>

      {/* Dedicated Owner Story Section */}
      <section className="mt-10 grid items-stretch gap-8 rounded-2xl border border-[#E2D9C5] bg-[#F2ECE0]/60 p-6 sm:p-8 lg:grid-cols-12 lg:gap-10 dark:border-[#2C352D] dark:bg-[#1A201B]">
        <div className="lg:col-span-5">
          <OwnerPhotoFrame
            photoUrl={ownerPhoto}
            onUpload={onUploadOwnerPhoto}
            onClear={onClearOwnerPhoto}
            aspectClass="aspect-[4/5] sm:aspect-[4/3] lg:h-full lg:aspect-auto min-h-[320px]"
          />
        </div>

        <div className="flex flex-col justify-center lg:col-span-7">
          <p className="text-xs font-semibold text-[#8F6008] dark:text-[#E8AF38]">
            Our Host &amp; Philosophy
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#1D231E] dark:text-[#F4EFE6]">
            Simple, honest vegetarian food cooked fresh every morning
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#545E55] dark:text-[#B2BBB3]">
            Built around the everyday Udupi tiffin tradition, Mohini Udupi Pure Veg Restaurant
            opens its doors in Pirni, Nagve at 6:30 AM sharp. We believe good vegetarian dining
            should feel unhurried, clean, and reasonably priced — whether it is a solo morning
            coffee before work or a relaxed family dinner on Sunday night.
          </p>
          <p className="mt-4 text-base leading-relaxed text-[#545E55] dark:text-[#B2BBB3]">
            Our batter is ground and naturally fermented in-house, chutneys are blended fresh with
            grated coconut and curry leaves, and every order leaves the kitchen strictly
            vegetarian. Thank you to our neighbors and regular guests across Verna, Nagve, and
            South Goa for being part of our table.
          </p>

          <dl className="mt-7 grid grid-cols-2 gap-4 border-t border-[#E2D9C5] pt-6 sm:grid-cols-3 dark:border-[#2C352D]">
            <div>
              <dt className="text-xs text-[#545E55] dark:text-[#B2BBB3]">Daily Hours</dt>
              <dd className="mt-1 font-display text-base font-semibold tabular-nums text-[#1D231E] dark:text-[#F4EFE6]">
                6:30 AM – 10:30 PM
              </dd>
            </div>
            <div>
              <dt className="text-xs text-[#545E55] dark:text-[#B2BBB3]">Kitchen</dt>
              <dd className="mt-1 font-display text-base font-semibold text-[#1D231E] dark:text-[#F4EFE6]">
                100% Pure Veg
              </dd>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <dt className="text-xs text-[#545E55] dark:text-[#B2BBB3]">Phone</dt>
              <dd className="mt-1">
                <a
                  href={`tel:${RESTAURANT.phoneTel}`}
                  className="font-display text-base font-semibold tabular-nums text-[#1E5631] hover:underline dark:text-[#E8AF38]"
                >
                  {RESTAURANT.phoneDisplay}
                </a>
              </dd>
            </div>
          </dl>
        </div>
      </section>

      {/* Lightbox Photo Gallery */}
      <section className="mt-16">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold text-[#8F6008] dark:text-[#E8AF38]">
              Kitchen &amp; Table
            </p>
            <h2 className="mt-1 font-display text-3xl font-semibold tracking-tight text-[#1D231E] dark:text-[#F4EFE6]">
              Photo Gallery
            </h2>
          </div>

          <div
            role="tablist"
            aria-label="Filter gallery photographs"
            className="flex flex-wrap gap-1.5 rounded-xl bg-[#F2ECE0] p-1 dark:bg-[#1A201B]"
          >
            {GALLERY_FILTERS.map((tab) => {
              const isActive = filter === tab;
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => {
                    setFilter(tab);
                    setLightboxIndex(null);
                  }}
                  className={`min-h-[38px] rounded-lg px-3 py-1.5 text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive
                      ? 'bg-[#1E5631] text-[#FAF6EE] dark:bg-[#E8AF38] dark:text-[#121613]'
                      : 'text-[#4B554C] hover:text-[#1D231E] dark:text-[#B2BBB3] dark:hover:text-[#F4EFE6]'
                  }`}
                >
                  {tab}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {visibleItems.map((item, idx) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setLightboxIndex(idx)}
              className="group overflow-hidden rounded-xl border border-[#E2D9C5] bg-white text-left hover:-translate-y-0.5 hover:shadow-md dark:border-[#2C352D] dark:bg-[#1A201B] cursor-pointer"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#EFE8D8] dark:bg-[#222923]">
                <img
                  src={item.image}
                  alt={item.title}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
                <span
                  aria-hidden="true"
                  className="absolute right-3 bottom-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#121613]/70 text-[#FAF6EE] opacity-0 group-hover:opacity-100"
                >
                  <Expand className="h-4 w-4" />
                </span>
              </div>
              <div className="p-4">
                <p className="text-xs text-[#8F6008] dark:text-[#E8AF38]">{item.category}</p>
                <h3 className="mt-1 font-display text-lg font-semibold text-[#1D231E] dark:text-[#F4EFE6]">
                  {item.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#545E55] dark:text-[#B2BBB3]">
                  {item.caption}
                </p>
              </div>
            </button>
          ))}
        </div>
      </section>

      {/* Lightbox Modal */}
      {activePhoto && lightboxIndex !== null && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          onClick={closeLightbox}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0C100D]/92 p-4 backdrop-blur-sm"
        >
          <button
            type="button"
            onClick={closeLightbox}
            aria-label="Close photo viewer"
            className="absolute top-4 right-4 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#FAF6EE]/25 bg-[#121613]/80 text-[#FAF6EE] hover:bg-[#1E5631] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>

          {visibleItems.length > 1 && (
            <>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  goPrev();
                }}
                aria-label="Previous photo"
                className="absolute left-3 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#FAF6EE]/25 bg-[#121613]/80 text-[#FAF6EE] hover:bg-[#1E5631] sm:left-6 cursor-pointer"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  goNext();
                }}
                aria-label="Next photo"
                className="absolute right-3 inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#FAF6EE]/25 bg-[#121613]/80 text-[#FAF6EE] hover:bg-[#1E5631] sm:right-6 cursor-pointer"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </>
          )}

          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl overflow-hidden rounded-xl border border-[#FAF6EE]/15 bg-[#161B17]"
          >
            <div className="relative aspect-[4/3] max-h-[72vh] w-full bg-[#0C100D]">
              <img
                src={activePhoto.image}
                alt={activePhoto.title}
                referrerPolicy="no-referrer"
                className="h-full w-full object-contain"
              />
            </div>
            <div className="flex flex-col gap-2 px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <p className="text-xs text-[#E8AF38]">
                  {activePhoto.category} · {lightboxIndex + 1} / {visibleItems.length}
                </p>
                <h3 className="mt-0.5 font-display text-xl font-semibold text-[#FAF6EE]">
                  {activePhoto.title}
                </h3>
                <p className="mt-0.5 text-sm text-[#B2BBB3]">{activePhoto.caption}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

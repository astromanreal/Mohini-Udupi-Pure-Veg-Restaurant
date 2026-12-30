import React from 'react';
import { ArrowRight, Phone, MessageCircle, Clock, MapPin } from 'lucide-react';
import {
  PageId,
  MenuItem,
  IMAGES,
  RESTAURANT,
  CUSTOMER_REVIEWS,
  getWhatsAppUrl,
} from '../data/restaurant';
import { FoodImage, PureVegMark } from '../components/PureVegMark';
import { StarRating, OwnerPhotoFrame } from '../components/StarRating';

interface HomePageProps {
  menuItems: MenuItem[];
  onNavigate: (page: PageId, category?: string) => void;
  ownerPhoto: string | null;
  onUploadOwnerPhoto: (dataUrl: string) => void;
  onClearOwnerPhoto: () => void;
}

export function HomePage({
  menuItems,
  onNavigate,
  ownerPhoto,
  onUploadOwnerPhoto,
  onClearOwnerPhoto,
}: HomePageProps) {
  const featuredItems = menuItems.filter((item) => item.featured).slice(0, 6);
  const sampleReviews = CUSTOMER_REVIEWS.slice(0, 3);

  return (
    <div>
      {/* Hero Banner */}
      <section className="relative overflow-hidden bg-[#121613]">
        <div className="relative min-h-[500px] lg:min-h-[580px] flex items-end">
          <img
            src={IMAGES.hero}
            alt="Authentic South Indian Udupi pure vegetarian feast on a fresh banana leaf with masala dosa, idli, medu vada, sambar, chutneys, and brass filter coffee"
            referrerPolicy="no-referrer"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
          {/* Measured dark scrim for guaranteed WCAG AA contrast */}
          <div
            className="absolute inset-0 bg-gradient-to-t from-[#0C100D]/92 via-[#0C100D]/55 to-[#0C100D]/25"
            aria-hidden="true"
          />

          <div className="relative z-10 mx-auto w-full max-w-6xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-wide text-[#E8AF38]">
                Pirni, Nagve · Verna, Goa · 100% Pure Vegetarian
              </p>
              <h1 className="mt-3 font-display text-[clamp(2.25rem,4.5vw,3.75rem)] font-semibold leading-[1.08] tracking-tight text-[#FAF6EE]">
                Mohini Udupi Pure Veg Restaurant
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#E7E1D4] sm:text-lg">
                {RESTAURANT.tagline}
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('menu')}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-lg bg-[#E8AF38] px-6 py-3 text-sm font-semibold text-[#121613] hover:bg-[#F2C15A] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Explore Full Menu
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
                <a
                  href={`tel:${RESTAURANT.phoneTel}`}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-lg border border-[#FAF6EE]/35 bg-[#121613]/45 px-5 py-3 text-sm font-medium text-[#FAF6EE] backdrop-blur-sm hover:bg-[#121613]/75 whitespace-nowrap shrink-0"
                >
                  <Phone className="h-4 w-4 text-[#E8AF38]" aria-hidden="true" />
                  {RESTAURANT.phoneDisplay}
                </a>
                <a
                  href={getWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-lg border border-[#FAF6EE]/35 bg-[#1E5631]/75 px-5 py-3 text-sm font-medium text-[#FAF6EE] backdrop-blur-sm hover:bg-[#1E5631] whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  WhatsApp
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Highlights Strip (full-width 4-column bar directly below hero) */}
      <section
        aria-label="Restaurant Highlights"
        className="border-b border-[#E2D9C5] bg-[#F2ECE0] dark:border-[#2C352D] dark:bg-[#1A201B]"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 divide-y divide-[#E2D9C5] sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x dark:divide-[#2C352D]">
            <div className="py-6 lg:pr-6">
              <div className="flex items-center gap-2 text-xs font-medium text-[#545E55] dark:text-[#B2BBB3]">
                <Clock className="h-3.5 w-3.5 text-[#1E5631] dark:text-[#E8AF38]" aria-hidden="true" />
                <span>Open Daily</span>
              </div>
              <p className="mt-1.5 font-display text-lg font-semibold tabular-nums text-[#1D231E] dark:text-[#F4EFE6]">
                {RESTAURANT.hoursShort}
              </p>
              <p className="mt-0.5 text-xs text-[#545E55] dark:text-[#B2BBB3]">
                Monday to Sunday
              </p>
            </div>

            <div className="py-6 sm:pl-6 lg:px-6">
              <div className="flex items-center gap-2 text-xs font-medium text-[#545E55] dark:text-[#B2BBB3]">
                <PureVegMark size={13} />
                <span>Kitchen Standard</span>
              </div>
              <p className="mt-1.5 font-display text-lg font-semibold text-[#1D231E] dark:text-[#F4EFE6]">
                100% Pure Veg
              </p>
              <p className="mt-0.5 text-xs text-[#545E55] dark:text-[#B2BBB3]">
                South &amp; North Indian classics
              </p>
            </div>

            <div className="py-6 lg:px-6">
              <div className="flex items-center gap-2 text-xs font-medium text-[#545E55] dark:text-[#B2BBB3]">
                <span>Google Rating</span>
              </div>
              <div className="mt-1.5 flex items-center gap-2">
                <span className="font-display text-lg font-semibold tabular-nums text-[#1D231E] dark:text-[#F4EFE6]">
                  {RESTAURANT.rating.toFixed(1)} / 5
                </span>
                <StarRating rating={RESTAURANT.rating} size={14} />
              </div>
              <p className="mt-0.5 text-xs tabular-nums text-[#545E55] dark:text-[#B2BBB3]">
                Based on {RESTAURANT.reviewCount} reviews
              </p>
            </div>

            <div className="py-6 sm:pl-6 lg:pl-6">
              <div className="flex items-center gap-2 text-xs font-medium text-[#545E55] dark:text-[#B2BBB3]">
                <MapPin className="h-3.5 w-3.5 text-[#1E5631] dark:text-[#E8AF38]" aria-hidden="true" />
                <span>Location</span>
              </div>
              <p className="mt-1.5 font-display text-lg font-semibold text-[#1D231E] dark:text-[#F4EFE6]">
                Pirni, Nagve
              </p>
              <p className="mt-0.5 text-xs text-[#545E55] dark:text-[#B2BBB3]">
                Verna, Goa 403722
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Menu Grid */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold text-[#8F6008] dark:text-[#E8AF38]">
              From the Kitchen
            </p>
            <h2 className="mt-1.5 font-display text-3xl font-semibold tracking-tight text-[#1D231E] sm:text-4xl dark:text-[#F4EFE6]">
              Signature Udupi Dishes
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('menu')}
            className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[#1E5631] hover:text-[#164225] dark:text-[#E8AF38] dark:hover:text-[#F2C15A] whitespace-nowrap shrink-0 cursor-pointer"
          >
            View complete menu &amp; prices
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {featuredItems.map((item) => (
            <article
              key={item.id}
              className="group flex flex-col overflow-hidden rounded-xl border border-[#E2D9C5] bg-white hover:-translate-y-0.5 hover:shadow-md dark:border-[#2C352D] dark:bg-[#1A201B]"
            >
              <FoodImage
                src={item.image}
                alt={item.name}
                title={item.name}
                subtitle={item.category}
                aspectClass="aspect-[4/3]"
              />
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center gap-2 text-xs text-[#545E55] dark:text-[#B2BBB3]">
                  <PureVegMark size={13} />
                  <span>{item.category}</span>
                </div>
                <div className="mt-2.5 flex items-baseline justify-between gap-3">
                  <h3 className="font-display text-lg font-semibold text-[#1D231E] dark:text-[#F4EFE6]">
                    {item.name}
                  </h3>
                  <span className="text-base font-semibold tabular-nums text-[#1E5631] dark:text-[#E8AF38] shrink-0">
                    ₹{item.price}
                  </span>
                </div>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-[#545E55] dark:text-[#B2BBB3]">
                  {item.description}
                </p>
                <div className="mt-4 flex items-center justify-between border-t border-[#E2D9C5]/70 pt-3 text-xs text-[#545E55] dark:border-[#2C352D] dark:text-[#B2BBB3]">
                  <span>{item.servingNote}</span>
                  <button
                    type="button"
                    onClick={() => onNavigate('menu', item.category)}
                    className="font-medium text-[#1E5631] hover:underline dark:text-[#E8AF38] cursor-pointer"
                  >
                    See category
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Owner Welcome Card */}
      <section className="border-y border-[#E2D9C5] bg-[#F2ECE0]/70 py-16 dark:border-[#2C352D] dark:bg-[#171C18] lg:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-5">
              <OwnerPhotoFrame
                photoUrl={ownerPhoto}
                onUpload={onUploadOwnerPhoto}
                onClear={onClearOwnerPhoto}
                aspectClass="aspect-[4/3] lg:h-full lg:aspect-auto min-h-[300px]"
                compact
              />
            </div>

            <div className="flex flex-col justify-center lg:col-span-7">
              <p className="text-xs font-semibold text-[#8F6008] dark:text-[#E8AF38]">
                A Warm Welcome
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#1D231E] sm:text-4xl dark:text-[#F4EFE6]">
                Home-style Udupi cooking served with warmth every day
              </h2>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-[#545E55] dark:text-[#B2BBB3]">
                Welcome to Mohini Udupi Pure Veg Restaurant in Pirni, Nagve. Whether you stop by
                at 6:30 AM for steaming idlis and frothy filter coffee, drop in for a midday
                South Indian thali, or visit with family for evening chats and North Indian
                vegetarian curries, our kitchen prepares every meal fresh in a strictly vegetarian
                setting.
              </p>
              <p className="mt-3 text-sm font-medium text-[#1D231E] dark:text-[#F4EFE6]">
                — The Mohini Udupi Family, Verna, Goa
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => onNavigate('gallery')}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#1E5631] px-5 py-2.5 text-sm font-semibold text-[#FAF6EE] hover:bg-[#164225] dark:bg-[#2E7D47] dark:hover:bg-[#389455] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Read Our Story &amp; Gallery
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('contact')}
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-lg border border-[#D4CAB2] bg-[#FAF6EE] px-5 py-2.5 text-sm font-semibold text-[#1D231E] hover:border-[#1E5631] dark:border-[#3A433C] dark:bg-[#121613] dark:text-[#F4EFE6] dark:hover:border-[#E8AF38] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Reserve a Table
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Customer Reviews Strip */}
      <section className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:px-8 lg:py-20">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-xs font-semibold text-[#8F6008] dark:text-[#E8AF38]">
              Guest Voices
            </p>
            <h2 className="mt-1.5 font-display text-3xl font-semibold tracking-tight text-[#1D231E] sm:text-4xl dark:text-[#F4EFE6]">
              Rated {RESTAURANT.rating.toFixed(1)} out of 5 on Google
            </h2>
            <div className="mt-2 flex items-center gap-2.5 text-sm text-[#545E55] dark:text-[#B2BBB3]">
              <StarRating rating={RESTAURANT.rating} size={16} />
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">Sample impressions based on {RESTAURANT.reviewCount} reviews</span>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onNavigate('about')}
            className="inline-flex min-h-[40px] items-center gap-1.5 text-sm font-semibold text-[#1E5631] hover:text-[#164225] dark:text-[#E8AF38] dark:hover:text-[#F2C15A] whitespace-nowrap shrink-0 cursor-pointer"
          >
            All reviews &amp; Google link
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
          {sampleReviews.map((review) => (
            <article
              key={review.id}
              className="flex flex-col justify-between rounded-xl border border-[#E2D9C5] bg-white p-6 dark:border-[#2C352D] dark:bg-[#1A201B]"
            >
              <div>
                <StarRating rating={review.rating} size={15} />
                <p className="mt-4 text-sm leading-relaxed text-[#1D231E] dark:text-[#E5E0D5]">
                  “{review.comment}”
                </p>
              </div>
              <div className="mt-5 flex items-center gap-2 border-t border-[#E2D9C5]/70 pt-3.5 text-xs text-[#545E55] dark:border-[#2C352D] dark:text-[#B2BBB3]">
                <span className="font-semibold text-[#1D231E] dark:text-[#F4EFE6]">
                  {review.author}
                </span>
                <span aria-hidden="true">·</span>
                <span>{review.localContext}</span>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
}

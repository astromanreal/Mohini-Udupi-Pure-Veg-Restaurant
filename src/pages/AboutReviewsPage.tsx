import React from 'react';
import { ExternalLink, UtensilsCrossed, Clock, Sparkles, Leaf } from 'lucide-react';
import {
  CUSTOMER_REVIEWS,
  IMAGES,
  RATING_BREAKDOWN,
  RESTAURANT,
} from '../data/restaurant';
import { StarRating } from '../components/StarRating';
import { FoodImage } from '../components/PureVegMark';

const PRINCIPLES = [
  {
    icon: Leaf,
    title: '01. Strictly Pure Vegetarian',
    body: 'Dedicated vegetarian kitchen from prep counters to tawa griddles, offering South Indian Udupi staples alongside comforting North Indian curries.',
  },
  {
    icon: Clock,
    title: '02. Open Early to Late',
    body: 'Serving Monday to Sunday from 6:30 AM to 10:30 PM — timed for early commuters, office lunches, evening coffee breaks, and family dinners.',
  },
  {
    icon: UtensilsCrossed,
    title: '03. Fresh Batters & Chutneys',
    body: 'Idli and dosa batters are prepared in small batches for balanced fermentation, paired with freshly grated coconut chutney and simmering sambar.',
  },
  {
    icon: Sparkles,
    title: '04. Everyday Hospitality',
    body: 'Straightforward portions, honest rupee pricing, and warm neighborhood service for Pirni, Nagve, Verna, and passing travelers.',
  },
];

export function AboutReviewsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
      {/* Intro Split */}
      <section className="grid items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
        <div className="flex flex-col justify-center lg:col-span-6">
          <p className="text-xs font-semibold text-[#8F6008] dark:text-[#E8AF38]">
            Our Story &amp; Community
          </p>
          <h1 className="mt-2 font-display text-4xl font-semibold tracking-tight text-[#1D231E] sm:text-5xl dark:text-[#F4EFE6]">
            About Mohini Udupi
          </h1>
          <p className="mt-5 text-base leading-relaxed text-[#545E55] dark:text-[#B2BBB3]">
            Located in Pirni, Nagve, Verna, Goa, Mohini Udupi Pure Veg Restaurant brings the
            familiar comfort of coastal Karnataka’s Udupi tiffin houses to everyday dining in South
            Goa.
          </p>
          <p className="mt-4 text-base leading-relaxed text-[#545E55] dark:text-[#B2BBB3]">
            From crisp ghee masala dosas and airy steamed idlis in the morning to wholesome banana-leaf
            thalis at noon, evening bhajji plates with brass filter coffee, and paneer butter masala
            with warm butter naan after sunset, our menu is built to serve every appetite simply
            and well.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-4 text-sm text-[#1D231E] dark:text-[#F4EFE6]">
            <div className="flex items-center gap-2">
              <StarRating rating={RESTAURANT.rating} size={16} showValue />
              <span className="text-[#545E55] dark:text-[#B2BBB3]">
                / 5 · {RESTAURANT.reviewCount} Google reviews
              </span>
            </div>
          </div>
        </div>

        <div className="lg:col-span-6">
          <div className="h-full overflow-hidden rounded-2xl border border-[#E2D9C5] dark:border-[#2C352D]">
            <FoodImage
              src={IMAGES.southThali}
              alt="Authentic Mohini Udupi banana-leaf pure vegetarian thali served with rice, sambar, rasam, poriyal, curd, papad, and payasam"
              title="Udupi Banana-Leaf Thali"
              aspectClass="aspect-[4/3] lg:h-full lg:aspect-auto"
            />
          </div>
        </div>
      </section>

      {/* Kitchen Principles */}
      <section className="mt-16 border-t border-[#E2D9C5] pt-14 dark:border-[#2C352D]">
        <div className="max-w-xl">
          <p className="text-xs font-semibold text-[#8F6008] dark:text-[#E8AF38]">
            How We Cook
          </p>
          <h2 className="mt-1.5 font-display text-3xl font-semibold tracking-tight text-[#1D231E] dark:text-[#F4EFE6]">
            Consistent everyday values
          </h2>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {PRINCIPLES.map((item) => (
            <div
              key={item.title}
              className="rounded-xl border border-[#E2D9C5] bg-white p-6 dark:border-[#2C352D] dark:bg-[#1A201B]"
            >
              <h3 className="font-display text-lg font-semibold text-[#1D231E] dark:text-[#F4EFE6]">
                {item.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#545E55] dark:text-[#B2BBB3]">
                {item.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Ratings & Reviews Section */}
      <section className="mt-16 border-t border-[#E2D9C5] pt-14 dark:border-[#2C352D]">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Rating Summary Card */}
          <div className="lg:col-span-4">
            <div className="rounded-2xl border border-[#E2D9C5] bg-[#F2ECE0] p-7 dark:border-[#2C352D] dark:bg-[#1A201B]">
              <p className="text-xs font-semibold text-[#8F6008] dark:text-[#E8AF38]">
                Google Maps Rating
              </p>
              <div className="mt-3 flex items-baseline gap-2">
                <span className="font-display text-5xl font-semibold tabular-nums text-[#1D231E] dark:text-[#F4EFE6]">
                  {RESTAURANT.rating.toFixed(1)}
                </span>
                <span className="text-lg text-[#545E55] dark:text-[#B2BBB3]">/ 5</span>
              </div>
              <div className="mt-3">
                <StarRating rating={RESTAURANT.rating} size={20} />
              </div>
              <p className="mt-2 text-sm tabular-nums text-[#545E55] dark:text-[#B2BBB3]">
                Based on {RESTAURANT.reviewCount} Google reviews
              </p>

              {/* Star Distribution */}
              <div className="mt-6 space-y-2.5">
                {RATING_BREAKDOWN.map((row) => {
                  const pct = Math.round((row.count / RESTAURANT.reviewCount) * 100);
                  return (
                    <div key={row.stars} className="flex items-center gap-3 text-xs">
                      <span className="w-10 font-medium tabular-nums text-[#1D231E] dark:text-[#F4EFE6]">
                        {row.stars} star
                      </span>
                      <div className="h-2 flex-1 overflow-hidden rounded-full bg-[#E2D9C5] dark:bg-[#2C352D]">
                        <div
                          className="h-full rounded-full bg-[#C88A16] dark:bg-[#E8AF38]"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <span className="w-6 text-right tabular-nums text-[#545E55] dark:text-[#B2BBB3]">
                        {row.count}
                      </span>
                    </div>
                  );
                })}
              </div>

              <a
                href={RESTAURANT.writeReviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-7 inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg bg-[#1E5631] px-4 py-2.5 text-sm font-semibold text-[#FAF6EE] hover:bg-[#164225] dark:bg-[#E8AF38] dark:text-[#121613] dark:hover:bg-[#F2C15A] whitespace-nowrap shrink-0"
              >
                Write a Review on Google Maps
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
              <p className="mt-3 text-center text-xs text-[#545E55] dark:text-[#B2BBB3]">
                Your honest feedback helps us improve every morning.
              </p>
            </div>
          </div>

          {/* Reviews Grid */}
          <div className="lg:col-span-8">
            <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <h2 className="font-display text-3xl font-semibold tracking-tight text-[#1D231E] dark:text-[#F4EFE6]">
                  What Guests Say
                </h2>
                <p className="mt-1 text-sm text-[#545E55] dark:text-[#B2BBB3]">
                  Representative sample reviews reflecting our {RESTAURANT.rating.toFixed(1)}/5 neighborhood dining experience.
                </p>
              </div>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
              {CUSTOMER_REVIEWS.map((review) => (
                <article
                  key={review.id}
                  className="flex flex-col justify-between rounded-xl border border-[#E2D9C5] bg-white p-5 dark:border-[#2C352D] dark:bg-[#1A201B]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <StarRating rating={review.rating} size={14} />
                      <span className="text-xs text-[#545E55] dark:text-[#B2BBB3]">
                        {review.dateLabel}
                      </span>
                    </div>
                    <p className="mt-3 text-sm leading-relaxed text-[#1D231E] dark:text-[#E5E0D5]">
                      “{review.comment}”
                    </p>
                  </div>
                  <div className="mt-4 flex items-center gap-2 border-t border-[#E2D9C5]/70 pt-3 text-xs text-[#545E55] dark:border-[#2C352D] dark:text-[#B2BBB3]">
                    <span className="font-semibold text-[#1D231E] dark:text-[#F4EFE6]">
                      {review.author}
                    </span>
                    <span aria-hidden="true">·</span>
                    <span>{review.localContext}</span>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

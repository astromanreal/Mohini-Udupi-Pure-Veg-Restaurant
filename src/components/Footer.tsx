import React from 'react';
import { Phone, MessageCircle, Clock, MapPin, Navigation } from 'lucide-react';
import { PageId, RESTAURANT, getWhatsAppUrl } from '../data/restaurant';
import { SatelliteMap } from './SatelliteMap';
import { StarRating } from './StarRating';

interface FooterProps {
  activePage: PageId;
  onNavigate: (page: PageId) => void;
}

const LINKS: { id: PageId; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'menu', label: 'Menu' },
  { id: 'gallery', label: 'Gallery & Owner' },
  { id: 'about', label: 'About & Reviews' },
  { id: 'contact', label: 'Contact & Location' },
];

export function Footer({ activePage, onNavigate }: FooterProps) {
  return (
    <footer className="border-t border-[#E2D9C5] bg-[#F2ECE0] text-[#1D231E] dark:border-[#2C352D] dark:bg-[#161B17] dark:text-[#F4EFE6]">
      {/* Dedicated Satellite Map Location Strip shown on every page */}
      {activePage !== 'contact' && (
        <section
          aria-label="Restaurant Location Satellite Map"
          className="border-b border-[#E2D9C5] bg-[#FAF6EE] py-12 dark:border-[#2C352D] dark:bg-[#121613]"
        >
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div>
                <p className="text-xs font-semibold text-[#8F6008] dark:text-[#E8AF38]">
                  Find Us in Verna, Goa
                </p>
                <h2 className="mt-1 font-display text-2xl font-semibold tracking-tight text-[#1D231E] sm:text-3xl dark:text-[#F4EFE6]">
                  Visit Mohini Udupi
                </h2>
              </div>
              <p className="text-sm text-[#545E55] dark:text-[#B2BBB3]">
                Open daily {RESTAURANT.hoursShort} · {RESTAURANT.fullAddress}
              </p>
            </div>
            <SatelliteMap heightClass="h-[320px]" showCaption={true} />
          </div>
        </section>
      )}

      {/* Main Footer Grid */}
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="font-display text-2xl font-semibold text-[#1E5631] dark:text-[#E8AF38] cursor-pointer"
            >
              {RESTAURANT.shortName}
            </button>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#545E55] dark:text-[#B2BBB3]">
              Pure vegetarian Udupi restaurant in Pirni, Nagve, Verna, Goa serving freshly ground
              dosas, idlis, banana-leaf thalis, North Indian vegetarian curries, and brass filter coffee.
            </p>
            <div className="mt-4 flex items-center gap-2.5 text-sm text-[#545E55] dark:text-[#B2BBB3]">
              <StarRating rating={RESTAURANT.rating} size={15} showValue />
              <span aria-hidden="true">·</span>
              <span className="tabular-nums">{RESTAURANT.reviewCount} Google reviews</span>
            </div>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-display text-base font-semibold text-[#1D231E] dark:text-[#F4EFE6]">
              Explore
            </h3>
            <ul className="mt-3 space-y-2">
              {LINKS.map((link) => (
                <li key={link.id}>
                  <button
                    type="button"
                    onClick={() => onNavigate(link.id)}
                    className={`text-sm cursor-pointer ${
                      activePage === link.id
                        ? 'font-semibold text-[#1E5631] dark:text-[#E8AF38]'
                        : 'text-[#545E55] hover:text-[#1E5631] dark:text-[#B2BBB3] dark:hover:text-[#E8AF38]'
                    }`}
                  >
                    {link.label}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="font-display text-base font-semibold text-[#1D231E] dark:text-[#F4EFE6]">
              Location & Contact
            </h3>
            <ul className="mt-3 space-y-2.5 text-sm text-[#545E55] dark:text-[#B2BBB3]">
              <li className="flex items-start gap-2.5">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#1E5631] dark:text-[#E8AF38]" aria-hidden="true" />
                <span>{RESTAURANT.fullAddress}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#1E5631] dark:text-[#E8AF38]" aria-hidden="true" />
                <span>{RESTAURANT.hoursFull}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 shrink-0 text-[#1E5631] dark:text-[#E8AF38]" aria-hidden="true" />
                <a
                  href={`tel:${RESTAURANT.phoneTel}`}
                  className="font-medium text-[#1D231E] hover:text-[#1E5631] tabular-nums dark:text-[#F4EFE6] dark:hover:text-[#E8AF38]"
                >
                  {RESTAURANT.phoneDisplay}
                </a>
              </li>
            </ul>

            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <a
                href={`tel:${RESTAURANT.phoneTel}`}
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg bg-[#1E5631] px-3.5 py-2 text-xs font-semibold text-[#FAF6EE] hover:bg-[#164225] dark:bg-[#2E7D47] dark:hover:bg-[#389455] whitespace-nowrap shrink-0"
              >
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                Call Now
              </a>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[#1E5631]/30 bg-[#FAF6EE] px-3.5 py-2 text-xs font-semibold text-[#1E5631] hover:bg-[#1E5631] hover:text-[#FAF6EE] dark:border-[#E8AF38]/40 dark:bg-[#121613] dark:text-[#E8AF38] dark:hover:bg-[#E8AF38] dark:hover:text-[#121613] whitespace-nowrap shrink-0"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                WhatsApp
              </a>
              <a
                href={RESTAURANT.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[#D4CAB2] bg-transparent px-3.5 py-2 text-xs font-semibold text-[#1D231E] hover:border-[#1E5631] dark:border-[#3A433C] dark:text-[#F4EFE6] dark:hover:border-[#E8AF38] whitespace-nowrap shrink-0"
              >
                <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
                Directions
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-2 border-t border-[#E2D9C5] pt-6 text-xs text-[#545E55] sm:flex-row sm:items-center sm:justify-between dark:border-[#2C352D] dark:text-[#B2BBB3]">
          <p>© {new Date().getFullYear()} {RESTAURANT.name}. All rights reserved.</p>
          <p className="tabular-nums">Pirni, Nagve, Verna, Goa 403722 · {RESTAURANT.coordsText}</p>
        </div>
      </div>
    </footer>
  );
}

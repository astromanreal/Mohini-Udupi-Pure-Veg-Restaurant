import React from 'react';
import { Navigation, MapPin } from 'lucide-react';
import { RESTAURANT } from '../data/restaurant';

interface SatelliteMapProps {
  heightClass?: string;
  showCaption?: boolean;
  fullBleed?: boolean;
  title?: string;
}

export function SatelliteMap({
  heightClass = 'h-[340px]',
  showCaption = true,
  fullBleed = false,
  title = 'Mohini Udupi Pure Veg Restaurant Satellite Location Map',
}: SatelliteMapProps) {
  return (
    <div className={fullBleed ? 'w-full' : 'overflow-hidden rounded-xl border border-[#E2D9C5] dark:border-[#2C352D]'}>
      <div className={`relative w-full ${heightClass} bg-[#E6E2D6] dark:bg-[#1A201B]`}>
        <iframe
          src={RESTAURANT.mapEmbedUrl}
          title={title}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
          className="h-full w-full border-0"
        />
      </div>
      {showCaption && (
        <div className="flex flex-col gap-3 border-t border-[#E2D9C5] bg-[#F2ECE0] px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:px-5 dark:border-[#2C352D] dark:bg-[#1A201B]">
          <div className="flex items-start gap-2.5 text-sm text-[#1D231E] dark:text-[#F4EFE6]">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#1E5631] dark:text-[#E8AF38]" aria-hidden="true" />
            <div>
              <p className="font-medium">{RESTAURANT.fullAddress}</p>
              <p className="text-xs tabular-nums text-[#545E55] dark:text-[#B2BBB3]">
                Satellite View · Coordinates {RESTAURANT.coordsText}
              </p>
            </div>
          </div>
          <a
            href={RESTAURANT.directionsUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-[40px] items-center justify-center gap-2 rounded-lg bg-[#1E5631] px-4 py-2 text-xs font-semibold text-[#FAF6EE] hover:bg-[#164225] dark:bg-[#2E7D47] dark:hover:bg-[#389455] whitespace-nowrap shrink-0"
          >
            <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
            Get Directions
          </a>
        </div>
      )}
    </div>
  );
}

import React, { useState } from 'react';
import { Utensils } from 'lucide-react';

export function PureVegMark({ size = 14, className = '' }: { size?: number; className?: string }) {
  return (
    <span
      className={`inline-flex items-center justify-center shrink-0 rounded-[2px] border border-[#1E5631] dark:border-[#4BA868] ${className}`}
      style={{ width: size, height: size }}
      aria-label="100% Pure Vegetarian"
      title="100% Pure Vegetarian"
    >
      <span
        className="rounded-full bg-[#1E5631] dark:bg-[#4BA868]"
        style={{ width: Math.max(5, Math.round(size * 0.45)), height: Math.max(5, Math.round(size * 0.45)) }}
      />
    </span>
  );
}

interface FoodImageProps {
  src?: string;
  alt: string;
  title?: string;
  subtitle?: string;
  className?: string;
  aspectClass?: string;
  loading?: 'eager' | 'lazy';
}

export function FoodImage({
  src,
  alt,
  title,
  subtitle,
  className = '',
  aspectClass = 'aspect-[4/3]',
  loading = 'lazy',
}: FoodImageProps) {
  const [failed, setFailed] = useState(false);

  if (!src || failed) {
    return (
      <div
        className={`relative flex flex-col items-center justify-center overflow-hidden bg-gradient-to-br from-[#EFE8D8] via-[#E5DFCE] to-[#D9E2D4] dark:from-[#1E251F] dark:via-[#222B23] dark:to-[#1B261E] leaf-grid-pattern text-center p-6 ${aspectClass} ${className}`}
        role="img"
        aria-label={alt}
      >
        <div className="mb-3 flex h-11 w-11 items-center justify-center rounded-full border border-[#1E5631]/25 bg-[#FAF6EE]/80 text-[#1E5631] dark:border-[#E8AF38]/30 dark:bg-[#121613]/70 dark:text-[#E8AF38]">
          <Utensils className="h-5 w-5" aria-hidden="true" />
        </div>
        {title && (
          <p className="font-display text-lg font-medium text-[#1D231E] dark:text-[#F4EFE6]">
            {title}
          </p>
        )}
        {subtitle && (
          <p className="mt-1 text-xs text-[#545E55] dark:text-[#B2BBB3]">{subtitle}</p>
        )}
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-[#EFE8D8] dark:bg-[#1E251F] ${aspectClass} ${className}`}>
      <img
        src={src}
        alt={alt}
        loading={loading}
        referrerPolicy="no-referrer"
        onError={() => setFailed(true)}
        className="h-full w-full object-cover"
      />
    </div>
  );
}

import React, { useRef } from 'react';
import { Star, Camera, Trash2 } from 'lucide-react';

interface StarRatingProps {
  rating: number;
  size?: number;
  showValue?: boolean;
  className?: string;
}

export function StarRating({
  rating,
  size = 16,
  showValue = false,
  className = '',
}: StarRatingProps) {
  const clamped = Math.max(0, Math.min(5, rating));

  return (
    <div
      className={`inline-flex items-center gap-1.5 ${className}`}
      aria-label={`Rated ${clamped.toFixed(1)} out of 5 stars`}
    >
      <div className="inline-flex items-center gap-0.5">
        {[1, 2, 3, 4, 5].map((star) => {
          const fill = Math.max(0, Math.min(1, clamped - (star - 1)));
          return (
            <span
              key={star}
              className="relative inline-block shrink-0"
              style={{ width: size, height: size }}
              aria-hidden="true"
            >
              <Star
                size={size}
                className="text-[#D4CAB2] dark:text-[#3A433C]"
                strokeWidth={1.6}
              />
              {fill > 0 && (
                <span
                  className="absolute inset-0 overflow-hidden"
                  style={{ width: `${fill * 100}%` }}
                >
                  <Star
                    size={size}
                    className="fill-[#C88A16] text-[#C88A16] dark:fill-[#E8AF38] dark:text-[#E8AF38]"
                    strokeWidth={1.6}
                  />
                </span>
              )}
            </span>
          );
        })}
      </div>
      {showValue && (
        <span className="text-sm font-semibold tabular-nums text-[#1D231E] dark:text-[#F4EFE6]">
          {clamped.toFixed(1)}
        </span>
      )}
    </div>
  );
}

interface OwnerPhotoFrameProps {
  photoUrl: string | null;
  onUpload: (dataUrl: string) => void;
  onClear: () => void;
  aspectClass?: string;
  compact?: boolean;
}

export function OwnerPhotoFrame({
  photoUrl,
  onUpload,
  onClear,
  aspectClass = 'aspect-[4/5]',
  compact = false,
}: OwnerPhotoFrameProps) {
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onUpload(reader.result);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  return (
    <div className={`relative overflow-hidden rounded-xl border border-[#E2D9C5] dark:border-[#2C352D] ${aspectClass} bg-[#F2ECE0] dark:bg-[#1A201B]`}>
      {photoUrl ? (
        <>
          <img
            src={photoUrl}
            alt="Owner of Mohini Udupi Pure Veg Restaurant"
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover"
          />
          <div className="absolute right-3 bottom-3 flex items-center gap-2">
            <button
              type="button"
              onClick={() => inputRef.current?.click()}
              className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#121613]/80 px-3 py-1.5 text-xs font-medium text-[#FAF6EE] backdrop-blur-sm hover:bg-[#121613] whitespace-nowrap shrink-0 cursor-pointer"
            >
              <Camera className="h-3.5 w-3.5" aria-hidden="true" />
              Replace
            </button>
            <button
              type="button"
              onClick={onClear}
              aria-label="Remove uploaded owner photo"
              className="inline-flex h-[38px] w-[38px] items-center justify-center rounded-lg bg-[#121613]/80 text-[#FAF6EE] backdrop-blur-sm hover:bg-[#8B2D2D] cursor-pointer"
            >
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </>
      ) : (
        <div className="flex h-full w-full flex-col items-center justify-center leaf-grid-pattern px-6 py-8 text-center">
          <div
            className={`mb-4 flex items-center justify-center rounded-full border border-[#1E5631]/25 bg-[#FAF6EE] font-display font-semibold text-[#1E5631] dark:border-[#E8AF38]/30 dark:bg-[#121613] dark:text-[#E8AF38] ${
              compact ? 'h-20 w-20 text-2xl' : 'h-28 w-28 text-4xl'
            }`}
            aria-hidden="true"
          >
            MU
          </div>
          <p className={`font-display font-medium text-[#1D231E] dark:text-[#F4EFE6] ${compact ? 'text-lg' : 'text-xl'}`}>
            Owner Portrait
          </p>
          <p className="mt-1.5 max-w-[220px] text-xs leading-relaxed text-[#545E55] dark:text-[#B2BBB3]">
            Photo placeholder ready for the Mohini Udupi host portrait.
          </p>
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            className="mt-5 inline-flex min-h-[40px] items-center gap-2 rounded-lg border border-[#1E5631]/30 bg-[#FAF6EE] px-4 py-2 text-xs font-medium text-[#1E5631] hover:bg-[#1E5631] hover:text-[#FAF6EE] dark:border-[#E8AF38]/40 dark:bg-[#121613] dark:text-[#E8AF38] dark:hover:bg-[#E8AF38] dark:hover:text-[#121613] whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Camera className="h-3.5 w-3.5" aria-hidden="true" />
            Add Owner Photo
          </button>
        </div>
      )}
      <input
        ref={inputRef}
        type="file"
        accept="image/*"
        onChange={handleFileChange}
        className="hidden"
        aria-label="Upload owner photograph"
      />
    </div>
  );
}

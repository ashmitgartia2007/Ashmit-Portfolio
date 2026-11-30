import React, { useEffect } from "react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

export interface LightboxImage {
  src: string;
  alt: string;
  caption?: string;
}

interface ImageLightboxProps {
  images: LightboxImage[];
  currentIndex: number | null;
  onClose: () => void;
  onChangeIndex: (index: number) => void;
}

export const ImageLightbox: React.FC<ImageLightboxProps> = ({
  images,
  currentIndex,
  onClose,
  onChangeIndex,
}) => {
  const isOpen = currentIndex !== null && images[currentIndex] !== undefined;

  useEffect(() => {
    if (!isOpen || currentIndex === null) return;

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft" && images.length > 1) {
        onChangeIndex((currentIndex - 1 + images.length) % images.length);
      }
      if (e.key === "ArrowRight" && images.length > 1) {
        onChangeIndex((currentIndex + 1) % images.length);
      }
    };

    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [isOpen, currentIndex, images.length, onClose, onChangeIndex]);

  if (!isOpen || currentIndex === null) return null;

  const current = images[currentIndex];

  return (
    <div
      className="fixed inset-0 z-[110] flex items-center justify-center bg-black/92 backdrop-blur-md p-4 sm:p-8"
      role="dialog"
      aria-modal="true"
      aria-label={current.alt}
      onClick={onClose}
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close image preview"
        className="absolute top-5 right-5 z-20 inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-[#141414] text-white hover:border-[#E50914] transition"
      >
        <X className="h-5 w-5" />
      </button>

      {images.length > 1 && (
        <>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onChangeIndex((currentIndex - 1 + images.length) % images.length);
            }}
            aria-label="Previous image"
            className="absolute left-3 sm:left-6 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#141414]/90 text-white hover:border-[#E50914] transition"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>

          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              onChangeIndex((currentIndex + 1) % images.length);
            }}
            aria-label="Next image"
            className="absolute right-3 sm:right-6 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-[#141414]/90 text-white hover:border-[#E50914] transition"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </>
      )}

      <div
        className="relative max-w-5xl w-full flex flex-col items-center gap-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="overflow-hidden rounded-xl border border-white/15 bg-[#141414] shadow-2xl max-h-[78vh]">
          <img
            src={current.src}
            alt={current.alt}
            className="max-h-[78vh] w-auto max-w-full object-contain"
          />
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 w-full max-w-4xl px-2 text-sm">
          <p className="text-white/90 font-medium">{current.caption ?? current.alt}</p>
          {images.length > 1 && (
            <span className="font-mono text-xs text-[#AAAAAA]">
              {currentIndex + 1} / {images.length}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

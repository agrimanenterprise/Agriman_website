"use client";

import { useCallback, useEffect, useRef } from "react";
import { ChevronLeft, ChevronRight, Film, Image as ImageIcon, X } from "lucide-react";
import type { GalleryItem } from "@/lib/gallery";

interface GalleryLightboxProps {
  items: GalleryItem[];
  activeIndex: number;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
}

const SWIPE_THRESHOLD_PX = 50;

export function GalleryLightbox({
  items,
  activeIndex,
  onClose,
  onNavigate,
}: GalleryLightboxProps) {
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const total = items.length;
  const item = items[activeIndex];
  const canNavigate = total > 1;

  const goPrevious = useCallback(() => {
    if (!canNavigate) return;
    onNavigate((activeIndex - 1 + total) % total);
  }, [activeIndex, canNavigate, onNavigate, total]);

  const goNext = useCallback(() => {
    if (!canNavigate) return;
    onNavigate((activeIndex + 1) % total);
  }, [activeIndex, canNavigate, onNavigate, total]);

  // Lock background scroll & focus close button on mount
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  // Keyboard shortcuts
  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        goPrevious();
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        goNext();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [goNext, goPrevious, onClose]);

  // Preload adjacent images only (never preload videos)
  useEffect(() => {
    if (!canNavigate) return;

    const neighbors = [
      items[(activeIndex - 1 + total) % total],
      items[(activeIndex + 1) % total],
    ];

    neighbors.forEach((neighbor) => {
      if (neighbor?.type === "image") {
        const preloader = new window.Image();
        preloader.decoding = "async";
        preloader.src = neighbor.src;
      }
    });
  }, [activeIndex, canNavigate, items, total]);

  const handleTouchStart = (event: React.TouchEvent<HTMLDivElement>) => {
    const touch = event.touches[0];
    if (!touch) return;
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  };

  const handleTouchEnd = (event: React.TouchEvent<HTMLDivElement>) => {
    const start = touchStartRef.current;
    const touch = event.changedTouches[0];
    touchStartRef.current = null;
    if (!start || !touch || !canNavigate) return;

    const deltaX = touch.clientX - start.x;
    const deltaY = touch.clientY - start.y;

    if (
      Math.abs(deltaX) >= SWIPE_THRESHOLD_PX &&
      Math.abs(deltaX) > Math.abs(deltaY) * 1.4
    ) {
      if (deltaX < 0) {
        goNext();
      } else {
        goPrevious();
      }
    }
  };

  if (!item) return null;

  const formattedIndex = String(activeIndex + 1).padStart(2, "0");
  const formattedTotal = String(total).padStart(2, "0");

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`${item.title} — item ${activeIndex + 1} of ${total}`}
      className="fixed inset-0 z-50 flex flex-col bg-charcoal/95 text-ivory backdrop-blur-md"
      style={{
        backgroundImage:
          "radial-gradient(ellipse 80% 45% at 50% 0%, rgba(100, 36, 68, 0.36) 0%, rgba(12, 12, 20, 0.96) 72%)",
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) {
          onClose();
        }
      }}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Top toolbar */}
      <div className="relative z-10 flex items-center justify-between border-b border-white/10 px-4 py-3.5 sm:px-6 lg:px-10">
        <div className="flex min-w-0 items-center gap-3">
          <span className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-[11px] font-medium uppercase tracking-[0.2em] text-ivory/85">
            {item.type === "video" ? (
              <Film className="h-3.5 w-3.5" aria-hidden="true" />
            ) : (
              <ImageIcon className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span>
              {formattedIndex} / {formattedTotal}
            </span>
          </span>
          <p className="hidden truncate text-xs tracking-[0.14em] text-ivory/65 uppercase sm:block">
            {item.title}
          </p>
        </div>

        <button
          ref={closeButtonRef}
          type="button"
          onClick={onClose}
          aria-label="Close lightbox"
          className="inline-flex h-10 w-10 shrink-0 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-white/8 text-ivory transition-colors hover:border-ivory hover:bg-ivory hover:text-charcoal"
        >
          <X className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      {/* Media viewport */}
      <div
        className="relative flex flex-1 items-center justify-center overflow-hidden px-4 py-4 sm:px-16 sm:py-6 lg:px-24"
        onClick={(event) => {
          if (event.target === event.currentTarget) {
            onClose();
          }
        }}
      >
        {canNavigate && (
          <button
            type="button"
            onClick={goPrevious}
            aria-label="Previous gallery item"
            className="hidden h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-charcoal/70 text-ivory backdrop-blur-sm transition-all hover:scale-105 hover:border-ivory hover:bg-ivory hover:text-charcoal sm:absolute sm:left-5 sm:z-10 sm:flex lg:left-8"
          >
            <ChevronLeft className="h-6 w-6" aria-hidden="true" />
          </button>
        )}

        <div
          key={item.id}
          className="flex max-h-full max-w-full items-center justify-center"
        >
          {item.type === "video" ? (
            <video
              controls
              autoPlay
              playsInline
              preload="auto"
              aria-label={item.title}
              className="max-h-[76vh] max-w-[92vw] rounded-lg bg-black shadow-2xl sm:max-h-[80vh]"
            >
              <source src={item.src} type={item.mimeType} />
              Your browser does not support embedded video playback.
            </video>
          ) : (
            /* eslint-disable-next-line @next/next/no-img-element -- static export unoptimized gallery preserves native aspect ratios */
            <img
              src={item.src}
              alt={item.title}
              decoding="async"
              className="max-h-[76vh] max-w-[92vw] rounded-md object-contain shadow-2xl select-none sm:max-h-[82vh] sm:max-w-[85vw]"
            />
          )}
        </div>

        {canNavigate && (
          <button
            type="button"
            onClick={goNext}
            aria-label="Next gallery item"
            className="hidden h-12 w-12 cursor-pointer items-center justify-center rounded-full border border-white/25 bg-charcoal/70 text-ivory backdrop-blur-sm transition-all hover:scale-105 hover:border-ivory hover:bg-ivory hover:text-charcoal sm:absolute sm:right-5 sm:z-10 sm:flex lg:right-8"
          >
            <ChevronRight className="h-6 w-6" aria-hidden="true" />
          </button>
        )}
      </div>

      {/* Mobile navigation bar & keyboard hint */}
      <div className="relative z-10 flex items-center justify-between border-t border-white/10 px-4 py-3 sm:justify-center sm:px-6">
        {canNavigate ? (
          <>
            <button
              type="button"
              onClick={goPrevious}
              aria-label="Previous"
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/25 bg-white/8 px-4 py-2 text-xs font-medium uppercase tracking-[0.16em] text-ivory transition-colors hover:border-ivory hover:bg-ivory hover:text-charcoal sm:hidden"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              Prev
            </button>
            <p className="hidden text-[11px] uppercase tracking-[0.2em] text-ivory/45 sm:block">
              Use arrow keys to browse · Esc to close
            </p>
            <button
              type="button"
              onClick={goNext}
              aria-label="Next"
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-full border border-white/25 bg-white/8 px-4 py-2 text-xs font-medium uppercase tracking-[0.16em] text-ivory transition-colors hover:border-ivory hover:bg-ivory hover:text-charcoal sm:hidden"
            >
              Next
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </>
        ) : (
          <p className="w-full text-center text-[11px] uppercase tracking-[0.2em] text-ivory/45">
            Esc to close
          </p>
        )}
      </div>
    </div>
  );
}

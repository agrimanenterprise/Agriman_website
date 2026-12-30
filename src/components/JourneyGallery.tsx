"use client";

import { memo, useCallback, useMemo, useRef, useState } from "react";
import { Maximize2 } from "lucide-react";
import type { GalleryItem } from "@/lib/gallery";
import { GalleryVideoPreview } from "@/components/GalleryVideoPreview";
import { GalleryLightbox } from "@/components/GalleryLightbox";

type FilterValue = "all" | "image" | "video";

interface JourneyGalleryProps {
  items: GalleryItem[];
}

interface GalleryCardProps {
  item: GalleryItem;
  index: number;
  onOpen: (index: number, trigger: HTMLButtonElement | null) => void;
}

const GalleryCard = memo(function GalleryCard({
  item,
  index,
  onOpen,
}: GalleryCardProps) {
  const buttonRef = useRef<HTMLButtonElement>(null);
  const sequenceLabel = String(index + 1).padStart(2, "0");

  return (
    <figure className="mb-5 break-inside-avoid lg:mb-6">
      <button
        ref={buttonRef}
        type="button"
        onClick={() => onOpen(index, buttonRef.current)}
        aria-label={`Open ${item.type === "video" ? "video" : "photo"}: ${item.title}`}
        className="group relative block w-full cursor-pointer overflow-hidden rounded-xl border border-white/14 bg-charcoal/80 text-left shadow-[0_14px_38px_rgba(0,0,0,0.42)] transition-[transform,box-shadow,border-color] duration-500 ease-out hover:-translate-y-0.5 hover:border-ivory/45 hover:shadow-[0_24px_56px_rgba(0,0,0,0.58)] focus-visible:outline-2 focus-visible:outline-ivory"
      >
        {item.type === "video" ? (
          <GalleryVideoPreview
            src={item.src}
            mimeType={item.mimeType}
            title={item.title}
          />
        ) : (
          /* eslint-disable-next-line @next/next/no-img-element -- static export unoptimized gallery preserves native aspect ratios */
          <img
            src={item.src}
            alt={item.title}
            width={item.width}
            height={item.height}
            loading={index < 4 ? "eager" : "lazy"}
            decoding="async"
            className="block h-auto w-full transition-transform duration-700 ease-out group-hover:scale-[1.025]"
          />
        )}

        {/* Restrained hover overlay — keeps the media as the primary focus */}
        <div
          className="pointer-events-none absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-charcoal/80 via-charcoal/25 to-transparent px-4 pt-12 pb-3.5 opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
          aria-hidden="true"
        >
          <span className="text-[11px] font-medium uppercase tracking-[0.2em] text-white/95">
            {sequenceLabel}
          </span>
          <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/35 bg-charcoal/65 text-white backdrop-blur-sm">
            <Maximize2 className="h-3.5 w-3.5" />
          </span>
        </div>
      </button>
    </figure>
  );
});

function getMasonryColumnsClass(count: number): string {
  if (count <= 1) return "mx-auto max-w-2xl columns-1";
  if (count === 2) return "mx-auto max-w-5xl columns-1 gap-5 sm:columns-2 lg:gap-6";
  if (count === 3) return "columns-1 gap-5 sm:columns-2 lg:columns-3 lg:gap-6";
  return "columns-1 gap-5 sm:columns-2 lg:columns-3 xl:columns-4 lg:gap-6";
}

export function JourneyGallery({ items }: JourneyGalleryProps) {
  const [filter, setFilter] = useState<FilterValue>("all");
  const [activeIndex, setActiveIndex] = useState<number | null>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  const imageCount = useMemo(
    () => items.filter((item) => item.type === "image").length,
    [items]
  );
  const videoCount = useMemo(
    () => items.filter((item) => item.type === "video").length,
    [items]
  );

  const visibleItems = useMemo(() => {
    if (filter === "all") return items;
    return items.filter((item) => item.type === filter);
  }, [filter, items]);

  const showFilterBar = imageCount > 0 && videoCount > 0;

  const handleOpen = useCallback(
    (index: number, trigger: HTMLButtonElement | null) => {
      lastTriggerRef.current = trigger;
      setActiveIndex(index);
    },
    []
  );

  const handleClose = useCallback(() => {
    setActiveIndex(null);
    const trigger = lastTriggerRef.current;
    if (trigger) {
      requestAnimationFrame(() => trigger.focus());
    }
  }, []);

  const handleFilterChange = useCallback((nextFilter: FilterValue) => {
    setFilter(nextFilter);
    setActiveIndex(null);
  }, []);

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-xl rounded-2xl border border-white/15 bg-charcoal/55 px-8 py-16 text-center shadow-[0_20px_50px_rgba(0,0,0,0.35)] backdrop-blur-md">
        <div className="mx-auto flex items-center justify-center gap-3">
          <span className="h-px w-8 bg-ivory/70" aria-hidden="true" />
          <p className="text-xs font-semibold uppercase tracking-[0.26em] text-ivory/85">
            Archive Ready
          </p>
          <span className="h-px w-8 bg-ivory/70" aria-hidden="true" />
        </div>
        <h2 className="mt-5 font-display text-3xl tracking-tight text-white">
          The visual journal is waiting for its first chapter.
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-ivory/75">
          Add JPG, PNG, WEBP, GIF, MP4, or WEBM files inside the{" "}
          <code className="rounded bg-white/10 px-1.5 py-0.5 text-xs font-medium text-white">
            gallery/
          </code>{" "}
          folder and rebuild to populate this page automatically.
        </p>
      </div>
    );
  }

  const filterOptions: { value: FilterValue; label: string; count: number }[] = [
    { value: "all", label: "All", count: items.length },
    { value: "image", label: "Photographs", count: imageCount },
    { value: "video", label: "Films", count: videoCount },
  ];

  return (
    <div>
      {showFilterBar && (
        <div className="mb-10 flex flex-wrap items-center justify-between gap-4 pb-2">
          <div
            role="tablist"
            aria-label="Filter gallery by media type"
            className="flex flex-wrap items-center gap-2 sm:gap-3"
          >
            {filterOptions.map((option) => {
              const isSelected = filter === option.value;
              return (
                <button
                  key={option.value}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleFilterChange(option.value)}
                  className={`inline-flex cursor-pointer items-center gap-2 rounded-full border px-4 py-1.5 text-xs font-medium uppercase tracking-[0.18em] backdrop-blur-sm transition-all duration-200 ${
                    isSelected
                      ? "border-ivory bg-ivory text-charcoal shadow-[0_8px_24px_rgba(0,0,0,0.32)]"
                      : "border-white/22 bg-charcoal/45 text-ivory/82 hover:border-ivory/55 hover:bg-white/12 hover:text-white"
                  }`}
                >
                  <span>{option.label}</span>
                  <span
                    className={`text-[10px] tabular-nums ${
                      isSelected ? "text-burgundy/80" : "text-ivory/55"
                    }`}
                  >
                    {option.count}
                  </span>
                </button>
              );
            })}
          </div>

          <p className="text-[11px] uppercase tracking-[0.2em] text-ivory/55">
            Select any frame to view
          </p>
        </div>
      )}

      {/* Adaptive responsive masonry grid preserving native aspect ratios */}
      <div className={getMasonryColumnsClass(visibleItems.length)}>
        {visibleItems.map((item, index) => (
          <GalleryCard
            key={item.id}
            item={item}
            index={index}
            onOpen={handleOpen}
          />
        ))}
      </div>

      {activeIndex !== null && (
        <GalleryLightbox
          items={visibleItems}
          activeIndex={activeIndex}
          onClose={handleClose}
          onNavigate={setActiveIndex}
        />
      )}
    </div>
  );
}

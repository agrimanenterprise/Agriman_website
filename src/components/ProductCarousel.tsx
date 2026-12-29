"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, Droplets } from "lucide-react";
import { products } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";

const slideCount = products.length + 1;

export function ProductCarousel() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [activeSlide, setActiveSlide] = useState(0);

  const updateActiveSlide = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;

    const trackCenter = track.scrollLeft + track.clientWidth / 2;
    let closestSlide = 0;
    let closestDistance = Number.POSITIVE_INFINITY;

    Array.from(track.children).forEach((child, index) => {
      if (!(child instanceof HTMLElement)) return;
      const slideCenter = child.offsetLeft + child.offsetWidth / 2;
      const distance = Math.abs(trackCenter - slideCenter);
      if (distance < closestDistance) {
        closestSlide = index;
        closestDistance = distance;
      }
    });

    setActiveSlide(closestSlide);
  }, []);

  useEffect(() => {
    const track = trackRef.current;
    if (!track) return;

    let animationFrame: number | null = null;
    const scheduleUpdate = () => {
      if (animationFrame !== null) return;
      animationFrame = window.requestAnimationFrame(() => {
        animationFrame = null;
        updateActiveSlide();
      });
    };

    track.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });
    updateActiveSlide();

    return () => {
      track.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
      if (animationFrame !== null) window.cancelAnimationFrame(animationFrame);
    };
  }, [updateActiveSlide]);

  const goToSlide = (index: number) => {
    const track = trackRef.current;
    const slide = track?.children.item(index);
    if (!track || !(slide instanceof HTMLElement)) return;

    track.scrollTo({
      left: slide.offsetLeft + slide.offsetWidth / 2 - track.clientWidth / 2,
      behavior: "smooth",
    });
  };

  return (
    <div className="relative mx-auto mt-14 max-w-xl">
      <button
        type="button"
        aria-label="Previous featured product"
        onClick={() => goToSlide(Math.max(0, activeSlide - 1))}
        disabled={activeSlide === 0}
        className="absolute left-2 top-[38%] z-10 flex h-10 w-10 items-center justify-center rounded-full border border-charcoal/10 bg-white text-burgundy shadow-md transition-colors hover:bg-ivory disabled:cursor-default disabled:opacity-40 sm:left-0 sm:h-11 sm:w-11 sm:-translate-x-1/2"
      >
        <ChevronLeft className="h-5 w-5" aria-hidden="true" />
      </button>
      <button
        type="button"
        aria-label="Next featured product"
        onClick={() => goToSlide(Math.min(slideCount - 1, activeSlide + 1))}
        disabled={activeSlide === slideCount - 1}
        className="absolute right-2 top-[38%] z-10 flex h-10 w-10 items-center justify-center rounded-full border border-charcoal/10 bg-white text-burgundy shadow-md transition-colors hover:bg-ivory disabled:cursor-default disabled:opacity-40 sm:right-0 sm:h-11 sm:w-11 sm:translate-x-1/2"
      >
        <ChevronRight className="h-5 w-5" aria-hidden="true" />
      </button>

      <div
        ref={trackRef}
        role="group"
        aria-label="Featured beverages"
        aria-roledescription="carousel"
        className="relative flex snap-x snap-mandatory gap-6 overflow-x-auto px-10 pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:px-12"
      >
        {products.map((product, index) => (
          <div
            data-carousel-slide
            data-showcase-card
            key={product.slug}
            role="group"
            aria-roledescription="slide"
            aria-label={`Slide ${index + 1} of ${slideCount}`}
            className="w-[min(82vw,22rem)] flex-none snap-center"
          >
            <ProductCard product={product} />
          </div>
        ))}

        <div
          data-carousel-slide
          data-showcase-card
          role="group"
          aria-roledescription="slide"
          aria-label={`Slide ${slideCount} of ${slideCount}`}
          className="w-[min(82vw,22rem)] flex-none snap-center"
        >
          <div className="flex h-full flex-col rounded-3xl border border-charcoal/10 bg-white p-3 shadow-[0_16px_40px_rgba(68,20,44,0.08)]">
            <div className="relative flex aspect-[4/3] items-center justify-center overflow-hidden rounded-[1.35rem] bg-gradient-to-br from-burgundy via-grape-red to-charcoal">
              <div
                className="honeycomb-surface pointer-events-none absolute inset-0 opacity-60"
                aria-hidden="true"
              />
              <span className="relative flex h-20 w-20 items-center justify-center rounded-full border border-ivory/35 bg-charcoal/20 text-ivory backdrop-blur-sm">
                <Droplets className="h-9 w-9" aria-hidden="true" />
              </span>
              <span className="absolute left-4 top-4 rounded-full bg-ivory/95 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-burgundy shadow-sm">
                Coming soon
              </span>
            </div>

            <div className="flex flex-1 flex-col px-4 pb-4 pt-5 sm:px-5">
              <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-grape-red">
                The collection is growing
              </p>
              <h3 className="mt-2 font-display text-2xl tracking-tight text-charcoal sm:text-3xl">
                Future Release
              </h3>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-charcoal/70">
                More beverages will join the collection soon.
              </p>
              <div className="mt-5 border-t border-charcoal/10 pt-4 text-xs font-medium uppercase tracking-[0.16em] text-charcoal/55">
                Stay tuned
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="mt-5 flex items-center justify-center gap-2.5">
        {Array.from({ length: slideCount }, (_, index) => (
          <button
            key={index}
            type="button"
            aria-label={`Go to featured item ${index + 1}`}
            aria-current={activeSlide === index ? "true" : undefined}
            onClick={() => goToSlide(index)}
            className={`h-2.5 rounded-full transition-all duration-300 ${
              activeSlide === index ? "w-6 bg-grape-red" : "w-2.5 bg-charcoal/25 hover:bg-charcoal/45"
            }`}
          />
        ))}
      </div>
    </div>
  );
}
